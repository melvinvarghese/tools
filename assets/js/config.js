// Site-wide settings. Edit this file, nothing else needs to change.
export const SITE = {
  name: 'Free Online Tools',
  headerLabel: 'tools.',
  tagline: 'Free tools that run in your browser',
  // Your Cloudflare Pages domain, no trailing slash. Used by scripts/build.mjs.
  url: 'https://tools.melvinvarghese.in',
  kofi: 'https://ko-fi.com/melvinvarghese',
  // Who runs the site. Search engines and AI answers use this to judge who stands behind the tools.
  // Set name to '' to leave it out.
  owner: { name: 'Melvin Varghese', url: 'https://melvinvarghese.in' },
  // Google Tag Manager container, written into every page by scripts/build.mjs. Leave empty to turn analytics off.
  gtmId: 'GTM-PNT6X7B9',
  // Google AdSense publisher ID, e.g. 'ca-pub-1234567890123456'.
  // Leave empty until AdSense approves the site; when set, Auto ads load on every page.
  adsenseClient: 'ca-pub-9405350258891799',
  // Clear to disable manual placements while retaining Auto ads.
  displayAdSlot: '1423339757',
};

// Third-party libraries, loaded on demand only by the tools that need them.
// Versions are pinned so a library update can't break a tool.
export const LIBS = {
  'pdf-lib': 'https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/+esm',
  'jszip': 'https://cdn.jsdelivr.net/npm/jszip@3.10.1/+esm',
  'csso': 'https://cdn.jsdelivr.net/npm/csso@5.0.5/+esm',
  'qrcode': 'https://cdn.jsdelivr.net/npm/qrcode@1.5.4/+esm',
  'pdfjs': 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.min.mjs',
  'pdfjs-worker': 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.worker.min.mjs',
  'tesseract': 'https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.esm.min.js',
  'heic2any': 'https://cdn.jsdelivr.net/npm/heic2any@0.0.4/+esm',
  'utif': 'https://cdn.jsdelivr.net/npm/utif@3.1.0/UTIF.min.js',
  'epubjs': 'https://cdn.jsdelivr.net/npm/epubjs@0.3.93/dist/epub.min.js',
  'docx': 'https://cdn.jsdelivr.net/npm/docx@9.5.1/dist/index.iife.js',
  'marked': 'https://cdn.jsdelivr.net/npm/marked@15.0.12/+esm',
  'dompurify': 'https://cdn.jsdelivr.net/npm/dompurify@3.2.6/+esm',
  'js-yaml': 'https://cdn.jsdelivr.net/npm/js-yaml@4.1.0/+esm',
  'jsbarcode': 'https://cdn.jsdelivr.net/npm/jsbarcode@3.11.6/+esm',
  'cronstrue': 'https://cdn.jsdelivr.net/npm/cronstrue@2.59.0/+esm',
  'js-beautify': 'https://cdn.jsdelivr.net/npm/js-beautify@1.15.4/+esm',
  'terser': 'https://cdn.jsdelivr.net/npm/terser@5.39.0/dist/bundle.min.js', // jsDelivr's +esm build of terser is broken; this sets window.Terser
  'sql-formatter': 'https://cdn.jsdelivr.net/npm/sql-formatter@15.6.1/+esm',
  'turndown': 'https://cdn.jsdelivr.net/npm/turndown@7.2.0/+esm',
  'bcryptjs': 'https://cdn.jsdelivr.net/npm/bcryptjs@3.0.2/+esm',
  'zxing': 'https://cdn.jsdelivr.net/npm/@zxing/library@0.21.3/umd/index.min.js',
  'exceljs': 'https://cdn.jsdelivr.net/npm/exceljs@4.4.0/dist/exceljs.min.js',
  'exifr': 'https://cdn.jsdelivr.net/npm/exifr@7.1.3/dist/full.esm.mjs',
  'jsqr': 'https://cdn.jsdelivr.net/npm/jsqr@1.4.0/+esm',
  'gifenc': 'https://cdn.jsdelivr.net/npm/gifenc@1.0.3/+esm',
  'qpdf': 'https://cdn.jsdelivr.net/npm/@neslinesli93/qpdf-wasm@0.3.1/+esm',
  'qpdf-wasm': 'https://cdn.jsdelivr.net/npm/@neslinesli93/qpdf-wasm@0.3.1/dist/qpdf.wasm',
  'fontkit': 'https://cdn.jsdelivr.net/npm/@pdf-lib/fontkit@1.1.1/+esm',
  'roboto': 'https://cdn.jsdelivr.net/npm/@expo-google-fonts/roboto@0.4.3/400Regular/Roboto_400Regular.ttf',
  'roboto-bold': 'https://cdn.jsdelivr.net/npm/@expo-google-fonts/roboto@0.4.3/700Bold/Roboto_700Bold.ttf',
  'mediabunny': 'https://cdn.jsdelivr.net/npm/mediabunny@1.66.7/dist/bundles/mediabunny.min.mjs',
  'mp3-encoder': 'https://cdn.jsdelivr.net/npm/@mediabunny/mp3-encoder@1.66.7/dist/bundles/mediabunny-mp3-encoder.min.mjs',
  'zip': 'https://cdn.jsdelivr.net/npm/@zip.js/zip.js@2.25.1/+esm',
  'svgo': 'https://cdn.jsdelivr.net/npm/svgo@4.1.0/dist/svgo.browser.js',
};
