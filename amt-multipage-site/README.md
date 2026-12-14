# Al-Madina Timbers – multi-page website

Static site for Vercel (no build step).

## Files
- index.html, about.html, products.html, gallery.html, locations.html, contact.html
- sitemap.xml (6 URLs), robots.txt, 404.html, favicon.ico
- assets/css/site.css  – all styles (shared)
- assets/js/site.js    – all scripts (shared)
- assets/img/*         – photos (WebP, descriptive file names), logo, favicons, og-image.jpg
- assets/video/*       – compressed MP4 clips (loaded only when scrolled into view)

## Replace the files in GitHub (repo: KISHOREKANNAN52/al-madina-timbers-amt, branch main)
1. Unzip this folder on your computer.
2. In GitHub open the repo > Add file > Upload files.
3. Drag in ALL files and the `assets` folder (index.html, about.html, products.html, gallery.html,
   locations.html, contact.html, sitemap.xml, robots.txt, 404.html, favicon.ico, assets/).
   GitHub replaces files with the same name (index.html, sitemap.xml, robots.txt).
4. DO NOT delete `google2312b88632b6245d.html` (Search Console HTML-file verification).
5. Commit directly to `main`. Vercel deploys automatically (about 1 minute).
6. Optional clean-up: the older root files `og-image.jpg` and `logo.png` are no longer used and can be deleted.

## After deployment
- Open https://www.almadinatimbers.com/ plus /about.html /products.html /gallery.html /locations.html /contact.html
- GA4 > Reports > Realtime: open each page and confirm the visit appears (tag G-HDDZZ19W3T, one per page).
- Search Console > Sitemaps > submit `sitemap.xml`.
- Search Console > URL Inspection > paste each of the 6 URLs > Request indexing.
