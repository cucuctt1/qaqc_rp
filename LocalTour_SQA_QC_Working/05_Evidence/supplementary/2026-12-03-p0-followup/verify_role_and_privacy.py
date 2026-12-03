"""Verify expected access and privacy rules using synthetic accounts and records."""

from uuid import UUID

from verify_catalog_and_booking import api


def role_and_privacy(client_type, host, sql, password, forms_type):
    tour="c0000000-0000-4000-8000-000000000001"
    contact_email="qa-private-order@example.invalid"
    contact_phone="0908887766"
    citizen="900001234567"
    owner_email="qa-ui-customer@example.invalid"
    other_email="qa-privacy-other@example.invalid"
    owner_name="QA Visible Author"
    booking_id, payout_id, payout_owned = sql(f"""
        SET @customer=(SELECT id FROM users WHERE email='{owner_email}');
        SET @hash=(SELECT password_hash FROM users WHERE id=@customer);
        SET @owner_host=(SELECT provider_id FROM tours WHERE id='{tour}');
        SET @other_host=(SELECT MIN(p.id) FROM providers p JOIN users u ON u.id=p.user_id
                         WHERE p.id<>@owner_host AND p.approval_status='approved' AND u.status='active');
        SET @other=(SELECT MIN(id) FROM users WHERE role='customer' AND status='active' AND id<>@customer);
        UPDATE users SET name='{owner_name}',citizen_id='{citizen}',phone='{contact_phone}' WHERE id=@customer;
        UPDATE users SET email='{other_email}',password_hash=@hash WHERE id=@other;
        UPDATE users u JOIN providers p ON p.user_id=u.id
         SET u.email=IF(p.id=@owner_host,'qa-privacy-host@example.invalid','qa-privacy-other-host@example.invalid'),
            u.password_hash=@hash WHERE p.id IN (@owner_host,@other_host);
        SET @booking=(SELECT id FROM bookings WHERE code='LT984111');
        UPDATE bookings SET contact_email='{contact_email}',contact_phone='{contact_phone}' WHERE id=@booking;
        UPDATE schedules SET tour_id='{tour}' WHERE id=(SELECT schedule_id FROM bookings WHERE id=@booking);
        SET @history=(SELECT id FROM bookings WHERE code='LT984281');
        INSERT INTO reviews(id,booking_id,tour_id,rating,content,moderation_status)
          VALUES(UUID(),@history,'{tour}',5,'QA visible review','approved');
        INSERT INTO tour_comments(id,tour_id,user_id,content)
          VALUES(UUID(),'{tour}',@customer,'QA visible comment');
        SELECT @booking,id,provider_id=@owner_host FROM host_payouts
          WHERE schedule_id=(SELECT schedule_id FROM bookings WHERE id=@history);
    """).split()
    booking_id, payout_id = str(UUID(booking_id)),str(UUID(payout_id))
    guest, owner, other, admin, organizer, other_host = (client_type(host) for _ in range(6))
    customer_path="/bookings/LT984111"
    admin_path=f"/admin/bookings/{booking_id}"
    host_path=f"/host/bookings/{booking_id}"
    role_logins=[
        (owner,"/login","/bookings",owner_email),
        (other,"/login","/bookings",other_email),
        (admin,"/admin/login","/admin","qa-ui-admin@example.invalid"),
        (organizer,"/host/login","/host/tours","qa-privacy-host@example.invalid"),
        (other_host,"/host/login","/host/tours","qa-privacy-other-host@example.invalid"),
    ]
    for client, route, next_page, email in role_logins:
        client.login(route,next_page,email,password)

    owner.get(customer_path)
    admin.get(admin_path)
    organizer.get(host_path)
    organizer.get(f"/host/tours/{tour}")
    restricted=[
        (guest,customer_path,303), (guest,admin_path,303), (guest,host_path,303),
        (other,customer_path,404), (other,customer_path+"/pay",404),
        (owner,admin_path,403), (owner,host_path,403),
        (organizer,admin_path,403), (other_host,host_path,404),
        (other_host,f"/host/tours/{tour}",404),
    ]
    for client, route, expected in restricted:
        shown, _, _ = client.request(route)
        assert shown==expected, (route,shown,expected)
    assert payout_owned=="1"
    organizer.get(f"/host/payouts/{payout_id}")
    assert other_host.request(f"/host/payouts/{payout_id}")[0]==404
    print("PASS TC43_ROLE_AND_OWNERSHIP_TO_ORDER_TOUR_AND_PAYOUT")

    def token(client, page, endpoint):
        return forms_type(client.get(page)).forms[endpoint]["_csrf"]

    def booking_state():
        return sql(f"""SELECT status,total_vnd,
          (SELECT COUNT(*) FROM booking_events WHERE booking_id=b.id)
          FROM bookings b WHERE b.id='{booking_id}';""")

    action=admin_path+"/status"
    before=booking_state()
    for fields in ({}, {"_csrf":"invalid-qa-token"}, {"_csrf":token(other,"/tai-khoan","/tai-khoan/profile")}):
        assert admin.request(action,dict(fields,status="cancelled",note="QA rejected request"))[0]==403
        assert booking_state()==before
    assert owner.request(action,{"_csrf":token(owner,"/tai-khoan","/tai-khoan/profile"),"status":"cancelled"})[0]==403
    assert booking_state()==before
    admin_token=token(admin,admin_path,action)
    absent="00000000-0000-4000-8000-000000000000"
    assert admin.request(f"/admin/bookings/{absent}/status",{"_csrf":admin_token,"status":"cancelled"})[0]==404
    assert booking_state()==before
    print("PASS TC43_ADMIN_MUTATION_REJECTS_MISSING_INVALID_AND_OTHER_SESSION_CSRF")

    denied_login = guest.request("/login",{"email":owner_email,"password":password})
    assert denied_login[0]==403
    assert guest.request("/register",{"_csrf":"invalid-qa-token","email":"qa-blocked-registration@example.invalid"})[0]==403
    owner.request("/logout",{"_csrf":"invalid-qa-token"})
    owner.get("/tai-khoan")
    assert sql("SELECT COUNT(*) FROM users WHERE email='qa-blocked-registration@example.invalid';")=="0"
    assert sql(f"SELECT LEFT(password_hash,4) FROM users WHERE email='{owner_email}';") in ("$2y$","$2b$")
    print("PASS TC43_AUTH_FORMS_REJECT_INVALID_CSRF_AND_PASSWORD_USES_BCRYPT")

    private=(owner_email,contact_email,contact_phone,citizen)
    assert citizen in owner.get("/tai-khoan")
    for client, page in ((owner,customer_path),(admin,admin_path),(organizer,host_path)):
        body=client.get(page)
        assert contact_email in body and contact_phone in body and citizen not in body
    for client, page, expected in ((other,customer_path,404),(other,customer_path+"/pay",404),
                                   (other_host,host_path,404),(owner,admin_path,403)):
        status, _, body=client.request(page)
        assert status==expected and all(value not in body for value in private)
    assert citizen not in other.get("/tai-khoan")
    print("PASS TC44_PRIVATE_FIELDS_LIMITED_TO_EXPECTED_PAGES_AND_NOT_IN_ACCESS_ERRORS")

    public=guest.get(f"/tours/{tour}")
    assert "QA visible review" in public and owner_name in public
    assert all(value not in public for value in private)
    reviews=api(guest,f"/api/tours/{tour}")["reviews"]
    assert any(review["content"]=="QA visible review" for review in reviews)
    assert all(value not in str(reviews) for value in private)
    comments=api(guest,f"/api/tours/{tour}/comments")
    comment=next(row for row in comments["comments"] if row["content"]=="QA visible comment")
    assert owner_name in str(comment) and all(value not in str(comments) for value in private)
    assert not any(key in comment for key in ("citizen_id","email","phone","password_hash","access_token"))
    print("PASS TC44_PUBLIC_COMMENT_AND_REVIEW_DO_NOT_EXPOSE_PRIVATE_FIELDS")

    checkout=owner.get(customer_path+"/pay")
    forbidden_fields={"pan","card_no","card_number","cvv","cvc","card_cvv","card_pin"}
    assert all(not forbidden_fields.intersection(fields) for fields in forms_type(checkout).forms.values())
    names=", ".join(f"'{name}'" for name in sorted(forbidden_fields))
    assert sql(f"""SELECT COUNT(*) FROM information_schema.COLUMNS
                    WHERE TABLE_SCHEMA=DATABASE() AND LOWER(COLUMN_NAME) IN ({names});""")=="0"
    assert sql(f"SELECT COUNT(*) FROM payments WHERE booking_id='{booking_id}';")=="0"
    print("PASS TC44_LOCAL_CHECKOUT_AND_SCHEMA_HAVE_NO_RAW_CARD_FIELDS")
