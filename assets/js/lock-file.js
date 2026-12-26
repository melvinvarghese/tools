// Locks any file with a password, using the encryption built into the browser.
//
// Layout of a .locked file:
//   "TLOCK1" | 16-byte salt | 8-byte nonce | parts
// Each part holds up to 4 MiB, encrypted with AES-256-GCM. Its IV is the nonce plus the part number, and
// the part number and a "last part" flag are authenticated, so parts cannot be moved, dropped or cut off.
// The first part begins with the length of the original file name (2 bytes) and the name.
// The key comes from the password through PBKDF2 (SHA-256, 600,000 rounds).
import { $, h, controls, result, fields, field, button, bar, note, check, problem, download } from './kit.js';
import { dropZone, fmtBytes } from './site.js';

const MAGIC = new TextEncoder().encode('TLOCK1'), PART = 4 * 1048576, HEAD = 30, LIMIT = 1024 * 1048576;
let file, locked = false;
const drop = h('div'), status = note(''), output = h('div', { class: 'stack' });
const again = field('again', 'Type the password again', '', { type: 'password', autocomplete: 'new-password' });
const go = button('Lock file', run, true);
const form = h('div', { class: 'stack', hidden: true }, fields(field('secret', 'Password', '', { type: 'password', autocomplete: 'new-password' }), again), h('label', { class: 'check' }, h('input', { type: 'checkbox', id: 'show' }), 'Show password'), bar(go));
controls.append(drop, form); result.append(status, output);
$('#show').onchange = () => { for (const id of ['secret', 'again']) $(`#${id}`).type = $('#show').checked ? 'text' : 'password'; };
form.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.matches('input')) go.click(); });

dropZone(drop, { label: 'Choose a file', hint: 'Any file, to lock it. Choose a .locked file to open it again.', async onFiles([f]) {
  problem(); output.replaceChildren();
  const start = new Uint8Array(await f.slice(0, MAGIC.length).arrayBuffer());
  file = f; locked = start.length === MAGIC.length && start.every((b, i) => b === MAGIC[i]);
  form.hidden = false; again.hidden = locked; go.textContent = locked ? 'Unlock file' : 'Lock file';
  status.textContent = `${f.name}, ${fmtBytes(f.size)}`;
  drop.classList.add('compact'); drop.querySelector('strong').textContent = 'Choose another file';
} });

async function keyFrom(password, salt) {
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(password.normalize('NFC')), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: 600000 }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
}
function part(nonce, n, last) {
  const iv = new Uint8Array(12), more = new Uint8Array(5);
  iv.set(nonce); new DataView(iv.buffer).setUint32(8, n);
  new DataView(more.buffer).setUint32(0, n); more[4] = last ? 1 : 0;
  return { name: 'AES-GCM', iv, additionalData: more };
}
async function lock(password) {
  const salt = crypto.getRandomValues(new Uint8Array(16)), nonce = crypto.getRandomValues(new Uint8Array(8)), key = await keyFrom(password, salt);
  const name = new TextEncoder().encode(file.name), body = new Blob([new Uint8Array([name.length >> 8, name.length & 255]), name, file]), out = [MAGIC, salt, nonce];
  for (let n = 0, at = 0; at < body.size; n++, at += PART) {
    out.push(new Blob([await crypto.subtle.encrypt(part(nonce, n, at + PART >= body.size), key, await body.slice(at, at + PART).arrayBuffer())]));
    status.textContent = `Locking: ${Math.min(100, Math.round(((at + PART) / body.size) * 100))}%`;
  }
  return { blob: new Blob(out, { type: 'application/octet-stream' }), name: `${file.name}.locked` };
}
async function unlock(password) {
  const head = new Uint8Array(await file.slice(0, HEAD).arrayBuffer()), nonce = head.slice(22, 30), key = await keyFrom(password, head.slice(6, 22)), step = PART + 16, out = [];
  let name = 'unlocked-file';
  check(file.size > HEAD, 'This locked file is cut short.');
  for (let n = 0, at = HEAD; at < file.size; n++, at += step) {
    let bytes;
    try { bytes = new Uint8Array(await crypto.subtle.decrypt(part(nonce, n, at + step >= file.size), key, await file.slice(at, at + step).arrayBuffer())); }
    catch { throw Error(n ? 'This file is damaged or incomplete.' : 'That password does not open this file. If you are sure it is right, the file may be damaged.'); }
    if (!n) { const size = (bytes[0] << 8) + bytes[1]; name = new TextDecoder().decode(bytes.subarray(2, 2 + size)); bytes = bytes.subarray(2 + size); }
    out.push(new Blob([bytes]));
    status.textContent = `Unlocking: ${Math.min(100, Math.round(((at + step) / file.size) * 100))}%`;
  }
  return { blob: new Blob(out), name };
}
async function run() {
  check(file, 'Choose a file first.');
  check(file.size <= LIMIT, 'Choose a file up to 1 GB.');
  const password = $('#secret').value;
  check(password, 'Enter a password.');
  if (!locked) { check(password.length >= 8, 'Use at least 8 characters. Longer is safer.'); check(password === $('#again').value, 'The two passwords are not the same.'); }
  output.replaceChildren();
  try {
    const done = await (locked ? unlock : lock)(password);
    status.textContent = locked ? 'Unlocked.' : 'Locked. Keep the password safe: without it, nobody can open this file, including you.';
    output.replaceChildren(bar(button(`Download ${done.name}`, () => download(done.blob, done.name), true), note(fmtBytes(done.blob.size))));
  } catch (e) { status.textContent = ''; throw e; }
}
