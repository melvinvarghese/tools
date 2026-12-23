import { $, $$, h as hElement, loadLib, debounce, download, downloadZip, busy, toast } from '../../assets/js/site.js';
import { parseCsv } from '../../assets/js/csv.js';

const val = id => $('#'+id).value.trim(), num = id => Number(val(id));
const limit = 1000;
let mode = 'series', batch, index = 0, revision = 0;
const fail = message => { throw Error(message); };

async function values() {
  if (mode === 'series') {
    const first = num('start'), last = num('end');
    if (![first,last].every(Number.isSafeInteger) || first > last) fail('Use whole numbers in ascending order.');
    if (last-first >= limit) fail('Use up to 1,000 labels at a time.');
    return Array.from({length:last-first+1}, (_,i) => [val('prefix')+String(first+i).padStart(num('digits'),'0')+val('suffix')]);
  }
  if (mode === 'manual') return val('list').split(/\r?\n/).filter(x => x.trim()).map(x => [x]);
  const file = $('#file').files[0], header = $('#header').checked;
  if (!file) fail('Choose a CSV file to preview your labels.');
  if (file.size > 1024*1024) fail('Choose a CSV smaller than 1 MB.');
  return parseCsv(await file.text(), ',').slice(header ? 1 : 0);
}

function layout() {
  for (const el of $$('#settings input[type=number]')) {
    if (el.disabled || el.closest('[hidden]') || el.validity.valid) continue;
    fail($('label',el.parentNode).textContent + ' — ' + el.validationMessage);
  }
  const roll = val('paper') === 'roll', h = num('height');
  const margin = roll ? 0 : num('margin'), gap = roll ? 0 : num('gap');
  const requestedColumns = roll ? 0 : num('columns');
  const maxWidth = requestedColumns ? Math.floor((210 - 2*margin - (requestedColumns-1)*gap) * 10 / requestedColumns + 1e-6) / 10 : 0;
  const w = requestedColumns ? Math.min(num('width'), maxWidth) : num('width');
  if (requestedColumns && w < 20) fail('This column count leaves less than 20 mm per label. Reduce the columns, margins or gap.');
  const W = roll ? w : 210, H = roll ? h : 297;
  const fit = (size,label) => Math.floor((size - 2*margin + gap + 1e-6) / (label + gap));
  const columns = roll ? 1 : num('columns') || fit(W,w), rows = roll ? 1 : num('rows') || fit(H,h);
  if (columns < 1 || rows < 1 || rows > fit(H,h)) fail('The grid does not fit on A4. Reduce the label size, margins or gap, or use automatic rows.');
  return {w,h,W,H,margin,gap,columns,rows,perPage:columns*rows};
}

function encode(barcode, row, i, layout) {
  const [value, name, price] = row.map(x => x.trim());
  if (row.length > 3) fail('Row '+(i+1)+' has more than three columns. Quote any names or prices containing commas.');
  const format = val('format'), target = {};
  const hints = {EAN13:'12 or 13 digits', EAN8:'7 or 8 digits', UPC:'11 or 12 digits', ITF14:'13 or 14 digits', CODE39:'uppercase letters, numbers or Code 39 symbols', CODE128:'printable ASCII characters'};
  try {
    if (!/^[ -~]{1,80}$/.test(value) || (format === 'CODE39' && /[a-z]/.test(value))) throw Error();
    barcode(target, value, {format, flat:true});
  } catch { fail('Value '+(i+1)+' is invalid. Use '+hints[format]+' and check any supplied check digit.'); }
  const bits = target.encodings.map(e => e.data).join('');
  const text = target.encodings.map(e => e.text).join('') || value;
  const caption = [name || val('product'), price || val('price')].filter(Boolean).join('   ');
  if (caption.length > 100) fail('Shorten the product and price on label '+(i+1)+'.');
  if (layout.w / (bits.length + 24) < .19) fail('Label '+(i+1)+' is too narrow for this barcode. Increase its width or shorten the value.');
  return {bits, text, caption, show:$('#show').checked};
}

// Whole pixels per module and quiet zones on both sides keep the bars distinct.
function png(item, {w,h}) {
  const scale = Math.max(6, Math.min(12, 1600 / Math.max(w,h)));
  const c = document.createElement('canvas');
  c.width = Math.round(w*scale); c.height = Math.round(h*scale);
  const ctx = c.getContext('2d'), {bits,text,caption,show} = item;
  ctx.fillStyle = '#fff'; ctx.fillRect(0,0,c.width,c.height);
  ctx.fillStyle = '#000'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const line = Math.round(Math.min(4*scale, c.height*.22)), pad = Math.ceil(scale);
  const write = (s,y) => {
    ctx.font = Math.floor(line*.76)+'px Arial, sans-serif';
    ctx.fillText(s,c.width/2,y,c.width-pad*2);
  };
  if (caption) write(caption,pad+line/2);
  if (show) write(text,c.height-pad-line/2);
  const top = pad + (caption ? line : 0), bottom = c.height - pad - (show ? line : 0);
  const unit = Math.floor(c.width / (bits.length + 24));
  const x = Math.floor((c.width - unit*bits.length)/2);
  for (let i=0; i<bits.length; i++) if (bits[i] === '1') ctx.fillRect(x+i*unit,top,unit,bottom-top);
  return c.toDataURL();
}

function position(i) {
  const {columns,margin,gap,w,h,perPage} = batch;
  return [margin + (i%columns)*(w+gap), margin + Math.floor((i%perPage)/columns)*(h+gap)];
}
function sheet(page, print = false) {
  const {W,H,w,h,perPage,items} = batch;
  const el = hElement('div', {class:'page'});
  el.style.cssText = 'aspect-ratio:'+W+'/'+H+';'+(print ? 'width:'+W+'mm;height:'+H+'mm' : '');
  for (let i = page*perPage; i < Math.min((page+1)*perPage,items.length); i++) {
    const [x,y] = position(i), item = items[i];
    const img = new Image();
    img.src = png(item,batch); img.alt = item.text;
    img.style.cssText = 'left:'+x/W*100+'%;top:'+y/H*100+'%;width:'+w/W*100+'%;height:'+h/H*100+'%';
    if (!print) {
      img.title = 'Download '+item.text; img.tabIndex = 0; img.setAttribute('role','button');
      img.onclick = () => download(img.src,'label-'+(i+1)+'.png');
      img.onkeydown = e => { if (['Enter',' '].includes(e.key)) { e.preventDefault(); img.click(); } };
    }
    el.append(img);
  }
  return el;
}

function preview(page) {
  index = page;
  $('#sheet').replaceChildren(sheet(page));
  $('#page').textContent = 'Page '+(page+1)+' of '+batch.pages;
  $('#nav').hidden = batch.pages < 2;
  $('#prev').disabled = page === 0;
  $('#next').disabled = page === batch.pages-1;
  $('#summary').textContent = batch.items.length+' labels · '+batch.columns+' × '+batch.rows+' per page · '+batch.w+' × '+batch.h+' mm';
}
const enable = on => { for (const btn of $$('#exports button')) btn.disabled = !on; };
const generate = debounce(async token => {
  try {
    const grid = layout(), copies = num('copies'), rows = await values();
    if (!rows.length) fail('Add at least one value.');
    if (rows.length*copies > limit || rows.length*copies*grid.w*grid.h > 3000000) fail('Split the batch into smaller runs. The limit is 1,000 labels or 3 square metres of labels.');
    const {default:barcode} = await loadLib('jsbarcode');
    if (token !== revision) return;
    const items = rows.flatMap((row,i) => Array(copies).fill(encode(barcode,row,i,grid)));
    batch = {...grid,items,pages:Math.ceil(items.length/grid.perPage)};
    if (grid.w < num('width')) $('#width-help').textContent = 'Fitted label width: '+grid.w+' mm.';
    preview(0); enable(true);
  } catch (e) {
    if (token !== revision) return;
    $('#summary').textContent = 'Preview unavailable';
    $('#error').textContent = e.message; $('#error').hidden = false;
  }
}, 160);
function refresh() {
  const roll = val('paper') === 'roll';
  $('#grid').hidden = roll;
  $('#width-help').textContent = roll ? '' : 'Labels narrow automatically when needed to fit your column count.';
  $('#sheet').replaceChildren();
  $('#nav').hidden = $('#error').hidden = true;
  $('#page').textContent = ''; $('#summary').textContent = 'Preparing preview…';
  enable(false); generate(++revision);
}
for (const btn of $$('[data-mode]')) btn.onclick = () => {
  mode = btn.dataset.mode;
  for (const b of $$('[data-mode]')) {
    b.setAttribute('aria-pressed',String(btn === b));
    $('#'+b.dataset.mode).hidden = btn !== b;
  }
  refresh();
};
$('#settings').oninput = refresh;
$('#prev').onclick = () => preview(index-1);
$('#next').onclick = () => preview(index+1);

async function exportLabels(btn) {
  const {W,H,w,h,items,pages} = batch, pt = 72/25.4;
  const printout = hElement('div',{id:'printout'});
  busy(btn,true); enable(false); $('#settings').disabled = true;
  try {
    if (btn.id === 'print') {
      $('#paperRule').textContent = '@page { margin:0;size:'+W+'mm '+H+'mm }';
      document.body.append(printout);
      for (let p=0;p<pages;p++) printout.append(sheet(p,true));
      await Promise.all($$('img',printout).map(img => img.decode()));
      window.print();
      return;
    }
    const pdf = btn.id === 'pdf' && await (await loadLib('pdf-lib')).PDFDocument.create();
    let page;
    const files = [], images = new Map();
    for (const [i,item] of items.entries()) {
      if (i%20 === 0) {
        btn.textContent = (i+1)+' / '+items.length;
        await new Promise(resolve => setTimeout(resolve,0));
      }
      if (pdf) {
        if (i%batch.perPage === 0) page = pdf.addPage([W*pt,H*pt]);
        if (!images.has(item)) images.set(item, await pdf.embedPng(png(item,batch)));
        const [x,y] = position(i);
        page.drawImage(images.get(item), {x:x*pt,y:(H-y-h)*pt,width:w*pt,height:h*pt});
      } else {
        files.push({name:'label-'+String(i+1).padStart(4,'0')+'.png',blob:await (await fetch(png(item,batch))).blob()});
      }
    }
    if (pdf) download(new Blob([await pdf.save()],{type:'application/pdf'}),'labels.pdf');
    else await downloadZip(files,'labels.zip');
  } catch (e) { toast('Export failed. '+e.message,'error'); }
  finally { printout.remove(); busy(btn,false); enable(true); $('#settings').disabled = false; }
}
for (const btn of $$('#exports button')) btn.onclick = () => exportLabels(btn);
refresh();
