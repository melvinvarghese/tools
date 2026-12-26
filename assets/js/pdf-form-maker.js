// Adds boxes that people can type in, tick or choose from to an existing PDF.
import { $, h, controls, fields, field, select, area, toggle, button, bar, note, check, problem, num, val, download, loadLib } from './kit.js';
import { dropZone, baseName } from './site.js';
import { editablePdf, pager, openError } from './pdf-extra.js';

const KIND = { text: 'Text', lines: 'Text, several lines', tick: 'Tick box', list: 'Drop-down list' };
const SIZE = { text: [170, 20], lines: [220, 70], tick: [14, 14], list: [150, 20] };
let file, view, paper, boxes = [], chosen = null, pageNo = 1; // box: page, kind, name, x, y, w, h in page points from the top left, as shown
const drop = h('div'), sheet = h('div', { class: 'sheet' }), info = h('span'), prev = button('Previous', () => {}), next = button('Next', () => {}), count = note('');

const settings = h('div', { class: 'stack', hidden: true },
  fields(field('name', 'Field name', '', { maxlength: 80 }), select('letters', 'Text size', [['0', 'Automatic'], ['9', '9'], ['11', '11'], ['13', '13'], ['16', '16']]), field('filled', 'Filled in already (optional)')),
  area('choices', 'Choices, one per line', '', 4), toggle('must', 'Must be filled in'),
  bar(button('Copy this field', () => { const b = { ...chosen, name: freshName(chosen.kind), y: Math.min(chosen.y + chosen.h + 8, paper.height - chosen.h) }; boxes.push(b); choose(b); }), button('Delete this field', () => { boxes.splice(boxes.indexOf(chosen), 1); choose(null); })));
const work = h('div', { class: 'stack', hidden: true },
  bar(...Object.entries(KIND).map(([kind, name]) => button(`Add ${name.toLowerCase()}`, () => add(kind)))),
  note('Drag a field to move it, and drag its corner to change the size.'),
  bar(prev, info, next, count), sheet, settings, bar(button('Download fillable PDF', save, true)));
controls.append(drop, work);

const freshName = (kind) => { let n = 1; while (boxes.some((b) => b.name === `${KIND[kind].split(',')[0]} ${n}`)) n++; return `${KIND[kind].split(',')[0]} ${n}`; };
function add(kind) {
  const [w, t] = SIZE[kind], mine = boxes.filter((b) => b.page === pageNo), below = Math.max(paper.height * 0.1, ...mine.map((b) => b.y + b.h + 8));
  const b = { page: pageNo, kind, name: freshName(kind), w: Math.min(w, paper.width * 0.8), h: t, x: paper.width * 0.1, y: below + t <= paper.height ? below : paper.height * 0.1, letters: '0', filled: '', choices: kind === 'list' ? 'Yes\nNo' : '', must: false };
  boxes.push(b); choose(b);
}
function choose(b) {
  chosen = b; settings.hidden = !b;
  if (b) {
    $('#name').value = b.name; $('#letters').value = b.letters; $('#filled').value = b.filled; $('#choices').value = b.choices; $('#must').checked = b.must;
    $('#choices').parentElement.hidden = b.kind !== 'list';
    for (const id of ['letters', 'filled']) $(`#${id}`).parentElement.hidden = b.kind === 'tick';
  }
  paint();
}
settings.addEventListener('input', () => {
  Object.assign(chosen, { name: $('#name').value, letters: val('letters'), filled: $('#filled').value, choices: $('#choices').value, must: $('#must').checked });
  problem(); paint();
});

function paint() {
  sheet.querySelectorAll('.form-field').forEach((el) => el.remove());
  count.textContent = `${boxes.length} field${boxes.length === 1 ? '' : 's'} in total`;
  for (const b of boxes.filter((x) => x.page === pageNo)) {
    const corner = h('i'), el = h('div', { class: `form-field${b.kind === 'tick' ? ' tick' : ''}${b === chosen ? ' sel' : ''}`, title: b.name }, b.kind === 'tick' ? '' : b.name, corner);
    const lay = () => { el.style.cssText = `left:${(b.x / paper.width) * 100}%;top:${(b.y / paper.height) * 100}%;width:${(b.w / paper.width) * 100}%;height:${(b.h / paper.height) * 100}%`; };
    lay();
    el.onpointerdown = (e) => {
      const k = paper.width / sheet.clientWidth, start = [e.clientX, e.clientY, { ...b }], size = e.target === corner;
      if (chosen !== b) { chosen = b; choose(b); return drag(sheet.querySelector('.form-field.sel'), e, start, size, k, b); }
      drag(el, e, start, size, k, b);
    };
    sheet.append(el);
  }
}
function drag(el, e, [sx, sy, was], size, k, b) {
  e.preventDefault(); el.setPointerCapture(e.pointerId);
  el.onpointermove = (m) => {
    const dx = (m.clientX - sx) * k, dy = (m.clientY - sy) * k;
    if (size) { b.w = Math.min(Math.max(8, was.w + dx), paper.width - b.x); b.h = Math.min(Math.max(8, was.h + dy), paper.height - b.y); }
    else { b.x = Math.min(Math.max(0, was.x + dx), paper.width - b.w); b.y = Math.min(Math.max(0, was.y + dy), paper.height - b.h); }
    Object.assign(el.style, { left: `${(b.x / paper.width) * 100}%`, top: `${(b.y / paper.height) * 100}%`, width: `${(b.w / paper.width) * 100}%`, height: `${(b.h / paper.height) * 100}%` });
  };
  el.onpointerup = el.onpointercancel = () => { el.onpointermove = null; };
}

dropZone(drop, { accept: '.pdf,application/pdf', label: 'Choose a PDF', async onFiles([f]) {
  problem(); work.hidden = false; work.inert = true;
  try {
    boxes = []; choose(null);
    const setPage = async (no) => { pageNo = no; paper = (await view.doc.getPage(no)).getViewport({ scale: 1 }); choose(null); };
    view = null;
    view = await pager(f, { sheet, prev, next, info, onPage: (_, no) => { if (view) setPage(no); } });
    file = f; await setPage(1);
    drop.classList.add('compact'); drop.querySelector('strong').textContent = 'Choose another PDF';
    work.inert = false;
  } catch (e) { work.hidden = true; openError($('#problem'), e); }
} });

async function save() {
  check(boxes.length, 'Add at least one field first.');
  const names = boxes.map((b) => b.name.trim());
  check(names.every(Boolean), 'Give every field a name.');
  check(new Set(names).size === names.length, `Two fields have the same name: ${names.find((n, i) => names.indexOf(n) !== i)}. Give each its own name.`);
  const { StandardFonts, rgb } = await loadLib('pdf-lib');
  const doc = await editablePdf(file), form = doc.getForm(), font = await doc.embedFont(StandardFonts.Helvetica);
  const taken = new Set(form.getFields().map((f) => f.getName()));
  for (const b of boxes) {
    // A dot in a field name means "inside a group" to PDF readers, so it is swapped for a dash.
    const name = b.name.trim().replace(/\./g, '-');
    check(!taken.has(name), `This PDF already has a field called ${name}. Use another name.`);
    taken.add(name);
    const page = doc.getPage(b.page - 1), vp = (await view.doc.getPage(b.page)).getViewport({ scale: 1 });
    const [x1, y1] = vp.convertToPdfPoint(b.x, b.y), [x2, y2] = vp.convertToPdfPoint(b.x + b.w, b.y + b.h);
    const place = { x: Math.min(x1, x2), y: Math.min(y1, y2), width: Math.abs(x1 - x2), height: Math.abs(y1 - y2) };
    const look = { ...place, borderWidth: 1, borderColor: rgb(0.45, 0.5, 0.56), backgroundColor: rgb(1, 1, 1), textColor: rgb(0.1, 0.12, 0.14), rotate: page.getRotation(), font };
    let f;
    try {
      if (b.kind === 'tick') f = form.createCheckBox(name);
      else if (b.kind === 'list') {
        const options = [...new Set(b.choices.split('\n').map((s) => s.trim()).filter(Boolean))];
        check(options.length, `Add at least one choice for ${name}.`);
        check(!b.filled.trim() || options.includes(b.filled.trim()), `${name}: “${b.filled.trim()}” is not one of its choices.`);
        f = form.createDropdown(name); f.addOptions(options); if (b.filled.trim()) f.select(b.filled.trim());
      } else { f = form.createTextField(name); if (b.kind === 'lines') f.enableMultiline(); if (b.filled) f.setText(b.filled); }
      if (b.must) f.enableRequired();
      f.addToPage(page, look);
      if (b.kind !== 'tick') f.setFontSize(+b.letters);
      // pdf-lib shifts rotated fields, so the exact place is written back afterwards
      f.acroField.getWidgets()[0].setRectangle(place);
      if (b.kind === 'tick') f.defaultUpdateAppearances(); else f.defaultUpdateAppearances(font);
    } catch (e) {
      if (/WinAnsi/.test(e.message)) throw Error(`${name}: the filled-in text and choices can only use English and Western European letters. People can still type any language when they fill in the form.`);
      throw e;
    }
  }
  download(new Blob([await doc.save({ updateFieldAppearances: false })], { type: 'application/pdf' }), `${baseName(file.name)}-form.pdf`);
}
