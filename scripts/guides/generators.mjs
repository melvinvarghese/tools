// How-to steps and questions for the generators. [[slug]] links to another tool.
export default {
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
      ['Can I spin a wheel instead?', 'Yes. Paste the same list into [[spin-wheel]] for a visual draw.'],
    ],
  },
  'signature-maker': {
    how: 'make a signature image',
    steps: [
      'Sign in the box with a mouse, finger or stylus.',
      'Pick the ink colour and pen width. Use Undo for the last stroke.',
      'Press Download PNG.',
    ],
    faq: [
      ['Does the signature have a transparent background?', 'Yes. The PNG has no background, so it sits cleanly on documents, letters and forms.'],
      ['How do I add the signature to a PDF?', 'Open [[sign-pdf]], where you can draw your signature or add this PNG and place it on any page.'],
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
};
