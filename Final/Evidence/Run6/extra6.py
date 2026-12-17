from pathlib import Path
import sys,subprocess as sp,secrets,datetime
sys.dont_write_bytecode=True
sys.path.insert(0,str(Path('LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-03-p0-followup').resolve()))
import verify_local_payout_and_vietqr as db
rc=Path(sys.argv[1]).resolve()
sha='ddfab9febb55ca86e69b226f6c878b84aad8ea83'
assert sp.check_output(['git','rev-parse','HEAD'],cwd=rc).decode().strip()==sha and not sp.check_output(['git','status','--porcelain','--','src'],cwd=rc)
db.SQL=rc/'src/database/db_localtour.sql'
db.PORT='43485'
print(sha,datetime.datetime.now().astimezone().isoformat())
def checks(args,env,pw,tmp):
 def sql(s):
  return sp.check_output(args+['db_localtour'],input=("SET time_zone='+07:00';SET @a=(SELECT MIN(id) FROM users WHERE role='admin' AND status='active'),@c=(SELECT MIN(id) FROM users WHERE role='customer' AND status='active'),@t='c0000000-0000-4000-8000-000000000001';"+s).encode(),env=env).decode().strip().splitlines()
 def check(id,actual,expected,desc):
  print('PASS' if actual==expected else 'FAIL',id,desc,actual,flush=True)
  assert actual==expected
 for minutes,expect in [(45,'0'),(60,'0'),(65,'1')]:
  row=sql(f"""SET @s=UUID();INSERT INTO schedules(id,tour_id,starts_at,ends_at,capacity,remaining,status) VALUES(@s,@t,NOW()+INTERVAL {minutes} MINUTE,NOW()+INTERVAL 6 HOUR,10,8,'open');
  INSERT INTO ticket_types(id,schedule_id,name,price_vnd) VALUES(UUID(),@s,'QA',50000);CALL NMT_sp_schedule_availability(@s);""")
  check(49,row[-1].split('\t')[-1],expect,'bookable minutes='+str(minutes))
 create=sql("CALL NMT_sp_admin_provider_create(@a,'QA Local','0900000000','rc6@example.invalid','approved');")
 check(31,create[0].split()[0],'ok','create')
 h=sp.check_output([r'C:\xampp\php\php.exe','-r','echo password_hash(trim(fgets(STDIN)), PASSWORD_DEFAULT);'],input=secrets.token_hex(16).encode()).decode()
 get="SET @p=(SELECT p.id FROM users u JOIN providers p ON p.user_id=u.id WHERE u.email='rc6@example.invalid');"
 check(38,sql(get+f"CALL NTK_sp_admin_provider_set_password(@a,@p,'{h}');SELECT COUNT(*) FROM users WHERE email='rc6@example.invalid' AND role='provider' AND password_hash IS NOT NULL;"),['ok','1'],'provision provider account')
 check(31,sql(get+"CALL NMT_sp_admin_provider_delete(@a,@p);")[0].split()[0],'deleted','delete unused provider')
 for n,status in [(16,'confirmed'),(15,'awaiting_payment')]:
  code='LT9960'+str(n)
  init=f"""SET @s=UUID(),@b=UUID(),@ticket=UUID(),@r=UUID();
  INSERT INTO schedules(id,tour_id,starts_at,ends_at,capacity,remaining,status) VALUES(@s,@t,NOW()+INTERVAL 5 DAY,NOW()+INTERVAL 6 DAY,10,8,'open');
  INSERT INTO ticket_types(id,schedule_id,name,price_vnd) VALUES(@ticket,@s,'QA',50000);
  INSERT INTO bookings(id,user_id,schedule_id,code,contact_name,contact_email,contact_phone,status,total_vnd,policy_version,hold_expires_at,commission_rate) VALUES(@b,@c,@s,'{code}','QA','qa@example.invalid','0900000000','{status}',100000,1,NOW()+INTERVAL 30 MINUTE,10);
  INSERT INTO booking_lines VALUES(UUID(),@b,@ticket,2,50000,100000);"""
  sql(init)
  ref=f"SELECT id,schedule_id INTO @b,@s FROM bookings WHERE code='{code}';"
  if n==16:
   check(34,sql('CALL NMT_sp_admin_tour_delete(@a,@t);')[0].split()[0],'has_bookings','block deletion with live order')
   decision=sql(ref+"""SET @r=UUID();
   INSERT INTO payments(id,booking_id,method,amount_vnd,status,paid_at) VALUES(UUID(),@b,'vietqr',100000,'paid',NOW());
   INSERT INTO booking_change_requests(id,booking_id,user_id,type,reason,booking_status) VALUES(@r,@b,@c,'cancel','QA','confirmed');
   CALL LTP_sp_admin_change_request_decide(@a,@r,'rejected','',NULL);
   CALL LTP_sp_admin_change_request_decide(@a,@r,'rejected','QA reason',NULL);
   SELECT r.status,b.status FROM booking_change_requests r JOIN bookings b ON b.id=r.booking_id WHERE r.id=@r;""")
   check(29,[decision[0].split()[0],decision[1].split()[0],decision[2]],['invalid','ok','rejected\tconfirmed'],'reject requires note and leaves order unchanged')
  result=sql(ref+"""CALL NTK_sp_admin_booking_set_status(@b,'cancelled',@a,'',NULL);
  CALL NTK_sp_admin_booking_set_status(@b,'cancelled',@a,'QA reason',NULL);
  SELECT status FROM bookings WHERE id=@b; SELECT remaining FROM schedules WHERE id=@s;""")
  check(n,[result[0].split()[0],result[1].split()[0],*result[2:]],['note_required','ok','cancelled','10'],'cancel requires note, releases two seats')
db.main(checks)
