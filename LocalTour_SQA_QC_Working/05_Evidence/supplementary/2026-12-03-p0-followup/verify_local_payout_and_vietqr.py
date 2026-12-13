"""Run TC-28 and the local DB portion of TC-11 against a disposable MariaDB."""

import hashlib
import os
from pathlib import Path
import secrets
import socket
import subprocess
import tempfile
import time


PORT = "3309"
BIN = Path(r"C:\xampp\mysql\bin")
SQL = Path("LocalTour_Project/src/database/db_localtour.sql")

FIXTURES = """
SET NAMES utf8mb4 COLLATE utf8mb4_unicode_ci;
SET time_zone = '+07:00';
SET timestamp = UNIX_TIMESTAMP('2026-12-03 12:00:00');
SET @customer = (SELECT MIN(id) FROM users WHERE role='customer' AND status='active');
SET @admin = (SELECT MIN(id) FROM users WHERE role='admin' AND status='active');
SET @tour = (SELECT MIN(id) FROM tours WHERE provider_id IS NOT NULL);
SET @provider = (SELECT provider_id FROM tours WHERE id=@tour);
SET @payout_schedule=UUID(), @qr_exact=UUID(), @qr_late=UUID();
SET @book=UUID(), @payment=UUID(), @refund=UUID();
UPDATE settings SET value='2026-12-01 00:00:00' WHERE name='payouts_from';
UPDATE settings SET value='24' WHERE name='vietqr_cutoff_hours';
INSERT INTO schedules (id,tour_id,starts_at,ends_at,capacity,remaining,status) VALUES
 (@payout_schedule,@tour,'2026-12-02 08:00:00','2026-12-02 11:00:00',10,9,'completed'),
 (@qr_exact,@tour,'2026-12-04 12:00:00','2026-12-04 15:00:00',10,9,'open'),
 (@qr_late,@tour,'2026-12-04 11:59:59','2026-12-04 15:00:00',10,9,'open');
INSERT INTO bookings (id,user_id,schedule_id,code,contact_name,contact_email,contact_phone,status,total_vnd,policy_version,hold_expires_at,commission_rate) VALUES
 (@book,@customer,@payout_schedule,'QA28PAYOUT','QA fixture','qa@example.invalid','0900000000','completed',1000000,1,NULL,10),
 (UUID(),@customer,@qr_exact,'QA11EXACT','QA fixture','qa@example.invalid','0900000000','awaiting_payment',1000000,1,NOW()+INTERVAL 30 MINUTE,10),
 (UUID(),@customer,@qr_late,'QA11LATE','QA fixture','qa@example.invalid','0900000000','awaiting_payment',1000000,1,NOW()+INTERVAL 30 MINUTE,10);
INSERT INTO payments (id,booking_id,method,amount_vnd,status,paid_at)
 VALUES(@payment,@book,'vietqr',1000000,'paid','2026-12-02 07:15:00');
INSERT INTO refunds (id,payment_id,amount_vnd,reason,status,requested_at)
 VALUES(@refund,@payment,200000,'QA fixture','approved','2026-12-02 08:00:00');
UPDATE providers SET bank_name='QA Bank',bank_account_no='123456789',bank_account_name='QA Fixture',
 bank_verified_at=NULL,bank_verified_by=NULL WHERE id=@provider;
CALL NTK_sp_payout_sweep();
SELECT 'TC28_PENDING_REFUND',COUNT(*) FROM host_payouts WHERE schedule_id=@payout_schedule;
UPDATE refunds SET status='completed' WHERE id=@refund;
CALL NTK_sp_payout_sweep();
CALL NTK_sp_payout_sweep();
SELECT 'TC28_ONE_PAYOUT',COUNT(*) FROM host_payouts WHERE schedule_id=@payout_schedule;
SELECT 'TC28_AMOUNTS',gross_vnd,commission_vnd,net_vnd FROM host_payouts WHERE schedule_id=@payout_schedule;
SET @payout=(SELECT id FROM host_payouts WHERE schedule_id=@payout_schedule);
SELECT 'TC28_BLANK_REFERENCE';
CALL NTK_sp_admin_payout_pay(@admin,@payout,'','QA fixture','123456789');
SELECT 'TC28_UNVERIFIED_BANK';
CALL NTK_sp_admin_payout_pay(@admin,@payout,'QA-TRANSFER','QA fixture','123456789');
SELECT 'TC28_VERIFY';
CALL NTK_sp_admin_provider_bank_verify(@admin,@provider,'QA Bank','123456789','QA Fixture');
SELECT 'TC28_RECORD';
CALL NTK_sp_admin_payout_pay(@admin,@payout,'QA-TRANSFER','QA fixture','123456789');
SELECT 'TC28_RECORD_AUDIT', hp.status, IFNULL(hp.transfer_reference,''), COUNT(al.id)
 FROM host_payouts hp LEFT JOIN admin_logs al ON al.target_id=hp.id AND al.action='payout_paid'
 WHERE hp.id=@payout GROUP BY hp.id,hp.status,hp.transfer_reference;
SELECT 'TC11_EXACT';
CALL NMT_sp_payment_start(@customer,'QA11EXACT','vietqr');
SET @qr_payment=(SELECT p.id FROM payments p JOIN bookings b ON b.id=p.booking_id WHERE b.code='QA11EXACT' AND p.method='vietqr' LIMIT 1);
SELECT 'TC11_SUBMIT';
CALL NMT_sp_payment_transfer_submit(@customer,'QA11EXACT',@qr_payment);
SELECT 'TC11_RECONCILIATION', p.status,b.status FROM payments p JOIN bookings b ON b.id=p.booking_id WHERE p.id=@qr_payment;
SELECT 'TC11_LATE';
CALL NMT_sp_payment_start(@customer,'QA11LATE','vietqr');
"""


def client_args(exe):
    return [str(BIN / exe), "--no-defaults", "--protocol=TCP", "-h127.0.0.1", f"-P{PORT}", "-uroot"]


def main(application_checks=None):
    with socket.socket() as probe:
        probe.setsockopt(socket.SOL_SOCKET, socket.SO_EXCLUSIVEADDRUSE, 1)
        probe.bind(("127.0.0.1", int(PORT)))

    password = secrets.token_hex(20)
    db_env = dict(os.environ, MYSQL_PWD=password)
    source = SQL.read_bytes()
    with tempfile.TemporaryDirectory(prefix="localtour-qa-db-") as tmp:
        datadir = Path(tmp) / "data"
        subprocess.run(
            [str(BIN / "mysql_install_db.exe"), f"--datadir={datadir}", f"--password={password}", "--silent"],
            check=True, timeout=45, stdout=subprocess.DEVNULL,
        )
        with (Path(tmp) / "server.log").open("wb") as log:
            server = subprocess.Popen(
                [str(BIN / "mysqld.exe"), "--no-defaults", "--console",
                 f"--basedir={BIN.parent}", f"--datadir={datadir}", f"--port={PORT}", "--bind-address=127.0.0.1"],
                stdout=log, stderr=subprocess.STDOUT, creationflags=subprocess.CREATE_NO_WINDOW,
            )
            try:
                args = client_args("mysql.exe") + ["--batch", "--skip-column-names", "--default-character-set=utf8mb4"]
                for _ in range(40):
                    ready = subprocess.run(args + ["-e", "SELECT VERSION()"], env=db_env, capture_output=True, timeout=3)
                    if ready.returncode == 0:
                        print("MariaDB:", ready.stdout.decode().strip(), "loopback port", PORT, flush=True)
                        break
                    if server.poll() is not None:
                        raise RuntimeError("Disposable MariaDB stopped during startup")
                    time.sleep(0.25)
                else:
                    raise RuntimeError("Disposable MariaDB did not start")
                print("Schema input SHA-256:", hashlib.sha256(source).hexdigest(), flush=True)
                subprocess.run(args, env=db_env, input=source, check=True, timeout=90, stdout=subprocess.DEVNULL)
                if application_checks is not None:
                    application_checks(args, db_env, password, Path(tmp))
                checks = subprocess.run(args + ["db_localtour"], env=db_env, input=FIXTURES.encode(),
                                        capture_output=True, check=True, timeout=30)
                lines = checks.stdout.decode().splitlines()
                expected = {
                    "TC28_PENDING_REFUND": "0", "TC28_ONE_PAYOUT": "1",
                    "TC28_AMOUNTS": "800000\t80000\t720000",
                    "TC28_BLANK_REFERENCE": "reference_required", "TC28_UNVERIFIED_BANK": "bank_unverified",
                    "TC28_VERIFY": "ok", "TC28_RECORD": "ok", "TC28_RECORD_AUDIT": "paid\tQA-TRANSFER\t1",
                    "TC11_EXACT": "ok", "TC11_SUBMIT": "ok",
                    "TC11_RECONCILIATION": "awaiting_reconciliation\tawaiting_payment",
                    "TC11_LATE": "vietqr_closed",
                }
                for label, want in expected.items():
                    matches = [i for i, line in enumerate(lines) if line == label or line.startswith(label + "\t")]
                    assert len(matches) == 1, (label, lines)
                    i = matches[0]
                    got = lines[i][len(label) + 1:] if lines[i] != label else lines[i + 1].split("\t")[0]
                    assert got == want, (label, got, want)
                    print(f"PASS {label}: {got}")
            except subprocess.CalledProcessError as error:
                if error.stderr:
                    print(error.stderr.decode(errors="replace"))
                raise
            finally:
                if server.poll() is None:
                    subprocess.run(client_args("mysqladmin.exe") + ["shutdown"], env=db_env,
                                   stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=8)
                try:
                    server.wait(timeout=5)
                except subprocess.TimeoutExpired:
                    server.terminate()
                    server.wait(timeout=5)
    print("Disposable MariaDB stopped and temporary data removed.")


if __name__ == "__main__":
    main()
