from pathlib import Path
from concurrent.futures import ThreadPoolExecutor,as_completed
from urllib.parse import quote
import subprocess,hashlib,json,time
root=Path(__file__).resolve().parent.parent/'public'
origin='https://dvsc-website.admin-dvsafe.workers.dev'
files=[p for p in root.rglob('*') if p.is_file() and not p.name.startswith(('.', '_'))]
def check(p):
 name=p.relative_to(root).as_posix()
 for attempt in range(2):
  r=subprocess.run(['curl','-fsSL','--max-time','40',origin+'/'+quote(name,safe='/')],capture_output=True)
  if r.returncode==0 and hashlib.sha256(r.stdout).digest()==hashlib.sha256(p.read_bytes()).digest():return None
  time.sleep(1)
 return {'path':name,'returncode':r.returncode,'bytes':len(r.stdout),'expected':p.stat().st_size}
fail=[]
with ThreadPoolExecutor(max_workers=32) as pool:
 for i,f in enumerate(as_completed(pool.submit(check,p) for p in files),1):
  x=f.result()
  if x:fail.append(x)
  if i%400==0:print('Checked',i,'/',len(files),flush=True)
report={'checked':len(files),'failures':fail}
import os
if os.environ.get('GITHUB_STEP_SUMMARY'):
 Path(os.environ['GITHUB_STEP_SUMMARY']).write_text('```json\n'+json.dumps(report,indent=2)+'\n```')
print(json.dumps(report),flush=True)
raise SystemExit(1 if fail else 0)
