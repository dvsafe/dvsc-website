"""Refresh public search records for added, changed and removed DVSC pages."""
from pathlib import Path
from html.parser import HTMLParser
import json, os, re, subprocess, sys
from urllib.parse import urlsplit

root = Path('public')
target = root / 'shared/search-index.js'
prefix = 'window.DVSC_SEARCH_INDEX='
raw = target.read_text(encoding='utf8')
assert raw.startswith(prefix)
rows = json.loads(raw[len(prefix):].strip().removesuffix(';'))

def key(url):
    path = urlsplit(url).path
    return path.removesuffix('index.html').removesuffix('.html').rstrip('/') or '/'

class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.main = self.h1 = self.skip = self.hidden = False
        self.body, self.title = [], []
        self.canonical = self.desc = ''
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == 'meta':
            if a.get('name','').lower() == 'robots' and 'noindex' in a.get('content','').lower():
                self.hidden = True
            if a.get('http-equiv','').lower() == 'refresh':
                self.hidden = True
            if a.get('name') == 'description':
                self.desc = a.get('content','')
        if tag == 'link' and a.get('rel') == 'canonical':
            self.canonical = a.get('href','')
        if tag == 'main': self.main = True
        if tag == 'h1': self.h1 = True
        if tag in ('script','style','noscript','nav','form','svg'): self.skip = True
        if self.main and not self.skip and tag == 'img' and a.get('alt'):
            self.body.append(a['alt'])
    def handle_endtag(self, tag):
        if tag == 'main': self.main = False
        if tag == 'h1': self.h1 = False
        if tag in ('script','style','noscript','nav','form','svg'): self.skip = False
    def handle_data(self, data):
        if self.main and not self.skip:
            self.body.append(data)
            if self.h1: self.title.append(data)

def clean(parts):
    return ' '.join(' '.join(parts).split())

def navigation_only(rel, current):
    """Preserve curated search records when syncing only the fallback menu."""
    previous = os.environ.get('PREVIOUS', '')
    if not re.fullmatch(r'[0-9a-f]{40}', previous):
        return False
    old = subprocess.run(['git', 'show', previous + ':' + rel],
                         stdout=subprocess.PIPE, stderr=subprocess.DEVNULL)
    if old.returncode:
        return False
    before = old.stdout.decode('utf8')
    header = re.compile(r'<header\b[^>]*\bsite-header\b[^>]*>.*?</header>', re.S)
    return before != current and header.sub('', before, count=1) == header.sub('', current, count=1)

def refresh(rel):
    file = Path(rel)
    if not rel.startswith('public/') or file.suffix != '.html' or file.name in ('404.html','search.html','home.html'):
        return
    url = '/' + file.relative_to(root).as_posix().removesuffix('index.html')
    if key(url) == '/': url = '/home.html'
    old = next((r for r in rows if key(r['url']) == key(url)), None)
    if not file.is_file():
        if old: rows.remove(old)
        return
    html = file.read_text(encoding='utf8')
    if navigation_only(rel, html):
        return
    page = Page()
    page.feed(html)
    if page.hidden:
        if old: rows.remove(old)
        return
    if page.canonical and key(page.canonical) not in (key(url), '/' if url == '/home.html' else key(url)):
        return
    title, body = clean(page.title), clean(page.body)
    if not title or not body:
        return
    if old is None:
        old = {'title':title,'url':url,'keywords':'','autoTitle':True}
        rows.append(old)
    old['text'] = body
    if page.desc: old['description'] = clean([page.desc])
    if old.get('autoTitle') or not old.get('title'): old['title'] = title

for path in sys.argv[1:]: refresh(path)
seen = set()
for r in rows:
    if not r.get('keywords'): r['keywords'] = ''
    assert all(isinstance(r[k],str) for k in ('title','url','text','keywords'))
    assert r['title'] and r['text'] and r['url'].startswith('/') and r['url'] not in seen
    seen.add(r['url'])
content = prefix + json.dumps(rows,ensure_ascii=False,separators=(',',':')) + ';'
if content != raw:
    target.write_text(content,encoding='utf8')
print(f'Validated {len(rows)} records')
