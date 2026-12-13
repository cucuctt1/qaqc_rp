"""Verify local application forms against a disposable database and fixture accounts."""

import html
from html.parser import HTMLParser
from http.cookiejar import CookieJar
import os
from pathlib import Path
import secrets
import shutil
import subprocess
import sys
import time
from urllib.error import HTTPError, URLError
from urllib.parse import urlencode, urlsplit
from urllib.request import HTTPCookieProcessor, HTTPRedirectHandler, Request, build_opener

from verify_local_payout_and_vietqr import FIXTURES, PORT, main


PHP = Path(r"C:\xampp\php\php.exe")


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


class Forms(HTMLParser):
    def __init__(self, content):
        super().__init__()
        self.forms = {}
        self.fields = None
        self.feed(content)

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "form":
            route = urlsplit(html.unescape(attrs.get("action", ""))).path
            self.fields = self.forms.setdefault(route, {})
        if tag == "input" and self.fields is not None and "name" in attrs:
            self.fields[attrs["name"]] = attrs.get("value", "")

    def handle_endtag(self, tag):
        if tag == "form":
            self.fields = None


class Client:
    def __init__(self, host):
        self.host = host
        self.opener = build_opener(NoRedirect, HTTPCookieProcessor(CookieJar()))

    def request(self, route, data=None):
        assert route.startswith("/") and not route.startswith("//")
        request = Request(self.host + route, data=urlencode(data).encode() if data is not None else None)
        try:
            response = self.opener.open(request, timeout=4)
        except HTTPError as error:
            response = error
        with response:
            return response.code, response.headers.get("Location", ""), response.read().decode("utf-8", "replace")

    def get(self, route):
        status, _, content = self.request(route)
        assert status == 200, (route, status)
        return content

    def submit(self, route, fields, expected):
        status, redirect, _ = self.request(route, fields)
        result = urlsplit(redirect)
        actual = result.path + ("?" + result.query if result.query else "")
        assert (status, actual) == (303, expected), (route, status, actual)

    def login(self, route, next_page, email, password):
        fields = Forms(self.get(route)).forms[route]
        self.submit(route, {"_csrf": fields["_csrf"], "next": next_page, "email": email, "password": password}, next_page)


def check_application(args, db_env, password, tmp):
    def sql(query):
        return subprocess.run(args + ["db_localtour"], env=db_env, input=query.encode(),
                              capture_output=True, check=True, timeout=15).stdout.decode().strip()

    app = tmp / "app"
    shutil.copytree("LocalTour_Project/src", app, ignore=shutil.ignore_patterns(".env", ".env.*", "storage", "uploads"))
    (app / "storage" / "logs").mkdir(parents=True)
    (app / "public" / "assets" / "uploads" / "tours").mkdir(parents=True)
    (app / ".env").write_text("# Disposable fixture; connection settings are supplied by the runner.\n", encoding="utf-8")

    fixture_password = secrets.token_urlsafe(18)
    hashed = subprocess.check_output(
        [str(PHP), "-r", "echo password_hash(getenv('LOCALT_QA_LOGIN'), PASSWORD_BCRYPT);"],
        env=dict(os.environ, LOCALT_QA_LOGIN=fixture_password), timeout=10,
    ).decode()
    setup = FIXTURES.split("CALL NTK_sp_payout_sweep();", 1)[0]
    for old, new in {
        "SET timestamp = UNIX_TIMESTAMP('2026-12-03 12:00:00');": "",
        "'2026-12-01 00:00:00'": "NOW()-INTERVAL 2 DAY",
        "'2026-12-02 08:00:00'": "NOW()-INTERVAL 27 HOUR",
        "'2026-12-02 11:00:00'": "NOW()-INTERVAL 25 HOUR",
        "'2026-12-02 07:15:00'": "NOW()-INTERVAL 28 HOUR",
        "'2026-12-04 12:00:00'": "NOW()+INTERVAL 25 HOUR",
        "'2026-12-04 11:59:59'": "NOW()+INTERVAL 23 HOUR",
        "'2026-12-04 15:00:00'": "NOW()+INTERVAL 30 HOUR",
        "QA28PAYOUT": "LT984281",
        "QA11EXACT": "LT984111",
        "QA11LATE": "LT984112",
    }.items():
        setup = setup.replace(old, new)
    payout_id = sql(setup + f"""
        UPDATE users SET email='qa-ui-customer@example.invalid', password_hash='{hashed}' WHERE id=@customer;
        UPDATE users SET email='qa-ui-admin@example.invalid', password_hash='{hashed}' WHERE id=@admin;
        UPDATE refunds SET status='completed' WHERE id=@refund;
        CALL NTK_sp_payout_sweep();
        SELECT id FROM host_payouts WHERE schedule_id=@payout_schedule;
    """).splitlines()[-1]

    # Use a random loopback port. Dropping the probe immediately before launch
    # keeps the PHP listener separate from any existing development server.
    import socket
    with socket.socket() as probe:
        probe.bind(("127.0.0.1", 0))
        endpoint = f"127.0.0.1:{probe.getsockname()[1]}"
    host = f"http://{endpoint}"
    config = dict(os.environ, APP_ENV="local", APP_DEBUG="false", APP_URL=host,
                  DB_HOST="127.0.0.1", DB_PORT=PORT, DB_DATABASE="db_localtour",
                  DB_USERNAME="root", DB_PASSWORD=password, PAYMENT_BANK_ID="970436",
                  PAYMENT_BANK_NAME="QA Fixture", PAYMENT_ACCOUNT_NO="123456789",
                  PAYMENT_ACCOUNT_NAME="QA FIXTURE", VNPAY_TMN_CODE="", VNPAY_HASH_SECRET="",
                  MAIL_HOST="", GOOGLE_CLIENT_ID="", RECAPTCHA_SITE_KEY="", RECAPTCHA_SECRET_KEY="")
    install_config = config | {"PAYMENT_BANK_ID": "", "PAYMENT_ACCOUNT_NO": ""}
    check = subprocess.run(
        [str(PHP), "-d", f"session.save_path={tmp}", "scripts/check_install.php"],
        cwd=app, env=install_config, capture_output=True, timeout=20,
    )
    install_lines = check.stdout.decode("utf-8", "replace").splitlines()
    for line in install_lines:
        if line.startswith(("OK", "CẢNH BÁO", "LỖI", "Tổng")):
            print(line.replace(str(tmp), "<isolated-temp>"))
    print(f"INSTALL_CHECK_EXIT={check.returncode}")
    with (tmp / "php.log").open("wb") as log:
        php = subprocess.Popen(
            [str(PHP), "-d", f"session.save_path={tmp}", "-S", endpoint,
             "-t", str(app / "public"), str(app / "public/router.php")],
            cwd=app, env=config, stdout=log, stderr=subprocess.STDOUT,
            creationflags=subprocess.CREATE_NO_WINDOW,
        )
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

            if "--admin-rollback" in sys.argv:
                from verify_admin_rollback import admin_rollback
                admin_rollback(Client, host, sql, fixture_password, Forms)
                return

            if "--role-privacy" in sys.argv:
                from verify_role_and_privacy import role_and_privacy
                role_and_privacy(Client, host, sql, fixture_password, Forms)
                return

            if "--booking-rollback" in sys.argv:
                from verify_catalog_and_booking import booking
                booking(Client, host, sql, fixture_password, Forms, rollback_probe=True)
                return

            if "--browser-matrix" in sys.argv:
                organizer = sql("""
                    SET @host=(SELECT p.user_id FROM tours t JOIN providers p ON p.id=t.provider_id
                               WHERE t.id='c0000000-0000-4000-8000-000000000001');
                    UPDATE users SET email='qa-ui-host@example.invalid',
                        password_hash=(SELECT password_hash FROM (SELECT password_hash FROM users
                          WHERE email='qa-ui-customer@example.invalid') AS fixture) WHERE id=@host;
                    SELECT COUNT(*) FROM users WHERE id=@host AND email='qa-ui-host@example.invalid';
                """)
                assert organizer == "1"
                node_dir = Path.home()/".cache/codex-runtimes/codex-primary-runtime/dependencies/node"
                subprocess.run(
                    [str(node_dir/"bin/node.exe"), str(Path(__file__).with_name("verify_browser_matrix.mjs")), host],
                    env=dict(os.environ, LOCALT_QA_NODE_PACKAGES=str(node_dir/"node_modules"),
                             LOCALT_QA_LOGIN=fixture_password),
                    check=True, timeout=120,
                )
                return

            if "--account-profile" in sys.argv:
                from verify_account_profile import account_profile
                account_profile(Client, host, sql, fixture_password, Forms, app)
                return

            if "--booking-change" in sys.argv:
                from verify_booking_change import booking_change
                booking_change(Client, host, sql, fixture_password, Forms)
                return

            if "--content-render-time" in sys.argv:
                print("TC42_PUBLIC_TOURS=" + sql("""SELECT COUNT(*) FROM tours t
                      JOIN providers p ON p.id=t.provider_id JOIN users u ON u.id=p.user_id
                      WHERE t.approval_status='approved' AND t.revision_of IS NULL
                        AND p.approval_status='approved' AND u.status='active';"""), flush=True)
                node_dir=Path.home()/".cache/codex-runtimes/codex-primary-runtime/dependencies/node"
                subprocess.run([str(node_dir/"bin/node.exe"),str(Path(__file__).with_name("verify_content_render_time.mjs")),host],
                               env=dict(os.environ,LOCALT_QA_NODE_PACKAGES=str(node_dir/"node_modules")),
                               check=True,timeout=90)
                return

            if "--social-moderation" in sys.argv:
                from verify_social_and_moderation import social_and_moderation
                social_and_moderation(Client, host, sql, fixture_password, Forms)
                return

            if "--dashboard-totals" in sys.argv:
                from verify_dashboard_totals import dashboard_totals
                dashboard_totals(Client, host, sql, fixture_password)
                return

            if "--tour-workflow" in sys.argv:
                from verify_tour_workflow_and_filters import advanced_filters, tour_workflow
                tour_workflow(Client, host, sql, fixture_password, Forms)
                advanced_filters(guest, host, sql)
                return

            if "--admin-compare" in sys.argv:
                from verify_compare_and_admin_orders import admin_orders, compare
                compare(guest, sql)
                admin_orders(Client, host, sql, fixture_password)
                return

            if "--catalog-booking" in sys.argv:
                from verify_catalog_and_booking import booking, catalog_and_detail
                catalog_and_detail(guest, sql)
                booking(Client, host, sql, fixture_password, Forms)
                return

            if "--public-browser" in sys.argv:
                sql("""UPDATE settings
                    SET value=CASE name WHEN 'hold_minutes' THEN '47' WHEN 'booking_cutoff_minutes' THEN '83'
                                       WHEN 'vietqr_cutoff_hours' THEN '29' END
                    WHERE name IN ('hold_minutes','booking_cutoff_minutes','vietqr_cutoff_hours');""")
                node_dir = Path.home() / ".cache/codex-runtimes/codex-primary-runtime/dependencies/node"
                subprocess.run(
                    [str(node_dir / "bin/node.exe"), str(Path(__file__).with_name("verify_public_browser.mjs")), host],
                    env=dict(os.environ, LOCALT_QA_NODE_PACKAGES=str(node_dir / "node_modules")),
                    check=True, timeout=120,
                )
                return

            customer = "/bookings/LT984111/pay"
            customer_late = "/bookings/LT984112/pay"
            guest.login("/login", customer, "qa-ui-customer@example.invalid", fixture_password)
            assert customer_late + "/vietqr" not in Forms(guest.get(customer_late)).forms
            print("PASS TC11_HTTP_HIDE_VIETQR_WITHIN_CUTOFF")
            begin = customer + "/vietqr"
            guest.submit(begin, Forms(guest.get(customer)).forms[begin], begin)
            print("PASS TC11_HTTP_OPEN_VIETQR_OUTSIDE_CUTOFF")
            submit = begin + "/submit"
            fields = Forms(guest.get(begin)).forms[submit]
            assert fields["payment_id"]
            guest.submit(submit, fields, "/bookings/LT984111?pay=transfer")
            assert submit not in Forms(guest.get(begin)).forms
            state = sql("""SELECT p.status,b.status FROM payments p
             JOIN bookings b ON b.id=p.booking_id WHERE b.code='LT984111' AND p.method='vietqr';""")
            assert state == "awaiting_reconciliation\tawaiting_payment", state
            print("PASS TC11_HTTP_SUBMIT_WAITS_FOR_RECONCILIATION")

            admin = Client(host)
            payout = f"/admin/payouts/{payout_id}"
            admin.login("/admin/login", payout, "qa-ui-admin@example.invalid", fixture_password)
            page = admin.get(payout)
            forms = Forms(page).forms
            assert all(amount in page for amount in ("800.000", "80.000", "720.000"))
            assert payout + "/pay" not in forms
            print("PASS TC28_HTTP_SHOW_NET_AND_HIDE_PAY_FOR_UNVERIFIED_BANK")
            verify = payout + "/bank/verify"
            admin.submit(verify, forms[verify], payout + "?msg=bank_verified")
            pay = payout + "/pay"
            fields = Forms(admin.get(payout)).forms[pay]
            assert admin.request(pay, dict(fields, reference="", note="QA fixture"))[0] == 422
            print("PASS TC28_HTTP_REQUIRES_TRANSFER_REFERENCE")
            admin.submit(pay, dict(fields, reference="QA-HTTP-TRANSFER", note="QA fixture"), payout + "?msg=paid")
            assert "QA-HTTP-TRANSFER" in admin.get(payout)
            assert sql("SELECT status FROM host_payouts WHERE transfer_reference='QA-HTTP-TRANSFER';") == "paid"
            print("PASS TC28_HTTP_VERIFY_AND_RECORD_PAYOUT")
        finally:
            php.terminate()
            php.wait(timeout=8)


if __name__ == "__main__":
    main(application_checks=check_application)
