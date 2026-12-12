// Shared layout + helpers. Every page loads this module once.
import { SITE, LIBS } from './config.js';
import { TOOLS, CATEGORIES, catById } from './tools.js';

export { SITE, TOOLS, CATEGORIES, catById };
export const ROOT = new URL('../../', import.meta.url).href;
export const toolUrl = (slug) => `${ROOT}tools/${slug}/`;

/* ---------- DOM helpers ---------- */
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];

export function h(tag, props = {}, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'html') el.innerHTML = v;
    else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const kid of kids.flat()) {
    if (kid == null || kid === false) continue;
    el.append(kid instanceof Node ? kid : String(kid));
  }
  return el;
}

export const escapeHtml = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export function debounce(fn, ms = 150) {
  let t;
  return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); };
}

/* ---------- feedback ---------- */
let toastBox;
export function toast(msg, type = 'info') {
  toastBox ||= document.body.appendChild(h('div', { class: 'toasts', 'aria-live': 'polite' }));
  const t = toastBox.appendChild(h('div', { class: `toast ${type}` }, msg));
  setTimeout(() => t.classList.add('out'), 2600);
  setTimeout(() => t.remove(), 3000);
}

export function busy(btn, on, text = 'Working…') {
  if (on) { btn.dataset.label = btn.textContent; btn.textContent = text; btn.disabled = true; }
  else { btn.textContent = btn.dataset.label || btn.textContent; btn.disabled = false; }
}

export async function copy(text, btn) {
  try { await navigator.clipboard.writeText(text); }
  catch {
    const ta = h('textarea', { style: 'position:fixed;opacity:0' });
    ta.value = text; document.body.append(ta); ta.select(); document.execCommand('copy'); ta.remove();
  }
  if (btn) {
    const old = btn.textContent; btn.textContent = 'Copied';
    setTimeout(() => (btn.textContent = old), 1200);
  } else toast('Copied to clipboard');
}

/* ---------- files ---------- */
export function fmtBytes(n) {
  if (!n) return '0 B';
  const u = ['B', 'KB', 'MB', 'GB'];
  const i = Math.min(u.length - 1, Math.floor(Math.log(n) / Math.log(1024)));
  return `${(n / 1024 ** i).toFixed(i ? 1 : 0)} ${u[i]}`;
}

export const baseName = (name) => name.replace(/\.[^.]+$/, '');

export function download(data, filename) {
  const url = data instanceof Blob ? URL.createObjectURL(data) : data;
  const a = h('a', { href: url, download: filename });
  document.body.append(a); a.click(); a.remove();
  if (data instanceof Blob) setTimeout(() => URL.revokeObjectURL(url), 10000);
}

export async function downloadZip(entries, zipName) {
  const JSZip = (await loadLib('jszip')).default;
  const zip = new JSZip();
  for (const { name, blob } of entries) zip.file(name, blob);
  download(await zip.generateAsync({ type: 'blob' }), zipName);
}

function matchesAccept(file, accept) {
  if (!accept) return true;
  return accept.split(',').map((s) => s.trim().toLowerCase()).some((a) =>
    a.startsWith('.') ? file.name.toLowerCase().endsWith(a)
      : a.endsWith('/*') ? file.type.startsWith(a.slice(0, -1))
        : file.type === a);
}

// Turns an empty element into a click/drop/paste file picker.
export function dropZone(el, { accept = '', multiple = false, label, hint, onFiles }) {
  const input = h('input', { type: 'file', accept, multiple, hidden: true });
  el.classList.add('drop');
  el.tabIndex = 0;
  el.setAttribute('role', 'button');
  el.append(
    h('strong', {}, label || (multiple ? 'Choose files' : 'Choose a file')),
    h('span', { class: 'muted' }, hint || 'or drop them here. They stay on your device.'),
    input,
  );
  const take = (list) => {
    let files = [...list].filter((f) => matchesAccept(f, accept));
    if (!files.length) return toast('That file type is not supported here', 'error');
    if (!multiple) files = files.slice(0, 1);
    onFiles(files);
  };
  el.addEventListener('click', () => input.click());
  el.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); input.click(); }
  });
  input.addEventListener('change', () => { if (input.files.length) take(input.files); input.value = ''; });
  for (const t of ['dragenter', 'dragover']) el.addEventListener(t, (e) => { e.preventDefault(); el.classList.add('over'); });
  for (const t of ['dragleave', 'drop']) el.addEventListener(t, (e) => { e.preventDefault(); el.classList.remove('over'); });
  el.addEventListener('drop', (e) => take(e.dataTransfer.files));
  if (accept.includes('image')) {
    document.addEventListener('paste', (e) => {
      const files = [...(e.clipboardData?.files || [])];
      if (files.length) take(files);
    });
  }
}

// Reorderable list of files. Mutates `files`, calls onChange after every edit.
export function fileList(el, files, onChange) {
  const render = () => {
    el.replaceChildren(...files.map((f, i) => h('li', { class: 'file-row' },
      h('span', { class: 'file-name', title: f.name }, f.name),
      h('span', { class: 'muted small' }, fmtBytes(f.size)),
      h('span', { class: 'file-actions' },
        h('button', { class: 'icon-btn', title: 'Move up', 'aria-label': `Move ${f.name} up`, disabled: i === 0, onclick: () => { [files[i - 1], files[i]] = [files[i], files[i - 1]]; render(); } }, '↑'),
        h('button', { class: 'icon-btn', title: 'Move down', 'aria-label': `Move ${f.name} down`, disabled: i === files.length - 1, onclick: () => { [files[i + 1], files[i]] = [files[i], files[i + 1]]; render(); } }, '↓'),
        h('button', { class: 'icon-btn', title: 'Remove', 'aria-label': `Remove ${f.name}`, onclick: () => { files.splice(i, 1); render(); } }, '✕'),
      ))));
    onChange?.();
  };
  render();
  return render;
}

export function loadImage(src) {
  return new Promise((res, rej) => {
    const img = new Image();
    img.onload = () => res(img);
    img.onerror = () => rej(new Error('Could not read that image'));
    img.src = src instanceof Blob ? URL.createObjectURL(src) : src;
  });
}

export const canvasToBlob = (canvas, type = 'image/png', quality) =>
  new Promise((res) => canvas.toBlob(res, type, quality));

export const EXT = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' };

// "1-3, 5, 8-" -> zero-based page indexes, sorted and unique
export function parseRanges(str, max) {
  const out = new Set();
  for (const part of str.split(',').map((s) => s.trim()).filter(Boolean)) {
    const m = part.match(/^(\d*)\s*-\s*(\d*)$/);
    if (m) {
      const a = m[1] ? +m[1] : 1, b = m[2] ? +m[2] : max;
      for (let i = Math.max(1, a); i <= Math.min(max, b); i++) out.add(i - 1);
    } else if (/^\d+$/.test(part)) {
      const n = +part;
      if (n >= 1 && n <= max) out.add(n - 1);
    } else throw new Error(`"${part}" is not a page number or range`);
  }
  return [...out].sort((a, b) => a - b);
}

const CRC_TABLE = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
const crc32 = (bytes) => {
  let c = 0xffffffff;
  for (const b of bytes) c = CRC_TABLE[(c ^ b) & 255] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
};

// Writes the print resolution into a JPEG (JFIF) or PNG (pHYs) without touching the pixels.
export async function setDpi(blob, dpi) {
  const b = new Uint8Array(await blob.arrayBuffer());
  if (b[0] === 0xff && b[1] === 0xd8) {
    const hasJfif = b[2] === 0xff && b[3] === 0xe0 && String.fromCharCode(...b.subarray(6, 10)) === 'JFIF';
    if (hasJfif) {
      const out = b.slice();
      out[13] = 1; out[14] = dpi >> 8; out[15] = dpi & 255; out[16] = dpi >> 8; out[17] = dpi & 255;
      return new Blob([out], { type: 'image/jpeg' });
    }
    const app0 = [0xff, 0xe0, 0, 16, 0x4a, 0x46, 0x49, 0x46, 0, 1, 1, 1, dpi >> 8, dpi & 255, dpi >> 8, dpi & 255, 0, 0];
    return new Blob([b.subarray(0, 2), new Uint8Array(app0), b.subarray(2)], { type: 'image/jpeg' });
  }
  if (b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) {
    const view = new DataView(b.buffer), parts = [b.subarray(0, 8)];
    const ppm = Math.round(dpi / 0.0254);
    const chunk = new Uint8Array(21), cv = new DataView(chunk.buffer);
    cv.setUint32(0, 9); chunk.set([0x70, 0x48, 0x59, 0x73], 4); cv.setUint32(8, ppm); cv.setUint32(12, ppm); chunk[16] = 1;
    cv.setUint32(17, crc32(chunk.subarray(4, 17)));
    for (let i = 8; i < b.length;) {
      const len = view.getUint32(i), type = String.fromCharCode(...b.subarray(i + 4, i + 8));
      if (type !== 'pHYs') parts.push(b.subarray(i, i + 12 + len));
      if (type === 'IHDR') parts.push(chunk);
      i += 12 + len;
    }
    return new Blob(parts, { type: 'image/png' });
  }
  return blob;
}

// Pan (drag) and zoom an image inside a fixed-ratio frame drawn on `canvas`.
export function framer(canvas, img, aspect, overlay) {
  const W = img.naturalWidth, H = img.naturalHeight, ctx = canvas.getContext('2d');
  const baseW = Math.min(W, H * aspect), baseH = baseW / aspect;
  let zoom = 1, cx = W / 2, cy = H / 2, drag = null;
  const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
  const rect = () => {
    const sw = baseW / zoom, sh = baseH / zoom;
    cx = clamp(cx, sw / 2, W - sw / 2); cy = clamp(cy, sh / 2, H - sh / 2);
    return { sx: cx - sw / 2, sy: cy - sh / 2, sw, sh };
  };
  const draw = () => {
    const { sx, sy, sw, sh } = rect();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, canvas.width, canvas.height);
    overlay?.(ctx, canvas.width, canvas.height);
  };
  canvas.style.touchAction = 'none';
  canvas.style.cursor = 'grab';
  canvas.onpointerdown = (e) => { canvas.setPointerCapture(e.pointerId); drag = [e.clientX, e.clientY]; };
  canvas.onpointermove = (e) => {
    if (!drag) return;
    const k = rect().sw / canvas.getBoundingClientRect().width;
    cx -= (e.clientX - drag[0]) * k; cy -= (e.clientY - drag[1]) * k;
    drag = [e.clientX, e.clientY]; draw();
  };
  canvas.onpointerup = () => { drag = null; };
  draw();
  return { rect, draw, setZoom: (z) => { zoom = z; draw(); } };
}

let audio;
// A short run of beeps, used by the timers and alarms.
export function beeps(count = 4) {
  audio ||= new AudioContext();
  const t = audio.currentTime;
  for (let i = 0; i < count; i++) {
    const o = audio.createOscillator(), g = audio.createGain(), s = t + i * 0.5;
    o.frequency.value = 880;
    g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(0.4, s + 0.02); g.gain.linearRampToValueAtTime(0, s + 0.3);
    o.connect(g).connect(audio.destination); o.start(s); o.stop(s + 0.32);
  }
}
// Browsers only allow sound after a click: call this from a click handler.
export const unlockAudio = () => { audio ||= new AudioContext(); audio.resume(); };

/* ---------- libraries ---------- */
const libCache = {};
const GLOBALS = { terser: 'Terser' }; // libraries that only ship as classic scripts
const loadScript = (src, global) => new Promise((res, rej) => {
  document.head.append(h('script', { src, onload: () => res(window[global]), onerror: () => rej(new Error(`Could not load ${src}`)) }));
});
export function loadLib(name) {
  return (libCache[name] ||= (GLOBALS[name] ? loadScript(LIBS[name], GLOBALS[name]) : import(LIBS[name]))
    .then((m) => {
      if (name === 'pdfjs') m.GlobalWorkerOptions.workerSrc = LIBS['pdfjs-worker'];
      return m;
    })
    .catch((e) => {
      delete libCache[name];
      toast('Could not load a needed library. Check your connection and try again.', 'error');
      throw e;
    }));
}

export async function openPdf(file) {
  const pdfjs = await loadLib('pdfjs');
  return pdfjs.getDocument({ data: new Uint8Array(await file.arrayBuffer()) }).promise;
}

export async function renderPdfPage(page, scale) {
  const vp = page.getViewport({ scale });
  const c = document.createElement('canvas');
  c.width = Math.floor(vp.width); c.height = Math.floor(vp.height);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height);
  await page.render({ canvasContext: ctx, viewport: vp }).promise;
  return c;
}

export const outRows = (pairs) => pairs.map(([k, v]) => h('div', { class: 'out-row' },
  h('span', { class: 'label' }, k), h('span', { class: 'val' }, v),
  h('button', { class: 'btn btn-sm', onclick: (e) => copy(String(v), e.currentTarget) }, 'Copy')));

/* ---------- layout ---------- */
export const kofiLink = (label, cls = 'kofi') =>
  h('a', { class: cls, href: SITE.kofi, target: '_blank', rel: 'noopener' }, label);

export const toolRow = (t) =>
  h('li', {}, h('a', { href: toolUrl(t.slug) }, h('strong', {}, t.name), h('span', {}, t.desc)));

function renderHeader() {
  const isHome = document.body.dataset.page === 'home';
  document.body.prepend(h('header', { class: 'site-header' },
    h('div', { class: 'wrap bar' },
      h('a', { class: 'brand', href: ROOT }, SITE.name),
      h('nav', { class: 'nav', 'aria-label': 'Categories' },
        CATEGORIES.map((c) => h('a', { href: `${ROOT}#${c.id}` }, c.name))),
      h('div', { class: 'bar-end' },
        !isHome && h('form', { class: 'header-search', action: ROOT, role: 'search' },
          h('input', { type: 'search', name: 'q', placeholder: 'Search tools', 'aria-label': 'Search tools' })),
        kofiLink('Support on Ko-fi'),
      ),
    )));
}

function renderFooter() {
  document.body.append(h('footer', { class: 'site-footer' },
    h('div', { class: 'wrap footer-row' },
      h('p', {}, 'Everything here runs in your browser. Files and text you open are never uploaded.'),
      h('nav', { class: 'footer-links', 'aria-label': 'Site' },
        h('a', { href: `${ROOT}privacy/` }, 'Privacy'),
        kofiLink('Ko-fi', ''),
      ),
    )));
}

function renderToolChrome() {
  const tool = TOOLS.find((t) => t.slug === document.body.dataset.tool);
  if (!tool) return;
  const cat = catById(tool.cat);
  const main = $('main');
  main.prepend(h('nav', { class: 'crumbs', 'aria-label': 'Breadcrumb' },
    h('a', { href: ROOT }, 'All tools'), ' / ', h('a', { href: `${ROOT}#${cat.id}` }, cat.name)));

  const related = TOOLS.filter((t) => t.cat === tool.cat && t.slug !== tool.slug);
  main.after(h('aside', { class: 'tool-after' },
    h('p', { class: 'support-line' }, 'Free, with no sign-up and no uploads. If it saved you time, ',
      kofiLink('buy me a coffee on Ko-fi', ''), '.'),
    h('h2', {}, `Other ${cat.name} tools`),
    h('ul', { class: 'index' }, related.map(toolRow)),
  ));
}

function loadAds() {
  if (!SITE.adsenseClient) return;
  document.head.append(h('script', {
    async: true, crossorigin: 'anonymous',
    src: `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(SITE.adsenseClient)}`,
  }));
}

renderHeader();
renderToolChrome();
renderFooter();
loadAds();