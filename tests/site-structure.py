from check_policy import load_policy, violations, check_integrations
from check_visual_identity import visual_identity_errors
from pathlib import Path
from bs4 import BeautifulSoup
from urllib.parse import urlsplit,urljoin,unquote
import json,re,collections
root=Path(__file__).resolve().parent.parent;dist=root/'public';result={'html':0,'content':0,'redirects':0,'errors':[],'exceptions':[]}
policy=load_policy(dist/"_headers")
for issue in check_integrations(dist,policy):result["errors"].append(["_headers",issue])
for issue in visual_identity_errors(dist):result["errors"].append(["visual identity",issue])
for p in sorted(dist.rglob('*.html')):
 d=BeautifulSoup(p.read_text(),'html.parser');rel=str(p.relative_to(dist));result['html']+=1;m=d.find('main')
 for issue in violations(d,policy):result["errors"].append([rel,"Security policy",issue])
 ids=[x['id'] for x in d.select('[id]')];dup=[k for k,n in collections.Counter(ids).items() if n>1]
 if dup:result['errors'].append([rel,'duplicate ids',dup])
 if not d.html or not d.html.get('lang'):result['errors'].append([rel,'missing document language'])
 if not d.title:result['errors'].append([rel,'missing title'])
 if m:
  result['content']+=1
  if not d.find('h1') and rel!='contact.html':result['errors'].append([rel,'missing h1'])
  if rel=='contact.html':result['exceptions'].append([rel,'Approved minimal form layout: embedded form supplies its visible title; outer breadcrumb/headline removed by owner'])
  for img in d.find_all('img'):
   if 'alt' not in img.attrs:result['errors'].append([rel,'missing image alt',img.get('src')])
  for iframe in d.find_all('iframe'):
   if not iframe.get('title'):result['errors'].append([rel,'missing iframe title'])
  for a in m.find_all('a',href=True):
   if urlsplit(a['href']).path.lower().endswith('.pdf') and a.get('target')!='_blank':result['errors'].append([rel,'PDF does not open new tab',a['href']])
  for tag in d.find_all(attrs={'aria-controls':True})+d.find_all(attrs={'aria-labelledby':True})+d.find_all(attrs={'aria-describedby':True}):
   for attr in ['aria-controls','aria-labelledby','aria-describedby']:
    for ref in tag.get(attr,'').split():
     if ref not in ids:result['errors'].append([rel,'missing ARIA target',ref])
 else:
  result['redirects']+=1
  meta=d.find('meta',attrs={'http-equiv':re.compile('refresh',re.I)})
  if not meta:result['errors'].append([rel,'unclassified HTML'])
  else:
   target=re.split('url=',meta.get('content',''),flags=re.I)[-1].strip();u=urlsplit(urljoin('https://local.test/'+rel,target));q=dist/unquote(u.path).lstrip('/');q=q/'index.html' if u.path.endswith('/') else q
   if u.netloc=='local.test' and not q.exists():result['errors'].append([rel,'broken redirect',target])
   elif u.netloc=='local.test' and q.is_file() and 'http-equiv="refresh"' in q.read_text():result['errors'].append([rel,'redirect chain',target])
print(json.dumps(result,indent=2))
raise SystemExit(1 if result['errors'] else 0)
