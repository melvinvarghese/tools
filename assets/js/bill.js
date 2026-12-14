// The form, sums and PDF shared by the invoice, quotation, purchase order and receipt generators.
import { $, $$, h, download, debounce, loadLib, loadImage, openPdf, renderPdfPage, busy, toast } from './site.js';
import { pdfText } from './pdf-extra.js';

const KINDS = {
  proforma: { title: 'Proforma invoice', prefix: 'PI-', to: 'Prepared for', second: 'Valid until', days: 30, total: 'Proposed total', pay: 'Terms', payHint: 'Delivery and payment terms' },
  credit: { title: 'Credit note', prefix: 'CN-', to: 'Credit to', total: 'Amount credited', pay: 'Original invoice and reason', payHint: 'Invoice number, date and reason for credit' },
  invoice: { title: 'Invoice', gstTitle: 'Tax invoice', prefix: 'INV-', to: 'Bill to', second: 'Due date', days: 14, total: 'Total due', pay: 'Payment details', payHint: 'Bank account, UPI ID or payment link' },
  quotation: { title: 'Quotation', prefix: 'QUO-', to: 'Prepared for', second: 'Valid until', days: 30, total: 'Total', pay: 'Terms', payHint: 'For example: 50% in advance, balance on delivery' },
  purchase: { title: 'Purchase order', prefix: 'PO-', to: 'Supplier', second: 'Delivery date', total: 'Order total', pay: 'Payment terms', payHint: 'For example, within 30 days of delivery' },
  receipt: { title: 'Receipt', prefix: 'REC-', to: 'Received from', total: 'Amount paid', method: true },
};
const CURRENCIES = { INR: 'en-IN', USD: 'en-US', EUR: 'en-IE', GBP: 'en-GB', AED: 'en-AE', AUD: 'en-AU', CAD: 'en-CA', SGD: 'en-SG', MYR: 'en-MY', JPY: 'ja-JP', CHF: 'de-CH', ZAR: 'en-ZA', NGN: 'en-NG', KES: 'en-KE', PKR: 'en-PK', BDT: 'en-BD', LKR: 'en-LK', NPR: 'en-IN', PHP: 'en-PH', SAR: 'en-AE', BRL: 'pt-BR', MXN: 'es-MX' };
const TAXES = { none: 'No tax', gst: 'GST, same state (CGST + SGST)', igst: 'GST, other state (IGST)', vat: 'VAT', sales: 'Sales tax', tax: 'Tax' };

export const digitsOf = (cur) => new Intl.NumberFormat('en', { style: 'currency', currency: cur }).resolvedOptions().maximumFractionDigits;
const clean = (s) => s.replace(/[  ]/g, ' ');
const formatter = (cur, style = {}) => { const f = new Intl.NumberFormat(CURRENCIES[cur], { minimumFractionDigits: digitsOf(cur), maximumFractionDigits: digitsOf(cur), ...style }); return (n) => clean(f.format(n)); };
// half cents always round up, whatever the binary fraction (1.005 -> 1.01)
const roundTo = (d) => (n) => Math.sign(n) * Number(`${Math.round(Number(`${Math.abs(n).toFixed(8)}e${d}`))}e-${d}`);

// items: [{ qty, rate, tax }], discount: { value, percent }, mode: a key of TAXES
export function sums(items, { mode = 'none', discount = { value: 0 }, digits = 2 } = {}) {
  const r = roundTo(digits), lines = items.map((i) => r(i.qty * i.rate)), subtotal = r(lines.reduce((a, b) => a + b, 0));
  const off = Math.min(subtotal, Math.max(0, r(discount.percent ? (subtotal * discount.value) / 100 : discount.value)));
  const taxes = [];
  if (mode !== 'none') {
    const groups = new Map();
    items.forEach((i, k) => { if (i.tax > 0) groups.set(i.tax, (groups.get(i.tax) || 0) + lines[k]); });
    for (const [rate, sum] of [...groups].sort((a, b) => a[0] - b[0])) {
      const base = subtotal ? sum - (off * sum) / subtotal : 0; // the discount is shared across the lines, before tax
      if (mode === 'gst') { const half = r((base * rate) / 200); taxes.push([`CGST ${rate / 2}%`, half], [`SGST ${rate / 2}%`, half]); }
      else taxes.push([`${{ igst: 'IGST', vat: 'VAT', sales: 'Sales tax', tax: 'Tax' }[mode]} ${rate}%`, r((base * rate) / 100)]);
    }
  }
  return { lines, subtotal, discount: off, taxes, total: r(subtotal - off + taxes.reduce((a, t) => a + t[1], 0)) };
}

const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const plus = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return d; };
const nice = (v) => (v ? new Date(`${v}T12:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '');
const next = (no) => no.replace(/(\d+)(?!.*\d)/, (n) => String(+n + 1).padStart(n.length, '0'));

/* ---------- PDF ---------- */
async function makePdf(kind, d) {
  const { PDFDocument, rgb } = await loadLib('pdf-lib'), doc = await PDFDocument.create(), type = await pdfText(doc);
  const K = KINDS[kind], [W, H] = d.paper === 'letter' ? [612, 792] : [595.28, 841.89], M = 48, R = W - M;
  const gst = d.mode === 'gst' || d.mode === 'igst', title = gst && K.gstTitle ? K.gstTitle : K.title, taxId = gst ? 'GSTIN' : 'Tax ID';
  const money = formatter(d.currency, { style: 'currency', currency: d.currency }), num = formatter(d.currency), qty = (n) => clean(new Intl.NumberFormat(CURRENCIES[d.currency], { maximumFractionDigits: 3 }).format(n));
  const total = sums(d.items, { mode: d.mode, discount: d.discount, digits: digitsOf(d.currency) });
  doc.setTitle(`${title} ${d.no}`.trim()); if (d.from) doc.setAuthor(d.from.split('\n')[0]);

  let page = doc.addPage([W, H]), y = H - M;
  const grey = '#5f6570';
  const line = (at, w = 0.6, c = 0.82) => page.drawLine({ start: { x: M, y: at }, end: { x: R, y: at }, thickness: w, color: rgb(c, c, c) });
  const left = (s, x, at, o = {}) => type.draw(page, s, { x, y: at, size: 9.5, ...o });
  const right = async (s, x, at, o = {}) => type.draw(page, s, { size: 9.5, ...o, x: x - await type.width(s, o.size || 9.5, o.bold), y: at });
  // a block of wrapped lines; returns the y under it
  async function para(s, x, at, width, o = {}) {
    const size = o.size || 9.5;
    for (const l of await type.wrap(s, size, width, o.bold)) { await left(l, x, at, o); at -= size * 1.42; }
    return at;
  }

  /* top: who it is from, and the number and dates */
  const [first, ...rest] = d.from.split('\n');
  let ly = y;
  if (d.logo) {
    const img = await doc.embedPng(d.logo), s = Math.min(150 / img.width, 56 / img.height, 1);
    page.drawImage(img, { x: M, y: y - img.height * s, width: img.width * s, height: img.height * s });
    ly = y - img.height * s - 18;
  } else ly = y - 13;
  ly = await para(first, M, ly, 270, { size: 13, bold: true }); ly -= 1;
  if (rest.length) ly = await para(rest.join('\n'), M, ly, 270, { color: grey });
  if (d.fromTax) ly = await para(`${taxId}: ${d.fromTax}`, M, ly, 270, { color: grey });

  await right(title, R, y - 20, { size: 24, bold: true });
  let ry = y - 44;
  for (const [k, v] of [['Number', d.no], ['Date', nice(d.date)], [K.second, nice(d.second)], ['Place of supply', gst ? d.place : ''], ['Paid by', K.method ? d.method : '']]) {
    if (!v || !k) continue;
    const lines = await type.wrap(v, 9.5, 120);
    await right(k, R - 128, ry, { color: grey });
    for (const l of lines) { await right(l, R, ry, { bold: k === 'Number' }); ry -= 14; }
  }
  y = Math.min(ly, ry) - 14;

  if (d.to || d.toTax) {
    await left(K.to, M, y, { size: 9, color: grey }); y -= 15;
    const [name, ...addr] = d.to.split('\n');
    if (name) y = await para(name, M, y, 320, { size: 11, bold: true });
    if (addr.length) y = await para(addr.join('\n'), M, y, 320);
    if (d.toTax) y = await para(`${taxId}: ${d.toTax}`, M, y, 320);
    y -= 14;
  }

  if (d.ship) {
    await left('Ship to', M, y, { size: 9, color: grey });
    y = await para(d.ship, M, y - 15, W - 2 * M) - 14;
  }

  /* items. Number columns are as wide as their longest value */
  const taxed = d.mode !== 'none', rows = d.items.map((i, k) => ({ desc: i.desc, hsn: i.hsn, cells: [qty(i.qty), num(i.rate), taxed ? `${qty(i.tax)}%` : null, num(total.lines[k])] }));
  const heads = ['Qty', 'Rate', taxed ? (gst ? 'GST' : 'Tax') : null, `Amount (${d.currency})`], cols = [];
  let x = R;
  for (let c = 3; c >= 0; c--) {
    if (heads[c] === null) continue;
    let w = await type.width(heads[c], 9, true);
    for (const r of rows) w = Math.max(w, await type.width(r.cells[c], 9.5));
    cols[c] = x; x -= w + 16;
  }
  const hsn = gst && rows.some((r) => r.hsn), hsnX = x - 46, descW = (hsn ? hsnX - 10 : x) - M;
  const head = async () => {
    line(y + 4, 1.2, 0.1); y -= 11;
    await left('Description', M, y, { size: 9, bold: true });
    if (hsn) await left('HSN/SAC', hsnX, y, { size: 9, bold: true });
    for (let c = 0; c < 4; c++) if (heads[c] !== null) await right(heads[c], cols[c], y, { size: 9, bold: true });
    y -= 8; line(y); y -= 15;
  };
  const room = async (need, again) => { if (y - need < M + 20) { page = doc.addPage([W, H]); y = H - M; if (again) await head(); } };
  await room(55);
  await head();
  for (const r of rows) {
    const lines = await type.wrap(r.desc, 9.5, descW);
    await room(lines.length * 13.5, true);
    if (hsn) await left(r.hsn, hsnX, y);
    for (let c = 0; c < 4; c++) if (heads[c] !== null) await right(r.cells[c], cols[c], y);
    for (const l of lines) { await left(l, M, y); y -= 13.5; }
    y += 5; line(y); y -= 15;
  }

  /* totals */
  const list = [['Subtotal', num(total.subtotal)], ...(total.discount ? [[d.discount.percent ? `Discount ${qty(d.discount.value)}%` : 'Discount', `-${num(total.discount)}`]] : []), ...total.taxes.map(([k, v]) => [k, num(v)])];
  if (list.length === 1) list.pop(); // nothing between subtotal and total
  await room(list.length * 15 + 40);
  const mid = R - 110;
  for (const [k, v] of list) { await right(k, mid, y, { color: grey }); await right(v, R, y); y -= 15; }
  y -= 6;
  const big = money(total.total), bw = await type.width(big, 14, true);
  await right(big, R, y, { size: 14, bold: true }); await right(K.total, Math.min(mid, R - bw - 16), y, { size: 11, bold: true });
  y -= 34;

  for (const [k, v] of [[K.pay, K.pay ? d.pay : ''], ['Delivery instructions', d.delivery], ['Notes', d.notes]]) {
    if (!v) continue;
    const lines = await type.wrap(v, 9.5, W - 2 * M);
    await room(Math.min(lines.length, 4) * 13.5 + 16);
    await left(k, M, y, { size: 9, color: grey }); y -= 14;
    for (const l of lines) { await room(14); await left(l, M, y); y -= 13.5; }
    y -= 10;
  }
  if (kind === 'purchase') {
    await room(84);
    if (d.signature) {
      const img = await doc.embedPng(d.signature), scale = Math.min(140 / img.width, 50 / img.height);
      page.drawImage(img, { x: R - img.width * scale, y: y - 50, width: img.width * scale, height: img.height * scale });
    }
    page.drawLine({ start: { x: R - 150, y: y - 54 }, end: { x: R, y: y - 54 }, thickness: 0.6 });
    await right('Authorised signature', R, y - 68, { size: 9, color: grey });
  }
  const pages = doc.getPages();
  if (pages.length > 1) for (const [i, p] of pages.entries()) { page = p; await right(`Page ${i + 1} of ${pages.length}`, R, 28, { size: 8, color: grey }); }
  return { blob: new Blob([await doc.save()], { type: 'application/pdf' }), total: big };
}

/* ---------- form ---------- */
const field = (id, label, input, grow) => h('div', { class: `field${grow ? ' grow' : ''}` }, h('label', { for: id }, label), Object.assign(input, { id }));
const text = (props) => h('input', { type: 'text', autocomplete: 'off', ...props });
const area = (rows, placeholder) => h('textarea', { rows, placeholder, style: 'min-height:0' });
const options = (o) => Object.entries(o).map(([v, n]) => h('option', { value: v }, n));

export function bill(kind, root) {
  const purchase = kind === 'purchase';
  let signature = '';
  const K = KINDS[kind], KEY = 'tools.business', store = { // one saved copy of your details serves the document generators
    get() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } },
    set(v) { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch { /* storage is full or blocked: the tool still works */ } },
  };
  const saved = store.get();
  let logo = saved.logo || '', items = [{ desc: '', hsn: '', qty: 1, rate: '', tax: 18 }], run = 0;

  root.append(
    h('div', { class: 'panel stack' },
      h('div', { class: 'cols' },
        h('div', { class: 'stack' }, field('from', purchase ? 'Buyer (your business)' : 'Your business', area(4, 'Name on the first line\nthen your address, phone and email')), field('fromTax', 'Your tax number (optional)', text())),
        h('div', { class: 'stack' }, field('to', K.to, area(4, purchase ? 'Supplier name, address and contact details' : 'Customer name on the first line\nthen their address')), field('toTax', purchase ? 'Supplier tax number (optional)' : 'Customer’s tax number (optional)', text()))),
      purchase && h('div', { class: 'cols' },
        field('ship', 'Ship to (optional)', area(2, 'Delivery address')),
        field('delivery', 'Delivery instructions (optional)', area(2, 'Receiving hours, contact or handling instructions'))),
      h('div', { class: 'row' },
        field('no', `${K.title} number`, text({ style: 'width:150px' })),
        field('date', 'Date', h('input', { type: 'date' })),
        K.second && field('second', K.second, h('input', { type: 'date' })),
        K.method && field('method', 'Paid by', h('select', {}, ['Cash', 'Card', 'Bank transfer', 'UPI', 'Cheque', 'Other'].map((m) => h('option', {}, m)))),
        field('currency', 'Currency', h('select', {}, Object.keys(CURRENCIES).map((c) => h('option', {}, c)))),
        field('mode', 'Tax', h('select', {}, options(TAXES))),
        h('div', { id: 'placef' }, field('place', 'Place of supply', text({ style: 'width:150px', placeholder: 'State' })))),
      purchase && h('div', { class: 'row' },
        h('button', { class: 'btn btn-sm', id: 'signb' }, 'Add signature'),
        h('button', { class: 'btn btn-sm', id: 'signx' }, 'Remove signature'),
        h('input', { type: 'file', id: 'signf', accept: 'image/*', hidden: true }),
        h('span', { class: 'small muted' }, 'Or sign by hand after printing.')),
      h('div', { class: 'row' }, h('button', { class: 'btn btn-sm', id: 'logob' }, 'Add your logo'), h('button', { class: 'btn btn-sm', id: 'logox' }, 'Remove logo'), h('input', { type: 'file', id: 'logof', accept: 'image/*', hidden: true }),
        h('label', { class: 'check' }, h('input', { type: 'checkbox', id: 'keep' }), 'Remember my business details on this device'))),
    h('div', { class: 'panel stack' },
      h('div', { class: 'items', id: 'items' }),
      h('div', { class: 'row' }, h('button', { class: 'btn', id: 'more' }, 'Add a line'), h('span', { class: 'grow' }),
        field('off', 'Discount', h('input', { type: 'number', min: 0, step: 'any', placeholder: '0', style: 'width:110px' })), field('offp', 'Discount in', h('select', {}, options({ percent: '%', amount: 'Amount' })))),
      h('div', { class: 'cols' }, K.pay && field('pay', `${K.pay} (optional)`, area(3, K.payHint)), field('notes', 'Notes (optional)', area(3, purchase ? 'Supplier reference or other terms' : 'Thank you for your business.')))),
    h('div', { class: 'panel stack' },
      h('div', { class: 'row' }, h('div', { class: 'stat grow' }, h('b', { id: 'total' }, '0'), h('span', {}, K.total)),
        field('paper', 'Paper', h('select', {}, options({ a4: 'A4', letter: 'Letter' }))), purchase && h('button', { class: 'btn', id: 'print', disabled: true }, 'Print'), h('button', { class: 'btn btn-primary', id: 'dl' }, 'Download PDF')),
      h('div', { class: 'sheet', id: 'sheet', 'aria-label': 'Preview' }, h('p', { class: 'muted' }, 'Loading the preview…'))),
  );

  const set = (id, v) => { if (v != null && $(`#${id}`)) $(`#${id}`).value = v; };
  $('#keep').checked = Boolean(saved.from);
  for (const k of ['from', 'fromTax', 'currency', 'mode', 'paper', ...(kind === 'invoice' ? ['pay'] : [])]) set(k, saved[k]);
  set('no', saved.no?.[kind] ? next(saved.no[kind]) : `${K.prefix}001`);
  set('date', iso(new Date())); set('second', K.days && iso(plus(K.days)));

  const read = () => ({
    ...Object.fromEntries(['from', 'fromTax', 'to', 'toTax', 'no', 'date', 'second', 'method', 'currency', 'mode', 'place', 'pay', 'notes', 'paper', 'ship', 'delivery'].map((k) => [k, ($(`#${k}`)?.value || '').trim()])),
    logo, signature, discount: { value: +$('#off').value || 0, percent: $('#offp').value === 'percent' },
    items: items.map((i) => ({ desc: i.desc.trim(), hsn: i.hsn.trim(), qty: +i.qty || 0, rate: +i.rate || 0, tax: Math.max(0, +i.tax || 0) })).filter((i) => i.desc || i.rate),
  });
  const keep = (no) => {
    if (!$('#keep').checked) { try { localStorage.removeItem(KEY); } catch { /* storage is blocked, so there is nothing saved */ } return; }
    const d = read(), old = store.get();
    store.set({ ...old, from: d.from, fromTax: d.fromTax, currency: d.currency, mode: d.mode, paper: d.paper, logo, ...(kind === 'invoice' && { pay: d.pay }), no: { ...old.no, ...(no && { [kind]: no }) } });
  };

  function drawItems() {
    const taxed = $('#mode').value !== 'none', gst = /gst/.test($('#mode').value);
    $('#placef').hidden = !gst;
    $('#items').replaceChildren(...items.map((it, i) => {
      const cell = (key, label, props, cls) => h('label', { class: cls }, h('span', { class: i ? 'visually-hidden' : '' }, label), Object.assign(h('input', { ...props, oninput: (e) => { it[key] = e.target.value; update(); } }), { value: it[key] }));
      const numeric = { type: 'number', step: 'any', inputmode: 'decimal' };
      return h('div', { class: 'item' },
        cell('desc', 'Description', { type: 'text' }, 'i-desc'),
        gst && cell('hsn', 'HSN/SAC', { type: 'text' }, 'i-hsn'),
        cell('qty', 'Qty', { ...numeric, min: 0 }, 'i-qty'), cell('rate', 'Rate', numeric, 'i-rate'),
        taxed && cell('tax', 'Tax %', { ...numeric, min: 0 }, 'i-tax'),
        h('button', { class: 'icon-btn', 'aria-label': `Remove line ${i + 1}`, disabled: items.length === 1, onclick: () => { items.splice(i, 1); drawItems(); update(); } }, '✕'));
    }));
  }

  // the preview is the PDF itself, so it always matches the download
  const preview = debounce(async () => {
    const mine = ++run;
    try {
      const { blob } = await makePdf(kind, read());
      if (mine !== run) return;
      const doc = await openPdf(blob), shown = [];
      for (let i = 1; i <= doc.numPages; i++) shown.push(await renderPdfPage(await doc.getPage(i), 1.6));
      if (mine === run) {
        $('#sheet').replaceChildren(...shown);
        if (purchase) $('#print').disabled = !read().items.length;
      }
    } catch (e) { if (mine === run) $('#sheet').replaceChildren(h('p', { class: 'msg bad' }, `The preview could not be drawn: ${e.message}`)); }
  }, 450);
  function update() {
    run++;
    if (purchase) $('#print').disabled = true;
    const d = read();
    $('#total').textContent = formatter(d.currency, { style: 'currency', currency: d.currency })(sums(d.items, { mode: d.mode, discount: d.discount, digits: digitsOf(d.currency) }).total);
    keep(); preview();
  }
  root.addEventListener('input', (e) => { if (e.target.id) update(); });
  $('#mode').addEventListener('change', drawItems);
  $('#more').addEventListener('click', () => { items.push({ desc: '', hsn: '', qty: 1, rate: '', tax: items.at(-1).tax }); drawItems(); $$('.i-desc input').at(-1).focus(); });

  function imageField(id, label, current, setImage) {
    const button = document.getElementById(id + 'b'), remove = document.getElementById(id + 'x'), file = document.getElementById(id + 'f');
    function show(image) {
      button.textContent = (image ? 'Change ' : 'Add ') + label;
      remove.hidden = !image;
    }
    show(current);
    button.onclick = () => file.click();
    remove.onclick = () => { setImage(''); show(''); update(); };
    file.onchange = async () => {
      const [f] = file.files; file.value = '';
      if (!f) return;
      const url = URL.createObjectURL(f);
      try {
        const img = await loadImage(url), k = Math.min(1, 600 / Math.max(img.naturalWidth, img.naturalHeight)), c = document.createElement('canvas');
        c.width = Math.max(1, Math.round(img.naturalWidth * k)); c.height = Math.max(1, Math.round(img.naturalHeight * k));
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        const data = c.toDataURL('image/png');
        setImage(data); show(data); update();
      } catch (e) { toast(e.message, 'error'); }
      finally { URL.revokeObjectURL(url); }
    };
  }
  imageField('logo', 'your logo', logo, (v) => { logo = v; });
  if (purchase) {
    imageField('sign', 'signature', signature, (v) => { signature = v; });
    $('#print').onclick = () => {
      $('#print-paper').textContent = '@page { size: ' + $('#paper').value + '; }';
      window.print();
    };
  }
  $('#dl').addEventListener('click', async () => {
    const d = read();
    if (!d.items.length) { toast('Add at least one line with a description or a rate', 'error'); $('.i-desc input').focus(); return; }
    busy($('#dl'), true);
    try { const { blob } = await makePdf(kind, d); download(blob, `${(d.no || kind).replace(/[\\/:*?"<>|\s]+/g, '-')}.pdf`); keep(d.no); }
    catch (e) { toast(`Could not make the PDF: ${e.message}`, 'error'); }
    busy($('#dl'), false);
  });
  drawItems(); update();
}
