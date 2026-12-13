"""Check TC-04 and TC-22 against local synthetic fixtures."""

import json
import re
from urllib.parse import urlencode
from uuid import UUID


def compare(guest, sql):
    fixtures = sql("""
        SELECT t.id,t.title,p.business_name,COALESCE(d.name,'')
        FROM tours t
        JOIN providers p ON p.id=t.provider_id
        JOIN users u ON u.id=p.user_id
        LEFT JOIN destinations d ON d.id=t.destination_id
        WHERE t.approval_status='approved' AND p.approval_status='approved' AND u.status='active'
        ORDER BY t.id LIMIT 4;
    """)
    expected = [line.split("\t") for line in fixtures.splitlines()]
    assert len(expected) == 4 and all(len(row) == 4 for row in expected)
    ids = [str(UUID(row[0])) for row in expected]

    def route(url, selected):
        return url + "?" + urlencode({"ids":",".join(selected)})

    def api(selected, status=200):
        code, _, payload = guest.request(route("/api/compare", selected))
        assert code == status, (len(selected), code)
        return json.loads(payload)

    def rows_for(data):
        return {row["label"]:row["cells"] for group in data["rows"] for row in group["rows"]}

    for size in (2, 3):
        selected = ids[:size]
        result = api(selected)
        assert result["success"] is True
        data = result["data"]
        assert data["skipped"] == 0
        assert [[x["id"],x["title"],x["provider"],x["destination"]] for x in data["tours"]] == expected[:size]
        rows = rows_for(data)
        required = {"Giá người lớn","Giá trẻ em","Gói tour","Lịch gần nhất","Thời lượng","Lịch trình",
                    "Bao gồm","Không bao gồm","Phụ thu / tùy chọn","Hủy tour","Đổi lịch"}
        assert required <= rows.keys()
        assert all(len(cells) == size for cells in rows.values())
        view = guest.get(route("/compare", selected))
        assert f"lt-cmp-table--{size}" in view
        assert all(key in view for key in required)
        print(f"PASS TC04_{size}_TOURS_HEADERS_AND_CRITERIA")

    assert api(ids, 422)["success"] is False
    assert api(ids[:1], 422)["success"] is False
    overflow = guest.get(route("/compare", ids))
    assert "lt-cmp-table--3" in overflow and "3 tour đầu tiên" in overflow
    print("PASS TC04_LIMIT_2_TO_3")

    selected = ids[:3]
    before = rows_for(api(selected)["data"])
    assert any(re.search(r"/ người lớn", " ".join(c["lines"])) for c in before["Giá người lớn"])
    sql(f"""INSERT INTO tour_extras (id,tour_id,kind,name,price_vnd,price_unit,sort_order)
        VALUES (UUID(),'{ids[0]}','optional','QA compare group extra',987654,'nhóm',0);""")
    after = rows_for(api(selected)["data"])
    assert after["Giá người lớn"] == before["Giá người lớn"]
    assert after["Giá trẻ em"] == before["Giá trẻ em"]
    assert any("QA compare group extra" in line and "987.654" in line and "/ nhóm" in line
               for line in after["Phụ thu / tùy chọn"][0]["lines"])
    view = guest.get(route("/compare", selected))
    assert "QA compare group extra" in view and "987.654" in view
    print("PASS TC04_GROUP_ADDON_SEPARATE_FROM_PER_PERSON_TICKET")

    sql(f"""
        UPDATE tours SET duration_minutes=197,reschedule_terms='QA compare reschedule rule' WHERE id='{ids[0]}';
        INSERT INTO tour_inclusions (id,tour_id,item_text,is_included,sort_order) VALUES
          (UUID(),'{ids[0]}','QA included ticket',TRUE,0),
          (UUID(),'{ids[0]}','QA excluded beverage',FALSE,0);
        INSERT INTO tour_itinerary_items (id,tour_id,start_time,description,sort_order)
          VALUES (UUID(),'{ids[0]}','09:10:00','QA itinerary stop',0);
    """)
    data = rows_for(api(selected)["data"])
    for label, value in (
        ("Thời lượng","3 giờ 17 phút"),
        ("Bao gồm","QA included ticket"),
        ("Không bao gồm","QA excluded beverage"),
        ("Lịch trình","09:10 QA itinerary stop"),
        ("Đổi lịch","QA compare reschedule rule"),
    ):
        assert value in data[label][0]["lines"], (label, data[label][0])
        assert all(value not in item["lines"] for item in data[label][1:]), label
    page = guest.get(route("/compare", selected))
    assert all(value in page for value in ("QA included ticket","QA excluded beverage","09:10 QA itinerary stop","QA compare reschedule rule"))
    print("PASS TC04_FIXTURE_VALUES_IN_CORRECT_TOUR_COLUMN")


def admin_orders(client_type, host, sql, fixture_password):
    fixture_id = str(UUID(sql("""
        SET @qa_booking=(SELECT id FROM bookings WHERE code='LT984111');
        UPDATE bookings SET contact_name='QA Order Filter',contact_phone='0900084901',
            contact_email='qa-order-contact@example.invalid' WHERE id=@qa_booking;
        UPDATE users SET citizen_id='900000884901'
        WHERE id=(SELECT user_id FROM bookings WHERE code='LT984111');
        INSERT INTO passengers (id,booking_id,full_name,age_group) VALUES (UUID(),@qa_booking,'QA Passenger Filter','adult');
        SELECT @qa_booking;
    """)))
    list_path = "/admin/bookings"
    detail_path = list_path + "/" + fixture_id
    guest = client_type(host)
    code, location, guest_page = guest.request(detail_path)
    assert code == 303 and "/admin/login" in location
    assert "qa-order-contact@example.invalid" not in guest_page
    print("PASS TC22_GUEST_REQUIRES_ADMIN_LOGIN")

    customer = client_type(host)
    customer.login("/login", "/tours", "qa-ui-customer@example.invalid", fixture_password)
    code, _, customer_page = customer.request(detail_path)
    assert code in (303, 403) and "qa-order-contact@example.invalid" not in customer_page
    print("PASS TC22_CUSTOMER_CANNOT_OPEN_ADMIN_DETAIL")

    admin = client_type(host)
    admin.login("/admin/login", list_path, "qa-ui-admin@example.invalid", fixture_password)

    def search(**query):
        return admin.get(list_path + "?" + urlencode(query))

    code_page = search(q="LT984111", status="awaiting_payment")
    assert "LT984111" in code_page and "LT984112" not in code_page and detail_path in code_page
    assert "QA Order Filter" in code_page and "0900084901" in code_page
    assert "Chờ thanh toán" in code_page and "1.000.000" in code_page
    assert "Không tìm thấy đơn" in search(q="LT984111", status="completed")
    print("PASS TC22_FILTER_BY_CODE_AND_STATUS")
    name_page = search(q="QA Order Filter", status="awaiting_payment")
    assert "LT984111" in name_page and "LT984112" not in name_page and detail_path in name_page
    print("PASS TC22_SEARCH_BY_CONTACT_NAME")

    page = admin.get(detail_path)
    for value in ("LT984111", "QA Order Filter", "qa-order-contact@example.invalid", "0900084901",
                  "QA Passenger Filter", "1.000.000", "Chờ thanh toán", "Tour và lịch khởi hành",
                  "Vé và phụ thu", "Thanh toán"):
        assert value in page, value
    assert "900000884901" not in page and "900000884901" not in code_page and "900000884901" not in name_page
    print("PASS TC22_DETAIL_MATCHES_FIXTURE_AND_DOES_NOT_DISPLAY_CITIZEN_ID")
