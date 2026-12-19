"""Run after editing the primary navigation in public/shared/header.js. Use --check in QA."""
import argparse
import json
import re
from pathlib import Path

root = Path(__file__).resolve().parents[1] / 'public'
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--check', action='store_true')
args = parser.parse_args()
source = (root / 'shared/header.js').read_text()
markup = json.JSONDecoder().raw_decode(source.split('const markup=', 1)[1])[0]
assert all(url.startswith('/') and not url.startswith('//') for url in re.findall(r'(?:href|src|action)="([^"]+)"', markup))
pattern = re.compile(r'<header\b[^>]*\bsite-header\b[^>]*>.*?</header>', re.S)
count = 0
stale = []
for page in root.rglob('*.html'):
    before = page.read_text()
    if '/shared/header.js' not in before and not pattern.search(before):
        continue
    after, matches = pattern.subn(lambda _: markup, before)
    if matches != 1:
        raise ValueError(f'Expected one shared header on {page}')
    count += 1
    if after != before:
        stale.append(str(page.relative_to(root)))
        if not args.check:
            page.write_text(after)
if args.check and stale:
    raise SystemExit('Run python scripts/sync-menu.py for ' + ', '.join(stale))
print(f'{count} menus checked, {len(stale)} updated')
