"""Guard the owner-approved original DVSC visual identity in every validation run."""
import re
from bs4 import BeautifulSoup

PALETTE = {
    "anchor-navy": "#003556", "deep-navy": "#002A47", "mid-blue": "#3E6E91",
    "seal-burgundy": "#8A2024", "deep-burgundy": "#46121D",
    "reverse-burgundy": "#C45340", "paper": "#FAF8F4", "mist": "#EEF3F6",
    "stone": "#D6DCE2", "slate": "#5B6770", "ink": "#1A2A35",
}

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
    return errors
