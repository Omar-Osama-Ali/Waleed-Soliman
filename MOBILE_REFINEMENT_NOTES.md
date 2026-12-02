# Waleed Soliman — Mobile UI/UX Refinement

This update is scoped to mobile breakpoints (650px and below). Desktop layout rules are not changed.

## Implemented

- Rebuilt the mobile Hero as a single column: portrait, name, professional title, introduction, then primary CTA.
- Kept the existing desktop Hero composition and headline intact.
- Updated the portrait's mobile presentation with restrained saturation/colour correction, a 14px frame radius, and a square crop.
- Replaced the pink portrait accent with the existing cyan accent and softened the cyan outline circle.
- Removed the repeated name caption; the caption now uses supported location and experience information.
- Refined mobile Hero type scale and spacing, About paragraph sizing, and the Hero/About divider.
- Updated the floating WhatsApp control to an inline SVG icon and reveal it after the Hero scrolls out of view; it also hides over the Contact section.
- Changed mobile progressive disclosure to show exactly three matching projects initially. Show More reveals the remaining matching projects; Show Less collapses them. Category filtering resets to the first three matches.
- Retained all 24 project anchors, their order, categories, artwork and Behance destinations.
- Preserved the existing theme, navigation, contact links and social metadata.

## Verification performed

- `node --check script.js` passed.
- Static source audit found 24 project links and 24 unique Behance destinations.
- Hero availability badge is absent.
- The project disclosure threshold is three matching projects.
- Automated browser testing could not run in this environment because Chromium navigation was blocked by the execution environment. Real-device Android/iOS testing remains recommended.

## Existing asset note

The repository README identifies the portfolio tile visuals as typographic index cards rather than supplied project photographs. Those existing visual cards were preserved; no client work or project imagery was invented.
