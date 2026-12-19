"""Regenerate public/sitemap.xml after changing page URLs or indexing preferences."""
from pathlib import Path
from xml.sax.saxutils import escape
from bs4 import BeautifulSoup
from urllib.parse import quote

public = Path(__file__).resolve().parents[1] / 'public'
# The homepage and Magnehelic guide each have a second legacy address.
# Keep the retired combined trade page reachable through bookmarks only.
omit = {'home-builders-remodelers/index.html', 'home.html', 'testing-methods/index.html', 'search.html'}
redirects = {line.split()[0] for line in (public / '_redirects').read_text().splitlines() if line.startswith('/')}
urls = set()
for page in public.rglob('*.html'):
    path = page.relative_to(public).as_posix()
    if path in omit:
        continue
    doc = BeautifulSoup(page.read_bytes(), 'html.parser', from_encoding='utf-8')
    if not doc.main or doc.select_one('meta[http-equiv="refresh" i]'):
        continue
    if any('noindex' in tag.get('content', '').lower() for tag in doc.select('meta[name="robots" i]')):
        continue
    clean = path.removesuffix('index.html') if page.name == 'index.html' else path.removesuffix('.html')
    if '/' + clean in redirects:
        continue
    urls.add('https://dvsafe.org/' + quote(clean))
lines = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
lines.extend(f'  <url><loc>{escape(url)}</loc></url>' for url in sorted(urls))
(public / 'sitemap.xml').write_text('\n'.join(lines + ['</urlset>', '']), encoding='utf-8')
print(f'{len(urls)} public URLs')
