// How-to steps and questions for the image tools. [[slug]] links to another tool.
export default {
  'photo-contact-sheet': {
    how: "use Photo contact sheet",
    steps: ["Select the photos and choose whether to include dates.","Select Run.","Download the PDF and check the filenames under each thumbnail."],
    faq: [["Which date is shown?","The optional date is the modification date supplied by the browser."]],
  },
  'colour-replacement-tool': {
    how: "use Colour replacement tool",
    steps: ["Choose the colour to find and a replacement colour.","Select Run.","Set a tolerance and compare the preview with the original image."],
    faq: [["Does it change transparency?","The operation changes RGB channels and preserves the original alpha channel."]],
  },
  'screenshot-stitcher': {
    how: "use Screenshot stitcher",
    steps: ["Choose equal-width screenshots in top-to-bottom order.","Select Run.","Enter top crop values for the second and subsequent screenshots before saving."],
    faq: [["How do I remove a repeated header?","Include its height in the number of overlapping pixels to remove."]],
  },
  'printable-poster-tiler': {
    sections: [{ heading: 'Start with a PDF poster', paragraphs: ['If your starting file is a PDF, use [[pdf-poster-splitter]] to tile the page while preserving its vector artwork.'] }],
    how: "use Printable poster tiler",
    steps: ["Set the desired print width and the overlap between adjacent sheets.","Select Run.","Print the A4 tiles at actual size and align their marked edges."],
    faq: [["How is poster height calculated?","The original proportions determine height from the selected width."]],
  },
  'image-to-ico': {
    how: "use the Image to ICO converter",
    steps: ["Choose a square image or logo.","Download the ICO file."],
    faq: [["Which sizes are included?","The icon contains 16, 32, 48, 64, 128 and 256 pixel versions with transparent padding."]],
  },
  'remove-white-background': {
    how: "use the White background remover",
    steps: ["Select an image with a light background.","Adjust tolerance and download a PNG."],
    faq: [["Does this detect the subject?","No. All matching white pixels become transparent, including white details inside a subject."]],
  },
  'film-grain': {
    how: "use the Film grain generator",
    steps: ["Choose an intensity.","Check the texture and save a PNG."],
    faq: [["Will each version look identical?","The tool draws fresh random grain when you change the intensity. The downloaded version matches the current preview."]],
  },
  'gamma-correction': {
    how: "use the Image gamma correction",
    steps: ["Choose an image.","Use a value above one to brighten midtones."],
    faq: [["How do I return to the original brightness?","Set gamma to one to leave the colour channels unchanged."]],
  },
  'sharpen-image': {
    how: "use the Sharpen image",
    steps: ["Choose a picture.","Adjust the strength while checking the preview."],
    faq: [["Can sharpening restore lost details?","It emphasises existing edges. High settings can introduce halos."]],
  },
  'duotone-generator': {
    how: "use the Duotone image generator",
    steps: ["Choose a photo.","Set the dark and light colours."],
    faq: [["What determines the colours?","Each pixel is mapped between the two colours according to its brightness."]],
  },
  'macos-screenshot-frame': {
    how: "use the macOS screenshot frame",
    steps: ["Open a screenshot.","Set the title and padding, then save the PNG."],
    faq: [["How is the screenshot sized?","The tool preserves the aspect ratio and limits the longer side to 3,200 pixels."]],
  },
  'windows-screenshot-frame': {
    how: "use the Windows screenshot frame",
    steps: ["Choose an image.","Set the title and background colour."],
    faq: [["Can I remove the background space?","Set outer padding to zero to keep just the framed screenshot."]],
  },
  'browser-window-mockup': {
    how: "use the Browser window mockup",
    steps: ["Choose a screenshot.","Enter the displayed address and save the PNG."],
    faq: [["Will it fetch a website?","The address is only a label. Supply your own screenshot."]],
  },
  'a4-photo-sheet-maker': {
    how: "use the A4 photo sheet maker",
    steps: ["Choose a photo, physical dimensions and number of copies.","Check the preview and download the PDF. Print at 100% scale on the specified paper."],
    faq: [["How can I preserve the dimensions?","Print the PDF on A4 at 100% with fit-to-page turned off. Measure one sample before printing more."]],
  },
  'instagram-grid-splitter': {
    how: "use the Instagram grid splitter",
    steps: ["Choose the number of rows and inspect the crop.","Review the result and save a copy."],
    faq: [["How are the files ordered?","The ZIP contains numbered tiles from the top left across each row. Review the sequence before posting."]],
  },
  'youtube-thumbnail-maker': {
    how: "use the YouTube thumbnail maker",
    steps: ["Choose a background photo, type a headline and choose the text position.","Review the result and save a copy."],
    faq: [["How can I keep the text readable?","Use a short title, check it at a small preview size and keep important details away from the edges."]],
  },
  'polaroid-photo-maker': {
    how: "use the Polaroid photo maker",
    steps: ["Choose a picture, caption and border colour.","Review the result and save a copy."],
    faq: [["Can I leave the caption empty?","Yes. Clear the text to leave a plain lower border."]],
  },
  'rounded-image-corners': {
    how: "use the Image rounded corners",
    steps: ["Set the corner radius and review the transparent edges.","Review the result and save a copy."],
    faq: [["Will the corners stay clear?","Yes. The saved PNG has an alpha channel. A white page may hide the transparent areas."]],
  },
  'photo-negative': {
    how: "use the Photo negative converter",
    steps: ["Choose a photo and set the inversion mode.","Review the result and save a copy."],
    faq: [["Can I reverse the effect?","Inverting a full-colour negative again restores the channel values when the image is saved losslessly."]],
  },
  'pixel-art-generator': {
    how: "use the Pixel art generator",
    steps: ["Choose a source image and adjust the pixel grid and palette.","Review the result and save a copy."],
    faq: [["Can I save a sharp image?","Yes. The PNG uses hard pixel edges without smoothing."]],
  },
  'image-to-ascii': {
    how: "use the Image to ASCII art",
    steps: ["Choose an image, character width and light or dark palette.","Review the result and save a copy."],
    faq: [["Why does the output look stretched?","Use a monospaced font and preserve line breaks. The output accounts for typical character proportions."]],
  },
  'image-comparison-slider': {
    how: "use the Image comparison slider",
    steps: ["Choose two versions of a photo and move the divider.","Review the result and save a copy."],
    faq: [["How are different image sizes handled?","Both images fit the first image’s frame. Use matching aspect ratios for a closer comparison."]],
  },
  'image-metadata-viewer': {
    how: "use the Image metadata viewer",
    steps: ["Choose a photograph to inspect locally.","Review the result and save a copy."],
    faq: [["What if there is no EXIF information?","Screenshots and edited files often have no EXIF tags. Use [[remove-exif]] to strip embedded metadata from a copy."]],
  },
  'image-collage-maker': {
    how: "use the Image collage maker",
    steps: ["Choose several images, then set the column count and spacing.","Review the result and save a copy."],
    faq: [["How can I change the layout?","Change the column count or reorder the images. The centred crop fills each square."]],
  },
  'signature-resize-to-kb': {
    how: "use the Signature resize to KB",
    steps: ["Set the required width, height and maximum KB.","Review the result and save a copy."],
    faq: [["Will the signature stretch?","The image keeps its aspect ratio and is centred on white. Crop excess space first for a larger signature."]],
  },
  'kerala-psc-photo-maker': {
    how: "use the Kerala PSC photo maker",
    steps: ["Choose a photo and position the face.","Enter the name and actual photo date.","Review the result and save a copy."],
    faq: [["Does every application use the same rules?","Check the specific notification before applying. This preset makes a JPG up to 30 KB and adds a white caption strip."]],
  },
  'photo-signature-joiner': {
    how: 'join a photo and signature',
    steps: [
      'Choose the photo and the signature image.',
      'Set the width, total height and signature area. Check the preview for cropping.',
      'Choose JPG or PNG and download the combined file.',
    ],
    faq: [
      ['Can I keep the whole photograph?', 'Choose Fit to show the full photo with a white border where needed. Fill crops the photo from the centre. The signature always fits inside its area.'],
      ['What if my application has a file size limit?', 'Check your form for its requirements. Use [[compress-image-to-kb]] on the output if necessary and recheck the pixel dimensions.'],
    ],
  },
  'compress-image': {
    how: 'compress an image',
    steps: [
      'Choose JPG, PNG or WebP images, or drop them on the box.',
      'Move the quality slider. 75% is a good balance for photos.',
      'Optionally set a maximum width, then download each image or all of them as a ZIP.',
    ],
    faq: [
      ['How much smaller will my photo get?', 'It depends on the photo. Phone photos usually shrink a lot at 75% quality with little visible change, and the new size shows next to each image. A maximum width, such as 1600 pixels, makes them smaller still.'],
      ['Why does my PNG become a WebP?', 'PNG cannot be compressed by quality, so Same format saves PNGs as WebP, which is much smaller and still keeps transparency. Pick JPG if a website only accepts JPG.'],
      ['Are my images uploaded to compress them?', 'No. Images are compressed by your browser on your own device and never sent to a server.'],
      ['How do I get an image under a set size, like 50 KB?', 'Use [[compress-image-to-kb]]. You type the size limit and it finds the best quality that fits.'],
    ],
  },
  'compress-image-to-kb': {
    how: 'compress an image to a set size in KB',
    steps: [
      'Type the largest size the form accepts, or press a preset like 50 KB or 200 KB.',
      'Choose JPG or WebP.',
      'Add your photos. Each one is saved just under the limit.',
    ],
    faq: [
      ['How do I compress a signature to 20 KB at a specific pixel size?', 'Crop extra space with [[crop-image]], then use [[resize-image]] for the required width and height. Set Maximum size to 20 here. Check the output dimensions before submitting. If compression alone cannot reach the limit, this tool may reduce the pixel dimensions.'],
      ['How do I reduce a photo to under 50 KB?', 'Type 50 in Maximum size, choose JPG and add the photo. The tool tries lower quality first, and makes the photo smaller in pixels only if quality alone is not enough.'],
      ['What size do government and exam forms usually ask for?', 'Many application forms ask for photos between 20 KB and 50 KB and signatures between 10 KB and 20 KB. Check your form, then type its exact limit here.'],
      ['Why could my image not get small enough?', 'A very small limit with a large, detailed photo can be impossible to reach at a readable quality. Crop the photo first with [[crop-image]] so less needs to fit.'],
    ],
  },
  'passport-photo': {
    how: 'make a passport photo',
    steps: [
      'Choose a photo taken against a plain, light wall.',
      'Pick the photo size for your country or document.',
      'Drag and zoom until the face fits the guide.',
      'Download one photo, or a 4×6 inch or A4 sheet to print.',
    ],
    faq: [
      ['What size is an Indian passport photo?', 'An Indian passport photo is 35 × 45 mm, the same size used in the UK, Europe and Australia. US passports and visas use 2 × 2 inches (51 × 51 mm).'],
      ['How many passport photos fit on a 4×6 print?', 'Eight 35 × 45 mm photos fit on one 4×6 inch sheet. Print it at 100% or actual size at any photo shop or on a home printer.'],
      ['Does the tool remove the background?', 'No. It crops and sizes the photo, so take it against a plain white or light wall to meet passport rules.'],
      ['What resolution is the downloaded photo?', 'Photos are saved at 300 DPI, the resolution photo labs and most online application forms expect.'],
    ],
  },
  'circle-crop': {
    how: 'crop an image into a circle',
    steps: [
      'Choose a photo.',
      'Drag it to position it inside the circle and zoom in if needed.',
      'Optionally add a coloured ring, then press Download PNG.',
    ],
    faq: [
      ['Why is the result a PNG?', 'Only PNG keeps the corners outside the circle transparent. A JPG would fill them with a colour.'],
      ['What size should a profile picture be?', '512 × 512 pixels is plenty for most apps. Choose 1024 × 1024 for the sharpest result on high-resolution screens.'],
      ['Will the circle photo look round on WhatsApp or Instagram?', 'Yes. These apps crop profile pictures into a circle themselves, so a centred circle crop shows exactly as you framed it.'],
    ],
  },
  'image-border': {
    how: 'add a border to an image',
    steps: [
      'Choose an image.',
      'Set the border width and colour.',
      'Optionally round the corners, then press Download.',
    ],
    faq: [
      ['Why are border sizes in percent?', 'Sizes are a percentage of the image’s shorter side, so a 5% border looks the same on a small screenshot and on a large photo.'],
      ['Can I make rounded corners?', 'Yes. Move Corner rounding to the right. Rounded images are saved as PNG, so the corners stay transparent.'],
      ['Does adding a border lower the quality?', 'No. The original image is kept at full size, and the border is added around it.'],
    ],
  },
  'blur-image': {
    how: 'blur part of an image',
    steps: [
      'Choose an image.',
      'Pick Blur, Pixelate or Black box.',
      'Drag over each area you want to hide. Press Undo to remove the last one.',
      'Press Download.',
    ],
    faq: [
      ['Which is safest for hiding passwords or account numbers?', 'Use Black box. Blurring and pixelating can sometimes be partly reversed on short text, while a solid black box removes the pixels completely.'],
      ['How do I blur a face in a photo?', 'Choose Blur or Pixelate, raise the strength, and drag a box over the face. Repeat for each face.'],
      ['Is my screenshot uploaded?', 'No. The image is edited in your browser, which matters when it shows private details.'],
    ],
  },
  'svg-to-png': {
    how: 'convert SVG to PNG',
    steps: [
      'Choose SVG files, or paste SVG code and press Convert code.',
      'Set the width in pixels.',
      'Choose transparent PNG or JPG with a white background, then download.',
    ],
    faq: [
      ['Will the PNG be blurry if I make it large?', 'No. The SVG is drawn fresh at the width you choose, so a 4000-pixel PNG is as sharp as a small one.'],
      ['Does the PNG keep a transparent background?', 'Yes, when you choose PNG. JPG cannot be transparent, so the JPG option fills the background with white.'],
      ['Why does my SVG show the wrong font?', 'An SVG that uses a font not installed on your device is drawn with a fallback font. Convert text to outlines in your design app before exporting the SVG.'],
    ],
  },
  'split-image': {
    how: 'split an image into a grid',
    steps: [
      'Choose an image.',
      'Set the number of columns and rows, or pick a preset.',
      'Press Download tiles as ZIP.',
    ],
    faq: [
      ['How do I make an Instagram grid post?', 'Choose 3 columns and 1, 2 or 3 rows, and tick Instagram posting order. Post tile 1 first: Instagram shows the newest post first, so the grid ends up in the right order.'],
      ['Are the tiles all the same size?', 'Yes, to within one pixel. When the image does not divide evenly, some tiles are one pixel wider or taller than the others.'],
      ['Does splitting reduce quality?', 'No. Tiles are cut from the original pixels, with no resizing.'],
    ],
  },
  'change-dpi': {
    how: 'change the DPI of an image',
    steps: [
      'Choose JPG or PNG images.',
      'Type the new DPI, such as 300.',
      'Check the new print size in the table, then download.',
    ],
    faq: [
      ['Does changing DPI change image quality?', 'No. DPI is only a note that tells printers how large to print. The pixels stay exactly the same, so the file looks identical on screen.'],
      ['Why does a form ask for a 300 DPI photo?', 'Print shops and some applications check the DPI value to make sure a photo prints sharply. Setting it to 300 meets that check without touching the pixels.'],
      ['What print size will my image be?', 'Print size is pixels divided by DPI. A 1200-pixel-wide photo at 300 DPI prints 4 inches (10.2 cm) wide.'],
    ],
  },
  'gif-maker': {
    how: 'make a GIF from images',
    steps: [
      'Add two or more images and put them in order.',
      'Choose how long each frame shows and the width.',
      'Press Make GIF, check the preview, then Download GIF.',
    ],
    faq: [
      ['How many images can I put in a GIF?', 'As many as you like, but each frame adds to the file size. Keep the width at 480 pixels or less for GIFs you want to share in chats.'],
      ['Why do the colours look slightly different?', 'GIF can only use 256 colours per frame, so photos lose some smooth gradients. This is a limit of the GIF format.'],
      ['Can I make a GIF that plays only once?', 'Yes. Untick Loop forever before you make the GIF.'],
    ],
  },
  'resize-image': {
    how: 'resize an image',
    steps: [
      'Choose an image.',
      'Type a new width or height, or scale by a percentage. Keep proportions stops it stretching.',
      'Pick a format and press Resize and download.',
    ],
    faq: [
      ['How do I resize a photo without stretching it?', 'Leave Keep proportions ticked and change only the width or the height. The other side is worked out for you.'],
      ['Can I make a small image bigger?', 'Yes, but enlarging cannot add detail that was not there, so a small photo will look soft when made much bigger.'],
      ['What size should a photo be for a website?', 'A width of 1200 to 1600 pixels looks sharp on most screens. To also shrink the file size, use [[compress-image]] afterwards.'],
    ],
  },
  'bulk-image-resizer': {
    how: 'resize a batch of images',
    steps: [
      'Choose up to 20 JPG, PNG, WebP or AVIF files. The combined input limit is 50 MB.',
      'Set a maximum width in pixels and choose the output format. Original proportions are preserved.',
      'Select Resize and download ZIP, then check the included files.',
    ],
    faq: [
      ['Are my images uploaded?', 'No. Images are decoded and resized in your browser. The ZIP is created on your device.'],
      ['Why did an image fail?', 'Some browsers cannot decode every image variant. Remove unsupported, damaged or unusually large images and try again.'],
      ['Does it keep the original proportions?', 'Yes. Each image is scaled to the selected maximum width, and its height is calculated from the original proportions. Images already narrower than the selected width stay their original size.'],
    ],
  },
  'convert-image': {
    how: 'convert an image to JPG, PNG or WebP',
    steps: [
      'Choose your images.',
      'Pick JPG, PNG or WebP. For JPG and WebP, set the quality.',
      'Download each image, or all of them as a ZIP.',
    ],
    faq: [
      ['Which format should I use?', 'JPG for photos that must work everywhere, PNG for screenshots and graphics with sharp edges, and WebP for the smallest files on websites.'],
      ['Why does my transparent PNG get a white background as JPG?', 'JPG cannot store transparency, so transparent areas become white. Choose PNG or WebP to keep them clear.'],
      ['How do I convert iPhone HEIC photos?', 'Use [[heic-to-jpg]]. Browsers other than Safari cannot read HEIC directly, so it needs its own converter.'],
    ],
  },
  'crop-image': {
    how: 'crop an image',
    steps: [
      'Choose an image.',
      'Pick a ratio such as 1:1 or 16:9, or Free.',
      'Drag on the image to draw the crop. Drag inside the box to move it.',
      'Press Crop and download.',
    ],
    faq: [
      ['How do I crop a photo to a square?', 'Choose 1:1 square in Ratio, drag to place the square, and press Crop and download.'],
      ['Can I type exact crop sizes?', 'Yes. Set X, Y, Width and Height in pixels for a precise crop.'],
      ['Which ratio fits Instagram?', 'Use 1:1 for square posts, 4:5 for portrait posts and 9:16 for stories and reels.'],
    ],
  },
  'rotate-flip-image': {
    how: 'rotate or flip an image',
    steps: [
      'Choose an image.',
      'Press Rotate left, Rotate right, Flip horizontal or Flip vertical as many times as needed.',
      'Press Download.',
    ],
    faq: [
      ['How do I mirror a selfie?', 'Press Flip horizontal. Front cameras save a mirrored photo, so flipping makes text in the photo readable again.'],
      ['Why does my photo show sideways on some sites?', 'Phones often save photos sideways with a note saying how to turn them, and some sites ignore that note. Rotating and saving here fixes the pixels themselves.'],
      ['Does rotating lose quality?', 'Every pixel is kept, and the photo is saved in its original format. A JPG is compressed once more when saved, which is not visible at normal viewing sizes. PNG files stay exact.'],
    ],
  },
  'heic-to-jpg': {
    how: 'convert HEIC to JPG',
    steps: [
      'Choose HEIC photos from your iPhone or iPad.',
      'Pick JPG or PNG.',
      'Download each photo, or all of them as a ZIP.',
    ],
    faq: [
      ['What is a HEIC file?', 'HEIC is the photo format iPhones use by default. It saves space, but Windows, Android and many websites cannot open it.'],
      ['How do I stop my iPhone saving photos as HEIC?', 'On the iPhone, open Settings, Camera, Formats, and choose Most Compatible. New photos are then saved as JPG.'],
      ['Are my iPhone photos uploaded?', 'No. HEIC photos are converted in your browser. Personal photos never leave your device.'],
    ],
  },
  'tiff-to-jpg': {
    how: 'convert a TIFF image to JPG or PNG',
    steps: ['Choose a TIFF or TIF image. Multi-page TIFF files are split into individual images.', 'Choose JPG for smaller photos or PNG for lossless output.', 'Download each converted page, or download them together as a ZIP.'],
    faq: [
      ['Can I convert a multi-page TIFF?', 'Yes. Each page is converted separately. Download individual pages or put all results into one ZIP.'],
      ['Should I choose JPG or PNG?', 'JPG is smaller for photographs but loses some image detail. PNG preserves pixels without lossy compression and is better for scans or diagrams.'],
      ['Are TIFF files uploaded?', 'No. The TIFF decoder and conversion run in your browser. The decoder library is downloaded from a public CDN when first needed.'],
    ],
  },
  'image-to-text': {
    how: 'extract text from an image',
    steps: [
      'Choose the language of the text.',
      'Add a photo, screenshot or scan. You can also paste a screenshot.',
      'Wait while the text is read, then copy or download it.',
    ],
    faq: [
      ['Which languages can it read?', 'It reads 18 languages, including English, Hindi, Malayalam, Tamil, Telugu, Kannada, Bengali, Marathi, Arabic, Spanish, French, German, Chinese and Japanese. Pick the language before adding the image.'],
      ['How do I get the most accurate result?', 'Use a sharp, well-lit image where the text is straight and fills most of the picture. Crop out everything else with [[crop-image]] first.'],
      ['Is my image sent to a server?', 'No. The reading engine and language data download once, then the image is read on your own device.'],
      ['Can it read handwriting?', 'Neat printed handwriting sometimes works, but the engine is built for printed and typed text, so expect mistakes with joined-up writing.'],
    ],
  },
  'photo-filters': {
    how: 'apply filters to a photo',
    steps: [
      'Choose a photo.',
      'Move the sliders: brightness, contrast, saturation, black and white, sepia, hue, blur or invert.',
      'Press Download. Press Reset to start again.',
    ],
    faq: [
      ['How do I make a photo black and white?', 'Move the Black and white slider to 100%. Raise Contrast a little for a stronger look.'],
      ['How do I brighten a dark photo?', 'Raise Brightness to around 120–140%, then add a little Contrast so it does not look washed out.'],
      ['Is the original photo changed?', 'No. A new copy is saved with the filters, and your original file stays as it was.'],
    ],
  },
  'watermark-image': {
    how: 'watermark photos',
    steps: [
      'Choose one photo or a whole batch.',
      'Type the text, such as your name or website, and pick the colour, position, size and opacity.',
      'Press Download. Several photos download as a ZIP.',
    ],
    faq: [
      ['Can I watermark many photos at once?', 'Yes. Choose them all together. The same watermark is added to every photo, and they download as one ZIP.'],
      ['Where should a watermark go?', 'A corner watermark keeps the photo clean. Choose Repeated to cover the whole image when you need to stop it being reused.'],
      ['Can I use a logo instead of text?', 'This tool adds text only. Short text like © Your Name works well at a low opacity.'],
    ],
  },
  'meme-generator': {
    how: 'make a meme',
    steps: [
      'Choose an image.',
      'Type the top text and the bottom text.',
      'Pick a text size, then press Download meme.',
    ],
    faq: [
      ['Is there a watermark on the meme?', 'No. The meme downloads with only your image and your text.'],
      ['What font do memes use?', 'Classic memes use bold white Impact with a black outline. The tool uses Impact where your device has it, and a similar bold font where it does not.'],
      ['Can I make a meme on my phone?', 'Yes. The tool works in mobile browsers, and you can choose a photo straight from your gallery.'],
    ],
  },
  'combine-images': {
    how: 'combine images into one',
    steps: [
      'Choose two or more images and put them in order.',
      'Pick Side by side or Top to bottom.',
      'Set the gap and its colour, then press Download.',
    ],
    faq: [
      ['How are images of different sizes combined?', 'Side by side, every image is scaled to the same height. Top to bottom, every image is scaled to the same width, so edges line up.'],
      ['How do I make a before-and-after picture?', 'Add the before photo first and the after photo second, choose Side by side, and set a small white gap between them.'],
      ['What format is the combined image?', 'It downloads as a JPG, which keeps the file small enough to share in chats and emails.'],
    ],
  },
  'image-color-picker': {
    how: 'pick a colour from an image',
    steps: [
      'Choose an image or paste a screenshot.',
      'Click anywhere on it to read that colour.',
      'Copy the HEX, RGB or HSL value. The main colours of the image are listed below.',
    ],
    faq: [
      ['How do I find the HEX code of a colour in a picture?', 'Open the picture here and click the colour. Its HEX code, such as #1a73e8, appears with a Copy button.'],
      ['How do I get a colour from a website or logo?', 'Take a screenshot, paste it here with Ctrl+V or ⌘V, and click the colour you want.'],
      ['What are the main colours?', 'They are the colours that cover the most of the image, which is a quick way to build a palette from a photo.'],
    ],
  },
  'remove-exif': {
    how: 'remove location data from a photo',
    steps: [
      'Choose your photos.',
      'Check what each one holds, such as GPS location, date and camera.',
      'Download clean copies, one by one or as a ZIP.',
    ],
    faq: [
      ['What is EXIF data?', 'EXIF is hidden information phones and cameras store in a photo: the exact GPS location, the date and time, and the camera or phone model.'],
      ['Do WhatsApp and Instagram remove photo location?', 'Most social apps remove location when you post, but photos sent as files, by email or through cloud links usually keep it. Cleaning photos first is the safe habit.'],
      ['Does removing EXIF reduce quality?', 'Not for JPG and PNG. The hidden data is cut out of the file without recompressing the picture.'],
    ],
  },
  'favicon-generator': {
    how: 'make a favicon',
    steps: [
      'Choose a square logo or image, ideally at least 512 × 512 pixels.',
      'Pick a background and padding.',
      'Press Download all icons, then copy the HTML into your page’s head.',
    ],
    faq: [
      ['Which favicon files do I need?', 'The ZIP has favicon.ico, 16 and 32 pixel PNGs, a 180-pixel Apple touch icon and 192 and 512 pixel Android icons. Together they cover browsers, iPhones and Android home screens.'],
      ['Where do I put the favicon files?', 'Upload them to the root folder of your website, next to your home page, and paste the HTML lines into the head of every page.'],
      ['Why does my old favicon still show?', 'Browsers cache favicons for a long time. Open the favicon file directly or clear the browser cache to see the new one.'],
    ],
  },
  'image-to-base64': {
    how: 'convert an image to Base64',
    steps: [
      'Choose an image.',
      'Copy the data URI, or the ready-made CSS or HTML line.',
      'To go back, paste a data URI and press Download image.',
    ],
    faq: [
      ['What is a Base64 image?', 'It is an image written out as text, starting with data:image. You can paste it straight into HTML or CSS instead of linking to a file.'],
      ['When should I use a Base64 image?', 'For small icons and logos, saving a request can help. Base64 is about a third larger than the original file, so large photos are better kept as files.'],
      ['How do I turn Base64 back into an image?', 'Paste the data URI into the box below and press Download image.'],
    ],
  },
  'signature-background-remover': {
    how: 'make a signature transparent',
    steps: [
      'Sign on plain white paper with a dark pen and take a photo in good light.',
      'Choose the photo.',
      'Move the slider until the paper is gone and every stroke is still there.',
      'Pick an ink colour if you want one, and press Download PNG.',
    ],
    faq: [
      ['Does it work if the photo has shadows?', 'Yes. The tool measures how bright the paper is around each spot, so soft shadows and yellow light are removed with the paper. A sharp, dark shadow across the signature can still leave a mark.'],
      ['What paper and pen work best?', 'Plain white paper and a black or blue pen. Ruled lines count as ink, so they stay in the picture.'],
      ['How do I put the signature on a PDF?', 'Save the PNG here, open [[sign-pdf]] and add it under your signature. The clear background means only the ink covers the page.'],
      ['Can I draw a signature instead of taking a photo?', 'Yes. The [[signature-maker]] lets you sign with a finger, mouse or pen and saves a transparent PNG.'],
    ],
  },
  'social-media-image-resizer': {
    how: 'resize a photo for social media',
    steps: [
      'Choose a photo.',
      'Pick where it is going, such as Instagram post or YouTube thumbnail.',
      'Fill the picture and drag to position it, or show the whole photo with blurred or plain edges.',
      'Press Download JPG.',
    ],
    faq: [
      ['What size is an Instagram post?', 'This tool makes 1080 × 1350 pixels for a portrait post, 1080 × 1080 for a square one and 1080 × 1920 for a Story or Reel.'],
      ['What size is a YouTube thumbnail?', '1280 × 720 pixels, which is a 16:9 shape.'],
      ['How do I post a wide photo without cropping it?', 'Choose Show all of it, blurred edges. The whole photo stays visible and a blurred copy fills the space around it.'],
      ['Why does my photo look soft?', 'The photo has fewer pixels than the size you picked, so it was enlarged. The tool tells you when this happens. Use a larger original if you have one.'],
    ],
  },
  'add-text-to-photo': {
    how: 'add text to a photo',
    steps: [
      'Choose a photo.',
      'Type your text and drag it into place.',
      'Pick a font, size, colour and tilt, and add a shadow, outline or background.',
      'Press Add another for more text, then Download.',
    ],
    faq: [
      ['Does it lower the quality of my photo?', 'The photo keeps its full size in pixels. PNG files lose nothing. JPG and WebP files are saved at high quality.'],
      ['How do I make text easy to read on a busy photo?', 'Use the Background style, which puts a solid block behind the words. White text with a dark outline also works on most photos.'],
      ['Is there a watermark on the picture?', 'No. Only your own text is added.'],
      ['How is this different from the meme generator?', 'Here you can place any number of texts anywhere and choose the font. The [[meme-generator]] is quicker for the classic top and bottom caption.'],
    ],
  },
  'screenshot-annotator': {
    how: 'annotate a screenshot',
    steps: [
      'Choose or drop a screenshot or image.',
      'Pick Arrow, Box, Step # or Blur and draw directly on the image.',
      'Press Download PNG to save the annotated copy.',
    ],
    faq: [
      ['Can I hide sensitive text or numbers?', 'Yes. Choose Blur and drag a rectangle over any part you want pixelated.'],
      ['Does it upload my screenshot?', 'No. All drawing and exporting happen locally on an HTML canvas in your browser.'],
    ],
  },
  'id-card-masking-tool': {
    how: 'mask sensitive details on an ID card',
    steps: ['Choose an ID card image.', 'Pick Solid blackout or Pixelate blur and drag boxes over sensitive areas, then download PNG.'],
    faq: [['Is my ID card uploaded to any server?', 'No. Everything is drawn on an HTML canvas on your own device.']],
  },
  'exam-photo-signature-maker': {
    how: 'resize a photo or signature for an exam portal',
    steps: ['Select the UPSC, SSC, GATE, NEET or IBPS preset.', 'Drop your photo or signature and download the compressed JPG.'],
    faq: [['Does it meet the KB limit automatically?', 'Yes. It reduces JPEG quality step by step until the file fits under the preset KB limit.']],
  },
  'carousel-image-splitter': {
    how: 'split a panorama into carousel slides',
    steps: ['Choose a wide image or panorama.', 'Pick 2 to 10 slides and press Download slides (ZIP).'],
    faq: [['Are the slices seamless?', 'Yes. The image is divided into equal-width vertical strips with zero gap.']],
  },
  'image-palette-extractor': {
    how: 'extract a colour palette from an image',
    steps: ['Drop any photo, logo or screenshot.', 'Click any colour swatch to copy its HEX code or copy all as CSS variables.'],
    faq: [['Does it upload my image?', 'No. Pixels are sampled locally on an HTML canvas in your browser.']],
  },
  'image-pixel-ruler': {
    how: 'measure pixel distances on an image',
    steps: ['Upload a screenshot or image.', 'Click and drag between two points to read distance, ΔX, ΔY and angle.'],
    faq: [['Are measurements in original image pixels?', 'Yes. Coordinates are scaled to the image’s natural pixel dimensions.']],
  },
  'image-aspect-ratio-pad': {
    how: 'pad an image to an aspect ratio without cropping',
    steps: ['Drop an image and pick 1:1, 4:5, 9:16 or 16:9.', 'Choose blurred or solid padding and download the PNG.'],
    faq: [['Is any part of my photo cropped?', 'No. Your original image stays 100% intact in the centre.']],
  },
  'image-mirror-collage': {
    how: 'create a mirror reflection of a photo',
    steps: ['Choose a photo and select Left-Right, Top-Bottom or 4-Way Mirror.', 'Press Download PNG to save the reflection.'],
    faq: [['Does it keep original resolution?', 'Yes. Each mirrored tile uses the original pixel dimensions.']],
  },
  'image-color-depth-reducer': {
    how: 'posterize an image',
    steps: ['Drop an image and drag the colour levels slider (2 to 16).', 'Press Download PNG to save the posterized result.'],
    faq: [['Does it upload my photo?', 'No. Pixel quantization runs locally on an HTML canvas.']],
  },
};
