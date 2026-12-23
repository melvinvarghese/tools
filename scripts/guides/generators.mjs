// How-to steps and questions for the generators. [[slug]] links to another tool.
export default {
  'random-letter-picker': { how: 'pick a random letter', steps: ['Choose uppercase, lowercase, mixed-case or a custom list.', 'Select Pick a letter to draw one choice.'], faq: [['Is the result generated randomly?', 'The browser uses its cryptographic random number generator when available.'], ['Can I use custom choices?', 'Yes. Enter one choice per line in the custom list.']] },
  'pwa-icon-pack-generator': { how: 'create a PWA icon pack', steps: ['Choose a square image and select a background colour.', 'Download the icon files, manifest and HTML snippet.'], faq: [['Which sizes are included?', 'The pack includes common 192 and 512 pixel icons for web app manifests.'], ['Does it publish my app?', 'No. It creates local files that you add to your own site.']] },
  'printable-to-do-list': {
    how: "use the Printable to-do list",
    steps: ["Add one task per line.","Choose extra blank rows and save the PDF."],
    faq: [["What if my list is long?","Additional tasks continue on new pages."]],
  },
  'cricket-score-sheet': {
    how: "use the Cricket score sheet generator",
    steps: ["Enter team names and match details.","Download the innings sheets."],
    faq: [["Can I print both innings?","Choose two innings for one sheet per batting team."]],
  },
  'tournament-bracket-generator': {
    how: "use the Tournament bracket generator",
    steps: ["Enter team names and choose Knockout or Round robin.","Advance winners in a knockout bracket, or print round-robin fixtures."],
    faq: [["What if the team count is uneven?","The first seeds receive byes to fill the next power of two."]],
  },
  'tally-counter': {
    how: "use the Tally counter",
    steps: ["Choose a target if needed.","Tap the buttons or use arrow keys."],
    faq: [["Can I keep the count?","Enable device storage to keep the count in this browser."]],
  },
  'couple-name-hashtag-generator': {
    how: "use the Couple name hashtag generator",
    steps: ["Enter both names.","Copy a favourite combination or save the whole list."],
    faq: [["Can I use Malayalam?","Unicode letters and combining marks are kept."]],
  },
  'marriage-biodata-maker': {
    how: "use the Marriage biodata maker",
    steps: ["Edit the headings and details.","Preview your A4 PDF before saving."],
    faq: [["Are empty sections printed?","Leave a section blank to omit it."]],
  },
  'name-tent-card-maker': {
    how: "use Name tent card maker",
    steps: ["Enter one guest name per line and use quotes for names containing commas.","Select Run.","Print on A4 and fold each card along its middle rule."],
    faq: [["Why is one side upside down?","Folding brings the two faces upright on opposite sides."]],
  },
  'numbered-ticket-generator': {
    how: "use Numbered ticket generator",
    steps: ["Choose a ticket title, prefix, starting number and quantity.","Select Run.","Check matching numbers on the ticket and its stub before printing."],
    faq: [["How many tickets fit per sheet?","Six tickets fit on A4. The final sheet may have empty slots."]],
  },
  'bulk-qr-code-generator': {
    how: "use Bulk QR code generator",
    steps: ["Paste one label and its QR payload per row.","Select Run.","Download a sheet for printing or a ZIP of individual codes."],
    faq: [["How many codes fit per sheet?","The A4 layout places twelve codes in three columns. Print at actual size and test a scan."]],
  },
  'whatsapp-link-generator': {
    how: "use WhatsApp link generator",
    steps: ["Type the phone number with its country code and add an optional message.","Select Run.","Copy the generated link or save and scan the QR image."],
    faq: [["Does this send a message?","No. Opening the link shares the number and draft with WhatsApp. The recipient can see a message only after it is sent."]],
  },
  'random-team-generator': {
    how: "use the Random Team Generator",
    steps: ["Shuffle names into balanced teams.","Enter one participant per line and choose a team count."],
    faq: [["How are extra players assigned?","Earlier teams receive one extra participant when the total is uneven."]],
  },
  'vcard-qr-generator': {
    how: "use the vCard QR Generator",
    steps: ["Turn contact details into a scannable QR code.","Enter a name and contact details then generate and test the code."],
    faq: [["Can I save the contact separately?","Download the VCF file to import the contact directly."]],
  },
  'certificate-generator': {
    how: "use the Certificate generator",
    steps: ["Enter the award details and upload a list of names or type one per line.","Check the preview and download the PDF. Print at 100% scale on the specified paper."],
    faq: [["How are certificates saved?","Each recipient gets one landscape A4 page in a single PDF. Check long names in the preview."]],
  },
  'signature-sheet-maker': {
    how: "use the Handwritten signature sheet maker",
    steps: ["Choose the line count and optionally add a signature image you own.","Check the preview and download the PDF. Print at 100% scale on the specified paper."],
    faq: [["Can I make an empty practice sheet?","Yes. Leave the image empty to print blank signature lines."]],
  },
  'wifi-qr-print-card': {
    how: 'print a Wi-Fi QR card',
    steps: [
      'Enter the network name exactly as it appears on your device.',
      'Choose security and enter the password when required.',
      'Test with a phone, then print or download your card.',
    ],
    faq: [
      ['Is the password hidden inside the code?', 'Anyone with access to the QR code can read the password, even when the printed password is hidden. Use a guest network and display the sign only where appropriate.'],
      ['What if the phone does not connect?', 'Check spelling, spaces, security mode and the hidden network setting. Use the [[qr-code-generator]] for other kinds of codes.'],
    ],
  },
  'bulk-barcode-generator': {
    how: 'print a batch of labels',
    steps: [
      'Enter a sequence, paste one code per line or load a comma-separated CSV.',
      'Choose the format and label dimensions. For EAN and UPC, remove the prefix and supply the correct number of digits.',
      'Enter your column count. The preview shows the actual label width if the labels need to narrow to fit A4.',
      'Review the grid and print a sample at 100% scale.',
    ],
    faq: [
      ['How do I print ITEM-00001 through ITEM-00100?', 'Choose Sequence and Code 128. Set Start to 1, End to 100, Min. digits to 5 and Prefix to ITEM-. Leave the suffix empty and set copies to 1. Check the first and last page before printing.'],
      ['Why are the zeros missing from my CSV labels?', 'Open the CSV in a text editor. If 00123 has become 123, the spreadsheet removed the zeros before export. Format the column as text, restore the original values and export again. Clear Skip header row if the file starts with a barcode.'],
      ['How do I print on a 50 × 25 mm thermal roll?', 'Choose Thermal roll and enter 50 for width and 25 for height. Select the same stock in your printer settings, turn off margins and print one page at 100%. Measure it before printing the rest.'],
      ['How many labels can I make?', 'Up to 1,000 per batch, including copies, with a total area of up to three square metres. Test a sample with the [[barcode-scanner]].'],
    ],
  },
  'barcode-scanner': {
    how: 'scan product barcodes',
    steps: [
      'Start the camera or choose an image.',
      'Line up the bars with the yellow line. Enable continuous scanning for several products.',
      'Copy a result or export the session as CSV.',
    ],
    faq: [
      ['Why does the camera miss a barcode?', 'Keep both white edges in view and move back until the bars are sharp. Tilt glossy packaging away from reflections. If the camera cannot focus, try uploading a close-up photo.'],
      ['Can I count multiple items with the same barcode?', 'Turn on continuous scanning and clear Skip duplicates. Move the first label out of view for two seconds before showing the next one. Check the scan count and export the CSV before leaving the page.'],
      ['Which codes work?', 'Try EAN, UPC, Code 128, Code 39, Code 93, ITF or Codabar. For square QR codes use the [[qr-code-scanner]]. Continuous mode keeps the camera active until you stop it or leave the tab.'],
    ],
  },
  'upi-qr-code-generator': {
    how: 'make a UPI payment code',
    steps: [
      'Enter the UPI ID and payee name.',
      'Optionally add an amount and a short note.',
      'Scan to check the payee and amount in your app before printing or sharing.',
    ],
    faq: [
      ['How do I let the customer enter the amount?', 'Leave Amount empty to make a reusable counter sign. To request a particular amount, enter it in rupees and check the amount shown by the payment app when you scan.'],
      ['Which file should I use for printing?', 'Choose SVG for a layout that you plan to resize, or Print sign to include the payee name and UPI ID. Keep the white border around the code and test the printed copy.'],
      ['Does the code track payments?', 'No. Check your payment app for confirmation. For a QR code containing a web address, use the [[qr-code-generator]].'],
    ],
  },
  'password-generator': {
    how: 'generate a strong password',
    steps: [
      'Set the length. 16 characters or more is strong.',
      'Choose letters, numbers and symbols, and whether to leave out look-alikes.',
      'Press Copy password, or New password for another.',
    ],
    faq: [
      ['How long should a password be?', 'At least 16 random characters. A 16-character password using letters, numbers and symbols has about 100 bits of randomness, far beyond what can be guessed.'],
      ['Are these passwords really random?', 'Yes. They come from your browser’s cryptographic random generator, the same source used for encryption keys.'],
      ['Is the password stored or sent anywhere?', 'No. It is made on your device and is gone when you leave the page. Save it in a password manager straight away.'],
    ],
  },
  'qr-code-generator': {
    how: 'make a QR code',
    steps: [
      'Choose Link or text, Wi-Fi or Email, and fill in the details.',
      'Pick colours and an error correction level.',
      'Press Download PNG or Download SVG.',
    ],
    faq: [
      ['Can I make a QR code for a UPI payment?', 'Use the [[upi-qr-code-generator]] to include a payee name, UPI ID and optional amount. Scan a sample and check the recipient before sharing it.'],
      ['Do these QR codes expire?', 'No. The link or text is stored in the code itself, with no redirect service, so the code works for as long as the link does.'],
      ['How do I make a QR code for Wi-Fi?', 'Choose Wi-Fi, type the network name and password, and pick the security type. Scanning the code joins the network without typing the password.'],
      ['PNG or SVG: which should I download?', 'PNG works everywhere, including documents and social posts. SVG stays sharp at any size, which is best for printed posters and packaging.'],
      ['Are scans tracked?', 'No. The code holds the data directly, so nobody counts or sees who scans it.'],
    ],
  },
  'barcode-generator': {
    how: 'make a barcode',
    steps: [
      'Type the barcode value.',
      'Pick a type, such as Code 128, EAN-13 or UPC-A.',
      'Set the height and bar width, then download a PNG or SVG.',
    ],
    faq: [
      ['How do I print numbered stock labels?', 'Use the [[bulk-barcode-generator]] for a sequence or a CSV of product codes. Start with one printed label and read it back with the [[barcode-scanner]] to check the value.'],
      ['Which barcode type should I use?', 'Use EAN-13 or UPC-A for products sold in shops, and Code 128 for shipping labels, inventory and anything with letters.'],
      ['Do I need to type the check digit?', 'No. For EAN and UPC, type the digits without the last one and the check digit is added for you.'],
      ['Can I sell products with these barcodes?', 'Retailers need EAN or UPC numbers registered with GS1. Generate the barcode here once you have your official number.'],
    ],
  },
  'random-number': {
    how: 'generate random numbers',
    steps: [
      'Set the lowest and highest number.',
      'Choose how many, and whether repeats are allowed.',
      'Press Generate. Use the Dice section to roll dice instead.',
    ],
    faq: [
      ['Is this random number generator fair?', 'Yes. Numbers come from your browser’s cryptographic random generator, and every number in the range has the same chance.'],
      ['How do I pick numbers without repeats?', 'Keep No repeats ticked. Each number then appears at most once, which suits lottery draws and raffles.'],
      ['Which dice can I roll?', 'Dice with 4, 6, 8, 10, 12, 20 or 100 sides, up to 20 dice at once, with the total shown.'],
    ],
  },
  'random-picker': {
    how: 'pick a random name',
    steps: [
      'Paste the names, one per line.',
      'Press Pick a winner, or Shuffle the list.',
      'To split people into groups, set the number of teams and press Make teams.',
    ],
    faq: [
      ['Is the random name picker fair?', 'Yes. Every name has the same chance, picked with your browser’s cryptographic random generator.'],
      ['How do I pick several winners?', 'Tick Remove winners from the list and press Pick a winner again. Nobody can win twice.'],
      ['Can I spin a wheel instead?', 'Yes. Select Show the wheel before drawing. The wheel lands on the first draw when picking several winners.'],
    ],
  },
  'signature-maker': {
    how: 'make a signature image',
    steps: [
      'Draw with a mouse, finger or stylus, or select Type signature and enter your name.',
      'Pick the ink colour and pen width. Use Undo for the last stroke.',
      'Press Download PNG.',
    ],
    faq: [
      ['Does the signature have a transparent background?', 'Yes. The PNG has no background, so it sits cleanly on documents, letters and forms.'],
      ['How do I add the signature to a PDF?', 'Open [[sign-pdf]], where you can draw your signature or add this PNG and place it on any page.'],
      ['Can I make a signature by typing my name?', 'Yes. Select Type signature, choose a script or italic style and download the transparent PNG.'],
      ['Is my signature saved?', 'No. It stays in your browser until you leave the page and is never uploaded.'],
    ],
  },
  'color-converter': {
    how: 'convert colour codes',
    steps: [
      'Type a colour as HEX, RGB, HSL or a name such as orange.',
      'Read it in HEX, RGB, HSL and CMYK, with tints and shades.',
      'Check the text contrast against white and black.',
    ],
    faq: [
      ['How do I convert HEX to RGB?', 'Type the HEX code, such as #ff8800. The RGB value, rgb(255 136 0), appears at once with a copy button.'],
      ['What contrast ratio does text need?', 'WCAG asks for at least 4.5:1 for normal text and 3:1 for large text. The contrast check shows whether white or black text passes.'],
      ['Are the CMYK values exact for printing?', 'They are a standard conversion. Printers use colour profiles, so ask your print shop for exact CMYK values.'],
    ],
  },
  'color-palette': {
    how: 'make a colour palette',
    steps: [
      'Pick a starting colour, or press Random colour.',
      'Browse the complementary, analogous, triadic and monochrome palettes.',
      'Click a swatch to copy its HEX code.',
    ],
    faq: [
      ['What is a complementary colour?', 'It is the colour opposite on the colour wheel, such as blue and orange. Complementary pairs give the strongest contrast.'],
      ['Which palette should I use for a website?', 'A monochrome palette is safest for backgrounds and text. Add one complementary colour for buttons and links.'],
      ['How do I get colours from a photo?', 'Use [[image-color-picker]]. It shows the main colours in any image.'],
    ],
  },
  'gradient-generator': {
    how: 'make a CSS gradient',
    steps: [
      'Choose Linear or Radial.',
      'Set the colours, their positions and the angle.',
      'Press Copy CSS, or Download as image.',
    ],
    faq: [
      ['Can I add more than two colours?', 'Yes. Press Add colour for each extra stop, and set its position along the gradient.'],
      ['Do CSS gradients work in every browser?', 'Yes. linear-gradient and radial-gradient work in every current browser without prefixes.'],
      ['Can I use the gradient as an image?', 'Yes. Press Download as image to save it as a PNG for slides, wallpapers or social posts.'],
    ],
  },
  'box-shadow-generator': {
    how: 'make a CSS box shadow',
    steps: [
      'Pick a starting style.',
      'Adjust the offset, blur, spread, colour and opacity.',
      'Press Copy CSS.',
    ],
    faq: [
      ['What does Layered do?', 'It stacks several soft shadows of growing size, which looks more like real light than a single shadow.'],
      ['What is an inset shadow?', 'An inset shadow falls inside the box instead of outside, making it look pressed in, like an input field.'],
      ['What does spread do?', 'Spread grows or shrinks the shadow before it is blurred. A negative spread keeps the shadow tucked under the box.'],
    ],
  },
  'spin-wheel': {
    how: 'spin a wheel of names',
    steps: [
      'Type the choices, one per line.',
      'Press Spin.',
      'Press Remove winner to take that choice off the wheel for the next spin.',
    ],
    faq: [
      ['Is the wheel fair?', 'Yes. The winner is chosen with your browser’s cryptographic random generator before the wheel turns, and every slice is the same size.'],
      ['How many choices can the wheel hold?', 'There is no fixed limit, but names get hard to read past about 30 slices.'],
      ['What can I use the wheel for?', 'Picking a winner, deciding who goes first, choosing what to eat, or calling on students in class.'],
    ],
  },
  'coin-flip': {
    how: 'flip a coin',
    steps: [
      'Click the coin or press Flip.',
      'Press Flip 10 or Flip 100 for many flips at once.',
      'Check the heads and tails tally, and press Reset tally to start over.',
    ],
    faq: [
      ['Is this coin flip fair?', 'Yes. Each flip has an exact 50% chance of heads, using your browser’s cryptographic random generator.'],
      ['Why did I get heads five times in a row?', 'Streaks are normal. In 100 flips, a run of five or more of the same side happens most of the time.'],
      ['Can I flip more than one coin?', 'Press Flip 10 or Flip 100 to flip many at once and see the totals.'],
    ],
  },
  'placeholder-image': {
    how: 'make a placeholder image',
    steps: [
      'Set the width and height in pixels.',
      'Type a label, or leave it empty to show the size.',
      'Pick colours and a format, then press Download.',
    ],
    faq: [
      ['What formats can I download?', 'PNG, JPG, WebP or SVG. SVG files are tiny and stay sharp at any size.'],
      ['What sizes are common?', '1200 × 630 for social share images, 1920 × 1080 for full-width banners, and 1080 × 1080 for square posts.'],
      ['Can I use these images on a live site?', 'Yes. They are free to use anywhere, with no attribution needed.'],
    ],
  },
  'qr-code-scanner': {
    how: 'scan a QR code online',
    steps: [
      'Open an image of the QR code, or paste a screenshot.',
      'Or press Use camera and hold the code in front of it.',
      'Read or copy the result. Links are shown before you open them.',
    ],
    faq: [
      ['How do I scan a QR code from a screenshot?', 'Paste the screenshot with Ctrl+V or ⌘V, or open the image file. The contents appear at once.'],
      ['Is the camera video uploaded?', 'No. The camera is read in your browser and nothing is recorded or sent anywhere.'],
      ['Is it safe to open a link from a QR code?', 'Check the address first. The tool shows the full link before you open it, so you can spot fake or misspelled sites.'],
    ],
  },
  'word-cloud-generator': { how: 'create a word cloud', steps: ['Paste text into the editor.', 'Download the generated image as a PNG.'], faq: [['Is my text uploaded?', 'No. The word counts and image are created locally in your browser.']] },
  'upi-split-bill': {
    how: 'split a bill with a UPI QR code',
    steps: ['Enter your UPI ID, total bill and number of people.', 'Press Generate split QR and let friends scan to pay their share.'],
    faq: [['Does it work with GPay, PhonePe and Paytm?', 'Yes. It uses the standard upi://pay URI supported by all Indian UPI apps.']],
  },
};
