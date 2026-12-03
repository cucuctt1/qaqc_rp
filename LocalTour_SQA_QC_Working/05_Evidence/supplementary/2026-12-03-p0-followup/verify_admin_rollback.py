"""Exercise rollback and retry of fixture reconciliation and cancellation."""

from uuid import UUID


def admin_rollback(client_type, host, sql, password, forms_type):
    booking_id, payment_id, admin_id = (
        str(UUID(value)) for value in sql("""
            SET @booking=(SELECT id FROM bookings WHERE code='LT984111');
            SET @schedule=(SELECT schedule_id FROM bookings WHERE id=@booking);
            SET @admin=(SELECT id FROM users WHERE email='qa-ui-admin@example.invalid');
            SET @payment=UUID(), @ticket=UUID();
            INSERT INTO ticket_types(id,schedule_id,name,price_vnd)
              VALUES(@ticket,@schedule,'QA fixture adult',1000000);
            INSERT INTO booking_lines(id,booking_id,ticket_type_id,quantity,unit_price_vnd,line_total_vnd)
              VALUES(UUID(),@booking,@ticket,1,1000000,1000000);
            INSERT INTO payments(id,booking_id,method,amount_vnd,status,reference)
              VALUES(@payment,@booking,'vietqr',1000000,'awaiting_reconciliation','QA-ROLLBACK-ONLY');
            SELECT @booking,@payment,@admin;
        """).split()
    )
    admin = client_type(host)
    admin.login("/admin/login", "/admin", "qa-ui-admin@example.invalid", password)
    order=f"/admin/bookings/{booking_id}"
    reconcile=f"/admin/payments/{payment_id}/decide"
    cancel=order+"/status"

    def csrf(endpoint):
        return forms_type(admin.get(order)).forms[endpoint]["_csrf"]

    def snapshot():
        return sql(f"""SELECT b.status,IFNULL(b.hold_expires_at,'-'),IFNULL(b.voucher_code,'-'),
            p.status,IFNULL(p.paid_at,'-'),p.amount_vnd,s.remaining,
            (SELECT COUNT(*) FROM refunds r WHERE r.payment_id=p.id),
            (SELECT COALESCE(SUM(r.amount_vnd),0) FROM refunds r WHERE r.payment_id=p.id),
            (SELECT COUNT(*) FROM admin_logs a WHERE a.target_id=b.id),
            (SELECT COUNT(*) FROM booking_events e WHERE e.booking_id=b.id AND e.action='voucher_issued')
            FROM bookings b JOIN payments p ON p.booking_id=b.id JOIN schedules s ON s.id=b.schedule_id
            WHERE b.id='{booking_id}' AND p.id='{payment_id}';""").split("\t")

    def fail_one_write(table, endpoint, fields):
        before=snapshot()
        sql(f"""CREATE TRIGGER qa_rollback_probe BEFORE INSERT ON {table}
                FOR EACH ROW SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT='QA simulated admin write failure';""")
        try:
            status, _, _ = admin.request(endpoint,fields)
            assert status >= 400, (endpoint,status)
            assert snapshot()==before
        finally:
            sql("DROP TRIGGER qa_rollback_probe;")
        return before

    def audit(action, to_status):
        return sql(f"""SELECT COUNT(*) FROM admin_logs WHERE target_id='{booking_id}'
            AND action='{action}' AND to_status='{to_status}' AND actor_user_id='{admin_id}'
            AND created_at IS NOT NULL;""")

    payment_form={"_csrf":csrf(reconcile),"decision":"confirm","note":"QA fixture reconciliation"}
    # Voucher audit is written after the payment, booking, and Admin history writes.
    initial=fail_one_write("booking_events",reconcile,payment_form)
    assert initial[0]=="awaiting_payment" and initial[2]=="-" and initial[3]=="awaiting_reconciliation"
    print("PASS TC45_TC48_RECONCILIATION_FAILURE_LEAVES_PAYMENT_BOOKING_VOUCHER_AND_LOGS_UNCHANGED")
    admin.submit(reconcile,payment_form,order+"?msg=payment_confirm")
    confirmed=snapshot()
    assert confirmed[0]=="confirmed" and confirmed[1]=="-" and confirmed[2].startswith("LTV")
    assert confirmed[3]=="paid" and confirmed[4]!="-" and confirmed[5:9]==["1000000",initial[6],"0","0"]
    assert int(confirmed[9])==int(initial[9])+1 and confirmed[10]=="1"
    assert audit("payment_confirm","confirmed")=="1"
    admin.submit(reconcile,payment_form,order+"?err=not_payable")
    assert snapshot()==confirmed
    print("PASS TC45_TC48_RECONCILIATION_RETRY_COMMITS_ONCE_WITH_VOUCHER_AND_AUDIT")

    cancel_form={"_csrf":csrf(cancel),"status":"cancelled","note":"QA fixture cancellation"}
    assert fail_one_write("admin_logs",cancel,cancel_form)==confirmed
    print("PASS TC45_TC48_CANCELLATION_FAILURE_RESTORES_HELD_SEAT_AND_REFUND")
    admin.submit(cancel,cancel_form,order+"?msg=status")
    cancelled=snapshot()
    assert cancelled[:6]==["cancelled",*confirmed[1:6]]
    assert cancelled[6:9]==[str(int(confirmed[6])+1),"1","1000000"]
    assert int(cancelled[9])==int(confirmed[9])+2 and cancelled[10]=="1"
    assert audit("booking_status","cancelled")=="1"
    assert admin.request(cancel,cancel_form)[0]==409
    assert snapshot()==cancelled
    print("PASS TC45_TC48_CANCELLATION_RETRY_RELEASES_ONE_SEAT_AND_REQUESTS_ONE_REFUND")
