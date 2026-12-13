"""TC-09, TC-10, TC-12: VNPay callbacks and payment reconciliation on a disposable copy.

Runs the application from LocalTour_Project/src against the disposable MariaDB of
verify_local_payout_and_vietqr.py (loopback 3309). VNPay is replaced by a fixture merchant:
the terminal code and hash secret below are made up for this run, so no real key is used and
every callback is signed by this runner, not by VNPay. Run from the repository root:

    python LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-03-payment-sandbox/verify_vnpay_callbacks.py
"""

import hashlib
import hmac
import os
from pathlib import Path
import secrets
import shutil
import socket
import subprocess
import sys
import time
from urllib.error import URLError
from urllib.parse import parse_qsl, quote_plus, urlencode, urlsplit

P0 = Path(__file__).resolve().parent.parent / "2026-12-03-p0-followup"
sys.path.insert(0, str(P0))

from verify_http_payout_and_vietqr import PHP, Client, Forms  # noqa: E402
from verify_local_payout_and_vietqr import PORT, main  # noqa: E402

TMN = "QAFIXT01"
SECRET = secrets.token_hex(16)
PAY_URL = "https://sandbox.invalid/paymentv2/vpcpay.html"

FIXTURES = """
SET NAMES utf8mb4 COLLATE utf8mb4_unicode_ci;
SET @customer = (SELECT MIN(id) FROM users WHERE role='customer' AND status='active');
SET @other = (SELECT MAX(id) FROM users WHERE role='customer' AND status='active');
SET @admin = (SELECT MIN(id) FROM users WHERE role='admin' AND status='active');
SET @tour = (SELECT MIN(id) FROM tours WHERE provider_id IS NOT NULL AND approval_status='approved');
SET @schedule = UUID();
INSERT INTO schedules (id,tour_id,starts_at,ends_at,capacity,remaining,status)
 VALUES (@schedule,@tour,NOW()+INTERVAL 10 DAY,NOW()+INTERVAL 10 DAY+INTERVAL 3 HOUR,40,30,'open');
INSERT INTO bookings (id,user_id,schedule_id,code,contact_name,contact_email,contact_phone,status,total_vnd,
                      policy_version,hold_expires_at,commission_rate) VALUES
 (UUID(),@customer,@schedule,'LT986201','QA fixture','qa@example.invalid','0900000000','awaiting_payment',900000,1,NOW()+INTERVAL 30 MINUTE,10),
 (UUID(),@customer,@schedule,'LT986202','QA fixture','qa@example.invalid','0900000000','awaiting_payment',900000,1,NOW()+INTERVAL 30 MINUTE,10),
 (UUID(),@customer,@schedule,'LT986203','QA fixture','qa@example.invalid','0900000000','awaiting_payment',900000,1,NOW()+INTERVAL 30 MINUTE,10),
 (UUID(),@other,@schedule,'LT986204','QA other','qa-other@example.invalid','0900000001','awaiting_payment',900000,1,NOW()+INTERVAL 30 MINUTE,10),
 (UUID(),@customer,@schedule,'LT986205','QA fixture','qa@example.invalid','0900000000','awaiting_payment',900000,1,NOW()+INTERVAL 30 MINUTE,10),
 (UUID(),@customer,@schedule,'LT986206','QA fixture','qa@example.invalid','0900000000','awaiting_payment',900000,1,NOW()+INTERVAL 30 MINUTE,10),
 (UUID(),@customer,@schedule,'LT986207','QA fixture','qa@example.invalid','0900000000','awaiting_payment',900000,1,NOW()+INTERVAL 30 MINUTE,10),
 (UUID(),@customer,@schedule,'LT986208','QA fixture','qa@example.invalid','0900000000','awaiting_payment',900000,1,NOW()+INTERVAL 30 MINUTE,10);
SELECT COUNT(*) FROM bookings WHERE code LIKE 'LT9862__';
"""


def signed(fields):
    """VnpayGateway::signedData + HMAC-SHA512 with the fixture secret."""
    data = "&".join(f"{quote_plus(k)}={quote_plus(str(v))}" for k, v in sorted(fields.items()))
    return hmac.new(SECRET.encode(), data.encode(), hashlib.sha512).hexdigest()


def callback(reference, amount_vnd, response="00", status="00", txn="14123456", tmn=TMN, tamper=False):
    fields = {
        "vnp_Amount": str(amount_vnd * 100), "vnp_BankCode": "NCB", "vnp_BankTranNo": "VNP" + txn,
        "vnp_CardType": "ATM", "vnp_OrderInfo": "Thanh toan don " + reference.split("P")[0],
        "vnp_PayDate": time.strftime("%Y%m%d%H%M%S"), "vnp_ResponseCode": response, "vnp_TmnCode": tmn,
        "vnp_TransactionNo": txn, "vnp_TransactionStatus": status, "vnp_TxnRef": reference,
    }
    digest = signed(fields)
    if tamper:
        digest = ("0" if digest[0] != "0" else "1") + digest[1:]
    return urlencode(fields | {"vnp_SecureHash": digest})


def check(label, condition, detail=""):
    assert condition, (label, detail)
    print(f"PASS {label}" + (f": {detail}" if detail else ""), flush=True)


def check_application(args, db_env, password, tmp):
    def sql(query):
        return subprocess.run(args + ["db_localtour"], env=db_env, input=query.encode(),
                              capture_output=True, check=True, timeout=15).stdout.decode().strip()

    app = tmp / "app"
    shutil.copytree("LocalTour_Project/src", app, ignore=shutil.ignore_patterns(".env", ".env.*", "storage", "uploads"))
    (app / "storage" / "logs").mkdir(parents=True)
    (app / "public" / "assets" / "uploads" / "tours").mkdir(parents=True)
    (app / ".env").write_text("# Disposable fixture; settings are supplied by the runner.\n", encoding="utf-8")

    login = secrets.token_urlsafe(18)
    hashed = subprocess.check_output(
        [str(PHP), "-r", "echo password_hash(getenv('LOCALT_QA_LOGIN'), PASSWORD_BCRYPT);"],
        env=dict(os.environ, LOCALT_QA_LOGIN=login), timeout=10).decode()
    assert sql(FIXTURES) == "8"
    sql(f"""
        SET @customer = (SELECT MIN(id) FROM users WHERE role='customer' AND status='active');
        SET @other = (SELECT MAX(id) FROM users WHERE role='customer' AND status='active');
        SET @admin = (SELECT MIN(id) FROM users WHERE role='admin' AND status='active');
        UPDATE users SET email='qa-pay-customer@example.invalid', password_hash='{hashed}' WHERE id=@customer;
        UPDATE users SET email='qa-pay-other@example.invalid', password_hash='{hashed}' WHERE id=@other;
        UPDATE users SET email='qa-pay-admin@example.invalid', password_hash='{hashed}' WHERE id=@admin;
    """)

    with socket.socket() as probe:
        probe.bind(("127.0.0.1", 0))
        endpoint = f"127.0.0.1:{probe.getsockname()[1]}"
    host = f"http://{endpoint}"
    config = dict(os.environ, APP_ENV="local", APP_DEBUG="false", APP_URL=host,
                  DB_HOST="127.0.0.1", DB_PORT=PORT, DB_DATABASE="db_localtour",
                  DB_USERNAME="root", DB_PASSWORD=password, PAYMENT_BANK_ID="970436",
                  PAYMENT_BANK_NAME="QA Fixture", PAYMENT_ACCOUNT_NO="123456789",
                  PAYMENT_ACCOUNT_NAME="QA FIXTURE", VNPAY_TMN_CODE=TMN, VNPAY_HASH_SECRET=SECRET,
                  VNPAY_PAY_URL=PAY_URL, VNPAY_RETURN_URL="", MAIL_HOST="", GOOGLE_CLIENT_ID="",
                  RECAPTCHA_SITE_KEY="", RECAPTCHA_SECRET_KEY="")

    def state(code):
        return sql(f"""SELECT b.status, IFNULL(b.voucher_code,''),
                (SELECT COUNT(*) FROM booking_events e WHERE e.booking_id=b.id AND e.action='voucher_issued'),
                (SELECT GROUP_CONCAT(CONCAT(p.reference,':',p.status) ORDER BY p.created_at, p.reference SEPARATOR ',')
                   FROM payments p WHERE p.booking_id=b.id),
                (SELECT COUNT(*) FROM payment_events pe JOIN payments p ON p.id=pe.payment_id WHERE p.booking_id=b.id),
                (SELECT COUNT(*) FROM refunds r JOIN payments p ON p.id=r.payment_id WHERE p.booking_id=b.id)
              FROM bookings b WHERE b.code='{code}';""")

    with (tmp / "php.log").open("wb") as log:
        php = subprocess.Popen(
            [str(PHP), "-d", f"session.save_path={tmp}", "-S", endpoint,
             "-t", str(app / "public"), str(app / "public/router.php")],
            cwd=app, env=config, stdout=log, stderr=subprocess.STDOUT, creationflags=subprocess.CREATE_NO_WINDOW)
        try:
            guest = Client(host)
            for _ in range(30):
                try:
                    guest.get("/login")
                    break
                except URLError:
                    if php.poll() is not None:
                        raise RuntimeError("Disposable PHP server exited")
                    time.sleep(0.2)
            else:
                raise RuntimeError("Disposable PHP server did not start")

            customer = Client(host)
            customer.login("/login", "/bookings", "qa-pay-customer@example.invalid", login)

            def start_vnpay(code):
                page = "/bookings/" + code + "/pay"
                action = page + "/vnpay"
                status, location, _ = customer.request(action, Forms(customer.get(page)).forms[action])
                assert status == 303 and location.startswith(PAY_URL + "?"), (code, status, location[:80])
                return dict(parse_qsl(urlsplit(location).query, keep_blank_values=True))

            def ipn(query):
                status, _, body = guest.request("/payments/vnpay/ipn?" + query)
                assert status == 200, status
                return body

            def back(query, client=None):
                status, location, _ = (client or customer).request("/payments/vnpay/return?" + query)
                assert status == 303, status
                return location

            # TC-10: request sent to the gateway.
            sent = start_vnpay("LT986201")
            digest = sent.pop("vnp_SecureHash")
            hold = sql("SELECT DATE_FORMAT(hold_expires_at,'%Y%m%d%H%i%s') FROM bookings WHERE code='LT986201';")
            check("TC10_REQUEST_SIGNED", digest == signed(sent), "HMAC-SHA512 over sorted vnp_* fields")
            check("TC10_REQUEST_FIELDS",
                  sent["vnp_Amount"] == "90000000" and sent["vnp_TxnRef"] == "LT986201P1"
                  and sent["vnp_TmnCode"] == TMN and sent["vnp_ReturnUrl"] == host + "/payments/vnpay/return"
                  and sent["vnp_ExpireDate"] <= hold,
                  f"amount x100, TxnRef {sent['vnp_TxnRef']}, return URL, expiry <= hold")
            before = state("LT986201")
            check("TC10_PENDING_BEFORE_RESULT", before.startswith("awaiting_payment\t\t0\tLT986201P1:pending\t0"), before)

            # TC-10: callbacks that must not change anything.
            check("TC10_IPN_BAD_SIGNATURE", '"RspCode":"97"' in ipn(callback("LT986201P1", 900000, tamper=True)))
            check("TC10_IPN_OTHER_MERCHANT", '"RspCode":"97"' in ipn(callback("LT986201P1", 900000, tmn="OTHER001")))
            check("TC10_RETURN_BAD_SIGNATURE",
                  back(callback("LT986201P1", 900000, tamper=True)).endswith("/bookings?pay=invalid"))
            check("TC10_IPN_WRONG_AMOUNT", '"RspCode":"04"' in ipn(callback("LT986201P1", 899000)))
            check("TC10_RETURN_WRONG_AMOUNT",
                  back(callback("LT986201P1", 9000000)).endswith("/bookings/LT986201?pay=amount"))
            check("TC10_IPN_UNKNOWN_REFERENCE", '"RspCode":"01"' in ipn(callback("LT986299P1", 900000)))
            check("TC10_NO_CHANGE_AFTER_REJECTED_CALLBACKS", state("LT986201") == before, state("LT986201"))

            # TC-09: valid IPN confirms the order and issues one voucher.
            check("TC09_IPN_SUCCESS", '"RspCode":"00"' in ipn(callback("LT986201P1", 900000)))
            after = state("LT986201").split("\t")
            check("TC09_CONFIRMED_WITH_ONE_VOUCHER",
                  after[0] == "confirmed" and after[1].startswith("LTV986201") and after[2:] == ["1", "LT986201P1:paid", "1", "0"],
                  " ".join(after))

            # TC-12: repeated callbacks are idempotent.
            check("TC12_IPN_REPEAT", '"RspCode":"02"' in ipn(callback("LT986201P1", 900000)))
            check("TC12_IPN_REPEAT_FAILED_CODE", '"RspCode":"02"' in ipn(callback("LT986201P1", 900000, "24", "02")))
            check("TC12_RETURN_AFTER_IPN",
                  back(callback("LT986201P1", 900000)).endswith("/bookings/LT986201?pay=success"))
            check("TC12_ONE_RESULT_AFTER_REPEATS", state("LT986201").split("\t") == after, state("LT986201"))
            check("TC10_CUSTOMER_SEES_VOUCHER", after[1] in customer.get("/bookings/LT986201"))

            # TC-10: Return URL success path (no IPN first).
            start_vnpay("LT986202")
            check("TC10_RETURN_SUCCESS",
                  back(callback("LT986202P1", 900000, txn="14123457")).endswith("/bookings/LT986202?pay=success"))
            check("TC12_IPN_AFTER_RETURN", '"RspCode":"02"' in ipn(callback("LT986202P1", 900000, txn="14123457")))
            two = state("LT986202").split("\t")
            check("TC10_RETURN_CONFIRMED_ONCE", two[0] == "confirmed" and two[2:] == ["1", "LT986202P1:paid", "1", "0"],
                  " ".join(two))

            # TC-10: cancelled at the gateway (code 24), then paid with a new attempt.
            start_vnpay("LT986203")
            check("TC10_RETURN_CANCELLED",
                  back(callback("LT986203P1", 900000, "24", "02", txn="0")).endswith("/bookings/LT986203?pay=failed&rc=24"))
            cancelled = state("LT986203")
            check("TC10_CANCEL_KEEPS_ORDER_OPEN", cancelled.startswith("awaiting_payment\t\t0\tLT986203P1:failed\t1"), cancelled)
            retry = start_vnpay("LT986203")
            check("TC10_RETRY_NEW_REFERENCE", retry["vnp_TxnRef"] == "LT986203P2", retry["vnp_TxnRef"])
            check("TC10_RETRY_PAID", '"RspCode":"00"' in ipn(callback("LT986203P2", 900000, txn="14123458")))
            three = state("LT986203").split("\t")
            check("TC10_RETRY_CONFIRMED_ONCE",
                  three[0] == "confirmed" and three[2:] == ["1", "LT986203P1:failed,LT986203P2:paid", "2", "0"], " ".join(three))

            # TC-10: a customer sees only their own orders.
            other_status = customer.request("/bookings/LT986204")[0]
            pay_status = customer.request("/bookings/LT986204/pay")[0]
            check("TC10_OTHER_CUSTOMER_ORDER_HIDDEN", other_status == 404 and pay_status == 404, f"{other_status}/{pay_status}")
            csrf = Forms(customer.get("/bookings/LT986205/pay")).forms["/bookings/LT986205/pay/vnpay"]
            check("TC10_OTHER_CUSTOMER_CANNOT_START", customer.request("/bookings/LT986204/pay/vnpay", csrf)[0] == 404)
            guest_status, guest_location, _ = Client(host).request("/bookings/LT986205/pay")
            check("TC10_GUEST_REDIRECTED_TO_LOGIN", guest_status in (302, 303) and "/login" in guest_location, guest_location)
            check("TC10_OTHER_ORDER_UNCHANGED", state("LT986204") == "awaiting_payment\t\t0\tNULL\t0\t0", state("LT986204"))

            # TC-12: money arriving after the order was cancelled becomes a refund request.
            start_vnpay("LT986205")
            sql("UPDATE bookings SET hold_expires_at=NOW()-INTERVAL 1 MINUTE WHERE code='LT986205'; CALL LTP_sp_booking_expire_holds();")
            check("TC12_EXPIRED_BEFORE_LATE_PAYMENT", state("LT986205").startswith("cancelled"), state("LT986205"))
            check("TC12_LATE_IPN_RECORDED", '"RspCode":"00"' in ipn(callback("LT986205P1", 900000, txn="14123459")))
            late = state("LT986205").split("\t")
            check("TC12_LATE_PAYMENT_REFUND_REQUESTED",
                  late[0] == "cancelled" and late[1] == "" and late[3] == "LT986205P1:paid" and late[5] == "1", " ".join(late))

            # TC-12: VNPay result unknown, reconciled by the admin.
            admin = Client(host)
            admin.login("/admin/login", "/admin/payments", "qa-pay-admin@example.invalid", login)
            start_vnpay("LT986206")
            start_vnpay("LT986207")
            sql("UPDATE payments SET created_at=NOW()-INTERVAL 16 MINUTE WHERE reference IN ('LT986206P1','LT986207P1');"
                "UPDATE bookings SET hold_expires_at=NOW()+INTERVAL 14 MINUTE WHERE code IN ('LT986206','LT986207');")
            queue = admin.get("/admin/payments")
            check("TC12_UNKNOWN_VNPAY_IN_QUEUE", "LT986206P1" in queue and "LT986207P1" in queue)
            ids = dict(line.split("\t") for line in sql(
                "SELECT reference, id FROM payments WHERE reference IN ('LT986206P1','LT986207P1');").splitlines())
            booking6 = sql("SELECT id FROM bookings WHERE code='LT986206';")
            booking7 = sql("SELECT id FROM bookings WHERE code='LT986207';")

            def decide(booking_id, payment_id, fields):
                page = "/admin/bookings/" + booking_id
                action = "/admin/payments/" + payment_id + "/vnpay"
                form = Forms(admin.get(page)).forms.get(action)
                assert form is not None, ("no VNPay reconcile form", page)
                status, location, _ = admin.request(action, form | fields)
                assert status == 303, (action, status)
                return urlsplit(location).query

            check("TC12_REJECT_NEEDS_REASON",
                  "err=note_required" in decide(booking6, ids["LT986206P1"], {"decision": "reject", "note": ""}))
            check("TC12_REJECT_WITH_REASON", "msg=vnpay_reject" in decide(
                booking6, ids["LT986206P1"], {"decision": "reject", "note": "QA: no transaction on the gateway"}))
            six = state("LT986206")
            check("TC12_REJECT_KEEPS_ORDER_PAYABLE", six.startswith("awaiting_payment\t\t0\tLT986206P1:failed\t1"), six)
            check("TC12_DECIDED_PAYMENT_LEAVES_QUEUE",
                  "/admin/payments/" + ids["LT986206P1"] + "/vnpay" not in Forms(admin.get("/admin/bookings/" + booking6)).forms)
            token = Forms(admin.get("/admin/bookings/" + booking7)).forms["/admin/payments/" + ids["LT986207P1"] + "/vnpay"]["_csrf"]
            status, location, _ = admin.request("/admin/payments/" + ids["LT986206P1"] + "/vnpay",
                                                {"_csrf": token, "decision": "confirm", "txn_no": "14123460", "note": ""})
            check("TC12_SECOND_DECISION_REFUSED", status == 303 and "err=not_payable" in location, urlsplit(location).query)
            check("TC12_SECOND_DECISION_NO_CHANGE", state("LT986206") == six, state("LT986206"))
            check("TC12_CONFIRM_NEEDS_TXN",
                  "err=txn_required" in decide(booking7, ids["LT986207P1"], {"decision": "confirm", "txn_no": "", "note": ""}))
            check("TC12_CONFIRM_WITH_TXN", "msg=vnpay_confirm" in decide(
                booking7, ids["LT986207P1"], {"decision": "confirm", "txn_no": "14123461", "note": "QA: seen on the gateway"}))
            seven = state("LT986207").split("\t")
            check("TC12_ADMIN_CONFIRM_ONE_VOUCHER",
                  seven[0] == "confirmed" and seven[2:] == ["1", "LT986207P1:paid", "1", "0"], " ".join(seven))
            check("TC12_LATE_GATEWAY_RESULT_AFTER_ADMIN",
                  '"RspCode":"02"' in ipn(callback("LT986207P1", 900000, txn="14123461")))
            check("TC12_STILL_ONE_RESULT", state("LT986207").split("\t") == seven, state("LT986207"))
            history = admin.get("/admin/bookings/" + booking7)
            logs = sql(f"SELECT COUNT(*) FROM admin_logs WHERE target_id='{booking7}' AND action='vnpay_reconcile_paid';")
            check("TC12_HISTORY_RECORDED", logs == "1" and "14123461" in history, f"admin_logs vnpay_reconcile_paid = {logs}")

            # TC-12: VietQR transfer reconciled by the admin (short transfer refused, full transfer accepted).
            def transfer(code):
                page = "/bookings/" + code + "/pay"
                begin = page + "/vietqr"
                customer.submit(begin, Forms(customer.get(page)).forms[begin], begin)
                fields = Forms(customer.get(begin)).forms[begin + "/submit"]
                customer.submit(begin + "/submit", fields, "/bookings/" + code + "?pay=transfer")
                return fields["payment_id"]

            booking8 = sql("SELECT id FROM bookings WHERE code='LT986208';")

            def reconcile(payment_id, decision, note):
                action = "/admin/payments/" + payment_id + "/decide"
                form = Forms(admin.get("/admin/bookings/" + booking8)).forms.get(action)
                assert form is not None, ("no VietQR reconcile form", payment_id)
                status, location, _ = admin.request(action, form | {"decision": decision, "note": note})
                assert status == 303, (action, status)
                return urlsplit(location).query

            first = transfer("LT986208")
            check("TC12_VIETQR_WAITS_FOR_ADMIN", state("LT986208").startswith("awaiting_payment\t\t0\tLT986208"), state("LT986208"))
            check("TC12_VIETQR_SHORT_REJECT_NEEDS_REASON", "err=note_required" in reconcile(first, "reject", ""))
            check("TC12_VIETQR_SHORT_REJECTED",
                  "msg=payment_reject" in reconcile(first, "reject", "QA: statement shows 800.000 of 900.000"))
            short = state("LT986208").split("\t")
            check("TC12_VIETQR_SHORT_KEEPS_ORDER_UNPAID",
                  short[0] == "awaiting_payment" and short[1] == "" and short[3].endswith(":failed"), " ".join(short))
            second = transfer("LT986208")
            check("TC12_VIETQR_NEW_TRANSFER", second != first)
            check("TC12_VIETQR_FULL_CONFIRMED", "msg=payment_confirm" in reconcile(second, "confirm", "QA: 900.000 received"))
            full = state("LT986208").split("\t")
            check("TC12_VIETQR_CONFIRMED_ONE_VOUCHER",
                  full[0] == "confirmed" and full[1].startswith("LTV986208") and full[2] == "1"
                  and full[3].count(":paid") == 1 and full[3].count(":failed") == 1, " ".join(full))
            token = next(f["_csrf"] for f in Forms(admin.get("/admin/bookings/" + booking8)).forms.values() if "_csrf" in f)
            status, location, _ = admin.request("/admin/payments/" + second + "/decide",
                                                {"_csrf": token, "decision": "confirm", "note": "QA repeat"})
            check("TC12_VIETQR_SECOND_DECISION_REFUSED", status == 303 and "err=not_payable" in location, urlsplit(location).query)
            check("TC12_VIETQR_STILL_ONE_RESULT", state("LT986208").split("\t") == full, state("LT986208"))
            vlogs = sql(f"SELECT GROUP_CONCAT(action ORDER BY action) FROM admin_logs WHERE target_id='{booking8}';")
            check("TC12_VIETQR_HISTORY_RECORDED", vlogs == "payment_confirm,payment_reject", vlogs)
        finally:
            php.terminate()
            php.wait(timeout=8)


if __name__ == "__main__":
    main(application_checks=check_application)
