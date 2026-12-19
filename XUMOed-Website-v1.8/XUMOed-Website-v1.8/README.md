# XUMOed Global — v1.8

A responsive, single-page website for XUMOed Global.

## Preview locally

1. Extract the complete project folder.
2. Open the folder in Visual Studio Code.
3. Open `index.html` with the Live Server extension, or run `start-local.bat` on Windows.
4. Keep an internet connection available for externally hosted campus photography, fonts and institution logos.

## Project files
- `index.html` — page structure and content.
- `styles.css` — responsive design system.
- `script.js` — navigation, partner directory, enquiry dialog and form interactions.
- `site-config.js` — public contact settings and optional form endpoint.
- `assets/` — XUMOed brand assets and local visual files.
- `ASSET-CREDITS.md` — photography, trademark and asset-source notes.
- `CHANGELOG.md` — changes in this release.
- `QA-REPORT.md` — quality checklist.

## v1.8 highlights
- Removed the X emblem from the Who We Are section; the mark remains in the header and footer.
- Replaced the About visual with a distinct typographic panel and restrained teal/jade color treatment.
- Replaced the University Education image with an official IIUM-hosted photograph of the Gombak campus entrance.
- Updated the image caption and alt text to match the actual photograph.
- Retained the photography-first pathway cards and no-animation behavior.

## Enquiry configuration
`site-config.js` contains XUMOed's public email, WhatsApp, phone, company name and office address. The enquiry form opens a prefilled email unless an HTTPS form endpoint is configured. Do not add secret API keys to browser-side files.

## Before launch
- Confirm permission for all third-party school/university logos and photography, including remote hotlinking.
- Confirm the enquiry workflow with the agency inbox/CRM.
- Review remote images and their mobile crops on the production domain.
