// Text for the home page and the category pages. [[slug]] links to a tool.
export const HOME = {
  summary: 'Free online tools for PDFs, images, audio, video, text, code, business, numbers and time. Every tool runs in the browser, so files and text are processed on the user’s own device and never uploaded. No sign-up.',
  aboutTitle: 'Why these tools are different',
  about: [
    'Most free online tools upload your file to a server, process it there and send it back. These tools do the work inside your browser instead. Your PDF, photo or text is read on your own device and is never sent to this site or anyone else.',
    'That makes them safe for private documents such as bank statements, ID scans, contracts and payslips. It also makes them fast, because nothing has to upload or download. Popular tools include [[merge-pdf]], [[compress-image-to-kb]], [[passport-photo]], [[invoice-generator]] and [[emi-calculator]].',
  ],
  faq: [
    ['Are these tools really free?', 'Yes. Every tool is free to use, with no sign-up, no watermark and no daily limit. The site may show ads, and you can support it on Ko-fi if it saves you time.'],
    ['Are my files uploaded to a server?', 'No. Files and text are processed by your browser on your own device and are never uploaded. A few tools download a code library the first time you use them, but your files are never sent with it.'],
    ['Do I need to create an account?', 'No. Open a tool and use it straight away. There are no accounts, logins or email sign-ups.'],
    ['Do the tools work offline?', 'Once a page has loaded, most tools keep working without a connection. Tools that need a library, such as the PDF and OCR tools, must be online the first time you use them.'],
    ['Do the tools work on a phone?', 'Yes. The tools work in mobile browsers on Android and iPhone, and you can pick files straight from your phone’s gallery or files app.'],
  ],
};

export const CATEGORY_PAGES = {
  construction: {
    title: 'Construction and home improvement calculators',
    h1: 'Construction tools',
    description: 'Estimate materials for walls, flooring, gardens and interiors. Use your own measurements and local prices, then save a printable PDF breakdown.',
    intro: 'Estimate materials for walls, flooring, gardens and interiors. Use your own measurements and local prices, then save a printable PDF breakdown.',
  },
  education: {
    title: 'Free education tools and printable worksheets',
    h1: 'Education tools',
    description: 'Create practice sheets, build a class timetable, print graph paper and calculate exam results. Work in your browser and save your worksheets as PDFs.',
    intro: 'Create practice sheets, build a class timetable and calculate exam results. Browse [[printable-paper|printable paper templates]] for graph paper, storyboards, calligraphy guides and Cornell notes.',
  },
  design: {
    title: 'CSS generators and layout calculators',
    h1: 'Design tools',
    description: 'Design buttons, shadows and patterned backgrounds. Preview responsive typography, calculate proportions and copy reusable CSS.',
    intro: 'Design buttons, shadows and patterned backgrounds. Preview responsive typography, calculate proportions and copy reusable CSS.',
  },
  data: {
    title: 'CSV tools and SQL converters',
    h1: 'Data tools',
    description: 'Clean CSV files, fix missing cells, combine columns and turn CSV or JSON into SQL statements. Review changes in your browser before saving.',
    intro: 'Clean CSV files, fix missing cells, combine columns and turn CSV or JSON into SQL statements. Review changes in your browser before saving.',
  },
  devices: {
    title: 'Device tests for keyboard, mouse, screen, camera and audio',
    h1: 'Device tools',
    description: 'Check keys, mouse buttons, touch input, pixels, camera and sound in your browser. No installation required.',
    intro: 'Check a keyboard with the [[keyboard-tester]], inspect the display with the [[dead-pixel-tester]] or try the [[microphone-tester]]. Camera and microphone access starts only when you request it.',
  },
  pdf: {
    title: 'Free PDF tools: merge, split, compress and sign PDFs online',
    description: 'Merge, split, compress, sign, protect, redact and convert PDFs, including EPUB books and images. Your files stay in your browser. Free, with no sign-up.',
    h1: 'PDF tools',
    intro: 'Merge, split, compress, sign and convert PDFs without uploading them. Convert photos with [[heic-to-pdf]] or [[tiff-to-pdf]], export ebooks with [[epub-to-pdf]], or make selectable PDF text editable with [[pdf-to-word]]. Start with [[merge-pdf]], [[compress-pdf]], [[sign-pdf]] or [[protect-pdf]].',
  },
  image: {
    title: 'Free image tools: compress, resize, crop and convert images online',
    description: 'Compress, resize, crop and convert JPG, PNG, WebP, HEIC and TIFF images, make passport photos and read text from pictures. Nothing is uploaded.',
    h1: 'Image tools',
    intro: 'Shrink, resize, crop and convert photos without uploading them. Make a photo fit a form with [[compress-image-to-kb]], print [[passport-photo|passport photos]], or open iPhone and TIFF photos with [[heic-to-jpg]] and [[tiff-to-jpg]].',
  },
  media: {
    title: 'Free audio and video tools: MP3 converter, recorder and more',
    description: 'Convert M4A audio to MP3, trim audio and video, record your screen, rename files in bulk and open ZIP archives. Files stay on your device.',
    h1: 'Audio, video and file tools',
    intro: 'Convert M4A to MP3 with [[m4a-to-mp3]], save a video’s sound with [[video-to-mp3]], trim a song with the [[audio-trimmer]], or record a lesson with the [[screen-recorder]]. Sort out your files with the [[duplicate-file-finder]] and [[bulk-file-renamer]].',
  },
  text: {
    title: 'Free text tools: word counter, case converter and more',
    description: 'Count words, change case, remove line breaks, compare texts and turn text into speech or handwriting. Runs in your browser, so your text stays private.',
    h1: 'Text tools',
    intro: 'Count, clean up, compare and convert text. Your text is processed in your browser and never saved. Popular choices are the [[word-counter]], [[case-converter]] and [[remove-line-breaks]].',
  },
  dev: {
    title: 'Free developer tools: JSON formatter, Base64, regex tester and more',
    description: 'Format JSON, XML, SQL, HTML, CSS and JavaScript, encode Base64 and URLs, decode JWTs, test regex and generate hashes and UUIDs. Data stays in your browser.',
    h1: 'Developer tools',
    intro: 'Formatters, encoders and converters for everyday development. Data is processed in your browser, so API keys, tokens and customer records never leave your machine. Try the [[json-formatter]], [[jwt-decoder]] or [[regex-tester]].',
  },
  generators: {
    title: 'Free generators: passwords, QR codes, barcodes and colour palettes',
    description: 'Generate strong passwords, QR codes, barcodes, colour palettes and CSS, or pick random names and numbers fairly. Free, with no sign-up.',
    h1: 'Generators',
    intro: 'Make passwords, QR codes, barcodes, colours and CSS, or let chance decide. Random picks use your browser’s secure random generator, so every result is fair. Try the [[password-generator]], [[qr-code-generator]] or [[spin-wheel]].',
  },
  calculators: {
    title: 'Free online calculators: EMI, SIP, GST, BMI, percentage and more',
    description: 'Calculate loan EMI, SIP returns, GST, BMI, percentages, discounts, fractions and more, with clear working. Free, with no sign-up.',
    h1: 'Calculators',
    intro: 'Calculators for money, health, school and everyday maths. Answers update as you type, and loan and investment tools show a full breakdown. Popular ones are the [[emi-calculator]], [[percentage-calculator]] and [[gst-calculator]].',
  },
  business: {
    title: 'Free business tools for invoices, payslips and delivery notes',
    description: 'Create invoices, quotations, purchase orders, delivery challans, payslips and business cards. Download printable PDFs without signing up.',
    h1: 'Business tools',
    intro: 'Paperwork and sums for freelancers and small businesses. Customer details stay in your browser and are never uploaded. Bill a customer with the [[invoice-generator]], send a price with the [[quotation-generator]], or set prices with the [[profit-margin-calculator]]. Use the [[delivery-challan-generator]] to list goods for dispatch.',
  },
  time: {
    title: 'Free time tools: stopwatch, timer, time zones and date calculators',
    description: 'A stopwatch, countdown timer, alarm and Pomodoro timer, plus time zone, age, week number and days-between-dates calculators.',
    h1: 'Time tools',
    intro: 'Timers, clocks and date calculators. Timers keep accurate time even in a background tab. Use the [[time-zone-converter]] to plan meetings, or the [[age-calculator]] and [[days-between-dates]] for date maths.',
  },
};
