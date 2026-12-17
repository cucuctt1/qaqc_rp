"""Run from qaqc_rp with a clean RC-2 checkout as first argument. Windows XAMPP."""
import subprocess as sp,os,sys,re,shutil,hashlib
from pathlib import Path
from datetime import datetime
sys.dont_write_bytecode=True
base=Path(__file__).resolve().parent
rc=Path(sys.argv[1]).resolve()
sha='ddfab9febb55ca86e69b226f6c878b84aad8ea83'
assert sp.check_output(['git','rev-parse','HEAD'],cwd=rc).decode().strip()==sha
assert not sp.check_output(['git','status','--porcelain','--','src'],cwd=rc) and not (rc/'src/.env').exists()
sys.path.insert(0,str(Path('LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-03-p0-followup').resolve()))
import verify_local_payout_and_vietqr as db
db.SQL=rc/'src/database/db_localtour.sql'
db.PORT='43319'
php=r'C:\xampp\php\php.exe'
print('RC-2',sha,datetime.now().astimezone().isoformat(),flush=True)
sp.run([php,str(base/'unit4.php')],cwd=rc,check=True)
sp.run([php,str(base/'ui5.php')],cwd=rc,check=True)
src=rc/'src'
files=list(src.rglob('*.php'))
app=list((src/'app').rglob('*.php'))
def read(p):return p.read_text('utf8',errors='replace')
def show(case,ok,desc):print('PASS' if ok else 'REVIEW',case,desc,flush=True)
assert 'protected function query(string $key)' in read(src/'core/Controller.php')
hits=sum(bool(re.search(r'(?<!\$this)->(?:query|prepare|exec)\s*\(',read(p))) for p in app)
show('TC-065',not hits,f'app PHP files={len(app)}, query/prepare/exec files excluding Controller input helper={hits}')
routes=re.findall(r"\$router->post\('([^']+)',\s*\[([\\\w]+)::class,\s*'(\w+)'",read(src/'routes/web.php'))
controllers={p.stem:read(p) for p in (src/'app/controllers').rglob('*.php')}
def findguard(cl,fn,seen):
 if (cl,fn) in seen:return False
 seen=seen|{(cl,fn)}
 code=controllers.get(cl,'')
 body=re.search(r'function\s+'+fn+r'\s*\(.*?\n    \}',code,re.S)
 if not body:
  parent=re.search(r'extends (\w+)',code)
  return parent and findguard(parent[1],fn,seen)
 if re.search(r'(?:verifyCsrf|csrfValid)\s*\(',body[0]):return True
 return any(findguard(cl,c,seen) for c in re.findall(r'\$this->(\w+)\(',body[0]))
pending=[]
for path,cl,fn in routes:
 if path=='/payments/momo/ipn':continue
 if not findguard(cl.split('\\')[-1],fn,set()):pending.append((cl,fn))
show('TC-066',len(routes)==79 and not pending,f'POST routes={len(routes)}, 1 external IPN excluded. Methods requiring manual review: {pending}')
sql=read(db.SQL)
counts=[]
for kind in ['TABLE','PROCEDURE']:
 names=set()
 for act,name in re.findall(r'^(CREATE|DROP) '+kind+r' (?:IF (?:NOT )?EXISTS )?(\w+)',sql,re.M|re.I):
  (names.add if act=='CREATE' else names.discard)(name)
 counts.append(len(names))
show('TC-067',counts==[40,184],f'SQL tables/procedures={counts}')
literals=sum(bool(re.search(r"""['"](?:db_password|vnpay_hash_secret|client_secret|api_key)['"]\s*=>\s*['"][^'"]+['"]""",read(p),re.I)) for p in files)
show('TC-068',not literals,f'{len(files)} PHP files, nonempty literal configuration values (4 key patterns)={literals}. Limited static check.')
print('PHP syntax checks:',sum(sp.run([php,'-l',str(p)],stdout=sp.DEVNULL).returncode==0 for p in files),'/',len(files),flush=True)
def checks(args,db_env,password,tmp):
 schema=db.SQL.read_bytes()
 for before,after in [(b'CREATE DATABASE IF NOT EXISTS db_localtour ',b'CREATE DATABASE IF NOT EXISTS db_localtour_qa '),(b'USE db_localtour;',b'USE db_localtour_qa;')]:
  assert schema.count(before)==1
  schema=schema.replace(before,after,1)
 sp.run(args,env=db_env,input=schema,check=True,timeout=90,stdout=sp.DEVNULL)
 work=tmp/'qa'
 shutil.copytree(src,work/'src',ignore=shutil.ignore_patterns('.env*','uploads','storage'))
 (work/'tests/automated').mkdir(parents=True)
 runner=Path('LocalTour_Project/tests/automated/run.php')
 shutil.copyfile(runner,work/'tests/automated/run.php')
 actual_count=sp.check_output(args+["-e","SELECT COUNT(*) FROM information_schema.routines WHERE routine_schema='db_localtour_qa' AND routine_type='PROCEDURE'"],env=db_env).decode().strip()
 print("Installed procedures:",actual_count)
 assert actual_count=="184"
 print('External QA runner SHA256',hashlib.sha256(runner.read_bytes()).hexdigest(),flush=True)
 env=dict(os.environ,APP_ENV='local',APP_DEBUG='false',DB_HOST='127.0.0.1',DB_PORT=db.PORT,DB_DATABASE='db_localtour_qa',DB_USERNAME='root',DB_PASSWORD=password)
 sp.run([php,'tests/automated/run.php','--db'],cwd=work,env=env,check=True)
 sp.run([php,'-r',"""require 'src/core/bootstrap.php'; $conn=Core\\Database::connection(); $tz=$conn->query('SELECT @@session.time_zone')->fetchColumn(); $php=date_default_timezone_get(); echo "PDO $tz PHP $php\\n"; if ($tz!=='+07:00'||$php!=='Asia/Ho_Chi_Minh')exit(1); $rows=(new App\\Models\\TourListModel())->search('',null,null,App\\Models\\TourListModel::DEFAULT_SORT);$n=count($rows);$ids=count(array_unique(array_column($rows,'tour_id')));echo "TC-069 catalog $n rows, $ids unique IDs\\n";if($n!==29||$ids!==29)exit(2);"""],cwd=work,env=env,check=True)
 print('PASS TC-069 schema and seeded catalog. PASS DEF-16 PHP/PDO timezone',flush=True)
 fixture="""
SET time_zone='+07:00';
SET @now=UNIX_TIMESTAMP('2026-12-17 10:00:00');
SET timestamp=@now;
SET @cust=(SELECT MIN(id) FROM users WHERE role='customer' AND status='active');
SET @tour=(SELECT MIN(id) FROM tours WHERE provider_id IS NOT NULL);
SET @s=UUID(), @b=UUID(), @t=UUID();
INSERT INTO schedules(id,tour_id,starts_at,ends_at,capacity,remaining,status) VALUES(@s,@tour,NOW()+INTERVAL 5 DAY,NOW()+INTERVAL 6 DAY,10,5,'open');
INSERT INTO ticket_types(id,schedule_id,name,price_vnd) VALUES(@t,@s,'QA',50000);
INSERT INTO bookings(id,user_id,schedule_id,code,contact_name,contact_email,contact_phone,status,total_vnd,policy_version,hold_expires_at,commission_rate) VALUES(@b,@cust,@s,'QA13EXPIRE','QA','qa@example.invalid','0900000000','awaiting_payment',100000,1,NOW()+INTERVAL 30 MINUTE,10);
INSERT INTO booking_lines VALUES(UUID(),@b,@t,2,50000,100000);
"""
 fixture+=fixture[fixture.index("SET @s="):].replace("@s","@other").replace("@b","@pending").replace("@t,","@ticket,").replace("@t=","@ticket=").replace("QA13EXPIRE","QA13PEND")
 fixture+="INSERT INTO payments(id,booking_id,method,amount_vnd,status) VALUES(UUID(),@pending,'vietqr',100000,'awaiting_reconciliation');"
 for sec in (1799,1800,1801,1802):
  fixture+=f"""SET timestamp={sec}+@now;
CALL LTP_sp_booking_expire_holds();
SELECT 'QA13',{sec},b.status,s.remaining FROM bookings b JOIN schedules s ON s.id=b.schedule_id WHERE b.id=@b;
"""
 fixture+="SELECT 'PENDING13',b.status,s.remaining FROM bookings b JOIN schedules s ON s.id=b.schedule_id WHERE b.id=@pending;"
 result=sp.check_output(args+['db_localtour_qa'],input=fixture.encode(),env=db_env,timeout=30).decode()
 actual=[s.split() for s in result.splitlines() if s.startswith('QA13')]
 print('TC-13 simulated hold: 2 seats, 30 min. seconds/status/remaining',actual,flush=True)
 assert actual==[['QA13','1799','awaiting_payment','5'],['QA13','1800','cancelled','7'],['QA13','1801','cancelled','7'],['QA13','1802','cancelled','7']]
 assert ['PENDING13','awaiting_payment','5'] in [s.split() for s in result.splitlines()]
 print('PASS TC-13 awaiting_reconciliation protected, awaiting_payment, 5 seats remain')
 print('PASS TC-13 expiry and idempotent seat return (synthetic booking)',flush=True)
db.main(checks)

