// How-to steps and questions for the PDF tools. [[slug]] links to another tool.
// Keep answers short and complete on their own: search engines and AI answers quote them as they are.
export default {
  'merge-pdf': {
    how: 'merge PDF files',
    steps: [
      'Choose the PDF files, or drop them on the box.',
      'Use the arrows to put the files in the order you want.',
      'Press Merge PDFs to download one combined PDF.',
    ],
    faq: [
      ['Are my PDFs uploaded when I merge them?', 'No. The files are joined by your browser on your own device and are never sent to a server. That makes it safe for contracts, bank statements and ID documents.'],
      ['Can I merge PDFs with different page sizes?', 'Yes. Every page keeps its original size and orientation, so an A4 letter and a US Letter form can sit in the same file. To make all pages one size afterwards, use [[resize-pdf]].'],
      ['How do I change the page order after merging?', 'Open the merged file in [[organize-pdf]] to move pages around, or in [[delete-pdf-pages]] to remove pages you do not need.'],
    ],
  },
  'split-pdf': {
    how: 'split a PDF',
    steps: [
      'Choose the PDF you want to split.',
      'Type the pages to keep, like 1-3, 5, 8-, or pick Save every page as a separate PDF.',
      'Press Split PDF to download the new PDF, or a ZIP with one PDF per page.',
    ],
    faq: [
      ['How do I extract only some pages from a PDF?', 'Choose Extract pages into one PDF and type the pages, such as 2-4, 7. Use a hyphen for a range and commas between parts. An open range like 8- runs to the last page.'],
      ['Does splitting a PDF reduce its quality?', 'No. Pages are copied as they are, so text stays sharp and selectable and images keep their resolution. Only the pages you leave out are removed.'],
      ['Can I split a PDF into single pages?', 'Yes. Choose Save every page as a separate PDF. You get a ZIP file with one PDF for each page, numbered in order.'],
    ],
  },
  'compress-pdf': {
    how: 'compress a PDF',
    steps: [
      'Choose the PDF.',
      'Pick Balanced, Smallest file or Best quality.',
      'Press Download compressed PDF.',
    ],
    faq: [
      ['How does this tool make a PDF smaller?', 'Each page is redrawn as a compressed JPEG image at a lower resolution. This shrinks scanned documents, photos and slides the most.'],
      ['Can I still select text after compressing?', 'No. Each page becomes an image, so the text can no longer be selected, copied or searched. Keep your original file if you need the text.'],
      ['Why did my PDF not get much smaller?', 'PDFs that are mostly typed text are already small, and turning their pages into images may not help. Compression works best on scans and image-heavy files. Choose Smallest file for the biggest reduction.'],
      ['Is it safe to compress private documents here?', 'Yes. The PDF is compressed in your browser and never uploaded, so payslips, statements and ID scans stay on your device.'],
    ],
  },
  'rotate-pdf': {
    how: 'rotate PDF pages',
    steps: [
      'Choose the PDF.',
      'Pick 90° clockwise, 180° or 90° counter-clockwise.',
      'Leave Pages empty to turn every page, or list pages like 2, 5-7.',
      'Press Rotate and download.',
    ],
    faq: [
      ['Can I rotate just one page of a PDF?', 'Yes. Type that page number in the Pages box, for example 3. You can list several pages and ranges, like 1, 4-6. Pages you do not list stay as they are.'],
      ['Is the rotation saved permanently?', 'Yes. The new rotation is saved in the PDF, so the pages show the right way up in every PDF reader, browser and printer.'],
      ['Does rotating a PDF lose quality?', 'No. Rotating only changes the direction each page is shown in. Text and images are not redrawn, so nothing is lost.'],
    ],
  },
  'delete-pdf-pages': {
    how: 'delete pages from a PDF',
    steps: [
      'Choose the PDF. Every page appears as a thumbnail.',
      'Click the pages you want to remove. Click a page again to keep it.',
      'Press Save PDF to download the file without those pages.',
    ],
    faq: [
      ['How do I remove a blank page from a PDF?', 'Open the PDF here, click the blank page to mark it for removal, and press Save PDF. The other pages keep their order and quality.'],
      ['Is my original PDF changed?', 'No. Your file is only read. The tool saves a new copy without the removed pages, so you can always start again from the original.'],
      ['Are the PDF pages uploaded to show the thumbnails?', 'No. Thumbnails are drawn by your browser, and the new PDF is made on your device. Nothing is sent to a server.'],
    ],
  },
  'organize-pdf': {
    how: 'reorder PDF pages',
    steps: [
      'Choose the PDF.',
      'Move pages with the arrows, or press Reverse order.',
      'Press Save PDF to download the pages in the new order.',
    ],
    faq: [
      ['How do I reverse the page order of a PDF?', 'Open the PDF, press Reverse order, then Save PDF. This fixes scans that came out of the scanner back to front.'],
      ['Does reordering pages change the quality?', 'No. Pages are copied into the new order without being redrawn, so text stays selectable and images stay sharp.'],
      ['Can I also remove or rotate pages?', 'Yes, in separate steps. Save the reordered file, then open it in [[delete-pdf-pages]] or [[rotate-pdf]].'],
    ],
  },
  'add-page-numbers': {
    how: 'add page numbers to a PDF',
    steps: [
      'Choose where the numbers go, a format such as Page 1 of 10, and a text size.',
      'To leave a cover page unnumbered, set Skip first pages to 1.',
      'Add your PDF. The numbered copy downloads.',
    ],
    faq: [
      ['How do I start page numbering at a different number?', 'Set Start at to the number you want on the first numbered page. Use Skip first pages as well to leave a cover or contents page without a number.'],
      ['Can I number pages as "Page 1 of 10"?', 'Yes. Choose Page 1 of 10 or 1 / 10 in Format. The total is the number on the last page, so skipped pages are not counted.'],
      ['Where on the page can the numbers go?', 'At the top or the bottom of each page, on the left, in the centre or on the right.'],
    ],
  },
  'watermark-pdf': {
    how: 'watermark a PDF',
    steps: [
      'Type the watermark text, such as CONFIDENTIAL or DRAFT.',
      'Choose a colour, how strong it looks and a layout: diagonal, flat or repeated.',
      'Add your PDF. The watermarked copy downloads.',
    ],
    faq: [
      ['Does the watermark go on every page?', 'Yes. The same text is stamped on every page of the PDF, in the layout you chose.'],
      ['Can a text watermark be removed later?', 'Someone with a PDF editor can sometimes remove a text watermark. For documents that must not be reused, a repeated watermark across the page is harder to remove cleanly.'],
      ['Can I use letters like é or ₹ in the watermark?', 'Accented Latin letters such as é and ü work. Symbols outside the standard PDF font, such as ₹ or Hindi script, cannot be drawn, and the tool tells you when that happens.'],
    ],
  },
  'jpg-to-pdf': {
    how: 'convert images to PDF',
    steps: [
      'Choose JPG, PNG or WebP images, or drop them on the box.',
      'Put them in order with the arrows.',
      'Pick a page size and margin, then press Create PDF.',
    ],
    faq: [
      ['How do I put several photos into one PDF?', 'Choose all the photos at once, arrange them with the arrows and press Create PDF. Each image goes on its own page, in that order.'],
      ['What page size should I choose?', 'Same as image makes each page fit its photo exactly. Choose A4 or US Letter if the PDF will be printed or submitted to a form that expects a standard page.'],
      ['Are my photos compressed when they go into the PDF?', 'JPG photos go in unchanged, at full quality. To make the PDF smaller, shrink the photos first with [[compress-image]].'],
    ],
  },
  'pdf-to-jpg': {
    how: 'convert a PDF to JPG images',
    steps: [
      'Choose the PDF.',
      'Pick JPG or PNG and a quality: Screen, Sharp or Print.',
      'Download single pages, or press Download all to get a ZIP.',
    ],
    faq: [
      ['Which quality should I choose?', 'Screen (72 dpi) is enough for viewing and sharing. Sharp (144 dpi) suits zooming in. Print (288 dpi) gives the biggest, most detailed images for printing.'],
      ['JPG or PNG: which is better for PDF pages?', 'JPG makes smaller files and suits scans and photos. PNG keeps text and lines perfectly crisp but makes larger files.'],
      ['Can I convert just one page?', 'Yes. Every page is shown with its own download button, so you can save only the pages you need.'],
    ],
  },
  'pdf-to-text': {
    how: 'copy text from a PDF',
    steps: [
      'Choose the PDF.',
      'Wait while each page is read. The text appears in the box.',
      'Press Copy text, or Download .txt.',
    ],
    faq: [
      ['Why is no text found in my PDF?', 'The PDF is probably a scan, which holds pictures of pages rather than text. Save the pages with [[pdf-to-jpg]], then read them with [[image-to-text]].'],
      ['Does it keep tables and columns?', 'Text comes out in reading order, line by line. Tables and columns become plain lines of text, so their layout is not kept.'],
      ['Is the text extracted on my device?', 'Yes. The PDF is read by your browser and its text never leaves your device.'],
    ],
  },
  'sign-pdf': {
    how: 'sign a PDF',
    steps: [
      'Draw your signature in the box, or add a picture of it.',
      'Open the PDF and go to the page that needs signing.',
      'Click where the signature goes. Drag it to move it and use the slider to resize it.',
      'Press Download signed PDF.',
    ],
    faq: [
      ['Is a signature added this way legally valid?', 'A drawn signature on a PDF is accepted for many everyday documents, such as forms and agreements. It is not a certificate-based digital signature, which some government and legal filings require.'],
      ['Can I sign more than one page?', 'Yes. Move between pages with the arrows and click each place that needs a signature.'],
      ['Is my signature stored anywhere?', 'No. Your signature and the PDF stay in your browser and are gone when you close the page.'],
    ],
  },
  'crop-pdf': {
    how: 'crop a PDF',
    steps: [
      'Choose the PDF.',
      'Set how many millimetres to trim from the top, right, bottom and left.',
      'Check the preview, then press Download cropped PDF.',
    ],
    faq: [
      ['Does cropping delete the trimmed part?', 'No. Cropping hides the margins but keeps them in the file. Text and images stay sharp and selectable.'],
      ['Can I crop each page differently?', 'No. The same crop applies to every page. To crop one page differently, take it out first with [[split-pdf]].'],
      ['Why should I crop a PDF?', 'Trimming wide margins makes a PDF easier to read on a phone or e-reader, and removes scanner edges from scanned pages.'],
    ],
  },
  'resize-pdf': {
    how: 'resize PDF pages',
    steps: [
      'Choose a size such as A4 or Letter, or set your own in millimetres.',
      'Pick an orientation and a margin.',
      'Add your PDF. The resized copy downloads.',
    ],
    faq: [
      ['How do I change a PDF from Letter to A4?', 'Choose A4, then add your PDF. Each page is scaled to fit A4 and centred, without being stretched.'],
      ['Does resizing make text blurry?', 'No. Pages are scaled, not turned into images, so text stays sharp and selectable at any size.'],
      ['What does Match each page do?', 'It keeps each page in portrait or landscape to match the original, so a landscape chart is not squeezed onto a portrait page.'],
    ],
  },
  'grayscale-pdf': {
    how: 'make a PDF black and white',
    steps: [
      'Choose a quality. Tick Pure black and white for text documents.',
      'Add your PDF.',
      'Wait while each page is converted. The grayscale PDF downloads.',
    ],
    faq: [
      ['Why convert a PDF to black and white?', 'Some offices and online forms ask for grayscale documents, and black-and-white files often print faster and use less colour ink.'],
      ['Can I still select text afterwards?', 'No. Each page is redrawn as a grayscale image, so text can no longer be selected or searched. Keep the original if you need that.'],
      ['What does Pure black and white do?', 'It removes every grey, so each pixel is black or white. This gives the crispest result for typed text and signatures, but not for photos.'],
    ],
  },
  'pdf-metadata': {
    how: 'edit PDF metadata',
    steps: [
      'Choose the PDF. Its current title, author and other details appear.',
      'Change the fields you want. Leave a field empty to remove it.',
      'Press Download PDF.',
    ],
    faq: [
      ['What is PDF metadata?', 'It is the hidden information stored in a PDF: title, author, subject, keywords and the app that made it. It shows in document properties and in some search results.'],
      ['How do I remove the author name from a PDF?', 'Open the PDF, empty the Author field, and press Download PDF. Press Clear every field to remove all the details at once.'],
      ['Does editing metadata change the pages?', 'No. Only the document details change. The pages, text and images are kept exactly as they were.'],
    ],
  },
};
