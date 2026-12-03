"""Verify a paid customer's date change and cancellation on disposable data."""

from uuid import UUID


def booking_change(client_type, host, sql, password, forms_type):
    start, target, booking = sql("""
        SET @tour='c0000000-0000-4000-8000-000000000001';
        SET @customer=(SELECT id FROM users WHERE email='qa-ui-customer@example.invalid');
        SET @a=UUID(), @b=UUID(), @booking=UUID();
        INSERT INTO cancellation_policies(id,tour_id,free_before_hours,refund_percent,terms,version)
          VALUES(UUID(),@tour,72,40,'QA policy at booking time',900);
        INSERT INTO schedules(id,tour_id,starts_at,ends_at,capacity,remaining,status) VALUES
          (@a,@tour,NOW()+INTERVAL 24 HOUR,NOW()+INTERVAL 26 HOUR,10,8,'open'),
          (@b,@tour,NOW()+INTERVAL 48 HOUR,NOW()+INTERVAL 50 HOUR,10,10,'open');
        SET @ticket=UUID();
        INSERT INTO ticket_types(id,schedule_id,name,price_vnd)
          VALUES(@ticket,@a,'QA adult',500000),(UUID(),@b,'QA adult',500000);
        INSERT INTO bookings(id,user_id,schedule_id,code,contact_name,contact_email,contact_phone,status,total_vnd,policy_version)
          VALUES(@booking,@customer,@a,'LT984140','QA change','fixture@example.invalid','0900000000','confirmed',1000000,900);
        INSERT INTO booking_lines(id,booking_id,ticket_type_id,quantity,unit_price_vnd,line_total_vnd)
          VALUES(UUID(),@booking,@ticket,2,500000,1000000);
        INSERT INTO payments(id,booking_id,method,amount_vnd,status,paid_at)
          VALUES(UUID(),@booking,'vietqr',1000000,'paid',NOW());
        SELECT @a,@b,@booking;
    """).split()
    start, target, booking = (str(UUID(value)) for value in (start,target,booking))
    customer, admin = client_type(host),client_type(host)
    customer.login("/login","/bookings","qa-ui-customer@example.invalid",password)
    admin.login("/admin/login","/admin","qa-ui-admin@example.invalid",password)
    path="/bookings/LT984140/change"
    markup=customer.get(path)
    fields=forms_type(markup).forms[path]
    assert target in markup

    def snapshot():
        return sql(f"""SELECT b.status,b.schedule_id,s.remaining,t.remaining FROM bookings b
           JOIN schedules s ON s.id='{start}' JOIN schedules t ON t.id='{target}' WHERE b.id='{booking}';""").split()

    move={"_csrf":fields["_csrf"],"type":"change_date","schedule_id":target}
    assert customer.request(path,dict(move,reason=""))[0]==422
    assert sql(f"SELECT COUNT(*) FROM booking_change_requests WHERE booking_id='{booking}';")=="0"
    assert snapshot()==["confirmed",start,"8","10"]
    print("PASS TC14_BLANK_REASON_REJECTED_WITHOUT_CHANGES")

    def decide(kind, note, **extras):
        row=sql(f"SELECT id FROM booking_change_requests WHERE booking_id='{booking}' AND type='{kind}' AND status='pending';")
        desk=f"/admin/change-requests/{UUID(row)}"
        action=desk+"/decide"
        token=forms_type(admin.get(desk)).forms[action]["_csrf"]
        decision=dict(extras,_csrf=token,decision="approved",note=note)
        admin.submit(action,decision,desk+"?msg=approved")
        assert sql(f"SELECT status,result_note,handled_by IS NOT NULL,handled_at IS NOT NULL FROM booking_change_requests WHERE id='{UUID(row)}';").split("\t")==["approved",note,"1","1"]

    customer.submit(path,dict(move,reason="QA new departure"),path+"?msg=sent")
    assert sql(f"SELECT reason,requested_schedule_id FROM booking_change_requests WHERE booking_id='{booking}';").split("\t")==["QA new departure",target]
    decide("change_date","QA new departure approved")
    assert snapshot()==["confirmed",target,"10","8"]
    print("PASS TC14_APPROVED_DATE_CHANGE_PERSISTS_REASONS_AND_MOVES_TWO_SEATS")

    customer.submit(path,{"_csrf":fields["_csrf"],"type":"cancel","reason":"QA paid cancellation"},path+"?msg=sent")
    assert sql(f"""SELECT reason,policy_version,free_before_hours,refund_percent,paid_vnd,estimated_refund_vnd
        FROM booking_change_requests WHERE booking_id='{booking}' AND type='cancel';""").split("\t")==[
        "QA paid cancellation","900","72","40","1000000","400000",
    ]
    decide("cancel","QA policy refund approved")
    assert snapshot()==["cancelled",target,"10","10"]
    assert sql(f"""SELECT r.status,r.amount_vnd,p.status FROM refunds r JOIN payments p ON p.id=r.payment_id
                   WHERE p.booking_id='{booking}';""").split()==["requested","400000","paid"]
    assert "QA policy refund approved" in customer.get(path)
    print("PASS TC14_PAID_CANCELLATION_RELEASES_SEATS_AND_REQUESTS_EXACT_POLICY_REFUND")
