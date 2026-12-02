# Waleed Soliman — Portfolio

A responsive, frontend-only personal portfolio. Open `index.html` locally or deploy this folder to GitHub Pages.

## Before publishing
- Replace `YOUR-DOMAIN` in `robots.txt` and `sitemap.xml` with the final public URL (for GitHub Pages, use the repository URL).
- Add a custom-domain canonical URL if a domain is configured.
- The portfolio tiles are clearly art-directed typographic index cards, not supplied project photographs. Each tile links to the matching Behance project; replace the tile artwork with genuine project images when those assets are available.
- The supplied portrait is stored at `assets/waleed-soliman-portrait.png`.
- Google Fonts are loaded externally; system fallbacks are defined.

## Structure
- `index.html` — content and semantic structure
- `styles.css` — responsive visual system
- `script.js` — mobile navigation, project filters and scroll progress
- `assets/` — portrait and favicon

No backend, form, analytics, tracking or database is included.

## Refinements in this build
- Added a working dark/light theme toggle with saved preference.
- Added a custom `404.html` page.
- Added a print stylesheet, favicon ICO, safe-area spacing, stronger touch targets and pressed-state feedback.
- Added last-updated display and a lightweight toast region for future copy actions.
- Cookie consent, privacy/terms/refund pages, authentication, database security, rate limiting and form states are intentionally not implemented: this static portfolio does not collect data, sell products, use accounts, or submit forms.
- No UTM tracking or third-party analytics are added.
- Before deployment, replace the sitemap placeholder with the real public URL. Do not publish with `YOUR-PUBLISHED-DOMAIN` unchanged.
