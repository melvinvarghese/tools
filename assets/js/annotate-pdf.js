// Highlight, draw, write and leave notes on a PDF.
import { $, h, controls, fields, field, select, button, bar, check, problem, num, val, download, loadLib } from './kit.js';
import { dropZone, baseName } from './site.js';
import { editablePdf, pdfText, pager, openError } from './pdf-extra.js';

// Marks are kept in page points measured from the top left of the page as it is shown.
let file, view, marks = [], live = null, busyPage = 0, paper = null;
const drop = h('div'), sheet = h('div', { class: 'sheet' }), layer = h('canvas', { 'aria-label': 'Draw on the page here' }), info = h('span'), prev = button('Previous', () => {}), next = button('Next', () => {});
const colour = { highlight: '#ffe14d', pen: '#d1202f', line: '#d1202f', arrow: '#d1202f', box: '#d1202f', text: '#1b1e23', note: '#ffd400' };
const ctx = layer.getContext('2d');

const work = h('div', { class: 'stack', hidden: true },
  fields(
    select('kind', 'Tool', [['highlight', 'Highlight'], ['pen', 'Draw freely'], ['text', 'Write text'], ['line', 'Line (underline or strike out)'], ['arrow', 'Arrow'], ['box', 'Box'], ['note', 'Sticky note']]),
    field('ink', 'Colour', colour.highlight, { type: 'color' }),
    select('thick', 'Thickness', [[1, 'Thin'], [2.5, 'Medium'], [5, 'Thick']]),
    select('letters', 'Text size', [[9, 'Small'], [12, 'Medium'], [18, 'Large'], [28, 'Extra large']]),
    field('words', 'Text to place', '', { placeholder: 'Type here, then click the page' })),
  bar(prev, info, next, button('Undo', () => { marks.pop(); paint(); }), button('Clear this page', () => { marks = marks.filter((m) => m.page !== busyPage); paint(); })),
  sheet,
  bar(button('Download PDF', save, true)));
controls.append(drop, work);

$('#thick').value = 2.5; $('#letters').value = 12;
function toolChanged() {
  const k = val('kind');
  $('#ink').value = colour[k];
  $('#words').parentElement.hidden = !['text', 'note'].includes(k);
  $('#letters').parentElement.hidden = k !== 'text';
  $('#thick').parentElement.hidden = !['pen', 'line', 'arrow', 'box'].includes(k);
}
$('#kind').onchange = toolChanged; $('#ink').oninput = () => { colour[val('kind')] = $('#ink').value; };
toolChanged();

dropZone(drop, { accept: '.pdf,application/pdf', label: 'Choose a PDF', async onFiles([f]) {
  problem(); work.hidden = false; work.inert = true;
  try {
    marks = []; live = null;
    view = await pager(f, { sheet, prev, next, info, onPage: async (canvas, no) => {
      busyPage = no; layer.width = canvas.width; layer.height = canvas.height;
      sheet.append(layer);
      paper = (await view?.doc.getPage(no))?.getViewport({ scale: 1 }) || paper;
      paint();
    } });
    file = f;
    paper = (await view.doc.getPage(1)).getViewport({ scale: 1 });
    drop.classList.add('compact'); drop.querySelector('strong').textContent = 'Choose another PDF';
    paint();
    work.inert = false;
  } catch (e) { work.hidden = true; openError($('#problem'), e); }
} });

/* ---------- on screen ---------- */
const arrowHead = ([x1, y1], [x2, y2], size) => [2.6, -2.6].map((turn) => { const a = Math.atan2(y2 - y1, x2 - x1) + turn; return [x2 + Math.cos(a) * size, y2 + Math.sin(a) * size]; });
const boxOf = ([[a, b], [c, d]]) => [Math.min(a, c), Math.min(b, d), Math.abs(a - c), Math.abs(b - d)];
function paint() {
  if (!paper) return;
  const k = layer.width / paper.width;
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, layer.width, layer.height); ctx.scale(k, k);
  for (const m of [...marks.filter((x) => x.page === busyPage), ...(live ? [live] : [])]) {
    ctx.strokeStyle = ctx.fillStyle = m.ink; ctx.lineWidth = m.thick; ctx.lineCap = ctx.lineJoin = 'round'; ctx.globalAlpha = 1;
    const p = m.points;
    if (m.kind === 'highlight') { ctx.globalAlpha = 0.45; ctx.fillRect(...boxOf(p)); }
    else if (m.kind === 'box') ctx.strokeRect(...boxOf(p));
    else if (m.kind === 'text') { ctx.font = `${m.size}px Roboto, "Noto Sans", system-ui, sans-serif`; m.words.split('\n').forEach((line, i) => ctx.fillText(line, p[0][0], p[0][1] + i * m.size * 1.3)); }
    else if (m.kind === 'note') { ctx.fillRect(p[0][0], p[0][1], 18, 18); ctx.strokeStyle = '#1b1e23'; ctx.lineWidth = 1; ctx.strokeRect(p[0][0], p[0][1], 18, 18); ctx.fillStyle = '#1b1e23'; ctx.font = '10px system-ui'; ctx.fillText(m.words.slice(0, 60), p[0][0] + 22, p[0][1] + 12); }
    else {
      const path = m.kind === 'arrow' ? [...p, ...(() => { const [a, b] = arrowHead(p[0], p[1], 6 + m.thick * 3); return [a, p[1], b]; })()] : p;
      ctx.beginPath(); path.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      if (path.length === 1) ctx.lineTo(path[0][0] + 0.1, path[0][1]);
      ctx.stroke();
    }
  }
  ctx.globalAlpha = 1;
}
const spot = (e) => { const r = layer.getBoundingClientRect(); return [Math.min(Math.max((e.clientX - r.left) / r.width, 0), 1) * paper.width, Math.min(Math.max((e.clientY - r.top) / r.height, 0), 1) * paper.height]; };
layer.onpointerdown = (e) => {
  problem();
  const kind = val('kind'), at = spot(e), mark = { page: busyPage, kind, ink: $('#ink').value, thick: num('thick'), size: num('letters'), points: [at] };
  if (kind === 'text' || kind === 'note') {
    const words = $('#words').value.trim();
    if (!words) { $('#words').focus(); return problem(kind === 'text' ? 'Type your text above, then click the page.' : 'Type your note above, then click the page.'); }
    marks.push({ ...mark, words }); return paint();
  }
  layer.setPointerCapture(e.pointerId);
  live = mark; if (kind !== 'pen') live.points.push(at);
};
layer.onpointermove = (e) => {
  if (!live) return;
  let at = spot(e);
  if (live.kind === 'pen') live.points.push(at);
  else {
    const [x, y] = live.points[0];
    if (live.kind === 'line' && Math.abs(at[1] - y) < 6) at = [at[0], y]; // nearly level lines snap level, for underlining
    live.points[1] = at;
  }
  paint();
};
layer.onpointerup = layer.onpointercancel = () => {
  if (!live) return;
  const [a, b] = live.points;
  if (live.kind === 'pen' || Math.hypot(b[0] - a[0], b[1] - a[1]) > 3) marks.push(live);
  live = null; paint();
};

/* ---------- into the PDF ---------- */
async function save() {
  check(marks.length, 'Add at least one mark first.');
  const { rgb, LineCapStyle, BlendMode, PDFHexString, PDFName } = await loadLib('pdf-lib');
  const doc = await editablePdf(file), text = marks.some((m) => m.kind === 'text') && await pdfText(doc);
  const paintOf = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  for (const m of marks) {
    const page = doc.getPage(m.page - 1), vp = (await view.doc.getPage(m.page)).getViewport({ scale: 1 });
    const at = ([x, y]) => { const [a, b] = vp.convertToPdfPoint(x, y); return { x: a, y: b }; };
    const color = rgb(...paintOf(m.ink)), line = (a, b) => page.drawLine({ start: at(a), end: at(b), thickness: m.thick, color, lineCap: LineCapStyle.Round });
    const rect = () => { const a = at(m.points[0]), b = at(m.points[1]); return { x: Math.min(a.x, b.x), y: Math.min(a.y, b.y), width: Math.abs(a.x - b.x), height: Math.abs(a.y - b.y) }; };
    if (m.kind === 'highlight') page.drawRectangle({ ...rect(), color, blendMode: BlendMode.Multiply });
    else if (m.kind === 'box') page.drawRectangle({ ...rect(), borderColor: color, borderWidth: m.thick });
    else if (m.kind === 'pen') { if (m.points.length === 1) line(m.points[0], [m.points[0][0] + 0.1, m.points[0][1]]); for (let i = 1; i < m.points.length; i++) line(m.points[i - 1], m.points[i]); }
    else if (m.kind === 'line') line(...m.points);
    else if (m.kind === 'arrow') { line(...m.points); for (const end of arrowHead(m.points[0], m.points[1], 6 + m.thick * 3)) line(m.points[1], end); }
    else if (m.kind === 'text') await text.draw(page, m.words, { ...at(m.points[0]), size: m.size, color: m.ink, angle: vp.rotation });
    else {
      const a = at(m.points[0]), b = at([m.points[0][0] + 18, m.points[0][1] + 18]);
      page.node.addAnnot(doc.context.register(doc.context.obj({
        Type: 'Annot', Subtype: 'Text', Name: 'Comment', Open: false, F: 4, C: paintOf(m.ink), Contents: PDFHexString.fromText(m.words),
        Rect: [Math.min(a.x, b.x), Math.min(a.y, b.y), Math.max(a.x, b.x), Math.max(a.y, b.y)], P: page.ref ?? PDFName.of('Page'),
      })));
    }
  }
  download(new Blob([await doc.save()], { type: 'application/pdf' }), `${baseName(file.name)}-annotated.pdf`);
}
