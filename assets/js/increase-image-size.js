// Makes a JPG or PNG file bigger by adding an unused note inside it. The picture itself is not touched.
import { $, h, controls, result, fields, number, select, button, bar, note, check, problem, num, val, download } from './kit.js';
import { dropZone, fmtBytes, baseName, loadImage, canvasToBlob } from './site.js';

const CRC = Uint32Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1; return n; });
const crc32 = (bytes) => { let c = -1; for (const b of bytes) c = CRC[(c ^ b) & 255] ^ (c >>> 8); return ~c >>> 0; };

function padJpeg(bytes, extra) {
  let at = 2; // after the start marker, step over the camera and format details, which must stay first
  while (bytes[at] === 0xff && bytes[at + 1] >= 0xe0 && bytes[at + 1] <= 0xef) at += 2 + (bytes[at + 2] << 8) + bytes[at + 3];
  const notes = [];
  for (let left = Math.max(4, extra); left > 0;) {
    let size = Math.min(65537, left);
    if (left - size > 0 && left - size < 4) size -= 4; // the last note needs room for its own four-byte header
    const n = new Uint8Array(size).fill(32);
    n.set([0xff, 0xfe, (size - 2) >> 8, (size - 2) & 255]);
    notes.push(n); left -= size;
  }
  return new Blob([bytes.subarray(0, at), ...notes, bytes.subarray(at)], { type: 'image/jpeg' });
}
function padPng(bytes, extra) {
  const chunk = new Uint8Array(Math.max(12, extra)).fill(32), v = new DataView(chunk.buffer);
  v.setUint32(0, chunk.length - 12);
  chunk.set([0x70, 0x61, 0x44, 0x64], 4); // "paDd", a type that image readers skip
  v.setUint32(chunk.length - 4, crc32(chunk.subarray(4, -4)));
  let at = 8;
  const view = new DataView(bytes.buffer);
  while (at < bytes.length && String.fromCharCode(...bytes.subarray(at + 4, at + 8)) !== 'IEND') at += 12 + view.getUint32(at);
  check(at < bytes.length, 'This PNG is damaged.');
  return new Blob([bytes.subarray(0, at), chunk, bytes.subarray(at)], { type: 'image/png' });
}

let source;
const drop = h('div');
controls.append(drop, h('div', { class: 'btn-group' }, [20, 50, 100, 200, 500].map((kb) => button(`${kb} KB`, () => { $('#kb').value = kb; result.replaceChildren(); }))),
  fields(number('kb', 'New size in KB', 50, 1, 20480), select('kind', 'Save as', [['same', 'Same type'], ['image/jpeg', 'JPG'], ['image/png', 'PNG']])),
  bar(button('Increase size', make, true)));
controls.addEventListener('input', () => result.replaceChildren());
dropZone(drop, { accept: 'image/jpeg,image/png,image/webp', label: 'Choose an image', onFiles([f]) {
  source = f; problem(); result.replaceChildren(note(`${f.name} is ${fmtBytes(f.size)} now.`));
  drop.classList.add('compact'); drop.querySelector('strong').textContent = 'Choose another image';
} });

async function make() {
  check(source, 'Choose an image first.');
  check(num('kb') >= 1 && num('kb') <= 20480, 'Enter a size from 1 to 20480 KB.');
  const target = Math.round(num('kb') * 1024), img = await loadImage(source);
  URL.revokeObjectURL(img.src);
  let bytes = new Uint8Array(await source.arrayBuffer());
  const real = bytes[0] === 0xff && bytes[1] === 0xd8 ? 'image/jpeg' : bytes[0] === 0x89 && bytes[1] === 0x50 ? 'image/png' : 'image/webp';
  const type = val('kind') === 'same' ? (real === 'image/webp' ? 'image/jpeg' : real) : val('kind');
  if (type !== real) {
    const c = h('canvas', { width: img.naturalWidth, height: img.naturalHeight }), ctx = c.getContext('2d');
    if (type === 'image/jpeg') { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height); }
    ctx.drawImage(img, 0, 0);
    bytes = new Uint8Array(await (await canvasToBlob(c, type, 0.92)).arrayBuffer());
  }
  if (bytes.length >= target) {
    result.replaceChildren(h('p', {}, `This image is already ${fmtBytes(bytes.length)}, which is ${bytes.length === target ? 'the size you asked for' : `more than ${num('kb')} KB`}. To make it smaller, use `, h('a', { href: '/tools/compress-image-to-kb/' }, 'Compress image to KB'), '.'));
    return;
  }
  const out = (type === 'image/jpeg' ? padJpeg : padPng)(bytes, target - bytes.length), url = URL.createObjectURL(out);
  const check2 = await loadImage(url); // proves the new file still opens
  const name = `${baseName(source.name)}-${num('kb')}kb.${type === 'image/jpeg' ? 'jpg' : 'png'}`;
  result.replaceChildren(h('img', { src: url, alt: 'Your image' }), note(`${fmtBytes(source.size)} → ${fmtBytes(out.size)}, ${check2.naturalWidth} × ${check2.naturalHeight} pixels`), bar(button('Download image', () => download(out, name), true)));
}
