# tools

Free online tools that run entirely in the browser: PDF, image, audio, video, text, developer, generator, calculator, business and time tools. Files and text are processed on the visitor's device and never uploaded.

Live at https://tools.melvinvarghese.in

## How it is built

Plain HTML, CSS and JavaScript modules. No framework and no bundler. One script, `node scripts/build.mjs`, writes the shared HTML (header, how-to, FAQ, related links, structured data) into the pages. Commit what it writes; Cloudflare just serves the files.

```
index.html              home page: search + tool index
tools/<slug>/index.html one page per tool (its UI and script)
assets/js/config.js     site name, URL, Ko-fi link, Tag Manager and AdSense IDs, library versions
assets/js/tools.js      the tool list (drives every generated part)
assets/js/site.js       shared helpers
assets/js/pdf-extra.js  PDF passwords, text in any language, page viewer
assets/js/media.js      audio and video helpers
assets/js/bill.js       invoice, quotation and receipt form and PDF
assets/css/style.css    all styles
privacy/                privacy page (needed for AdSense)
pdf-tools/, image-tools/, ... category pages (generated)
404.html, robots.txt
sitemap.xml, llms.txt   generated
assets/og.png           share image
scripts/guides/         how-to steps, questions and page text
scripts/build.mjs       writes all the generated parts
```

Heavy libraries (pdf-lib, pdf.js, JSZip, qrcode, Tesseract.js, heic2any, marked, DOMPurify, js-yaml, JsBarcode, cronstrue, js-beautify, Terser, sql-formatter, Turndown, bcryptjs, jsQR, gifenc, qpdf, fontkit, Mediabunny, zip.js, SVGO) load from jsDelivr only when a tool needs them. Versions are pinned in `config.js`.

## Run locally

Modules need a web server, so opening the file directly will not work:

```
python -m http.server 8080
```

Then open http://localhost:8080.

## Deploy on Cloudflare Pages

1. Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git → pick this repo.
2. Framework preset: None. Build command: leave empty. Output directory: `/`.
3. After the first deploy: Custom domains → add `tools.melvinvarghese.in`. If melvinvarghese.in is on Cloudflare DNS, the CNAME is added for you.

Every push to `main` redeploys.

## Add a tool

1. Copy a similar tool's folder in `tools/` and rename it to the new slug.
2. Change the title, description, canonical URL, `data-tool` and the UI and script.
3. Add an entry to `TOOLS` in `assets/js/tools.js`.
4. Add its how-to steps and questions to the matching file in `scripts/guides/`.
5. Run `node scripts/build.mjs`. It lists any tool that has no guide.

Do not edit HTML between `<!-- build:... -->` comments by hand; the next build replaces it.

## Analytics

Google Analytics loads through Tag Manager on every page. The container ID is `gtmId` in `assets/js/config.js`. After changing it, run `node scripts/build.mjs`. The privacy page describes what is collected, so update it if you turn on more tracking.

## Turn on AdSense

1. Apply at AdSense with the site URL. The privacy page is already in place.
2. Put your publisher ID in `adsenseClient` in `assets/js/config.js`, e.g. `ca-pub-1234567890123456`. Auto ads then load on every page.
3. Add an `ads.txt` file at the root with the line AdSense gives you.

If AdSense asks you to verify the site with code in `<head>`, use its meta tag option, or paste its script tag into `index.html`.
