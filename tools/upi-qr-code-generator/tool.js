import { $, $$, copy, download, loadLib, canvasToBlob, toast } from '../../assets/js/site.js';

const value = id => $(id).value.trim();
let revision = 0, ready;

function payment() {
  const pa = value('#vpa'), pn = value('#payee'), amount = value('#amount'), tn = value('#note');
  if (pa && !/^[a-z\d][a-z\d._-]*@[a-z\d][a-z\d.-]*$/i.test(pa)) throw Error('Enter a UPI ID in the form name@bank.');
  if (amount && (!/^\d{1,10}(\.\d{1,2})?$/.test(amount) || +amount <= 0)) throw Error('Use a positive amount with up to two decimal places.');
  const dark = value('#ink');
  const [r,g,b] = dark.slice(1).match(/../g).map(hex => {
    const c = parseInt(hex, 16) / 255;
    return c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4;
  });
  if (1.05 / (.2126*r + .7152*g + .0722*b + .05) < 4.5) throw Error('Choose a darker colour for better contrast against white.');
  if (!pa || !pn) return;
  const params = new URLSearchParams({pa, pn});
  if (amount) params.set('am', Number(amount).toFixed(2));
  params.set('cu', 'INR');
  if (tn) params.set('tn', tn);
  const uri = 'upi://pay?' + params.toString().replaceAll('+', '%20');
  const options = { margin: 4, errorCorrectionLevel: 'M', color: {dark, light: '#ffffff'}, scale: 16 };
  return {uri, options, pa, pn, amount, tn};
}

async function draw() {
  const mine = ++revision;
  ready = null;
  $('#feedback').hidden = $('#qr').hidden = true;
  $('#empty').hidden = false;
  for (const el of $$('#stand b, #stand span')) el.textContent = '';
  for (const btn of $$('#actions button')) btn.disabled = true;
  try {
    const data = payment();
    if (!data) return;
    const mod = await loadLib('qrcode'), qr = mod.default || mod;
    const canvas = await qr.toCanvas(data.uri, data.options);
    if (mine !== revision) return;
    canvas.id = 'qr';
    canvas.setAttribute('aria-label','UPI payment QR code');
    $('#qr').replaceWith(canvas);
    $('#empty').hidden = true;
    $('#merchant').textContent = data.pn;
    $('#address').textContent = data.pa;
    $('#memo').textContent = data.tn;
    $('#sum').textContent = data.amount ? Number(data.amount).toLocaleString('en-IN', {style:'currency', currency:'INR'}) : '';
    ready = {...data, qr};
    for (const btn of $$('#actions button')) btn.disabled = false;
  } catch (e) {
    if (mine !== revision) return;
    $('#feedback').textContent = e.message;
    $('#feedback').hidden = false;
  }
}
$('#payment').addEventListener('input', draw);
$('#reset').onclick = () => { $('#ink').value = '#1b1e23'; draw(); };
$('#link').onclick = e => copy(ready.uri, e.currentTarget);
$('#print').onclick = () => window.print();
$('#png').onclick = async () => download(await canvasToBlob($('#qr')), 'upi.png');
$('#svg').onclick = async () => {
  try {
    const svg = await ready.qr.toString(ready.uri, {...ready.options, type:'svg'});
    download(new Blob([svg], {type:'image/svg+xml'}), 'upi.svg');
  } catch (e) { toast(e.message, 'error'); }
};
draw();
