"""Exercise social interactions and moderation with disposable role fixtures."""

import re
from urllib.parse import parse_qs, urlencode, urlsplit
from uuid import UUID

from verify_catalog_and_booking import api


def social_and_moderation(client_type, host, sql, password, forms_type):
    tour="c0000000-0000-4000-8000-000000000001"
    public=f"/tours/{tour}"
    guest, first, second, admin, organizer=(client_type(host) for _ in range(5))
    org_email=sql(f"""
      SET @source=(SELECT password_hash FROM users WHERE email='qa-ui-customer@example.invalid');
      SET @second=(SELECT MIN(id) FROM users WHERE role='customer' AND status='active'
         AND email<>'qa-ui-customer@example.invalid' AND id NOT IN (SELECT user_id FROM tour_likes WHERE tour_id='{tour}')
         AND id NOT IN (SELECT user_id FROM favorite_tours WHERE tour_id='{tour}'));
      UPDATE users SET email='qa-ui-other@example.invalid',password_hash=@source WHERE id=@second;
      SET @organizer=(SELECT p.user_id FROM tours t JOIN providers p ON p.id=t.provider_id WHERE t.id='{tour}');
      UPDATE users SET password_hash=@source WHERE id=@organizer;
      DELETE FROM tour_likes WHERE tour_id='{tour}' AND user_id=(SELECT id FROM users WHERE email='qa-ui-customer@example.invalid');
      DELETE FROM favorite_tours WHERE tour_id='{tour}' AND user_id=(SELECT id FROM users WHERE email='qa-ui-customer@example.invalid');
      SELECT email FROM users WHERE id=@organizer;
    """)
    first.login("/login","/bookings","qa-ui-customer@example.invalid",password)
    second.login("/login","/bookings","qa-ui-other@example.invalid",password)
    admin.login("/admin/login","/admin","qa-ui-admin@example.invalid",password)
    organizer.login("/host/login","/host/tours",org_email,password)

    def csrf(client, page):
        return next(f["_csrf"] for f in forms_type(client.get(page)).forms.values() if f.get("_csrf"))

    tokens={first:csrf(first,"/bookings"),second:csrf(second,"/bookings"),
            admin:csrf(admin,"/admin/comments"),organizer:csrf(organizer,"/host/tours")}

    def state(client=guest):
        return api(client,"/api/social/tours?"+urlencode({"ids":tour}))["tours"][tour]

    def interaction(client, route, expected, **fields):
        return api(client, f"/api{public}/{route}",expected,dict(fields,_csrf=tokens.get(client,""),next=public))

    baseline=state()["like_count"]
    login_url=urlsplit(interaction(guest,"like",401,liked="1")["login_url"])
    assert login_url.path=="/login" and parse_qs(login_url.query)["next"]==[public]
    for role in (admin,organizer):
        interaction(role,"like",403,liked="1")
    assert state()["like_count"]==baseline
    print("PASS TC31_GUEST_RETURN_URL_AND_NON_CUSTOMER_ROLES")
    for _ in range(2):
        result=interaction(first,"like",200,liked="1")
        assert result["liked"] is True and result["like_count"]==baseline+1
    assert state()["like_count"]==baseline+1
    sql(f"UPDATE tours SET approval_status='rejected' WHERE id='{tour}';")
    interaction(second,"like",404,liked="1")
    removed=interaction(first,"like",200,liked="0")
    assert removed["liked"] is False and removed["like_count"]==baseline
    sql(f"UPDATE tours SET approval_status='approved' WHERE id='{tour}';")
    print("PASS TC31_IDEMPOTENT_LIKE_COUNT_AND_UNLIKE_HIDDEN_TOUR")

    saved="/tour-da-luu"
    assert interaction(first,"save",200,saved="1")["saved"] is True
    assert public in first.get(saved) and public not in second.get(saved)
    assert guest.request(saved)[0]==303 and admin.request(saved)[0]==403
    interaction(organizer,"save",403,saved="1")
    print("PASS TC32_SAVED_LIST_IS_PRIVATE_TO_THE_CUSTOMER")
    sql(f"UPDATE tours SET approval_status='rejected' WHERE id='{tour}';")
    interaction(second,"save",404,saved="1")
    markup=first.get(saved)
    card=re.search(rf'<li class="[^"]*lt-saved-card--hidden[^"]*" data-tour-id="{tour}">(.*?)</li>\s*</ul>',markup,re.S)
    if card is None:
        card=re.search(rf'data-tour-id="{tour}"[^>]*>(.*?)</div>\s*</li>',markup,re.S)
    assert "lt-saved-card--hidden" in markup and card
    assert "js-saved-remove" in card[1] and public not in card[1]
    assert interaction(first,"save",200,saved="0")["saved"] is False
    assert f'data-tour-id="{tour}"' not in first.get(saved)
    sql(f"UPDATE tours SET approval_status='approved' WHERE id='{tour}';")
    print("PASS TC32_HIDDEN_SAVED_TOUR_CAN_ONLY_BE_REMOVED")

    comments=f"/api{public}/comments"

    def count():
        return api(guest,comments)["total"]

    def add(client,text,expected):
        return api(client,comments,expected,{"content":text,"_csrf":tokens[client]})

    def cid(data):
        return str(UUID(data["comment"].get("id") or data["comment"]["comment_id"]))

    initial=count()
    add(first,"",422)
    add(first,"x"*1001,422)
    records=[cid(add(first,text,201)) for text in ("a","x"*1000,"QA cap 3","QA cap 4","QA cap 5")]
    add(first,"QA sixth comment",429)
    assert count()==initial+5
    print("PASS TC34_COMMENT_BOUNDARIES_AND_FIVE_PER_TEN_MINUTES")
    api(second,f"/api/comments/{records[0]}/delete",404,{"_csrf":tokens[second]})
    assert count()==initial+5
    for record in records:
        api(first,f"/api/comments/{record}/delete",200,{"_csrf":tokens[first]})
    assert count()==initial
    print("PASS TC34_ONLY_OWNER_DELETES_AND_COUNT_UPDATES")

    marker="QA moderation fixture item"
    record=cid(add(second,marker,201))
    admin_url=f"/admin/comments/{record}"

    def redirect(client, endpoint, form, dest, query=None):
        status,url,_=client.request(endpoint,form)
        parsed=urlsplit(url)
        assert (status, parsed.path)==(303,dest), (endpoint,status,parsed.path)
        if query:
            key,value=query
            assert parse_qs(parsed.query).get(key)==[value], (endpoint,parsed.query)

    def moderate(action, reason, mark):
        redirect(admin,admin_url+"/"+action,{"reason":reason,"back":"/admin/comments","_csrf":tokens[admin]},
                 "/admin/comments",mark)

    assert marker in str(api(guest,comments)) and count()==initial+1
    moderate("hide","",("err","reason_required"))
    assert second.request(admin_url+"/hide",{"reason":"QA","_csrf":tokens[second]})[0]==403
    assert count()==initial+1
    print("PASS TC35_HIDE_REQUIRES_REASON_AND_ADMIN")
    moderate("hide","QA moderation reason",("msg","hidden"))
    assert marker not in str(api(guest,comments)) and count()==initial
    moderate("show","",("msg","shown"))
    assert marker in str(api(guest,comments)) and count()==initial+1
    assert sql(f"SELECT COUNT(*) FROM admin_logs WHERE target_id='{record}' AND action IN ('comment_hide','comment_show');")=="2"
    print("PASS TC35_PUBLIC_COUNT_AND_AUDIT_FOLLOW_HIDE_AND_SHOW")

    # Review eligibility is tied to owner and booking state, with two
    # independent orders on the same synthetic completed departure.
    sql(f"""
        SET @viewer=(SELECT id FROM users WHERE email='qa-ui-customer@example.invalid');
        SET @closed=UUID();
        INSERT INTO schedules(id,tour_id,starts_at,ends_at,capacity,remaining,status)
          VALUES (@closed,'{tour}',NOW()-INTERVAL 3 DAY,NOW()-INTERVAL 2 DAY,10,10,'completed');
        INSERT INTO bookings(id,user_id,schedule_id,code,contact_name,contact_email,contact_phone,status,total_vnd,policy_version)
          VALUES (UUID(),@viewer,@closed,'LT984361','QA review','qa@example.invalid','0900000000','completed',10000,1),
                 (UUID(),@viewer,@closed,'LT984362','QA review','qa@example.invalid','0900000000','pending',10000,1);
    """)
    complete,pending="/bookings/LT984361","/bookings/LT984362"

    def review(client, order, rating, text):
        status,_,_=client.request(order+"/review",{"rating":rating,"content":text,"_csrf":tokens[client]})
        assert status in (303,404)

    def review_row():
        return sql("""SELECT r.id,r.moderation_status,r.rating,CHAR_LENGTH(r.content) FROM reviews r
                   JOIN bookings b ON b.id=r.booking_id WHERE b.code='LT984361';""").split("\t")

    public_detail=lambda:api(guest,"/api"+public)
    old_count=public_detail()["tour"]["review_count"]
    for rating,length in [(0,10),(6,10),(4,9),(4,1001)]:
        review(first,complete,rating,"x"*length)
        assert review_row()==[""]
    review(first,pending,4,"QA pending booking")
    assert sql("""SELECT COUNT(*) FROM reviews r JOIN bookings b ON b.id=r.booking_id WHERE b.code='LT984362';""")=="0"
    review(second,complete,4,"QA cross-owner review")
    assert second.request(complete)[0]==404 and review_row()==[""]
    print("PASS TC36_VALIDATES_RATING_TEXT_STATE_AND_OWNER")
    review(first,complete,1,"a"*10)
    key,state_name,rate,length=review_row()
    key=str(UUID(key))
    assert [state_name,rate,length]==["pending","1","10"]
    review(first,complete,5,"b"*1000)
    assert review_row()==[key,"pending","5","1000"]
    assert public_detail()["tour"]["review_count"]==old_count
    print("PASS TC36_ONE_REVIEW_AT_BOTH_ACCEPTED_LENGTH_LIMITS")

    token=csrf(admin,"/admin/reviews")

    def decide(action,note,mark):
        redirect(admin,f"/admin/reviews/{key}/{action}",{"note":note,"_csrf":token},"/admin/reviews",mark)

    decide("reject","",("err","note_required"))
    decide("reject","QA review needs clarity",("msg","rejected"))
    assert review_row()[1]=="rejected"
    decide("approve","",("err","handled"))
    text="QA review edited for publication"
    review(first,complete,5,text)
    assert review_row()==[key,"pending","5",str(len(text))]
    print("PASS TC37_REASON_REQUIRED_AND_REJECTED_REVIEW_MUST_BE_RESUBMITTED")
    decide("approve","",("msg","approved"))
    detail=public_detail()
    assert detail["tour"]["review_count"]==old_count+1 and text in {r["content"] for r in detail["reviews"]}
    review(first,complete,1,"QA write after approval")
    assert review_row()==[key,"approved","5",str(len(text))]
    print("PASS TC36_APPROVED_REVIEW_IS_LOCKED")
    assert first.request("/admin/reviews")[0]==403
    decide("reject","",("err","note_required"))
    decide("reject","QA reviewed removal",("msg","rejected"))
    detail=public_detail()
    assert detail["tour"]["review_count"]==old_count and text not in {r["content"] for r in detail["reviews"]}
    print("PASS TC37_APPROVAL_AND_REMOVAL_UPDATE_PUBLIC_REVIEWS")
