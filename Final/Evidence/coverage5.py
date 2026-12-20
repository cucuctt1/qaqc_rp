from pathlib import Path
import json,sys,subprocess as sp,xml.etree.ElementTree as ET,tempfile
w=Path(__file__).parent
rc=Path(sys.argv[1]).resolve()
assert sp.check_output(['git','rev-parse','HEAD'],cwd=rc).decode().strip()=='ddfab9febb55ca86e69b226f6c878b84aad8ea83'
hits={}
with tempfile.TemporaryDirectory() as tmp:
 for k in ['ui5','unit5']:
  p=Path(tmp)/(k+'.json')
  sp.run([r'C:\xampp\php\phpdbg.exe','-qrr',str(w/'cover5.php'),str(w/(k+'.php')),str(p)],cwd=rc,check=True)
  taken,lines=json.loads(p.read_text())
  for f,ns in lines.items():
   if not Path(f).is_relative_to(rc/'src') or not ns:continue
   path=Path(f).relative_to(rc/'src').as_posix()
   dest=hits.setdefault(path,{})
   for n in ns:dest[n]=dest.get(n,0)+taken.get(f,{}).get(n,0)
root=ET.Element('coverage',version='1')
assert all(hits['core/Auth.php'][str(i)]>0 for i in [29,30])
for path,d in sorted(hits.items()):
 file=ET.SubElement(root,'file',path=path)
 for n,count in sorted(d.items(),key=lambda x:int(x[0])):
  ET.SubElement(file,'lineToCover',lineNumber=n,covered='true' if count else 'false')
ET.ElementTree(root).write(w/'coverage.xml',encoding='utf-8')
(w/'opcounts.json').write_text(json.dumps(hits,indent=2))
print('Auth.php 29/30 ops',hits['core/Auth.php']['29'],hits['core/Auth.php']['30'])
