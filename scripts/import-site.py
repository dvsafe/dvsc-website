"""One-time migration. Download only inventoried public files; reject changed bytes."""
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor, as_completed
from urllib.parse import quote
import hashlib,json,subprocess,time,shutil,gzip
root=Path(__file__).resolve().parent.parent
spec=json.loads((root/'scripts/import-manifest.json').read_text())
html=json.loads(gzip.decompress((root/'scripts/import-html.json.gz').read_bytes()))
stage=root/'.import-staging'
stage.mkdir(exist_ok=True)
def download(item):
 name,record=item
 p=stage/name;p.parent.mkdir(parents=True,exist_ok=True)
 if name in html:p.write_text(html[name])
 elif 'text' in record:p.write_text(record['text'])
 else:
  url=spec['origin']+'/'+quote(name,safe='/')
  for attempt in range(3):
   run=subprocess.run(['curl','-fsSL','--max-time','90','--retry','2',url,'-o',str(p)],capture_output=True)
   if run.returncode==0 and hashlib.sha256(p.read_bytes()).hexdigest()==record['sha256']:break
   time.sleep(2)
  else:raise RuntimeError('Download/hash verification failed: '+name)
 if hashlib.sha256(p.read_bytes()).hexdigest()!=record['sha256']:raise RuntimeError('Hash mismatch: '+name)
 return name
errors=[]
with ThreadPoolExecutor(max_workers=12) as pool:
 futures=[pool.submit(download,item) for item in spec['files'].items()]
 for n,f in enumerate(as_completed(futures),1):
  try:f.result()
  except Exception as e:errors.append(str(e))
  if n%200==0:print(f'Verified {n}/{len(futures)} files',flush=True)
if errors:
 (root/'import-errors.json').write_text(json.dumps(errors,indent=2))
 raise SystemExit('\n'.join(errors))
# The approved export uses the homepage at / and retains the CPSC article URL.
(stage/'index.html').write_bytes((stage/'home.html').read_bytes())
h=stage/'shared/header.js';h.write_text(h.read_text().split('/* Integrated DVSC routes for legacy preview pages. */')[0])
(stage/'.htaccess').unlink(missing_ok=True)
headers=stage/'_headers'
headers.write_text(headers.read_text()+'\n/locator/listings.csv\n  Cache-Control: no-cache, max-age=0, must-revalidate\n')
# Replace only the deployment directory after the entire source verifies.
public=root/'public'
if public.exists():shutil.rmtree(public)
stage.rename(public)
(root/'index.html').unlink(missing_ok=True)
print('Migration verified and staged:',len(spec['files']),'source files')
