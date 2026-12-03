"""Exercise profile, avatar, and password changes with synthetic customer data."""

import base64
import re
from secrets import token_hex
from urllib.error import HTTPError
from urllib.parse import urlsplit
from urllib.request import Request


def account_profile(client_type, host, sql, password, forms_type, app):
    primary="qa-ui-customer@example.invalid"
    secondary="qa-profile-other@example.invalid"
    org_email=sql(f"""
        SET @hash=(SELECT password_hash FROM users WHERE email='{primary}');
        SET @other=(SELECT MIN(id) FROM users WHERE role='customer' AND status='active' AND email<>'{primary}');
        SET @organizer=(SELECT p.user_id FROM tours t JOIN providers p ON p.id=t.provider_id
                       WHERE t.id='c0000000-0000-4000-8000-000000000001');
        UPDATE users SET email='{secondary}',password_hash=@hash WHERE id=@other;
        UPDATE users SET password_hash=@hash WHERE id=@organizer;
        UPDATE users SET avatar_url=NULL WHERE email='{primary}';
        SELECT email FROM users WHERE id=@organizer;
    """)
    path="/tai-khoan"
    customer, other, admin, organizer, guest=(client_type(host) for _ in range(5))
    customer.login("/login",path,primary,password)
    other.login("/login",path,secondary,password)
    admin.login("/admin/login","/admin","qa-ui-admin@example.invalid",password)
    organizer.login("/host/login","/host/tours",org_email,password)
    assert guest.request(path)[0]==303
    for client in (admin,organizer):
        assert client.request(path)[0]==403

    def token(client, endpoint, page=path):
        return forms_type(client.get(page)).forms[endpoint]["_csrf"]

    def snapshot():
        return sql(f"""SELECT name,IFNULL(phone,''),IFNULL(citizen_id,''),IFNULL(date_of_birth,''),
            IFNULL(gender,''),IFNULL(address,'') FROM users WHERE email='{primary}';""")

    endpoint=path+"/profile"
    profile={"name":"QA Profile Owner","phone":"0900000000","citizen_id":"012345678901",
             "date_of_birth":"2000-05-20","gender":"","address":"QA profile fixture"}
    token_value=token(customer,endpoint)
    before=snapshot()
    assert customer.request(endpoint,dict(profile,name="Q",citizen_id="123",_csrf=token_value))[0]==422
    assert snapshot()==before
    customer.submit(endpoint,dict(profile,_csrf=token_value),path+"?msg=profile")
    assert snapshot().split("\t")==list(profile.values())
    assert profile["citizen_id"] in customer.get(path)
    assert profile["citizen_id"] not in other.get(path)
    print("PASS TC38_PROFILE_SERVER_VALIDATION_ATOMICITY_AND_OWNER_VISIBILITY")

    png=base64.b64decode(
        "iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAIAAAAlC+aJAAAAf0lEQVR4nNXOMREAIBDAsFI1SGRGOSJ+4BoFWftcyiRO4iRO4iRO4iRO4iRO4iRO4iRO4iRO4iRO4iRO4iRO4iRO4iRO4iRO4iRO4iRO4iRO4iRO4iRO4iRO4iRO4iRO4iRO4vwdmHrqAAGiLLXSzAAAAABJRU5ErkJggg=="
    )
    avatar=path+"/avatar"

    def upload(payload, filename, content_type):
        boundary=token_hex(24)
        body=(
            f"--{boundary}\r\nContent-Disposition: form-data; name=\"_csrf\"\r\n\r\n"
            f'{token(customer, avatar)}\r\n--{boundary}\r\n'
            f'Content-Disposition: form-data; name="avatar"; filename="{filename}"\r\n'
            f"Content-Type: {content_type}\r\n\r\n"
        ).encode()+payload+f"\r\n--{boundary}--\r\n".encode()
        request=Request(host+avatar,body,{"Content-Type":f"multipart/form-data; boundary={boundary}"})
        try:
            response=customer.opener.open(request,timeout=8)
        except HTTPError as error:
            response=error
        with response:
            return response.code,urlsplit(response.headers.get("Location","")).query

    def avatar_url():
        return sql(f"SELECT IFNULL(avatar_url,'') FROM users WHERE email='{primary}';")

    assert upload(b"QA text fixture","fixture.jpg","image/jpeg")[0]==422
    assert upload(png+bytes(2*1024*1024),"large.png","image/png")[0] in (413,422)
    assert not avatar_url()
    assert upload(png,"fixture.png","image/png")== (303,"msg=avatar")
    stored=avatar_url()
    assert re.fullmatch(r"uploads/avatars/[a-f0-9]{32}\.png",stored)
    file=app/"public"/"assets"/stored
    assert file.is_file()
    delete=avatar+"/delete"
    customer.submit(delete,{"_csrf":token(customer,delete)},path+"?msg=avatar_removed")
    assert not avatar_url() and not file.exists()
    print("PASS TC38_INVALID_AVATARS_REJECTED_VALID_PNG_SAVED_AND_REMOVED")

    new_password=token_hex(20)
    change=path+"/password"
    fields={"_csrf":token(customer,change),"password":new_password,"password_confirm":new_password}
    assert customer.request(change,dict(fields,current_password="Wrong QA password"))[0]==422
    customer.submit(change,dict(fields,current_password=password),path+"?msg=password")
    login=client_type(host)
    form={"_csrf":token(login,"/login","/login"),"email":primary,"password":password,"next":path}
    assert login.request("/login",form)[0]==401
    login.login("/login",path,primary,new_password)
    assert profile["name"] in login.get(path)
    print("PASS TC38_PASSWORD_CHANGE_VERIFIES_CURRENT_AND_REJECTS_OLD_CREDENTIAL")
