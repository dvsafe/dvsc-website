"""Check static HTML against DVSC's site-wide Cloudflare policy without executing it."""
import base64
import hashlib
from urllib.parse import urljoin, urlsplit

ORIGIN = 'https://dvsafe.org'
RESOURCES = {
    'script': ('src', 'script-src'), 'iframe': ('src', 'frame-src'),
    'img': ('src', 'img-src'), 'video': ('src', 'media-src'),
    'audio': ('src', 'media-src'), 'form': ('action', 'form-action'),
}


def load_policy(path):
    headers = {}
    active = False
    for line in path.read_text(encoding='utf-8').splitlines():
        if not line.strip() or line.lstrip().startswith('#'):
            continue
        if not line[0].isspace():
            active = line.strip() == '/*'
        elif active:
            key, _, value = line.strip().partition(':')
            if len(line) > 2000:
                raise ValueError(f'{path}: oversized header {key}')
            headers[key.lower()] = value.strip()
    required = {'strict-transport-security', 'x-content-type-options', 'x-frame-options',
                'permissions-policy', 'referrer-policy', 'content-security-policy'}
    missing = sorted(k for k in required if not headers.get(k))
    if missing:
        raise ValueError(f'{path}: missing site-wide headers {missing}')
    policy = {}
    for directive in headers['content-security-policy'].split(';'):
        tokens = directive.split()
        if tokens:
            policy.setdefault(tokens[0].lower(), set(tokens[1:]))
    if not policy.get('script-src') or "'unsafe-inline'" in policy['script-src']:
        raise ValueError(f'{path}: keep explicit script-src with approved hashes')
    return policy


def allowed(url, sources):
    # Match the source types used here: same-origin, schemes and HTTPS origins.
    target = urlsplit(urljoin(ORIGIN + '/', url.strip()))
    origin = f'{target.scheme}://{target.netloc.lower()}'
    return (("'self'" in sources and origin == ORIGIN) or
            target.scheme + ':' in sources or origin in sources or
            origin + target.path in sources or
            any(s.startswith('https://*.') and target.scheme == 'https'
                and target.netloc.lower().endswith(s[len('https://*'):]) for s in sources))


def violations(doc, policy):
    scripts = policy.get('script-src-elem', policy['script-src'])
    for tag in doc.find_all(True):
        for attr in tag.attrs:
            if attr.startswith('on') and len(attr) > 2:
                yield f'inline {attr} handler on {tag.name} — use an external script'
        if tag.name == 'script' and not tag.has_attr('src'):
            kind = tag.get('type', '').lower().split(';')[0].strip()
            if kind in {'application/json', 'application/ld+json'}:
                continue
            code = tag.get_text().replace('\r\n', '\n').replace('\r', '\n')
            if code:
                digest = base64.b64encode(hashlib.sha256(code.encode()).digest()).decode()
                if f"'sha256-{digest}'" not in scripts:
                    yield f'inline script at line {tag.sourceline} requires review: sha256-{digest}'
            continue
        if tag.name == 'link' and 'stylesheet' in tag.get('rel', []):
            attr, rule = 'href', 'style-src'
        elif tag.name == 'source' and tag.parent.name in ('video', 'audio'):
            attr, rule = 'src', 'media-src'
        elif tag.name in RESOURCES:
            attr, rule = RESOURCES[tag.name]
        else:
            continue
        sources = scripts if rule == 'script-src' else policy.get(rule, policy.get('default-src', set()))
        if tag.get(attr) and not allowed(tag[attr], sources):
            yield f'{rule} does not allow {tag.name} at line {tag.sourceline}: {tag[attr].split("?")[0]}'


def check_integrations(dist, policy):
    # These runtime requests are invisible to the static tag checks.
    import json
    config = json.loads((dist / 'locator/config.json').read_text())
    connections = policy.get('connect-src', policy.get('default-src', set()))
    for url in (config.get('csvUrl'), 'https://www.google.com/g/collect',
                'https://www.google.ca/g/collect', 'https://www.google-analytics.com/g/collect'):
        if url and not allowed(url, connections):
            yield f'connect-src missing integration: {urlsplit(url).hostname}'
