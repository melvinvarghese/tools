// How-to steps and questions for the PDF tools. [[slug]] links to another tool.
// Keep answers short and complete on their own: search engines and AI answers quote them as they are.
export default {
  'heic-to-pdf': {
    how: 'convert HEIC photos to PDF',
    steps: ['Choose one or more HEIC or HEIF photos.', 'Set the page size and margin.', 'Create and download a PDF with one photo on each page.'],
    faq: [
      ['Can I add several HEIC photos to one PDF?', 'Yes. Choose several photos and the PDF uses their selected order, with one photo on each page.'],
      ['Are the photos uploaded?', 'No. HEIC decoding and PDF creation happen in your browser. A conversion library is downloaded from a public CDN when needed.'],
      ['Will this make a searchable PDF?', 'No. Each photo is placed as an image. Use Scanned PDF to text if you need to recognize words with OCR.'],
    ],
  },
  'tiff-to-pdf': {
    how: 'convert TIFF scans to PDF',
    steps: ['Choose one or more TIFF or TIF files.', 'Set the page size and margin. Multi-page TIFF files add one PDF page per image frame.', 'Create and download the PDF.'],
    faq: [
      ['Does it support multi-page TIFF files?', 'Yes. Each TIFF frame becomes a separate PDF page in the output. Very large scans can use significant browser memory.'],
      ['Is the PDF searchable?', 'No. The pages contain images. For text recognition, run the downloaded PDF through Scanned PDF to text.'],
      ['Are TIFF files uploaded?', 'No. TIFF decoding and PDF creation happen in your browser. The decoder library is downloaded from a public CDN when needed.'],
    ],
  },
  'epub-to-pdf': {
    how: 'export an EPUB book as a PDF',
    steps: ['Choose an unprotected EPUB file.', 'Wait while the tool extracts each readable chapter into a text preview.', 'Choose Print or save PDF and select Save as PDF in your browser’s print dialog. Images and original formatting are not included.'],
    faq: [
      ['Will the PDF look exactly like the EPUB?', 'No. This export is text-first: images, styling and original page breaks are omitted. Chapter text is laid out for printing, so the PDF will look different from the ebook reader.'],
      ['Can I convert a DRM-protected EPUB?', 'No. This tool does not remove digital rights management or open encrypted books.'],
      ['Are EPUB files uploaded?', 'No. The book is opened in your browser. A reader library is downloaded from a public CDN when first needed.'],
    ],
  },
  'pdf-to-word': {
    how: 'convert selectable PDF text into a Word document',
    steps: ['Choose a PDF that contains selectable text.', 'Wait while each page’s text and approximate positions are read.', 'Download the editable DOCX and review it in Word or another DOCX editor.'],
    faq: [
      ['Will the Word file preserve the exact PDF layout?', 'No. PDF-to-Word conversion rebuilds text with approximate positioning; complex columns, tables, fonts and graphics may shift.'],
      ['Can it convert a scanned PDF?', 'Not directly. A scan is an image without selectable text. Run Scanned PDF to text first, then review the OCR result.'],
      ['Are my PDFs uploaded?', 'No. The PDF is read and the DOCX is built in your browser. Large or complex PDFs may take time or use substantial memory.'],
    ],
  },
  'pdf-mail-merge': {
    how: "use PDF mail merge",
    steps: ["Choose a one-page template and paste data with named column headings.","Select Run.","Map the fields to positions from the top left and verify the resulting pages."],
    faq: [["Does the template remain editable?","Each record becomes a flattened page in one PDF."]],
  },
  'pdf-table-extractor': {
    how: "use PDF table extractor",
    steps: ["Choose a page and enter the table bounds as percentages of its width and height.","Select Run.","Adjust the column breaks and edit tab-separated cells before exporting."],
    faq: [["What if cells are grouped together?","Text blocks are assigned by their starting position. Correct merged cells in the preview."]],
  },
  'search-across-pdfs': {
    how: "use Search across PDFs",
    steps: ["Select several PDFs and enter a phrase to find.","Select Run.","Review page references and export matching excerpts."],
    faq: [["Will it search a scanned page?","Pages without selectable text are flagged. Run scanned PDF recognition for those."]],
  },
  'remove-duplicate-pdf-pages': {
    how: "use Remove duplicate PDF pages",
    steps: ["Load a PDF to compare page renderings.","Select Run.","Select only the candidates you want removed and download a copy."],
    faq: [["Can identical pages have different underlying data?","Yes. Check forms, annotations and links before removing any page."]],
  },
  'split-pdf-by-bookmarks': {
    how: "use Split PDF by bookmarks",
    steps: ["Choose a document with top-level chapter bookmarks in page order.","Select Run.","Download the ZIP and review each chapter."],
    faq: [["What happens before the first bookmark?","Any preceding pages are saved as a separate front matter file."]],
  },
  'pdf-attachment-extractor': {
    how: "use PDF attachment extractor",
    steps: ["Choose a PDF to list its embedded files.","Select Run.","Save individual attachments only from documents you trust."],
    faq: [["Are page images attachments?","Page artwork is separate. Use Extract images from PDF to save page images."]],
  },
  'pdf-bookmark-editor': {
    how: "use PDF bookmark editor",
    steps: ["Choose a document and review its existing top-level bookmarks.","Select Run.","Enter a page and title on each line in the desired order and save a copy."],
    faq: [["Are nested bookmarks supported?","Only flat lists with page destinations are supported. Saving replaces the existing outline."]],
  },
  'pdf-form-filler': {
    how: "use PDF form filler",
    steps: ["Choose an unsigned PDF that already contains interactive fields.","Select Run.","Edit the fields below the file picker and save a copy."],
    faq: [["Can I fill a scanned blank form?","A flat scan has no fields. Use Add text to PDF for a flat document."]],
  },
  'scanned-pdf-to-text': {
    how: "use Scanned PDF to text",
    steps: ["Choose the language that best matches the scanned pages and set the page range.","Select Run.","Review the recognized text before copying or downloading."],
    faq: [["Why is the first run slower?","The browser loads a recognition engine and language files. Scans remain on your device."]],
  },
  'pdf-presentation': {
    how: "use the PDF presentation mode",
    steps: ["Open a PDF and enter full screen.","Use the arrow keys or page controls."],
    faq: [["How do I leave full screen?","Press Escape or use the full screen toggle again."]],
  },
  'text-to-pdf': {
    how: "use the Text to PDF",
    steps: ["Paste text or choose a text file.","Set the type size and download the document."],
    faq: [["Will long lines wrap?","Lines wrap at the available width and continue onto a new page when necessary."]],
  },
  'pdf-margin-editor': {
    how: "use the PDF margin editor",
    steps: ["Enter the margins on each side.","Save a new document with larger pages."],
    faq: [["Does this shrink the content?","The page grows around the rendered content. The output is flattened."]],
  },
  'pdf-interleave': {
    how: "use the PDF interleave",
    steps: ["Choose both files and set any needed reversal, rotation or skipped back pages.","Preview the scan order, then download the merged PDF."],
    faq: [["What happens to unmatched pages?","Any pages left over are appended in their selected order."]],
  },
  'pdf-word-counter': {
    how: "use the PDF word counter",
    steps: ["Open a PDF containing text.","Review the totals and individual pages."],
    faq: [["Why is a scan counted as zero?","A photograph of text needs OCR. Use [[image-to-text]] for scanned pages."]],
  },
  'pdf-bates-numbering': {
    how: "use the PDF Bates numbering",
    steps: ["Choose a PDF.","Set a prefix, start number and minimum digits."],
    faq: [["Can numbering continue across files?","Enter the next start value when you open the following document."]],
  },
  'pdf-header-footer': {
    how: "use the PDF header and footer",
    steps: ["Choose a document.","Enter the text and select its alignment."],
    faq: [["Can I include page numbers?","Use {page} for the current page and {total} for the page count."]],
  },
  'pdf-page-extractor': {
    how: "use the PDF page extractor by range",
    steps: ["Enter page numbers or ranges such as 1-3, 6, 9.","Check the page numbers, then download the result."],
    faq: [["What order is used?","Pages are included once in original order. Use [[organize-pdf]] to rearrange them afterwards."]],
  },
  'pdf-to-long-image': {
    how: "use the PDF to long image",
    steps: ["Choose the pages and target width.","Check the page numbers, then download the result."],
    faq: [["Why is there a size limit?","The browser holds the entire image in memory. Use smaller page ranges or a narrower image for long documents."]],
  },
  'pdf-contact-sheet': {
    how: "use the PDF contact sheet generator",
    steps: ["Choose how many rows and columns to show.","Check the page numbers, then download the result."],
    faq: [["Can I use this for a quick proof?","Yes. The small numbered previews help check order and layout. Use the original for reading fine print."]],
  },
  'pdf-page-size-checker': {
    how: "use the PDF page size checker",
    steps: ["Open the file to list the visible dimensions and orientation.","Check the page numbers, then download the result."],
    faq: [["Why do dimensions differ between pages?","PDFs can mix sizes, crop boxes and rotations. This tool reports the rendered page dimensions."]],
  },
  'reverse-pdf-pages': {
    how: "use the Reverse PDF page order",
    steps: ["Select a PDF and review the proposed order.","Check the page numbers, then download the result."],
    faq: [["Will the original change?","No. A new file is created. Document bookmarks, forms or digital signatures may not carry over."]],
  },
  'pdf-page-duplicator': {
    how: "use the PDF page duplicator",
    steps: ["Choose page numbers and the number of extra copies.","Check the page numbers, then download the result."],
    faq: [["What does a value of two mean?","Each chosen page will appear three times including the original."]],
  },
  'pdf-blank-page-remover': {
    how: "use the PDF blank page remover",
    steps: ["Scan a file, review the selected pages and uncheck any you want to keep.","Check the page numbers, then download the result."],
    faq: [["Can faint marks be missed?","Yes. Detection uses a reduced preview. Inspect the originals for faint stamps, signatures and page numbers."]],
  },
  'pdf-booklet-maker': {
    how: "use the PDF booklet maker",
    steps: ["Choose a PDF and inspect the imposed sheet order.","Check the page numbers, then download the result."],
    faq: [["How should I print it?","For left-bound booklets use landscape paper, duplex and short-edge flipping. Blank positions pad the count to a multiple of four. Fold a test copy first."]],
  },
  'compare-pdf': {
    how: 'compare two PDF files',
    steps: [
      'Open the original and the revised PDF.',
      'Use the page controls to inspect the same page number in both files.',
      'Adjust the threshold and save a highlighted comparison image.',
    ],
    faq: [
      ['Can I compare scans?', 'Yes. The comparison uses rendered pixels. A shift or rotation can highlight most of a scanned page.'],
      ['Does it compare the meaning of text?', 'No. It shows visual differences at preview resolution. To compare wording, extract the text with [[pdf-to-text]] and use [[text-diff]].'],
    ],
  },
  'excel-to-pdf': {
    how: 'convert Excel to PDF',
    steps: [
      'Open an XLSX file and select a sheet.',
      'Choose the page orientation and header option.',
      'Check the table preview and download the PDF.',
    ],
    faq: [
      ['Does the PDF keep my original workbook layout?', 'This creates a new table from cell values. It omits original styles, charts, embedded images and Excel print settings. Wide tables are split into column groups.'],
      ['What happens to formulas and hidden data?', 'Only saved formula results are used. Recalculate and save the workbook first. Hidden rows and columns can appear in the export. Review it before sharing. Use [[excel-to-json]] for structured data.'],
    ],
  },
  'document-scanner': {
    how: 'scan a document',
    steps: [
      'Photograph the page against a contrasting surface.',
      'Drag the four markers clockwise from the top left. Choose a colour mode.',
      'Check the corrected page and save a PDF or JPG.',
    ],
    faq: [
      ['Can I scan several pages?', 'Save each scan as a JPG and combine the images with [[jpg-to-pdf]].'],
      ['Can I copy the text?', 'The scan is an image. Use [[image-to-text]] on the corrected JPG for text recognition.'],
    ],
  },
  'aadhaar-masking-tool': {
    how: 'mask a copy of an Aadhaar card',
    steps: [
      'Choose an image or an unlocked PDF.',
      'Drag over each area to hide, leaving only the last four digits visible. Use Undo to correct a box.',
      'Review every page, confirm the result and save a new copy.',
    ],
    faq: [
      ['Does masking the printed digits hide the QR code?', 'No. Other fields, repeated numbers and machine-readable codes remain visible unless you cover them separately. Check the downloaded copy before sharing it.'],
      ['Can I edit the boxes after export?', 'No. The new copy contains pixels with the covered areas painted over. Keep your original separately. For other documents try [[redact-pdf]].'],
    ],
  },
  'merge-pdf': {
    how: 'merge PDF files',
    steps: [
      'Choose the PDF files, or drop them on the box.',
      'Use the arrows to put the files in the order you want.',
      'Press Merge PDFs to download one combined PDF.',
    ],
    faq: [
      ['How do I put a photo between two PDF pages?', 'Turn the photo into a PDF with [[jpg-to-pdf]], then merge it with the document. Open the result in [[organize-pdf]] and move the photo page to the right position.'],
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
      'Choose a quality preset or select Target file size and enter a maximum in KB.',
      'If settings changed after opening the file, select Compress PDF. Check the output size before downloading.',
    ],
    sections: [{heading: 'Example', paragraphs: ['For a 200 KB upload limit, choose Target file size, select 200 KB and compress. Download when the result says Target met and displays a size at or below 200,000 bytes.']}],
    faq: [
      ['Can I compress a PDF to 100 KB, 200 KB, or 500 KB?', 'Yes. Set a maximum in Target file size mode. The tool measures the actual output and reports whether it met the limit. Some source files need a higher limit or fewer pages.'],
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
  'protect-pdf': {
    how: 'password-protect a PDF',
    steps: [
      'Type a password, then type it again.',
      'Tick the limits you want, such as no printing.',
      'Choose the PDF. The locked copy downloads straight away.',
    ],
    faq: [
      ['How strong is the protection?', 'The PDF is encrypted with AES-256, the strongest encryption the PDF format has. The weak point is the password, so use a long one. The [[password-generator]] can make one for you.'],
      ['What if I forget the password?', 'Nobody can recover it, including this site, because the password is never sent or stored. Your original PDF is not changed, so keep it somewhere safe.'],
      ['Can people still print or copy a protected PDF?', 'Someone with the password can, unless you tick the limits. Most PDF apps respect those limits, but some ignore them, so treat them as a request and the password as the real lock.'],
      ['Are my PDF and password uploaded?', 'No. The PDF is encrypted inside your browser. Neither the file nor the password leaves your device.'],
    ],
  },
  'unlock-pdf': {
    how: 'remove a password from a PDF',
    steps: [
      'Choose the locked PDF.',
      'Type its password.',
      'Press Unlock and download to save a copy that opens without it.',
    ],
    faq: [
      ['Can this tool open a PDF if I do not know the password?', 'No. You need the password that opens the PDF. This tool does not guess or crack passwords.'],
      ['What is the password for my bank statement or Aadhaar PDF?', 'Banks and government sites usually explain it in the email or on the download page. It is often made from parts of your name, date of birth or account number.'],
      ['Can it remove limits on printing and copying?', 'Yes. If a PDF opens without a password but blocks printing or copying, the downloaded copy has no limits. Only do this with files you have the right to change.'],
      ['Does unlocking change the PDF?', 'No. The pages, text and pictures stay the same. Only the encryption is removed.'],
    ],
  },
  'redact-pdf': {
    how: 'redact a PDF',
    steps: [
      'Choose the PDF.',
      'Drag a box over each thing you want to hide. Use the arrows to change page.',
      'Press Undo, or the cross on a box, to take one away.',
      'Press Download redacted PDF.',
    ],
    faq: [
      ['Is the hidden text really removed?', 'Yes. Every page is turned into an image with the black boxes drawn in, so there is no text left underneath to copy or recover.'],
      ['Why is drawing a black box in another app not safe?', 'Many apps only place a shape on top of the text. The text is still in the file, and anyone can copy it or move the shape. Redaction has to take the text out.'],
      ['Can I still select text in the redacted PDF?', 'No. Pages become images at 200 dots per inch, so they print clearly but no text can be selected or searched.'],
      ['Does it remove the author name and other hidden details?', 'Yes. A new PDF is made from the page images only, so the old title, author, comments and attachments are not carried over.'],
    ],
  },
  'add-text-to-pdf': {
    how: 'write on a PDF',
    steps: [
      'Choose the PDF.',
      'Click where the text should go, then type.',
      'Drag the text to move it, and set its size and colour.',
      'Press Download PDF.',
    ],
    faq: [
      ['Can I fill in a form that is not fillable?', 'Yes. Click on each blank line and type. There are buttons for a tick, a cross and today’s date. To add a signature as well, use [[sign-pdf]].'],
      ['Can I change text that is already in the PDF?', 'No. This tool adds new text on top. To hide the old text first, use [[redact-pdf]], then add the new text.'],
      ['Can I type in Hindi or other languages?', 'Yes. Text in Latin, Greek and Cyrillic letters stays selectable. Other scripts, such as Hindi, Tamil or Arabic, are added as a sharp picture so every letter looks right.'],
      ['Will the rest of the PDF change?', 'No. The original pages stay as they were, with sharp, selectable text.'],
    ],
  },
  'extract-images-from-pdf': {
    how: 'extract images from a PDF',
    steps: [
      'Choose the smallest picture size worth keeping.',
      'Choose the PDF.',
      'Download one picture, or all of them in a ZIP.',
    ],
    faq: [
      ['What quality are the extracted images?', 'Each picture is saved as a PNG at the full size stored in the PDF, which is often larger than it looks on the page.'],
      ['Why were some pictures not found?', 'Charts, logos and drawings are often stored as shapes instead of pictures, so there is no image to extract. Save the whole page with [[pdf-to-jpg]] to keep those.'],
      ['Why does a scanned PDF give one image for each page?', 'A scan is a photo of the whole page, so that is the picture inside the PDF. To cut out one part, use [[crop-image]].'],
    ],
  },
  'pages-per-sheet': {
    how: 'put several PDF pages on one sheet',
    steps: [
      'Choose how many pages go on each sheet, and the paper size.',
      'Choose the PDF.',
      'Check the preview of the first sheet, then press Download PDF.',
    ],
    faq: [
      ['How many pages can go on one sheet?', '2, 4, 6, 8, 9 or 16. Two or four stays easy to read on A4. Use 6 or 9 for slides with large text.'],
      ['Does the text stay sharp?', 'Yes. Pages are made smaller, not turned into images, so text prints sharply and can still be selected.'],
      ['Is the sheet upright or on its side?', 'The tool picks whichever makes your pages larger. Two upright pages go side by side on a sheet turned on its side.'],
      ['How much paper does this save?', 'Four pages on each sheet uses a quarter of the paper. Printing on both sides as well uses an eighth.'],
    ],
  },
  'pdf-to-base64': {
    how: 'convert a PDF to Base64',
    steps: [
      'Choose or drop a PDF file.',
      'Copy the plain Base64 string or the full data URI, or download it as a text file.',
    ],
    faq: [
      ['Is my PDF uploaded anywhere?', 'No. Your browser reads the file locally with FileReader and nothing leaves your device.'],
      ['What is the difference between Base64 and a data URI?', 'A data URI starts with data:application/pdf;base64, so it can be embedded directly in HTML or JSON payloads.'],
    ],
  },
  'base64-to-pdf': {
    how: 'convert Base64 back to a PDF',
    steps: [
      'Paste the Base64 string or data URI into the box.',
      'Set an output filename and press Decode & download PDF.',
    ],
    faq: [
      ['Can I paste a full data URI?', 'Yes. The tool strips the data:application/pdf;base64, prefix automatically before decoding.'],
    ],
  },
  'markdown-to-pdf': {
    how: 'convert Markdown to PDF',
    steps: ['Paste Markdown headings, lists and code blocks.', 'Press Download A4 PDF to save the formatted document.'],
    faq: [['Does it support multi-page documents?', 'Yes. Long documents automatically paginate across A4 pages.']],
  },
  'csv-to-pdf': {
    how: 'convert CSV to a PDF table',
    steps: ['Drop a CSV file or paste CSV rows.', 'Press Download PDF table to export a paginated A4 table.'],
    faq: [['Is the header row styled?', 'Yes. The first row is shaded and bolded automatically.']],
  },
  'stamp-logo-on-pdf': {
    how: 'stamp a logo onto PDF pages',
    steps: ['Select a PDF and a PNG or JPG logo.', 'Choose corner, width and opacity, then press Stamp & download PDF.'],
    faq: [['Are all pages stamped?', 'Yes. The logo is placed consistently on every page of the PDF.']],
  },
  'pdf-split-every-n-pages': {
    how: 'split a PDF every N pages',
    steps: ['Choose a PDF and enter how many pages belong in each split file.', 'Press Split & download ZIP.'],
    faq: [['What if the total pages do not divide evenly?', 'The final PDF simply contains the remaining pages.']],
  },
  'pdf-rotate-odd-even': {
    how: 'rotate odd or even PDF pages',
    steps: ['Drop a PDF and choose Even pages or Odd pages.', 'Pick 90°, 180° or 270° and press Rotate & download PDF.'],
    faq: [['Are the other pages touched?', 'No. Only odd or only even pages are rotated; the rest stay unchanged.']],
  },
  'pdf-add-blank-page': {
    how: 'insert blank pages into a PDF',
    steps: ['Drop a PDF and choose where to insert blank pages.', 'Press Insert & download PDF.'],
    faq: [['What size are the blank pages?', 'Each blank page matches the dimensions of the adjacent PDF page.']],
  },
  'pdf-overlay-grid': {
    how: 'overlay a coordinate grid on a PDF',
    steps: ['Drop a PDF and set grid spacing in points (default 50 pt).', 'Press Overlay grid & download PDF to inspect exact (x, y) positions.'],
    faq: [['What units are the grid labels in?', 'PDF points (1 pt = 1/72 inch), matching standard PDF-lib coordinates.']],
  },
};
