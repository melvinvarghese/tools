import { $, dropZone, loadLib, toast } from '../../assets/js/site.js';

let chapterCount = 0;

dropZone($('#drop'), {
  accept: '.epub,application/epub+zip',
  label: 'Choose an EPUB book',
  hint: 'or drop an unprotected .epub file here. It stays on your device.',
  onFiles: async ([file]) => {
    try {
      $('#work').hidden = false;
      $('#info').textContent = 'Opening book…';
      $('#book').replaceChildren();
      chapterCount = 0;

      const { default: ePub } = await loadLib('epubjs');
      const book = ePub(await file.arrayBuffer());
      await book.ready;
      const meta = await book.loaded.metadata;
      await book.loaded.spine;
      $('#title').textContent = meta.title || file.name;

      const sections = book.spine.items.filter((section) => section.linear !== 'no');
      for (const [index, section] of sections.entries()) {
        $('#info').textContent = `Reading chapter ${index + 1} of ${sections.length}…`;
        const chapterDoc = await book.load(section.href);
        const body = chapterDoc.body || chapterDoc.documentElement;
        const heading = body.querySelector('h1,h2,h3,h4')?.textContent?.trim() || `Chapter ${index + 1}`;
        const semanticText = [...body.querySelectorAll('h1,h2,h3,h4,h5,h6,p,li,blockquote,pre')]
          .map((node) => node.textContent.trim())
          .filter(Boolean)
          .join('\n\n');
        const text = (body.innerText || semanticText || body.textContent || '')
          .replace(/\u00a0/g, ' ')
          .replace(/[ \t]+/g, ' ')
          .trim();
        if (!text) continue;

        const chapter = document.createElement('section');
        chapter.className = 'epub-chapter';
        const title = document.createElement('h2');
        title.textContent = heading;
        chapter.append(title);
        for (const paragraph of text.split(/\n\s*\n/).map((part) => part.trim()).filter(Boolean)) {
          const p = document.createElement('p');
          p.textContent = paragraph;
          chapter.append(p);
        }
        $('#book').append(chapter);
        chapterCount++;
      }
      book.destroy();
      if (!chapterCount) throw new Error('No readable chapter text was found.');
      $('#info').textContent = `Loaded ${chapterCount} text chapters from ${file.name}. Images and original page layout are not included.`;
    } catch (error) {
      $('#info').textContent = 'Could not open this EPUB. It may be damaged, encrypted or DRM-protected.';
      toast(error.message || 'Could not open this EPUB.', 'error');
    }
  },
});

$('#print').addEventListener('click', () => {
  if (!chapterCount) return;
  const popup = window.open('', '_blank');
  if (!popup) return toast('Allow the print window in your browser, then try again.', 'error');

  const title = $('#title').textContent || 'EPUB export';
  const safeTitle = title.replace(/[&<>\"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '\"': '&quot;' })[c]);
  let printed = false;
  const print = () => { if (!printed && !popup.closed) { printed = true; popup.print(); } };
  popup.addEventListener('load', print, { once: true });
  popup.document.open();
  popup.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>${safeTitle}</title><style>body{max-width:760px;margin:36px auto;padding:0 24px;font:16px/1.6 Georgia,serif;color:#202124}h1,h2{break-after:avoid}.epub-chapter:not(:first-child){break-before:page}p{orphans:3;widows:3}@media print{body{margin:0 auto}}</style></head><body><h1>${safeTitle}</h1>${$('#book').innerHTML}</body></html>`);
  popup.document.close();
  setTimeout(print, 1200);
});
