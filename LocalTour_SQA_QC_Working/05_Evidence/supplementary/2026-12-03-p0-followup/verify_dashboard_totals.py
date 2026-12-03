"""Compare admin dashboard figures with independent counts and dated fixtures."""
from html import unescape
import re
from urllib.parse import urlencode


def dashboard_totals(client_type, host, sql, password):
    admin = client_type(host)
    admin.login("/admin/login", "/admin", "qa-ui-admin@example.invalid", password)
    sql("""
        UPDATE users SET status='locked' WHERE role='customer' AND email='qa-ui-customer@example.invalid';
        UPDATE tours SET approval_status='pending' WHERE id='c0000000-0000-4000-8000-000000000001';
        UPDATE tours SET approval_status='rejected' WHERE id='c0000000-0000-4000-8000-000000000002';
        SET @c=(SELECT id FROM users WHERE email='qa-ui-customer@example.invalid');
        SET @s=(SELECT MIN(id) FROM schedules);
        SET @b1=UUID(),@b2=UUID(),@b3=UUID(),@b4=UUID(),@b5=UUID(),@b6=UUID(),@p1=UUID(),@p2=UUID(),@p3=UUID();
        INSERT INTO bookings(id,user_id,schedule_id,code,contact_name,contact_email,contact_phone,
          status,total_vnd,policy_version,created_at,hold_expires_at,commission_rate) VALUES
          (@b1,@c,@s,'LT985001','QA stats','qa@example.invalid','0900000000','completed',1100000,1,'2020-12-29 09:00:00',NULL,10),
          (@b2,@c,@s,'LT985002','QA stats','qa@example.invalid','0900000000','cancelled',2200000,1,'2020-12-30 09:00:00',NULL,10),
          (@b3,@c,@s,'LT985003','QA stats','qa@example.invalid','0900000000','pending',300000,1,'2020-12-30 10:00:00',NULL,10),
          (@b4,@c,@s,'LT985004','QA stats','qa@example.invalid','0900000000','rejected',400000,1,'2021-01-02 10:00:00',NULL,10),
          (@b5,@c,@s,'LT985005','QA stats','qa@example.invalid','0900000000','confirmed',500000,1,'2021-01-03 10:00:00',NULL,10),
          (@b6,@c,@s,'LT985006','QA stats','qa@example.invalid','0900000000','awaiting_payment',600000,1,'2021-01-03 11:00:00',NOW()+INTERVAL 30 MINUTE,10);
        INSERT INTO payments (id,booking_id,method,amount_vnd,status,paid_at)
          VALUES (@p1,@b1,'vietqr',1100000,'paid','2020-12-31 10:00:00'),
                 (@p2,@b2,'vietqr',2200000,'paid','2021-01-04 10:00:00'),
                 (@p3,@b4,'vietqr',400000,'failed',NULL);
        INSERT INTO refunds (id,payment_id,amount_vnd,reason,status,requested_at)
          VALUES (UUID(),@p2,200000,'QA completed refund','completed','2021-02-04 10:00:00'),
                 (UUID(),@p2,100000,'QA outstanding refund','requested','2021-02-04 10:00:00');
    """)

    def page(period, start="2020-12-30", end="2021-01-04"):
        return admin.get("/admin?"+urlencode({"period":period,"from":start,"to":end}))

    def section(content, name):
        result=re.search(rf'aria-labelledby="{name}"[^>]*>(.*?)</section>',content,re.S)
        assert result,name
        return result[1]

    def rows(content, name):
        tbody=re.search(r"<tbody>(.*?)</tbody>",section(content,name),re.S)
        assert tbody,name
        output={}
        for raw in re.findall(r"<tr>(.*?)</tr>",tbody[1],re.S):
            cells=[unescape(re.sub(r"<[^>]+>","",cell)).strip() for cell in re.findall(r"<td\b[^>]*>(.*?)</td>",raw,re.S)]
            output[cells[0]]=cells[1:-1]
        return output

    def tile(content, name):
        result=re.search(rf'<h2 class="lt-tile__label">{name}</h2>(.*?)</article>',content,re.S)
        assert result,name
        return result[1]

    def num(value):
        return f"{int(value):,}".replace(",",".")

    day=page("day")
    total,active,locked=map(num,sql("""SELECT COUNT(*),SUM(status='active'),SUM(status='locked')
                                  FROM users WHERE role='customer';""").split("\t"))
    t=tile(day,"Tài khoản khách hàng")
    assert f">{total}</p>" in t and f"{active} đang hoạt động" in t and f"{locked} bị khóa" in t
    assert int(locked.replace(".",""))>=1
    print("PASS TC17_CUSTOMER_TOTAL_ACTIVE_LOCKED_EXCLUDE_OTHER_ROLES")

    total,pending,approved,rejected,draft=map(num,sql("""SELECT SUM(revision_of IS NULL),SUM(approval_status='pending'),
      SUM(revision_of IS NULL AND approval_status='approved'),SUM(revision_of IS NULL AND approval_status='rejected'),
      SUM(revision_of IS NULL AND approval_status='draft') FROM tours;""").split("\t"))
    t=tile(day,"Tour")
    assert f">{total}</p>" in t and f"{pending} chờ duyệt" in t and f"{approved} đã duyệt" in t and f"{rejected} bị từ chối" in t
    if draft!="0":
        assert f"{draft} nháp" in t
    print("PASS TC18_TOUR_TOTAL_AND_APPROVAL_COUNTS_MATCH_SOURCE")

    statuses={"pending":"Chờ xác nhận","awaiting_payment":"Chờ thanh toán","confirmed":"Đã xác nhận",
              "rejected":"Từ chối","cancelled":"Đã hủy","completed":"Đã hoàn thành"}
    with_counts=dict(line.split("\t") for line in sql("SELECT status,COUNT(*) FROM bookings GROUP BY status;").splitlines())
    assert rows(day,"stats-status-title")=={title:[num(with_counts[key])] for key,title in statuses.items()}
    print("PASS TC19_ALL_SIX_BOOKING_STATUS_COUNTS")

    months=page("month"); years=page("year")
    expected_time=[
        {"30/12/2020":["2"],"02/01/2021":["1"],"03/01/2021":["2"]},
        {"Tháng 12/2020":["2"],"Tháng 01/2021":["3"]},
        {"Năm 2020":["2"],"Năm 2021":["3"]},
    ]
    for content, expected in zip((day,months,years),expected_time):
        assert rows(content,"stats-time-title")==expected
        assert "Tổng 5 đơn" in section(content,"stats-time-title")
    print("PASS TC19_CREATED_DATES_GROUP_CORRECTLY_BY_DAY_MONTH_YEAR")

    paid1=["1","1.100.000đ","0đ","1.100.000đ"]
    paid2=["1","2.200.000đ","−200.000đ","2.000.000đ"]
    for content,labels in [(day,("31/12/2020","04/01/2021")),
                           (months,("Tháng 12/2020","Tháng 01/2021")),
                           (years,("Năm 2020","Năm 2021"))]:
        panel=section(content,"stats-revenue-title")
        assert rows(content,"stats-revenue-title")==dict(zip(labels,[paid1,paid2]))
        footer=re.search(r"<tfoot>(.*?)</tfoot>",panel,re.S)[1]
        assert all(v in footer for v in ("3.300.000đ","−200.000đ","3.100.000đ"))
    print("PASS TC20_NET_REVENUE_USES_PAYMENT_DATE_AND_COMPLETED_REFUNDS")
    assert rows(page("day","2021-01-04","2021-01-04"),"stats-revenue-title")=={"04/01/2021":paid2}
    print("PASS TC20_SINGLE_DAY_INCLUDES_CORRECT_PAYMENT_AND_EXCLUDES_OTHER_PERIODS")
