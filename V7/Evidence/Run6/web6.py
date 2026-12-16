from pathlib import Path
import os,sys,subprocess as sp,time,json,csv,shutil,statistics,secrets,socket,datetime
w=Path(__file__).resolve().parent
sys.path.insert(0,str(w/'tool6py'))
sys.dont_write_bytecode=True
sup=Path('LocalTour_SQA_QC_Working/05_Evidence').resolve()
sys.path.insert(0,str(sup/'supplementary/2026-12-03-p0-followup'))
import verify_local_payout_and_vietqr as db
from selenium import webdriver
from selenium.webdriver.edge.service import Service
from selenium.webdriver.common.by import By
rc=Path(sys.argv[1]).resolve()
sha='ddfab9febb55ca86e69b226f6c878b84aad8ea83'
assert sp.check_output(['git','rev-parse','HEAD'],cwd=rc).decode().strip()==sha
assert not sp.check_output(['git','status','--porcelain','--','src'],cwd=rc) and not (rc/'src/.env').exists()
db.SQL=rc/'src/database/db_localtour.sql'
db.PORT='43319'
out=w/'results6'
out.mkdir(exist_ok=True)
base='http://127.0.0.1:45231'
php=r'C:\xampp\php\php.exe'
def run(args,db_env,password,tmp):
 with socket.socket() as probe:probe.bind(('127.0.0.1',45231))
 web=tmp/'src'
 shutil.copytree(rc/'src',web,ignore=shutil.ignore_patterns('.env*','uploads','storage'))
 (web/'storage/logs').mkdir(parents=True,exist_ok=True)
 env=dict(os.environ,APP_ENV='local',APP_DEBUG='false',DB_HOST='127.0.0.1',DB_PORT=db.PORT,DB_DATABASE='db_localtour',DB_USERNAME='root',DB_PASSWORD=password)
 with (tmp/'server.log').open('wb') as stream:
  server=sp.Popen([php,'-S','127.0.0.1:45231','-t','public','public/router.php'],cwd=web,stdout=stream,stderr=stream,env=env)
  try:
   time.sleep(1)
   assert server.poll() is None
   if 'quick' not in sys.argv:
    coll=next((sup/'training/round_01/postman').glob('*.json'))
    newman=w/'tool6/node_modules/newman/bin/newman.js'
    code=sp.run(['node',str(newman),'run',str(coll),'--env-var','base_url='+base,'--color','off','--disable-unicode','--reporters','cli,json','--reporter-json-export',str(tmp/'post.json')],stdout=(out/'postman.log').open('wb'),timeout=80)
    result=json.loads((tmp/'post.json').read_text())['run']
    summary=dict(stats=result['stats'],tests=[dict(name=a['item']['name'],code=a['response']['code'],ms=a['response']['responseTime'],checks=[(c['assertion'],'error' not in c) for c in a['assertions']]) for a in result['executions']])
    (out/'postman.json').write_text(json.dumps(summary,ensure_ascii=False,indent=2),'utf8')
    print('Newman',code.returncode,summary['stats']['assertions'])
    plan=next((sup/'supplementary/2026-12-03-v14-closure').glob('*.jmx')).read_text('utf8')
    assert '127.0.0.1' in plan and '>8088<' in plan
    (out/'load.jmx').write_text(plan.replace('>8088<','>45231<'),'utf8')
    jtl=tmp/'raw.jtl'
    jm=w/'apache-jmeter-5.6.3/bin/jmeter.bat'
    proc=sp.run([str(jm),'-n','-t',str(out/'load.jmx'),'-l',str(jtl),'-j',str(tmp/'jmeter.log')],env=dict(os.environ,JAVA_HOME=r'C:\Program Files\Java\jdk-25'),cwd=tmp,stdout=sp.PIPE,stderr=sp.STDOUT,timeout=140)
    print('JMeter',proc.returncode,proc.stdout.decode(errors='replace')[-330:])
    if jtl.exists():
     shutil.copyfile(jtl,out/'load.jtl')
     rows=list(csv.DictReader(jtl.open()))
     rt=sorted(int(r['elapsed']) for r in rows)
     sec=(max(int(r['timeStamp'])+int(r['elapsed']) for r in rows)-min(int(r['timeStamp']) for r in rows))/1000
     m=dict(samples=len(rt),errors=sum(r['success']!='true' or r['responseCode']!='200' for r in rows),mean=statistics.mean(rt),p95=rt[474],max=max(rt),seconds=sec,rps=len(rt)/sec)
     print(m)
     (out/'load.json').write_text(json.dumps(m,indent=2),'utf8')
   pw=secrets.token_hex(12)+'aA1!'
   ph=sp.check_output([php,'-r','echo password_hash(trim(fgets(STDIN)), PASSWORD_DEFAULT);'],input=pw.encode()).decode()
   sql=''.join(f"INSERT INTO users(id,email,name,role,status,password_hash) VALUES(UUID(),'{role}@example.invalid','QA Test','{role}','active','{ph}');" for role in ['customer','admin'])
   sp.run(args+['db_localtour'],env=db_env,input=sql.encode(),check=True)
   smoke(pw)
  finally:
   server.terminate();server.wait()
def smoke(pw):
 opts=webdriver.EdgeOptions()
 for opt in ['--headless=new','--disable-gpu','--window-size=1366,768']:opts.add_argument(opt)
 opts.page_load_strategy='eager'
 d=webdriver.Edge(service=Service(str(w/'msedgedriver.exe')),options=opts)
 print('Edge',d.capabilities['browserVersion'])
 results=[]
 body=lambda:d.find_element(By.TAG_NAME,'body').text
 def visit(path):
  d.get(base+path)
  text=body()
  assert text and not any(x in text for x in ['Fatal error','Parse error','Uncaught','500 Internal'])
  return text
 def test(id,desc,fn):
  try:
   ok=fn()
   if not ok:raise ValueError('Expectation not met')
   status='PASS'
  except Exception as ex:
   status='FAIL'
   print(id,type(ex).__name__,d.current_url.split('?')[0],body()[:95])
  results.append([id,desc,status])
  print(status,id,desc)
 def login(role):
  visit('/admin/login' if role=='admin' else '/login?next=/tours/'+tour)
  d.find_element(By.NAME,'email').send_keys(role+'@example.invalid')
  d.find_element(By.NAME,'password').send_keys(pw)
  d.find_element(By.CSS_SELECTOR,'form[action$="/login"] button[type=submit]').click()
  time.sleep(.35)
  return ('/admin' in d.current_url and 'login' not in d.current_url) if role=='admin' else tour in d.current_url
 def social(act,field):
  visit('/tours/'+tour)
  for value in [1,0]:
   r=d.execute_async_script("""let [path,field,value,done]=arguments;let csrf=document.querySelector('input[name="_csrf"]').value;fetch(path,{method:'POST',headers:{Accept:'application/json'},body:new URLSearchParams({_csrf:csrf,[field]:value})}).then(r=>r.json()).then(done).catch(()=>done({}));""",'/api/tours/'+tour+'/'+act,field,value)
   if not r.get('success') or bool(r['data'][field])!=bool(value):return False
   if act=='save' and value==1:
    visit('/tour-da-luu')
    assert tour in d.page_source
  return True
 tour='c0000000-0000-4000-8000-000000000001'
 try:
  test('SEL-01','Home renders',lambda:visit('/'))
  test('SEL-02','Catalog title',lambda:visit('/tours') and d.title)
  test('SEL-03','Login password field',lambda:visit('/login') and d.find_elements(By.NAME,'password'))
  test('SEL-04','Guest admin redirects to login',lambda:visit('/admin') and 'login' in d.current_url)
  test('UAT-02','Detail itinerary and departure',lambda:'Lịch trình' in visit('/tours/'+tour) and 'Lịch khởi hành' in body())
  test('UAT-39','Host login has no self registration link',lambda:visit('/host/login') and d.find_elements(By.NAME,'password') and not d.find_elements(By.CSS_SELECTOR,'form a[href$="/register"]'))
  test('UAT-64','Help and terms pages',lambda:'Trợ giúp' in visit('/tro-giup') and 'Điều khoản' in visit('/dieu-khoan'))
  test('UAT-08','Login and return to selected tour',lambda:login('customer'))
  test('UAT-63','Address limit and associated label',lambda:visit('/tai-khoan') and d.execute_script("let a=document.querySelector('[name=address]');return a.maxLength===255 && a.labels.length===1"))
  test('UAT-12','Order list for new customer',lambda:'Đơn' in visit('/bookings') and '/bookings' in d.current_url)
  test('UAT-56','Like then unlike',lambda:social('like','liked'))
  test('UAT-57','Save, find in list, remove',lambda:social('save','saved'))
  d.delete_all_cookies()
  test('ADM','Admin login with disposable fixture',lambda:login('admin'))
  for n,path,word in [(31,'providers','đơn vị'),(34,'tours','tour'),(35,'','tài khoản'),(36,'bookings','đơn'),(37,'revenue','doanh thu'),(38,'providers/new','mật khẩu'),(60,'comments','bình luận'),(62,'reviews','đánh giá')]:
   test('UAT-%02d'%n,'Admin view only /admin/'+path,lambda:word in visit('/admin'+('/'+path if path else '')).lower() and '/login' not in d.current_url)
 finally:
  d.quit()
  (out/'selenium.json').write_text(json.dumps(results,ensure_ascii=False,indent=2),'utf8')
print('RC-2',sha,datetime.datetime.now().astimezone().isoformat())
db.main(run)
