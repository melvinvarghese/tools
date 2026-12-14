import { $, h, copy, download, dropZone, loadLib, loadImage } from '../../assets/js/site.js';

const video = $('#camera'), frame = h('canvas'), ctx = frame.getContext('2d', {willReadFrequently:true});
const scans = [], seen = new Set();
let stream, timer, generation = 0, decoder, lastCode, lastTime;
const message = text => { $('#status').textContent = text; };

async function initialise() {
  const z = await loadLib('zxing');
  if (decoder) return;
  const reader = new z.MultiFormatReader(), hints = new Map();
  const names = ['EAN_13','EAN_8','UPC_A','UPC_E','CODE_128','CODE_39','CODE_93','ITF','CODABAR'];
  hints.set(z.DecodeHintType.POSSIBLE_FORMATS, names.map(name => z.BarcodeFormat[name]));
  reader.setHints(hints);
  decoder = () => {
    const bitmap = new z.BinaryBitmap(new z.HybridBinarizer(new z.HTMLCanvasElementLuminanceSource(frame)));
    try {
      const result = reader.decodeWithState(bitmap);
      const value = result.getText(), format = z.BarcodeFormat[result.getBarcodeFormat()].replace('_','-');
      return {value, format};
    } catch (e) {
      if (!(e instanceof z.NotFoundException)) throw e;
    } finally { reader.reset(); }
  };
}

function decode(source, rotate = false) {
  const w = source.videoWidth || source.naturalWidth, h = source.videoHeight || source.naturalHeight;
  if (!w || !h) return;
  const scale = Math.min(1, (source === video ? 1280 : 3000) / Math.max(w, h));
  frame.width = (rotate ? h : w) * scale;
  frame.height = (rotate ? w : h) * scale;
  ctx.fillStyle = 'white'; ctx.fillRect(0,0,frame.width,frame.height);
  if (rotate) { ctx.translate(frame.width, 0); ctx.rotate(Math.PI / 2); }
  ctx.drawImage(source, 0,0,w*scale,h*scale);
  return decoder();
}

function record({value,format}) {
  $('#latest').hidden = false;
  $('#result').textContent = value;
  $('#format').textContent = format;
  if ($('#unique').checked && seen.has(value)) return message('Already scanned. This value was skipped.');
  const time = new Date();
  seen.add(value);
  scans.push({time,value,format});
  $('#log').hidden = false;
  $('#count').textContent = scans.length + (scans.length === 1 ? ' scan' : ' scans');
  $('tbody').prepend(h('tr', {}, h('td',{}, time.toLocaleTimeString()), h('td',{class:'mono'},value), h('td',{},format)));
  message('Barcode found. ' + (stream ? 'Move to the next label.' : ''));
}

function stop() {
  generation++;
  clearTimeout(timer);
  stream?.getTracks().forEach(t => t.stop());
  stream = video.srcObject = null;
  lastCode = null;
  $('#viewer').hidden = $('#stop').hidden = true;
  $('#start').hidden = $('#upload').hidden = $('#next').hidden = false;
  $('#facing').disabled = false;
}

function tick(token) {
  if (token !== generation) return;
  try {
    const code = decode(video);
    if (code) {
      const now = performance.now();
      const repeat = lastCode === code.value && now - lastTime < 1200;
      lastTime = now; lastCode = code.value;
      if (!repeat || !$('#continuous').checked) {
        if (!$('#continuous').checked) stop();
        record(code);
      }
    }
    if (stream) timer = setTimeout(() => tick(token), 180);
  } catch { stop(); message('Could not read the camera frame. Try an image instead.'); }
}

async function start() {
  stop();
  const token = generation;
  if (!navigator.mediaDevices?.getUserMedia) return message('Camera access needs HTTPS or localhost. Choose an image instead.');
  $('#latest').hidden = true;
  $('#start').hidden = $('#upload').hidden = $('#next').hidden = true;
  $('#stop').hidden = false;
  $('#facing').disabled = true;
  message('Starting the camera…');
  try {
    await initialise();
    if (token !== generation) return;
    const feed = await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:$('#facing').value}, width:{ideal:1280}}, audio:false});
    if (token !== generation) return feed.getTracks().forEach(t => t.stop());
    stream = video.srcObject = feed;
    feed.getVideoTracks()[0].onended = () => { if (token === generation) $('#stop').click(); };
    $('#viewer').hidden = false;
    await video.play();
    if (token !== generation) return;
    message('Hold the barcode steady across the yellow line.');
    tick(token);
  } catch {
    if (token !== generation) return;
    stop(); message('Could not start scanning. Check camera access or choose an image.');
  }
}
$('#start').onclick = start;
$('#stop').onclick = () => { stop(); message('Camera stopped.'); };
$('#next').onclick = () => { $('#latest').hidden = true; $('#upload').focus(); message('Choose another image or start the camera.'); };
window.addEventListener('pagehide', stop);
document.addEventListener('visibilitychange', () => { if (document.hidden && !$('#stop').hidden) $('#stop').click(); });

dropZone($('#upload'), {accept:'image/*', label:'Choose a barcode image', hint:'Or drop or paste an image here', async onFiles([file]) {
  stop();
  const token = generation, url = URL.createObjectURL(file);
  $('#latest').hidden = true;
  message('Reading the image…');
  try {
    const [image] = await Promise.all([loadImage(url), initialise()]);
    if (token !== generation) return;
    const result = decode(image) || decode(image, true);
    if (result) record(result);
    else message('No barcode found. Try a sharper image or crop closer to the label.');
  } catch { if (token === generation) message('Could not read the image. Check your connection and try a PNG or JPEG.'); }
  finally { URL.revokeObjectURL(url); }
}});
$('#copy').onclick = e => copy($('#result').textContent, e.currentTarget);
$('#clear').onclick = () => {
  scans.length = 0; seen.clear(); lastCode = null;
  $('tbody').replaceChildren();
  $('#log').hidden = $('#latest').hidden = true;
  $('#result').textContent = '';
  message('History cleared.');
};
$('#csv').onclick = () => {
  // Keep spreadsheet programs from treating a scanned formula as a command.
  const quote = s => '"' + (/^\s*[=+@-]/.test(s) ? "'" : '') + s.replaceAll('"','""') + '"';
  const rows = scans.map(s => [s.time.toISOString(), s.value, s.format].map(quote).join(','));
  download(new Blob([['Time,Value,Format', ...rows].join('\r\n')], {type:'text/csv;charset=utf-8'}), 'barcodes.csv');
};
