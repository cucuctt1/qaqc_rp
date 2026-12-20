import tempfile,subprocess as sp,time,sys,os
from pathlib import Path
src=Path(sys.argv[1]).resolve()/'src'
edge=r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'
with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as tmp:
 p=Path(tmp)
 (p/'index.php').write_text("""<?php
require getenv('SRC_QA').'/core/bootstrap.php';
Core\\Auth::start();
if(!isset($_GET['check'])){
 $_SESSION['test']=true;
 header('Location: /?check=1');
 exit;
}
echo isset($_SESSION['test'])?'SESSION_OK':'SESSION_LOST';
session_destroy();
""")
 server=sp.Popen([r'C:\xampp\php\php.exe','-S','127.0.0.1:45231','-t',tmp],env=dict(os.environ,SRC_QA=str(src)),stdout=sp.DEVNULL,stderr=sp.DEVNULL)
 try:
  time.sleep(1)
  assert server.poll() is None
  for i,host in enumerate(['localhost','127.0.0.1']):
   profile=p.parent/(p.name+'edge'+str(i))
   result=sp.run([edge,'--headless','--no-first-run','--disable-gpu','--user-data-dir='+str(profile),'--dump-dom','http://'+host+':45231/'],capture_output=True,timeout=25)
   print(host,'PASS' if b'SESSION_OK' in result.stdout else 'FAIL','Edge HTTP redirect session continuity',flush=True)
   assert b'SESSION_OK' in result.stdout
 finally:
  server.terminate();server.wait()
