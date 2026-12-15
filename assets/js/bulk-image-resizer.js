import { $, h, controls, result, file, number, select, fields, button, note, check } from './kit.js';
import { downloadZip, fmtBytes, baseName } from './site.js';

const maxFiles = 20;
const maxBytes = 50 * 1024 * 1024;
const maxPixels = 40_000_000;
let selected = [];

const picker = file(
  'images',
  'Choose up to 20 images · JPG, PNG, WebP or AVIF · 50 MB total',
  'image/jpeg,image/png,image/webp,image/avif',
  async files => {
    selected = [];
    result.replaceChildren();
    check(files.length <= maxFiles, 'Choose no more than 20 images.');
    check(files.reduce((sum, item) => sum + item.size, 0) <= maxBytes, 'Keep the selected files under 50 MB in total.');
    selected = files;
    const rows = [];
    for (const item of files) {
      try {
        const bitmap = await createImageBitmap(item);
        const dimensions = bitmap.width + ' × ' + bitmap.height;
        const tooLarge = bitmap.width * bitmap.height > maxPixels;
        bitmap.close();
        rows.push([item.name, dimensions + (tooLarge ? ' · exceeds 40 MP limit' : ''), fmtBytes(item.size)]);
      } catch {
        rows.push([item.name, 'Cannot preview in this browser', fmtBytes(item.size)]);
      }
    }
    const listing = h('table', { class: 'data' },
      h('thead', {}, h('tr', {}, ['File', 'Dimensions', 'Size'].map(text => h('th', {}, text)))),
      h('tbody', {}, rows.map(row => h('tr', {}, row.map(text => h('td', {}, text))))),
    );
    result.replaceChildren(
      h('p', { class: 'muted' }, files.length + ' images selected · ' + fmtBytes(files.reduce((sum, item) => sum + item.size, 0))),
      h('div', { class: 'scroll' }, listing),
      note('Each image is processed in this browser. Images over 40 megapixels are skipped to protect device memory.'),
    );
  },
  true,
);

controls.append(
  picker,
  fields(number('width', 'Maximum width (pixels)', 1600, 64, 8000, 1),
    select('format', 'Output format', [
      ['image/webp', 'WebP · smaller files'],
      ['image/jpeg', 'JPG'],
      ['image/png', 'PNG · transparency'],
    ])),
  button('Resize and download ZIP', async () => {
    check(selected.length > 0, 'Choose images first.');
    const width = Number($('#width').value);
    check(Number.isInteger(width) && width >= 64 && width <= 8000, 'Enter a maximum width from 64 to 8000 pixels.');
    const type = $('#format').value;
    const extension = { 'image/webp': 'webp', 'image/jpeg': 'jpg', 'image/png': 'png' }[type];
    const entries = [], report = [];
    const names = new Map();
    for (const item of selected) {
      let bitmap;
      try {
        bitmap = await createImageBitmap(item);
        const pixels = bitmap.width * bitmap.height;
        check(pixels <= maxPixels, 'Exceeds the 40 megapixel safety limit.');
        const outWidth = Math.min(width, bitmap.width);
        const outHeight = Math.max(1, Math.round(bitmap.height * outWidth / bitmap.width));
        const canvas = document.createElement('canvas');
        canvas.width = outWidth;
        canvas.height = outHeight;
        const context = canvas.getContext('2d');
        check(context, 'This browser could not create an image canvas.');
        if (type === 'image/jpeg') {
          context.fillStyle = '#fff';
          context.fillRect(0, 0, outWidth, outHeight);
        }
        context.imageSmoothingEnabled = true;
        context.imageSmoothingQuality = 'high';
        context.drawImage(bitmap, 0, 0, outWidth, outHeight);
        bitmap.close();
        bitmap = null;
        const blob = await new Promise(resolve => canvas.toBlob(resolve, type, .9));
        check(blob && blob.type === type, 'The browser could not encode this image as ' + extension.toUpperCase() + '.');
        canvas.width = 0;
        canvas.height = 0;
        const base = (baseName(item.name).replace(/[<>:"/\\|?*\u0000-\u001f]/g, '_').trim() || 'image');
        const stem = base + '-' + outWidth + 'px';
        const count = (names.get(stem) || 0) + 1;
        names.set(stem, count);
        entries.push({ name: stem + (count > 1 ? '-' + count : '') + '.' + extension, blob });
        report.push([item.name, 'Resized', outWidth + ' × ' + outHeight + ' · ' + fmtBytes(blob.size)]);
      } catch (error) {
        bitmap?.close();
        report.push([item.name, 'Skipped', error.message || 'Could not resize this image.']);
      }
    }
    check(entries.length > 0, 'No images could be resized. Check the skipped-file list and supported formats.');
    const listing = h('table', { class: 'data' },
      h('thead', {}, h('tr', {}, ['File', 'Status', 'Output'].map(text => h('th', {}, text)))),
      h('tbody', {}, report.map(row => h('tr', {}, row.map(text => h('td', {}, text))))),
    );
    result.replaceChildren(
      h('p', { class: 'muted' }, entries.length + ' resized · ' + (selected.length - entries.length) + ' skipped'),
      h('div', { class: 'scroll' }, listing),
      button('Download ZIP (' + entries.length + ' images)', () => downloadZip(entries, 'resized-images'), true),
      note('JPG output uses a white background for transparent pixels. PNG and WebP retain transparency.'),
    );
  }, true),
  note('Smaller images are not enlarged. The 40 MP per-image limit helps avoid excessive memory use on phones and older devices.'),
);
