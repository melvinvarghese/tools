// Helpers shared by the newer PDF and invoice tools.
import { h, loadLib, openPdf, renderPdfPage, canvasToBlob } from './site.js';
import { LIBS } from './config.js';

/* ---------- qpdf: passwords ---------- */
// Runs the qpdf command line on one PDF. Returns the new bytes, or throws.
export async function qpdf(bytes, args) {
  const { default: create } = await loadLib('qpdf');
  const q = await create({ locateFile: () => LIBS['qpdf-wasm'], noInitialRun: true, print() {}, printErr() {} });
  q.FS.writeFile('in.pdf', bytes);
  const code = q.callMain([...args, 'in.pdf', 'out.pdf']);
  if (code !== 0 && code !== 3) throw new Error('the file is damaged or not a PDF'); // 3 = done, with warnings
  return q.FS.readFile('out.pdf');
}

// 'open' (no password needed), 'locked' (needs one) or 'wrong' (the given one is not right)
export async function pdfLock(file, password) {
  const pdfjs = await loadLib('pdfjs');
  const task = pdfjs.getDocument({ data: new Uint8Array(await file.arrayBuffer()), password });
  try { await task.promise; return 'open'; }
  catch (e) {
    if (e.name === 'PasswordException') return password ? 'wrong' : 'locked';
    throw e;
  } finally { task.destroy(); }
}

// Opens a PDF for editing. Files that open freely but forbid changes are unlocked first,
// because pdf-lib writes blank pages for them.
export async function editablePdf(file) {
  const { PDFDocument } = await loadLib('pdf-lib');
  const bytes = new Uint8Array(await file.arrayBuffer());
  const doc = await PDFDocument.load(bytes, { ignoreEncryption: true });
  return doc.isEncrypted ? PDFDocument.load(await qpdf(bytes, ['--decrypt'])) : doc;
}

/* ---------- text that always prints ---------- */
// Roboto covers Latin, Greek, Cyrillic and currency signs such as ₹. Text in any other script is drawn
// by the browser and placed as a sharp image, so no letter is ever missing.
// The fonts are embedded whole: pdf-lib's subsetting drops letters.
export async function pdfText(doc) {
  const [fontkit, ...fonts] = await Promise.all([
    loadLib('fontkit').then((m) => m.default),
    ...['roboto', 'roboto-bold'].map((f) => fetch(LIBS[f]).then((r) => { if (!r.ok) throw new Error('could not load the font'); return r.arrayBuffer(); })),
  ]);
  doc.registerFontkit(fontkit);
  const { rgb, degrees } = await loadLib('pdf-lib');
  const embedded = [];
  const font = async (bold) => (embedded[+bold] ||= await doc.embedFont(fonts[+bold]));
  const chars = new Set((await font(false)).getCharacterSet());
  const simple = (s) => [...s].every((c) => chars.has(c.codePointAt(0)));
  const colour = (hex) => rgb(...[1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255));
  const measure = document.createElement('canvas').getContext('2d');
  const css = (size, bold) => `${bold ? 700 : 400} ${size}px Roboto, "Noto Sans", system-ui, sans-serif`;

  async function width(s, size, bold = false) {
    if (simple(s)) return (await font(bold)).widthOfTextAtSize(s, size);
    measure.font = css(size * 10, bold);
    return measure.measureText(s).width / 10;
  }

  // x, y is the start of the baseline, in PDF points
  async function draw(page, s, { x, y, size, bold = false, color = '#1b1e23', angle = 0 }) {
    if (!s.trim()) return;
    if (simple(s)) { page.drawText(s, { x, y, size, font: await font(bold), color: colour(color), rotate: degrees(angle) }); return; }
    const k = 6, pad = size * 0.5, c = document.createElement('canvas');
    c.width = Math.ceil(((await width(s, size, bold)) + pad * 2) * k); c.height = Math.ceil(size * 2.2 * k);
    const ctx = c.getContext('2d');
    ctx.scale(k, k); ctx.font = css(size, bold); ctx.fillStyle = color; ctx.textBaseline = 'alphabetic';
    ctx.fillText(s, pad, size * 1.5);
    const img = await doc.embedPng(await (await canvasToBlob(c)).arrayBuffer());
    const a = (angle * Math.PI) / 180, dx = -pad, dy = -(c.height / k - size * 1.5);
    page.drawImage(img, {
      x: x + dx * Math.cos(a) - dy * Math.sin(a), y: y + dx * Math.sin(a) + dy * Math.cos(a),
      width: c.width / k, height: c.height / k, rotate: degrees(angle),
    });
  }

  async function wrap(s, size, max, bold = false) {
    const lines = [];
    for (const para of s.split('\n')) {
      let line = '';
      for (let word of para.split(/\s+/)) {
        // a single word wider than the column is cut into pieces that fit
        while (await width(word, size, bold) > max && word.length > 1) {
          let n = word.length - 1;
          while (n > 1 && await width(word.slice(0, n), size, bold) > max) n--;
          if (line) { lines.push(line); line = ''; }
          lines.push(word.slice(0, n)); word = word.slice(n);
        }
        const next = line ? `${line} ${word}` : word;
        if (await width(next, size, bold) <= max) line = next;
        else { lines.push(line); line = word; }
      }
      lines.push(line);
    }
    return lines;
  }
  return { draw, width, wrap };
}

/* ---------- page viewer ---------- */
// Shows one page at a time in `sheet`, with previous and next buttons. onPage(canvas, pageNo) runs after each draw.
export async function pager(file, { sheet, prev, next, info, onPage }) {
  const doc = await openPdf(file);
  let no = 1, turn = 0;
  async function show() {
    const mine = ++turn, page = await doc.getPage(no), base = page.getViewport({ scale: 1 });
    const canvas = await renderPdfPage(page, ((sheet.clientWidth || 760) / base.width) * Math.min(2, devicePixelRatio || 1));
    if (mine !== turn) return; // a newer page was asked for while this one was drawing
    sheet.replaceChildren(canvas);
    info.textContent = `Page ${no} of ${doc.numPages}`;
    prev.disabled = no === 1; next.disabled = no === doc.numPages;
    onPage(canvas, no);
  }
  prev.onclick = () => { no--; show(); };
  next.onclick = () => { no++; show(); };
  await show();
  return { doc, get page() { return no; } };
}

// The message for a file that would not open, with a link when it only needs unlocking
export function openError(el, e) {
  el.hidden = false;
  el.replaceChildren(...(e.name === 'PasswordException'
    ? ['This PDF needs a password. ', h('a', { href: '/tools/unlock-pdf/' }, 'Unlock it first'), ', then come back.']
    : [`Could not open that PDF: ${e.message}`]));
}
export const clearError = (el) => { el.hidden = true; };
