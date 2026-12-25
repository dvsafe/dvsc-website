"""Guard the owner-approved original DVSC visual identity in every validation run."""
import re
from bs4 import BeautifulSoup

PALETTE = {
    "anchor-navy": "#003556", "deep-navy": "#002A47", "mid-blue": "#3E6E91",
    "seal-burgundy": "#8A2024", "deep-burgundy": "#46121D",
    "reverse-burgundy": "#C45340", "paper": "#FAF8F4", "mist": "#EEF3F6",
    "stone": "#D6DCE2", "slate": "#5B6770", "ink": "#1A2A35",
}

def trade_prompt_errors(page, doc):
    """Catch missing roles even when the global palette is still correct."""
    errors = []
    for prompt in doc.select("main .hero p:not(.lead)"):
        # Standalone links keep Mid Blue. Text surrounding a call to action
        # needs its own role or the browser silently inherits body Ink.
        prose = " ".join(str(s) for s in prompt.stripped_strings)
        links = prompt.select("a")
        if links and prose != " ".join(a.get_text(" ", strip=True) for a in links):
            if prompt.get("data-dvsc-prominent") != "label":
                errors.append(f"{page}: mark the introductory action prompt Anchor Navy")
    for pair in doc.select("main .pro-pair"):
        if not pair.select_one(':scope > span[data-dvsc-prominent="label"]'):
            errors.append(f"{page}: measurement prompt missing Anchor Navy role")
    return errors


def visual_identity_errors(dist):
    css = (dist / "style.css").read_text()
    root = re.search(r":root\s*\{([^}]+)\}", css, re.S)
    declarations = dict(re.findall(r"--([\w-]+)\s*:\s*([^;]+);", root.group(1))) if root else {}
    errors = []
    for name, expected in PALETTE.items():
        if declarations.get(name, "").strip().upper() != expected.upper():
            errors.append(f"original DVSC token --{name} must remain {expected}")
    for token, family in [("font-serif", "Source Serif 4"), ("font-sans", "Public Sans")]:
        if not declarations.get(token, "").strip().startswith(f"'{family}'"):
            errors.append(f"original DVSC {token} must remain {family}")
    directory = (dist / "dvsc-code-atlas" / "directory-refresh.css").read_text()
    if not re.search(r"--navy\s*:\s*var\(--anchor-navy\)\s*;", directory):
        errors.append("directory heading/control navy must use the original Anchor Navy token")
    for name in ("index.html", "home.html"):
        doc = BeautifulSoup((dist / name).read_text(), "html.parser")
        membership = doc.select_one("main section#contact")
        if not membership or "section--navy" not in membership.get("class", []) or "section--mist" in membership.get("class", []):
            errors.append(f"{name}: preserve Todd's navy Membership band")
        elif not membership.select_one("a.btn.btn--ghost") or membership.select_one("a.btn--primary"):
            errors.append(f"{name}: preserve white-outline Membership CTA")
    # Prominent labels must use the approved navy role; no global body recolor.
    if not re.search(r'body main \[data-dvsc-prominent="label"\][^{]*\{[^}]*\bcolor:\s*var\(--anchor-navy\)\s*;', css):
        errors.append("shared prominent-label navy rule is missing")
    for page in ("appliance-industry", "dryer-vent-professionals", "home-builders",
                 "home-remodelers", "home-inspectors", "manufacturers", "property-management"):
        doc = BeautifulSoup((dist / page / "index.html").read_text(), "html.parser")
        errors.extend(trade_prompt_errors(page, doc))
        price = [e for e in doc.select("main #membership strong") if re.search(r"\$\s*\d+\s*USD", e.get_text())]
        if not price or any(e.get("data-dvsc-prominent") != "label" for e in price):
            errors.append(f"{page}: prominent membership dues must use Anchor Navy label role")
    fire = BeautifulSoup((dist / "firefighters/index.html").read_text(), "html.parser")
    errors.extend(trade_prompt_errors("firefighters", fire))
    for selector in (".locator-form", ".locator-services legend", ".directory-filter", ".lesson details > summary"):
        if selector not in css:
            errors.append(f"prominent control/label selector missing: {selector}")
    # Confirm the three actual menu style sources, including the JS-injected copy.
    for file in ("shared/navigation.css", "shared/header.js", "dvsc-navigation.css"):
        nav = (dist / file).read_text().lower()
        if "background:var(--paper,#faf8f4)" not in nav or "#10394b" in nav:
            errors.append(f"{file}: keep dropdown Paper and original navy controls")
        if "#003556" not in nav or "#d6dce2" not in nav or "#eef3f6" not in nav:
            errors.append(f"{file}: keep exact Anchor Navy, Stone and Mist menu colors")
    for asset, required in (
        ("shared/breadcrumbs.css", "color:var(--slate,#5B6770)"),
        ("shared/publication-details.css", "color:var(--slate,#5B6770)"),
        ("learning-center/learning.css", "background-color:var(--anchor-navy,#003556)"),
        ("shared/industry.css", "background-color:var(--mist,#EEF3F6)"),
    ):
        if required not in (dist / asset).read_text():
            errors.append(f"{asset}: preserve approved original palette role")
    for page in ("dryer-vent-professionals", "home-inspectors", "firefighters", "manufacturers"):
        form = (dist / page / "checklist/index.html").read_text()
        if 'id="dvsc-todd-screen-palette"' not in form or "@media screen{body{background-color:#EEF3F6}" not in form:
            errors.append(f"{page}: preserve screen-only original Mist canvas")
    return errors
