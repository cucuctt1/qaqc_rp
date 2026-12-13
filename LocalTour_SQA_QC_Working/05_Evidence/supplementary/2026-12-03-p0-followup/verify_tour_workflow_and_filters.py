"""Verify the tour administration lifecycle and controlled advanced filters."""

import json
import os
from pathlib import Path
import re
import subprocess
from urllib.parse import urlencode, urlsplit
from uuid import UUID, uuid4

from verify_catalog_and_booking import api


def tour_workflow(client_type, host, sql, password, forms_type):
    admin = client_type(host)
    guest = client_type(host)
    customer = client_type(host)
    admin.login("/admin/login", "/admin/tours", "qa-ui-admin@example.invalid", password)
    customer.login("/login", "/tours", "qa-ui-customer@example.invalid", password)

    ids = sql("""
        SELECT p.id,t.id,t.destination_id,u.email FROM tours t
        JOIN providers p ON p.id=t.provider_id JOIN users u ON u.id=p.user_id
        WHERE t.approval_status='approved' AND t.revision_of IS NULL
          AND p.approval_status='approved' AND u.status='active' AND t.destination_id IS NOT NULL
        ORDER BY t.id LIMIT 1;
    """).split("\t")
    provider, baseline, destination = map(lambda value:str(UUID(value)), ids[:3])
    prior = sql(f"SELECT title,description,approval_status FROM tours WHERE id='{baseline}';")

    def csrf(client, page):
        parsed = forms_type(client.get(page))
        return next(fields["_csrf"] for fields in parsed.forms.values() if fields.get("_csrf"))

    def transition(client, route, token_page, message, payload=None):
        form = dict(payload or {}, _csrf=csrf(client, token_page))
        code, loc, _ = client.request(route, form)
        parsed = urlsplit(loc)
        assert code == 303 and parsed.query == f"msg={message}", (route, code, parsed.query)
        return parsed.path

    draft = {
        "provider_id":provider,"destination_id":destination,"title":"QA Tour Workflow",
        "description":"QA initial content marker","duration_minutes":"120","max_group_size":"8",
        "language_codes":"vi","pickup_mode":"meeting_point","meeting_point":"QA Meeting",
        "verification_status":"unverified",
    }
    create = "/admin/tours/new"
    invalid = dict(draft, duration_minutes="14", _csrf=csrf(admin,create))
    assert admin.request(create, invalid)[0] == 422
    assert sql("SELECT COUNT(*) FROM tours WHERE title='QA Tour Workflow';") == "0"
    print("PASS TC07_INVALID_CREATE_REJECTED_WITH_NO_WRITE")

    tour = transition(admin, create, create, "created", draft)
    assert re.fullmatch(r"/admin/tours/[0-9a-f-]{36}", tour)
    key = str(UUID(tour.split("/")[-1]))
    public = f"/tours/{key}"
    edit = tour + "/edit"
    assert sql(f"SELECT title,description,provider_id,duration_minutes,approval_status FROM tours WHERE id='{key}';")==(
        f"QA Tour Workflow\tQA initial content marker\t{provider}\t120\tpending")
    assert sql(f"SELECT verification_status, (source_url IS NULL OR source_url=''), verified_at IS NULL FROM tours WHERE id='{key}';") == "unverified\t1\t1"
    bad = dict(draft, source_url="invalid-url",verification_status="verified",_csrf=csrf(admin,edit))
    assert admin.request(edit,bad)[0] == 422
    assert sql(f"SELECT verification_status,verified_at IS NULL FROM tours WHERE id='{key}';") == "unverified\t1"
    updated = dict(draft, description="QA updated content marker", duration_minutes="135",
                   source_url="https://example.invalid/qa-tour", verification_status="verified")
    assert transition(admin,edit,edit,"updated",updated)==tour
    assert "QA updated content marker" in admin.get(edit)
    assert sql(f"SELECT duration_minutes,verification_status,verified_at IS NOT NULL FROM tours WHERE id='{key}';")=="135\tverified\t1"
    assert sql(f"SELECT source_url,DATE(verified_at)=CURRENT_DATE FROM tours WHERE id='{key}';") == "https://example.invalid/qa-tour\t1"
    assert sql(f"SELECT title,description,approval_status FROM tours WHERE id='{baseline}';")==prior
    print("PASS TC07_CREATE_EDIT_REOPEN_AND_ISOLATE_OTHER_TOUR")
    print("PASS TC46_SOURCE_AND_VERIFICATION_DATE_RECORDED_ONLY_WHEN_VERIFIED")

    assert guest.request(public)[0]==404
    assert customer.request(tour+"/approve",{"_csrf":csrf(customer,"/bookings")})[0]==403
    assert admin.request(tour+"/reject",{"_csrf":csrf(admin,tour),"note":""})[0]==422
    assert sql(f"SELECT approval_status FROM tours WHERE id='{key}';")=="pending"
    assert transition(admin,tour+"/approve",tour,"approved")==tour
    assert "QA updated content marker" in guest.get(public)
    print("PASS TC21_ONLY_ADMIN_APPROVES_AND_PENDING_TOUR_IS_HIDDEN")

    rejected = transition(admin,create,create,"created",dict(draft,title="QA rejected initial tour"))
    rejected_id = str(UUID(rejected.split("/")[-1]))
    initial_note = "QA initial-tour rejection fixture"
    assert transition(admin,rejected+"/reject",rejected,"rejected",{"note":initial_note})==rejected
    assert sql(f"SELECT approval_status FROM tours WHERE id='{rejected_id}';")=="rejected"
    assert initial_note in admin.get(rejected) and guest.request(f"/tours/{rejected_id}")[0]==404
    print("PASS TC21_REJECTED_INITIAL_TOUR_STAYS_HIDDEN")

    provider_edit = f"/admin/providers/{provider}/edit"
    transition(admin,f"/admin/providers/{provider}/password",provider_edit,"password_set",{"password":password})
    organizer = client_type(host)
    organizer.login("/host/login","/host/tours",ids[3],password)
    host_tour = "/host/tours/"+key
    revision = transition(organizer,host_tour+"/revision",host_tour,"revision_started")
    assert re.fullmatch(r"/host/tours/[0-9a-f-]{36}",revision) and revision != host_tour
    admin_revision=revision.replace("/host/","/admin/",1)
    revision_key=str(UUID(revision.split("/")[-1]))
    proposed=dict(updated,description="QA unpublished proposal marker")
    transition(organizer,revision+"/edit",revision+"/edit","updated",proposed)
    transition(organizer,revision+"/submit",revision,"submitted")
    review=admin.get(admin_revision)
    assert "QA updated content marker" in review and "QA unpublished proposal marker" in review
    assert guest.request(f"/tours/{revision_key}")[0]==404
    assert "QA unpublished proposal marker" not in guest.get(public)
    print("PASS TC21_REVISION_COMPARISON_AND_PREAPPROVAL_VISIBILITY")

    note="QA rejection reason fixture"
    assert admin.request(admin_revision+"/reject",{"_csrf":csrf(admin,admin_revision),"note":""})[0]==422
    assert transition(admin,admin_revision+"/reject",admin_revision,"rejected",{"note":note})==admin_revision
    assert note in organizer.get(revision)
    assert "QA updated content marker" in guest.get(public)
    assert "QA unpublished proposal marker" not in guest.get(public)
    print("PASS TC21_REJECTION_REQUIRES_REASON_AND_PRESERVES_PUBLIC_TOUR")

    revised=dict(updated,title="QA renamed public tour",description="QA approved revision marker")
    transition(organizer,revision+"/edit",revision+"/edit","updated",revised)
    transition(organizer,revision+"/submit",revision,"submitted")
    assert transition(admin,admin_revision+"/approve",admin_revision,"revision_applied")==tour
    approved_page=guest.get(public)
    assert "QA approved revision marker" in approved_page and "QA renamed public tour" in approved_page
    assert "QA updated content marker" not in approved_page
    assert sql(f"SELECT title,description,approval_status FROM tours WHERE id='{baseline}';")==prior
    print("PASS TC21_APPROVED_REVISION_REPLACES_PUBLIC_CONTENT")
    assert sql(f"SELECT verification_status,source_url,verified_at IS NOT NULL FROM tours WHERE id='{key}';") == (
        "verified\thttps://example.invalid/qa-tour\t1")
    print("PASS TC46_VERIFIED_SOURCE_PERSISTS_WHEN_REVISION_IS_APPROVED")

    content=tour+"/content"
    assert transition(admin,content+"/itinerary",content,"item_saved",{
        "item_id":"","item_time":"09:10","item_description":"QA revised itinerary stop","item_sort":"1",
    })==content
    assert transition(admin,content+"/policy",content,"policy_added",{
        "policy_hours":"24","policy_percent":"70","policy_terms":"QA revised cancellation policy",
    })==content
    target=guest.get(public)
    untouched=guest.get(f"/tours/{baseline}")
    changes=("QA renamed public tour","QA revised itinerary stop","QA revised cancellation policy")
    assert all(text in target and text not in untouched for text in changes)
    assert sql(f"SELECT title,description,approval_status FROM tours WHERE id='{baseline}';")==prior
    print("PASS TC47_ADMIN_CONTENT_UPDATES_ONLY_THE_SELECTED_PUBLIC_TOUR")


def advanced_filters(guest, host, sql):
    ids = [str(UUID(v)) for v in sql("""
        SELECT t.id FROM tours t JOIN providers p ON p.id=t.provider_id
        JOIN users u ON u.id=p.user_id WHERE t.approval_status='approved' AND
           t.revision_of IS NULL AND p.approval_status='approved' AND u.status='active'
        ORDER BY t.id LIMIT 5;
    """).splitlines()]
    assert len(ids)==5
    a,b,c,d,e=ids
    dates=sql("""SET time_zone='+07:00'; SELECT CURRENT_DATE+INTERVAL 50 DAY,
       CURRENT_DATE+INTERVAL 51 DAY,CURRENT_DATE+INTERVAL 365 DAY,CURRENT_DATE+INTERVAL 366 DAY;""").split("\t")
    day,next_day,last_day,invalid_day=dates
    tag="QAFilterProbe20261203"
    assert all(re.fullmatch(r"\d{4}-\d{2}-\d{2}", v) for v in dates)
    id_list=",".join(f"'{v}'" for v in ids)
    # Five controlled alternatives. Each has one clear reason to be excluded
    # when all five conditions are active.
    options = [
        (a, day,      500000, 180, "en", "hotel_pickup"),
        (b, day,      500000, 181, "en", "hotel_pickup"),
        (c, day,           0, 180, "vi", "meeting_point"),
        (d, next_day, 500000, 180, "en", "hotel_pickup"),
        (e, day,   100000000, 241, "en", "meeting_point"),
    ]
    setup=[f"UPDATE schedules SET status='cancelled' WHERE tour_id IN ({id_list});",
           f"UPDATE tour_packages SET active=FALSE WHERE tour_id IN ({id_list});"]
    for i,(key,date,price,duration,lang,pickup) in enumerate(options):
        schedule=str(uuid4())
        setup += [
            f"UPDATE tours SET title='{tag} {i+1}',duration_minutes={duration},language_codes='{lang}',pickup_mode='{pickup}' WHERE id='{key}';",
            f"INSERT INTO schedules (id,tour_id,starts_at,ends_at,capacity,remaining,status) VALUES ('{schedule}','{key}','{date} 09:30:00','{date} 12:30:00',10,10,'open');",
            f"INSERT INTO ticket_types (id,schedule_id,name,price_vnd) VALUES (UUID(),'{schedule}','adult',{price});",
        ]
    sql("\n".join(setup))

    def results(**filters):
        payload=api(guest,"/api/tours?"+urlencode(dict(q=tag,**filters)))
        return {tour["tour_id"] for tour in payload["tours"]}

    assert results()==set(ids)
    assert results(date=day)=={a,b,c,e}
    assert results(date=next_day)=={d} and results(date=last_day)==set()
    api(guest,"/api/tours?"+urlencode({"date":invalid_day}),422)
    print("PASS TC30_DATE_FILTER_AND_365_DAY_BOUNDARY")

    assert results(price_min=0,price_max=100000000)==set(ids)
    assert results(price_min=0,price_max=0)=={c}
    assert results(price_min=100000000,price_max=100000000)=={e}
    assert results(price_min=500000,price_max=500000)=={a,b,d}
    api(guest,"/api/tours?price_min=500001&price_max=500000",422)
    api(guest,"/api/tours?price_max=100000001",422)
    print("PASS TC30_INCLUSIVE_PRICE_LIMITS_AND_INVALID_RANGE")

    assert results(duration="short")=={a,c,d} and results(duration="medium")=={b} and results(duration="long")=={e}
    assert results(language="en")=={a,b,d,e} and results(language="vi")=={c}
    assert results(hotel_pickup=1)=={a,b,d}
    print("PASS TC30_DURATION_LANGUAGE_HOTEL_PICKUP")
    filters=dict(date=day,price_min=500000,price_max=500000,duration="short",language="en",hotel_pickup=1)
    assert results(**filters)=={a}
    print("PASS TC30_ALL_FILTERS_COMBINED_RETURN_ONE_MATCH")

    node_dir = Path.home()/".cache/codex-runtimes/codex-primary-runtime/dependencies/node"
    subprocess.run(
        [str(node_dir/"bin/node.exe"),str(Path(__file__).with_name("verify_advanced_filters_browser.mjs"))],
        env=dict(os.environ,LOCALT_QA_NODE_PACKAGES=str(node_dir/"node_modules")),check=True,timeout=80,
        input=json.dumps({"host":host,"tag":tag,"ids":ids,"match":a,"date":day}).encode(),
    )
