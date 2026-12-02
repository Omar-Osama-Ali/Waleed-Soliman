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


## Mobile refinement package — 02 Dec 2026

This version applies a mobile-focused refinement while retaining the established desktop layout and visual identity.

### Included updates

- Removed the Hero availability indicator and its reserved spacing.
- Replaced the theme text control with centered Sun/Moon SVG icons; on mobile the control sits in the header beside the menu button.
- Rebuilt the mobile menu as an opaque, theme-aware panel with readable contrast, outside-click close, Escape close, and body-scroll locking.
- Added a mobile-only progressive portfolio reveal. Six projects are initially shown; the remaining projects can be revealed. All 24 project links remain in the HTML and are visible on desktop.
- Kept the existing portfolio category filters and made the filter rail horizontally scrollable without page overflow.
- Improved mobile hero typography, portrait aspect ratio, process sequence, contact layout, safe-area spacing, and floating WhatsApp behavior.
- Converted the portrait to WebP for the Hero and preloaded it. The original PNG is retained in `assets/` as the source image.
- Added a 1200 × 630 Open Graph / Twitter sharing image and completed social metadata.
- Updated canonical URL, robots.txt, and sitemap.xml for the GitHub Pages address.

### Files

- `index.html` — semantic page content and metadata
- `styles.css` — original desktop styling plus mobile-only overrides
- `script.js` — theme, mobile navigation, filters, progressive project reveal, scroll progress
- `assets/waleed-soliman-portrait.webp` — optimized Hero portrait
- `assets/og-waleed.jpg` — 1200 × 630 social sharing image

### Deployment

Upload the contents of this folder to the root of the `Omar-Osama-Ali/Waleed-Soliman` repository and publish from the existing GitHub Pages branch. The canonical URL and sitemap already use the current public GitHub Pages URL.

The code has been syntax-checked and statically audited. Real-device testing on physical Android and iOS devices remains a final deployment QA step.

## Mobile-first refinement (December 2026)

- Mobile hero now presents Waleed's name and professional portrait side by side, with a compact title, introduction and primary portfolio action. The desktop hero composition is unchanged.
- The hero availability badge is not present; the existing contact-section availability statement remains part of the supplied content.
- Mobile portfolio disclosure now starts with exactly three matching projects. “SHOW MORE PROJECTS” reveals the remaining matching projects and “SHOW LESS” collapses them. Filters reset the disclosure state; desktop continues to show all projects.
- Mobile navigation uses theme-aware surfaces and readable contrast in both dark and light themes.
- Existing project links, titles, descriptions, categories, theme persistence and social metadata are retained.

Browser automation was not available during this build, so the viewport and real-device interaction checks still need to be completed on deployed mobile browsers.
