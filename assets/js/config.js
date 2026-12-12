// Site-wide settings. Edit this file, nothing else needs to change.
export const SITE = {
  name: 'tools.',
  tagline: 'Free tools that run in your browser',
  // Your Cloudflare Pages domain, no trailing slash. Used by scripts/sitemap.mjs.
  url: 'https://tools.melvinvarghese.in',
  kofi: 'https://ko-fi.com/melvinvarghese',
  // Google AdSense publisher ID, e.g. 'ca-pub-1234567890123456'.
  // Leave empty until AdSense approves the site; when set, Auto ads load on every page.
  adsenseClient: '',
};

// Third-party libraries, loaded on demand only by the tools that need them.
// Versions are pinned so a library update can't break a tool.
export const LIBS = {
  'pdf-lib': 'https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/+esm',
  'jszip': 'https://cdn.jsdelivr.net/npm/jszip@3.10.1/+esm',
  'qrcode': 'https://cdn.jsdelivr.net/npm/qrcode@1.5.4/+esm',
  'pdfjs': 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.min.mjs',
  'pdfjs-worker': 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.worker.min.mjs',
};
