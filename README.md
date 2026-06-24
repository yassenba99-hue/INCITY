# INCITY - Static store

This branch adds a simple static storefront for INCITY with:
- Prices displayed in Libyan Dinar (LYD) using ar-LY formatting
- Phone and WhatsApp ordering to +218914633517 (displayed as 0914633517)
- A basic admin.html to edit products.json locally and download the file

Files added:
- index.html
- styles.css
- app.js
- products.json
- admin.html

How to preview:
1. Serve the files with a static server (e.g., `npx serve` or open index.html via simple file server).
2. Open index.html in browser.

Notes:
- Images referenced in products.json (images/*.jpg) are placeholders; upload your own images to images/ and update products.json via admin.html.
- This is a static site and does not process payments. Ordering uses WhatsApp links.
