# XUMOed Global v1.8 — QA report

## Source and structure checks
- HTML parsed successfully.
- No duplicate HTML IDs.
- All internal hash links point to existing IDs.
- All local `src`/`href` assets referenced by the document exist.
- Every `<img>` has descriptive alt text; decorative images use empty alt text intentionally.
- JavaScript syntax check (`node --check script.js`) passed.
- CSS parsed with `tinycss2`; no stylesheet parse errors.
- The Who We Are section contains no XUMOed logo image or logo mark; the logo remains in the header and footer.
- The University Education photo now points to the IIUM-hosted Gombak campus-entrance image and its caption/alt text identify that subject.
- Navigation scrolling is immediate; CSS transitions and animations are disabled in this release.
- Image-load failure behavior uses a neutral text fallback.

## Photo source check
The replacement university image URL and source attribution point to IIUM's official i-Perform host: https://iperform.iium.edu.my/img/web-image/main_header_1_med.jpg. The image search result identifies this as the International Islamic University Malaysia entrance. The remote image still requires a live network connection in the visitor's browser; review its load and crop on the eventual production host.

## Automated checks
- `node --check script.js`: passed.
- `tinycss2` stylesheet parse: passed with zero top-level parse errors.
- HTML parse: passed.
- Duplicate IDs: none.
- Missing `alt` attributes: none.
- Who We Are emblem query: no match.
- Old Universiti Malaya pathway image URL: removed from the University Education card.

## Browser visual QA limitation
A Playwright/Chromium visual pass was attempted, but the local browser runtime blocked both file and localhost navigation with `ERR_BLOCKED_BY_ADMINISTRATOR`. Therefore this release is source-checked, but not signed off by an automated browser screenshot run in this environment. Please review desktop and mobile presentation in VS Code Live Server with internet access enabled for external photography and fonts.
