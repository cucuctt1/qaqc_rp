"""Assess the public catalog, details, pricing and real holds with synthetic records."""

import json
import os
from pathlib import Path
import re
import subprocess
from urllib.parse import urlencode
from uuid import UUID

TOUR = "c0000000-0000-4000-8000-000000000001"
SPARSE = "c0000000-0000-4000-8000-000000000009"
PACKAGED = "c0000000-0000-4000-8000-000000000003"
EMAIL = "qa-ui-customer@example.invalid"


def api(client, path, expected=200, fields=None):
    code, _, text = client.request(path, fields)
    payload = json.loads(text)
    assert (code, payload["success"]) == (expected, expected < 400), (path, code, payload.get("data"))
    return payload["data"]


def catalog_and_detail(guest, sql):
    hidden = sql(f"""
        SELECT t.id FROM tours t WHERE t.approval_status='approved'
        AND t.id NOT IN ('{TOUR}','{SPARSE}','{PACKAGED}') AND t.revision_of IS NULL
        ORDER BY t.id DESC LIMIT 2;
    """).splitlines()
    pending, rejected = map(lambda v: str(UUID(v)), hidden)
    sql(f"""
        UPDATE tours SET approval_status='pending' WHERE id='{pending}';
        UPDATE tours SET approval_status='rejected' WHERE id='{rejected}';
    """)
    result = api(guest, "/api/tours")
    expected = [json.loads(line) for line in sql("""
        SELECT JSON_ARRAY(t.id,t.title,COALESCE(d.name,t.destination),
            t.meeting_point,t.duration_minutes,p.business_name)
        FROM tours t JOIN providers p ON p.id=t.provider_id JOIN users u ON p.user_id=u.id
        LEFT JOIN destinations d ON d.id=t.destination_id
        WHERE t.approval_status='approved' AND t.revision_of IS NULL
          AND p.approval_status='approved' AND u.status='active';
    """).splitlines()]
    actual = [[t[k] for k in ("tour_id","title","destination_name","meeting_point","duration_minutes","provider_name")]
              for t in result["tours"]]
    assert sorted(actual) == sorted(expected)
    assert result["total"] == len(expected)
    assert pending not in {t[0] for t in actual} and rejected not in {t[0] for t in actual}
    assert 'id="feed-title"' in guest.get("/tours")
    print(f"PASS TC01_CATALOG_MATCHES_{len(expected)}_PUBLIC_RECORDS_AND_SUMMARIES")
    for hidden_id in (pending, rejected):
        assert guest.request(f"/tours/{hidden_id}")[0] == 404
    print("PASS TC01_PENDING_AND_REJECTED_TOURS_ARE_NOT_PUBLIC")

    sql(f"""
        UPDATE tours SET guide_info=NULL,dropoff_point=NULL WHERE id='{SPARSE}';
        UPDATE tours SET description='QA distinct detail description' WHERE id='{TOUR}';
        INSERT INTO tour_itinerary_items (id,tour_id,start_time,description,sort_order)
          VALUES (UUID(),'{TOUR}','08:10:00','QA ordered stop alpha',-20),
                 (UUID(),'{TOUR}',NULL,'QA ordered stop beta',-19);
        INSERT INTO tour_inclusions (id,tour_id,item_text,is_included,sort_order)
          VALUES (UUID(),'{TOUR}','QA included service',TRUE,-20),
                 (UUID(),'{TOUR}','QA excluded service',FALSE,-20);
        SET @qa_customer=(SELECT id FROM users WHERE email='{EMAIL}');
        SET @qa_schedule=(SELECT MIN(id) FROM schedules WHERE tour_id='{TOUR}');
        SET @qa_approved=UUID(), @qa_pending=UUID(), @qa_rejected=UUID();
        INSERT INTO bookings (id,user_id,schedule_id,code,contact_name,contact_email,contact_phone,
          status,total_vnd,policy_version,commission_rate)
        VALUES (@qa_approved,@qa_customer,@qa_schedule,'LT984801','QA review fixture','{EMAIL}','0900000000','completed',1,1,10),
               (@qa_pending,@qa_customer,@qa_schedule,'LT984802','QA review fixture','{EMAIL}','0900000000','completed',1,1,10),
               (@qa_rejected,@qa_customer,@qa_schedule,'LT984803','QA review fixture','{EMAIL}','0900000000','completed',1,1,10);
        INSERT INTO reviews (id,booking_id,tour_id,rating,content,moderation_status)
        VALUES (UUID(),@qa_approved,'{TOUR}',5,'QA public review marker','approved'),
               (UUID(),@qa_pending,'{TOUR}',1,'QA pending review marker','pending'),
               (UUID(),@qa_rejected,'{TOUR}',1,'QA rejected review marker','rejected');
    """)
    detail = api(guest, f"/api/tours/{TOUR}")
    assert detail["tour"]["tour_id"] == TOUR and detail["tour"]["description"] == "QA distinct detail description"
    assert [s["description"] for s in detail["itinerary"][:2]] == ["QA ordered stop alpha","QA ordered stop beta"]
    assert [s["time_text"] for s in detail["itinerary"][:2]] == ["08:10",None]
    assert "QA included service" in detail["inclusions"]["included"]
    assert "QA excluded service" in detail["inclusions"]["excluded"]
    assert detail["policy"] and detail["schedules"] and detail["gallery"]
    page = guest.get(f"/tours/{TOUR}")
    assert all(marker in page for marker in ("QA distinct detail description", "QA ordered stop alpha",
                                            "QA included service", "QA excluded service"))
    print("PASS TC02_DETAIL_USES_CORRECT_TOUR_AND_ORDERED_CONTENT")
    reviews = {x["content"] for x in detail["reviews"]}
    expected_count = int(sql(f"SELECT COUNT(*) FROM reviews WHERE tour_id='{TOUR}' AND moderation_status='approved';"))
    assert int(detail["tour"]["review_count"]) == expected_count
    assert "QA public review marker" in reviews and "QA public review marker" in page
    assert all(marker not in reviews and marker not in page for marker in ("QA pending review marker","QA rejected review marker"))
    print("PASS TC02_ONLY_APPROVED_REVIEWS_COUNT_AND_RENDER")
    sparse = api(guest, f"/api/tours/{SPARSE}")
    sparse_view = guest.get(f"/tours/{SPARSE}")
    assert sparse["tour"]["tour_id"] == SPARSE and all(not sparse["tour"][k] for k in ("guide_info","dropoff_point"))
    assert "QA distinct detail description" not in sparse_view
    assert "Chưa cập nhật" in sparse_view
    print("PASS TC02_UNAVAILABLE_OPTIONAL_VALUES_ARE_NOT_INFERRED")


def verify_booking_rollback(customer, sql, fields, sid, total):
    def snapshot():
        return sql(f"""SELECT (SELECT remaining FROM schedules WHERE id='{sid}'),
          (SELECT COUNT(*) FROM bookings), (SELECT COUNT(*) FROM passengers),
          (SELECT COUNT(*) FROM booking_lines), (SELECT COUNT(*) FROM booking_extras),
          (SELECT COUNT(*) FROM booking_events);""")

    before = snapshot()
    sql("""CREATE TRIGGER qa_fail_creation_log BEFORE INSERT ON booking_events
           FOR EACH ROW SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT='QA simulated booking write failure';""")
    try:
        status, _, raw = customer.request("/api/bookings", fields)
        assert status >= 400, status
        try:
            result = json.loads(raw)
        except json.JSONDecodeError:
            result = {}
        assert not result.get("success")
        assert not re.search(r"LT\d{6}", raw)
        assert snapshot() == before
        print("PASS TC45_TC48_LAST_WRITE_FAILURE_ROLLS_BACK_ENTIRE_BOOKING")
    finally:
        sql("DROP TRIGGER qa_fail_creation_log;")

    code = api(customer, "/api/bookings", 201, fields)["code"]
    assert re.fullmatch(r"LT\d{6}", code)
    assert api(customer, "/api/bookings", 200, fields)["code"] == code
    stored = sql(f"""SELECT b.total_vnd,b.status,
         (SELECT remaining FROM schedules WHERE id='{sid}'),
         (SELECT COUNT(*) FROM booking_events e WHERE e.booking_id=b.id AND e.action='created'
           AND e.actor_user_id=b.user_id AND e.created_at IS NOT NULL),
         (SELECT COUNT(*) FROM bookings other WHERE other.request_token=b.request_token)
         FROM bookings b WHERE b.code='{code}';""")
    assert stored.split() == [str(total), "awaiting_payment", str(int(before.split()[0])-2), "1", "1"]
    print("PASS TC45_TC48_RETRY_CREATES_ONE_ORDER_ONE_AUDIT_EVENT_AND_ONE_SEAT_HOLD")


def booking(client_type, host, sql, password, forms_type, *, rollback_probe=False):
    customer = client_type(host)
    customer.login("/login", "/tours", EMAIL, password)

    def choose(tour, ages):
        detail = api(customer, f"/api/tours/{tour}")
        for schedule in detail["schedules"]:
            sid = schedule["schedule_id"]
            tickets = {t["name"]:t for t in detail["tickets"] if t["schedule_id"] == sid}
            if int(schedule["remaining"]) >= len(ages) and all(age in tickets for age in ages):
                return detail, str(UUID(sid)), [tickets[age] for age in ages]
        raise AssertionError("Need an available schedule for selected tickets")

    def booking_form(tour, sid, tickets, amount, package=None, extras=()):
        query = {"schedule_id":sid}
        if package:
            query["package_id"] = package
        query.update({f"tickets[{seat['ticket_type_id']}]":1 for seat in tickets})
        book_path = f"/tours/{tour}/book?" + urlencode(query)
        page = customer.get(book_path)
        hidden = forms_type(page).forms["/api/bookings"]
        fields = {k:hidden[k] for k in ("_csrf","request_token")}
        fields.update(schedule_id=sid,expected_total=str(amount),contact_name="QA Booking Customer",
                      contact_email=EMAIL,contact_phone="0901234567",terms="1")
        if package:
            fields["package_id"] = package
        for i, item in enumerate(tickets):
            fields[f"passengers[{i}][ticket_type_id]"] = item["ticket_type_id"]
            fields[f"passengers[{i}][full_name]"] = f"QA Passenger {i+1}"
        for i, item in enumerate(extras):
            fields[f"extras[{i}]"] = item
        return book_path, fields

    def remaining(sid):
        return int(sql(f"SELECT remaining FROM schedules WHERE id='{sid}';"))

    def confirm(fields):
        code = api(customer, "/api/bookings", 201, fields)["code"]
        assert re.fullmatch(r"LT\d{6}", code), code
        return code

    sql("""UPDATE settings SET value='30' WHERE name='hold_minutes';
           UPDATE settings SET value='60' WHERE name='booking_cutoff_minutes';""")
    detail, sid, tickets = choose(TOUR, ["adult","child"])
    assert detail["packages"] == []
    group = next(e for e in detail["extras"] if e["kind"]=="surcharge" and e["price_unit"]=="nhóm")
    person = next(e for e in detail["extras"] if e["kind"]=="optional" and e["price_unit"]=="người")
    assert group["conditions"] and detail["policy"] and group["conditions"] in customer.get(f"/tours/{TOUR}")
    amount = sum(int(t["price_vnd"]) for t in tickets)
    total = amount + int(group["price_vnd"]) + 2*int(person["price_vnd"])
    book_path, fields = booking_form(TOUR, sid, tickets, total, extras=[group["extra_id"], person["extra_id"]])
    if rollback_probe:
        verify_booking_rollback(customer, sql, fields, sid, total)
        return

    node_dir = Path.home()/".cache/codex-runtimes/codex-primary-runtime/dependencies/node"
    subprocess.run(
        [str(node_dir/"bin/node.exe"),str(Path(__file__).with_name("verify_booking_totals.mjs"))],
        env=dict(os.environ,LOCALT_QA_NODE_PACKAGES=str(node_dir/"node_modules")),check=True, timeout=60,
        input=json.dumps({"host":host,"path":book_path,"email":EMAIL,"password":password,"base":amount,
                          "group":{"id":group["extra_id"],"price":int(group["price_vnd"])},
                          "person":{"id":person["extra_id"],"price":int(person["price_vnd"])}}).encode(),
    )
    before = remaining(sid)
    stale = api(customer,"/api/bookings",409,dict(fields,expected_total=str(total-1)))
    assert stale["reason"] == "price_changed" and int(stale["total_vnd"]) == total and remaining(sid)==before, stale
    print("PASS TC05_STALE_TOTAL_REJECTED_WITHOUT_RESERVING_SEATS")

    code = confirm(fields)
    invoice = sql(f"""SELECT b.total_vnd,
        (SELECT GROUP_CONCAT(e.quantity ORDER BY e.quantity) FROM booking_extras e WHERE e.booking_id=b.id),
        (SELECT SUM(l.quantity) FROM booking_lines l WHERE l.booking_id=b.id)
        FROM bookings b WHERE b.code='{code}';""")
    assert invoice == f"{total}\t1,2\t2", invoice
    print("PASS TC05_ADULT_CHILD_AND_EXTRAS_MATCH_SAVED_TOTAL")

    def held(code, count, sid, previous, package):
        result = sql(f"""SELECT status,COALESCE(package_id,'-'),
          TIMESTAMPDIFF(SECOND,created_at,hold_expires_at),
          (SELECT COUNT(*) FROM bookings WHERE request_token=b.request_token)
          FROM bookings b WHERE b.code='{code}';""")
        assert result == f"awaiting_payment\t{package or '-'}\t1800\t1", result
        assert remaining(sid) == previous-count
        assert "Chờ thanh toán" in customer.get(f"/bookings/{code}")

    held(code,2,sid,before,None)
    print("PASS TC06_NONPACKAGED_ORDER_HOLDS_TWO_SEATS_FOR_30_MINUTES")
    packaged, other, seats = choose(PACKAGED,["adult"])
    baseline = int(seats[0]["price_vnd"])
    option = next(x for x in packaged["packages"] if int(x["adult"])!=baseline)
    pkg = str(UUID(option["id"]))
    package_amount = int(option["adult"])
    _, package_form = booking_form(PACKAGED,other,seats,package_amount,package=pkg)
    old_capacity = remaining(other)
    new_code = confirm(package_form)
    held(new_code,1,other,old_capacity,pkg)
    assert new_code != code
    assert int(sql(f"SELECT total_vnd FROM bookings WHERE code='{new_code}';")) == package_amount
    print("PASS TC06_PACKAGED_ORDER_USES_PACKAGE_PRICE_AND_HOLDS_ONE_SEAT")
    duplicate = api(customer,"/api/bookings",200,package_form)
    assert duplicate["code"]==new_code
    held(new_code,1,other,old_capacity,pkg)
    print("PASS TC06_REPEAT_SUBMISSION_REUSES_ORDER_AND_HOLD")
