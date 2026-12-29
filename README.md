# DVSC website

Public review website: https://dvsc-website.admin-dvsafe.workers.dev

## Editing and publishing

`public/` is the deployed website. It contains plain HTML, CSS, JavaScript, PDFs, presentation downloads and image assets. There is no application build step. Cloudflare deploys changes to `main` with `npx wrangler deploy`; `wrangler.jsonc` selects `public/` as the asset directory.

The homepage is `public/index.html`, with an identical `public/home.html` compatibility copy. Update both together. Resource pages generally use `public/<topic>/index.html`; some original pages use top-level HTML files. Existing redirect pages preserve older links. The CPSC article remains at `/cpsc-dryer-safety/`.

## Shared components

- `public/shared/header.js`: navigation, search and shared page behavior. It derives the active host from its own script URL. Preserve that behavior when editing links.
- `public/shared/search-index.js`: resource search records. Refresh DVSC search runs on main pushes and checks the index, including firefighter and assessment queries. It updates changed HTML pages, keeps curated keywords and titles, and adds new public pages with a main heading. For local changes run `python3 scripts/refresh-search.py public/topic/index.html` with each changed path, including deleted paths. Review intentional title changes, aliases and curated search terms separately.
- Shared styles and per-page styles preserve the approved original DVSC visual identity. Follow the [governing visual standard in AGENTS.md](AGENTS.md#governing-visual-standard--december-25-2026) and compare against [Todd’s original archived website](https://web.archive.org/web/20261015115116/https://www.dvsafe.org/), the exact [owner-approved Brand Board](https://drive.google.com/file/d/146aohWqBpRfXN8Gqh9QGy8OHhuqdkOAJ/view?usp=drivesdk), [Todd’s original CSS](https://drive.google.com/file/d/1aebH7AS-UrExb4UplvYBjKbx4AvMUp7E/view?usp=drivesdk), and the later approved development templates. The permanent references and their recovered visual archive are indexed in the governing standard. Website validation protects the brand tokens, font families and original navy Membership band on both homepage copies. Anchor Navy is `#003556`; Source Serif 4 and Public Sans are the approved font families. Prominent dark-looking labels, dues, form prompts/options, ordinary table and definition labels and accordion headings use Anchor Navy. Mark heading-like editorial labels with `data-dvsc-prominent="label"` and use the shared screen rule. Preserve regular prose, status colors, white-on-navy and print. Do not flatten the original page-role hierarchy or replace approved colors with generic gray/black.
- Keep breadcrumb ancestors linked, the current short label red, and the approved footer and PDF alternatives intact.
- `public/locator/`: locator UI, validated feed logic, U.S. coordinates, Canadian postal shards and the last-good listing snapshot.
- `public/_headers`: PDF response headers and locator snapshot cache policy.

## Checks

Use Python 3 and Node.js 22 or later. Install `beautifulsoup4` for the structure check.

```sh
python scripts/check-integrated.py public --report /tmp/dvsc-validation.json
python tests/site-structure.py
node tests/locator.cjs
node tests/locator-fallback.cjs
node tests/code-atlas.cjs
# Optional local DOM regression (CI runs this automatically):
npm install --prefix /tmp/dvsc-atlas-dom --no-audit --no-fund jsdom@26.1.0
NODE_PATH=/tmp/dvsc-atlas-dom/node_modules node tests/code-atlas-dom.cjs
node scripts/refresh-locator-backup.cjs public/locator --check-only
```

The locator regression tests use a fixed public fixture so routine membership changes do not invalidate the tests. The refresh script separately validates current live data. The manual `Verify published files` workflow compares every served file with this repository after a deployment finishes. Also inspect the homepage, navigation, search, a resource page, PDF downloads and locator in a browser before significant releases.

The December 25 owner-approved final color reconciliation in AGENTS.md binds the menu/dropdown, secondary text, primary controls and screen-only checklist panels to Todd's exact role palette. Open the menu in a rendered browser (including the runtime-injected header styles) and verify Paper and Anchor Navy at phone, tablet, laptop and desktop widths. Do not substitute an approximate color, alter responsive layout or change printed checklists.

## Building Code Lookup scope guard

State/province lookup results may contain general state/province/territory resources and official jurisdiction directories only. A local office, ordinance or local code example belongs in its named local record, never the general resource list. Preserve explicit statutory exceptions (such as New York City or Vancouver) as conditional guidance; show their local links only in the named local route. A postal code or name is a navigation hint, not proof of municipal/county boundaries or enforcing authority. Canadian postal lookup stops at the province/territory and requires an explicit city selection. Unknown or unmatched municipalities use the official directory. Review geographic scope when changing any general-source URL, then update the audited fixture `tests/fixtures/code-atlas-general-source-scope.json` only for the verified URLs; do not weaken the test. The scope fixture and rendered-DOM regression tests cover every state/province/territory, named local records and representative postal routes.

## Locator snapshot refresh

The `Refresh locator backup` GitHub workflow runs daily at 08:15 UTC and whenever its script or workflow changes. It can also be started manually in Actions. GitHub schedules can be delayed. The script reads the public Google Sheet URL in `public/locator/config.json`, validates visible entries and geographic references, and atomically replaces `listings.csv`. Failed validation preserves the previous snapshot. A valid empty feed intentionally clears it. The workflow commits only changed data, which Cloudflare then publishes. Browser-side live data remains the primary source.

## Keeping the repository maintainable

Keep one active copy of each component. Before removing apparent leftovers, check direct downloads, redirects, search, dynamically loaded postal files and embedded resources. Remove confirmed dead code and assets in the same change that supersedes them. Use Git history for retired revisions; do not add backup ZIPs or dated duplicate pages to this public repository. Keep private administration, submissions, recovery archives and internal checkpoint documents outside it. Document new dependencies and rerun relevant checks.

## Archived presentation

The January 2027 Summit presentation in `public/dvsc-summit-2027-presentation/` is archived in place. Preserve its page, slides and download URLs during future sitewide revisions. Include these files in backups and link checks.

## Migration provenance

Imported from audited source revision `44f62a29ed4e53fb26f162cfc5b19d25a218c89f` on November 30, 2026. Every imported source file was checked against its SHA-256 manifest before publication. Deployment adaptations: approved homepage at `/`, removed Apache-only configuration and obsolete preview-host routing, and added locator cache headers. The original import scripts and manifest remain available in Git history.
