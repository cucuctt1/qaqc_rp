import sys,subprocess as sp,tempfile,os,datetime,concurrent.futures,shutil
from pathlib import Path
w=Path(__file__).parent.resolve()
rc=Path(sys.argv[1]).resolve()
sha='ddfab9febb55ca86e69b226f6c878b84aad8ea83'
assert sp.check_output(['git','rev-parse','HEAD'],cwd=rc).decode().strip()==sha
assert not sp.check_output(['git','status','--porcelain','--','src'],cwd=rc) and not (rc/'src/.env').exists()
scripts=Path('LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-03-p0-followup').resolve()
out=w/'results6/modules'
out.mkdir(parents=True,exist_ok=True)
def run(pair):
 n,k=pair
 with tempfile.TemporaryDirectory() as tmp:
  temp=Path(tmp)
  for m in scripts.glob('*.mjs'):shutil.copyfile(m,temp/m.name)
  for p in [*scripts.glob('*.py'),next(scripts.parent.rglob('verify_vnpay_callbacks.py'))]:
   s=p.read_text('utf8').replace('"LocalTour_Project/src"',repr(str(rc/'src'))).replace('Path("LocalTour_Project/src/database/db_localtour.sql")',repr_path).replace('PORT = "3309"',f'PORT = "{43461+n}"')
   # Match the browser's localhost cookie policy only for our disposable loopback origin.
   s=s.replace('HTTPCookieProcessor(CookieJar())','HTTPCookieProcessor(CookieJar(policy=__import__("http.cookiejar",fromlist=["DefaultCookiePolicy"]).DefaultCookiePolicy(secure_protocols=("https","http") if host.startswith("http://127.0.0.1:") else ("https",))))')
   if p.name=='verify_catalog_and_booking.py':
    s=s.replace('    before = remaining(sid)\n    stale =',"""    sql(f"UPDATE schedules SET remaining=3 WHERE id='{sid}'; INSERT INTO users(id,name,email,password_hash,role,status) SELECT UUID(),'QA two','two@example.invalid',password_hash,'customer','active' FROM users WHERE email='{EMAIL}';")
    other_user=client_type(host)
    other_user.login('/login','/tours','two@example.invalid',password)
    second=forms_type(other_user.get(book_path)).forms['/api/bookings']
    next_fields=dict(fields,_csrf=second['_csrf'],request_token=second['request_token'],contact_email='two@example.invalid')
    before = remaining(sid)
    stale =""").replace('    held(code,2,sid,before,None)',"""    held(code,2,sid,before,None)
    refused=api(other_user,'/api/bookings',409,next_fields)
    assert refused['reason']=='no_seats' and remaining(sid)==1
    print('PASS TC08_TWO_SESSIONS_THREE_SEATS_FIRST_HOLDS_TWO_SECOND_TWO_REJECTED_409_ONE_LEFT')""")
   (temp/p.name).write_text(s,'utf8')
  args=[sys.executable,'-u','verify_http_payout_and_vietqr.py']+(['--'+k] if k!='payout' else [])
  if k=='payment':args=[sys.executable,'-u','verify_vnpay_callbacks.py']
  result=sp.run(args,cwd=tmp,capture_output=True,timeout=150,env=dict(os.environ,PYTHONUTF8='1',PYTHONIOENCODING='utf-8'))
  log=result.stdout.decode(errors='replace')+result.stderr.decode(errors='replace')
  (out/(k+'.log')).write_text(sha+' '+datetime.datetime.now().astimezone().isoformat()+'\n'+log,'utf8')
  print(k,result.returncode,log.splitlines()[-1][:110],flush=True)
repr_path='Path('+repr(str(rc/'src/database/db_localtour.sql'))+')'
if __name__=='__main__':
 with concurrent.futures.ThreadPoolExecutor(max_workers=3) as pool:
  list(pool.map(run,enumerate(sys.argv[2:] or ['catalog-booking','booking-change','social-moderation','account-profile','dashboard-totals','admin-compare','tour-workflow','payout','payment'])))
