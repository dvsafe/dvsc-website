"""Validate local HTML/CSS references, fragments, search targets and JS syntax."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urljoin,urlsplit,unquote
import argparse,json,re,subprocess
p=argparse.ArgumentParser();p.add_argument('root',type=Path);p.add_argument('--report',type=Path,required=True);a=p.parse_args();root=a.root.resolve()
class Page(HTMLParser):
 def __init__(self):super().__init__();self.refs=[];self.ids=set();self.base=None;self.inline=[];self.script=None;self.footer=0
 def handle_starttag(self,tag,attrs):
  d=dict(attrs)
  if d.get('id'):self.ids.add(d['id'])
  if tag=='base':self.base=d.get('href')
  if tag=='footer':self.footer+=1
  for attr in ('href','src','action','poster','data-src'):
   if d.get(attr) and tag!='base':self.refs.append((tag,attr,d[attr]))
  if d.get('srcset'):
   self.refs +=[(tag,'srcset',x.strip().split()[0]) for x in d['srcset'].split(',') if x.strip()]
  if tag=='script' and 'src' not in d and d.get('type','') not in ['application/ld+json','application/json']:self.script=''
 def handle_data(self,t):
  if self.script is not None:self.script+=t
 def handle_endtag(self,tag):
  if tag=='script' and self.script is not None:self.inline.append(self.script);self.script=None
pages={};missing=[];fragments=[];checked=0;temporary=[];js_errors=[]
for f in root.rglob('*.html'):
 x=Page();x.feed(f.read_text());pages[f]=x
def resolve(url,base):
 u=urlsplit(urljoin(base,url));path=unquote(u.path);f=root/path.lstrip('/')
 candidates=[f/'index.html'] if path.endswith('/') else [f,Path(str(f)+'.html'),f/'index.html']
 return u,next((x for x in candidates if x.is_file()),None)
def check(url,base,source,attr):
 global checked
 if url.startswith(('data:','mailto:','tel:','javascript:')):return
 u=urlsplit(urljoin(base,url))
 if 'chatgpt.site' in u.netloc:temporary.append([source,attr,url]);return
 if u.netloc!='local.test':return
 if '${' in url:return
 checked+=1;u,f=resolve(url,base)
 if f is None:missing.append([source,attr,url]);return
 if u.fragment and f in pages and unquote(u.fragment) not in pages[f].ids:
  fragments.append([source,attr,url])
for f,x in pages.items():
 rel=f.relative_to(root).as_posix();base='https://local.test/'+rel
 if x.base:base=urljoin(base,x.base)
 for tag,attr,url in x.refs:check(url,base,rel,attr)
 for i,js in enumerate(x.inline):
  if not js.strip():continue
  z=subprocess.run(['node','--check','-'],input=js,text=True,capture_output=True)
  if z.returncode:js_errors.append([rel+' inline '+str(i),z.stderr[:500]])
for f in root.rglob('*.css'):
 for url in re.findall(r'url\(\s*[\'"]?([^\)\'"\s]+)',f.read_text()):check(url,'https://local.test/'+f.relative_to(root).as_posix(),str(f.relative_to(root)),'css-url')
for f in root.rglob('*.js'):
 z=subprocess.run(['node','--check',str(f)],text=True,capture_output=True)
 if z.returncode:js_errors.append([str(f.relative_to(root)),z.stderr[:500]])
index=root/'shared/search-index.js'
rows=json.loads(index.read_text().removeprefix('window.DVSC_SEARCH_INDEX=').strip().removesuffix(';'))
for row in rows:check(row['url'],'https://local.test/','search-index','url')
out={'html_pages':len(pages),'search_records':len(rows),'local_references_checked':checked,'missing':missing,'missing_fragments':fragments,'temporary_html_links':temporary,'javascript_errors':js_errors,'multiple_footers':[str(f.relative_to(root)) for f,x in pages.items() if x.footer>1]}
a.report.parent.mkdir(parents=True,exist_ok=True);a.report.write_text(json.dumps(out,indent=2));print(json.dumps(out,indent=2))
raise SystemExit(bool(missing or temporary or js_errors or out['multiple_footers']))
