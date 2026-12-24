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
- `site-config.js` — public contact settings and the same-origin form endpoint.
- `api/enquiry.js` — Vercel function for consultation emails.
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
The website uses the original email draft flow until GET /api/enquiry reports that a sender is configured. Direct submissions go only to xumoed.agency@gmail.com. Resend processes the contact information and message. The function does not store a separate copy or log enquiry bodies.

1. Verify a sending domain in Resend. Create a sending-only key scoped to the domain.
2. In the XUMOed Vercel project, set RESEND_API_KEY as a sensitive variable and ENQUIRY_FROM to a plain email address on the verified domain. Keep credentials out of Git and site-config.js. Use a trusted deployment only.
3. Redeploy. Check GET /api/enquiry for ready=true and verify the send button appears on all three pages. A true result indicates configuration, not delivery.
4. With approval, submit a synthetic enquiry and check the agency inbox and Reply-To. HTTP 202 confirms provider acceptance only. Confirm the visitor privacy notice covers the email processor before launch.
5. Configure shared rate limiting for POST /api/enquiry in the Vercel firewall. The in-memory guard allows five attempts per IP per minute per warm instance and resets on cold starts.

Run `node --test tests/enquiry.test.cjs` with Node 20 or newer. The test mocks all outgoing mail. Remove the sender configuration and redeploy to return to the draft flow.

## Before launch
- Confirm permission for all third-party school/university logos and photography, including remote hotlinking.
- Confirm the enquiry workflow with the agency inbox/CRM.
- Review remote images and their mobile crops on the production domain.

## Institution explorer

Open a directory card to view a profile. A comparison link looks like `?institution=taylors&compare=sunway#partners`. Without JavaScript, the cards still lead to official websites.

`profiles.js` contains one example per institution, keyed by the filename of its existing logo. Each translated field is ordered English, Uzbek, Russian. Keep the example, fee basis, tax notes, currency and source together. Review historical schedules before each intake. Leave a price empty when a reliable amount is unavailable. QS positions link to the 2027 world ranking shown on each institution’s QS page. The four campus images reuse the existing gallery assets and footer credits.
