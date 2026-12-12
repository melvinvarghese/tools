// The tool catalogue. Adding a tool = add an entry here + a folder in /tools/<slug>/.
export const CATEGORIES = [
  { id: 'pdf', name: 'PDF' },
  { id: 'image', name: 'Image' },
  { id: 'text', name: 'Text' },
  { id: 'dev', name: 'Developer' },
  { id: 'generators', name: 'Generators' },
  { id: 'calculators', name: 'Calculators' },
];

export const TOOLS = [
  { slug: 'merge-pdf', cat: 'pdf', name: 'Merge PDF', desc: 'Combine several PDFs into one', keywords: 'join combine' },
  { slug: 'split-pdf', cat: 'pdf', name: 'Split PDF', desc: 'Pull out pages, or save each page as a file', keywords: 'extract pages separate' },
  { slug: 'rotate-pdf', cat: 'pdf', name: 'Rotate PDF', desc: 'Turn all pages or only the ones you pick', keywords: 'turn orientation' },
  { slug: 'jpg-to-pdf', cat: 'pdf', name: 'Images to PDF', desc: 'Make a PDF from JPG, PNG or WebP images', keywords: 'jpg png image convert photo' },
  { slug: 'pdf-to-jpg', cat: 'pdf', name: 'PDF to images', desc: 'Save each page as a JPG or PNG', keywords: 'jpg png convert export' },

  { slug: 'compress-image', cat: 'image', name: 'Compress image', desc: 'Make JPG, PNG and WebP files smaller', keywords: 'reduce size optimize shrink' },
  { slug: 'resize-image', cat: 'image', name: 'Resize image', desc: 'Change width and height in pixels or percent', keywords: 'scale dimensions width height' },
  { slug: 'convert-image', cat: 'image', name: 'Convert image', desc: 'Switch between PNG, JPG and WebP', keywords: 'format png jpg webp' },
  { slug: 'crop-image', cat: 'image', name: 'Crop image', desc: 'Cut an image to a selection or a set ratio', keywords: 'trim cut aspect ratio' },
  { slug: 'image-to-base64', cat: 'image', name: 'Image to Base64', desc: 'Turn an image into a data URI and back', keywords: 'data uri encode css' },

  { slug: 'word-counter', cat: 'text', name: 'Word counter', desc: 'Words, characters, sentences and reading time', keywords: 'character count length' },
  { slug: 'case-converter', cat: 'text', name: 'Case converter', desc: 'UPPER, lower, Title, camelCase, snake_case', keywords: 'uppercase lowercase title camel snake kebab' },
  { slug: 'sort-lines', cat: 'text', name: 'Sort and dedupe lines', desc: 'Sort lines and remove duplicates or blanks', keywords: 'remove duplicate lines alphabetical unique' },
  { slug: 'text-diff', cat: 'text', name: 'Text diff', desc: 'Compare two texts line by line', keywords: 'compare difference changes' },
  { slug: 'lorem-ipsum', cat: 'text', name: 'Lorem ipsum', desc: 'Placeholder paragraphs, sentences or words', keywords: 'placeholder dummy text filler' },

  { slug: 'json-formatter', cat: 'dev', name: 'JSON formatter', desc: 'Format, minify and check JSON', keywords: 'pretty print beautify validator lint' },
  { slug: 'base64', cat: 'dev', name: 'Base64 encode and decode', desc: 'Convert text to Base64 and back', keywords: 'encode decode' },
  { slug: 'url-encoder', cat: 'dev', name: 'URL encode and decode', desc: 'Encode, decode and read query strings', keywords: 'percent encoding query parser' },
  { slug: 'hash-generator', cat: 'dev', name: 'Hash generator', desc: 'MD5, SHA-1, SHA-256 and SHA-512', keywords: 'md5 sha256 sha1 checksum' },
  { slug: 'uuid-generator', cat: 'dev', name: 'UUID generator', desc: 'Version 4 and 7 UUIDs, in bulk', keywords: 'guid unique id' },
  { slug: 'jwt-decoder', cat: 'dev', name: 'JWT decoder', desc: 'Read the header and payload of a token', keywords: 'token json web decode' },
  { slug: 'regex-tester', cat: 'dev', name: 'Regex tester', desc: 'Try a regular expression on your text', keywords: 'regular expression match replace' },
  { slug: 'timestamp-converter', cat: 'dev', name: 'Timestamp converter', desc: 'Unix time to a date, and back', keywords: 'unix epoch time date' },

  { slug: 'password-generator', cat: 'generators', name: 'Password generator', desc: 'Strong random passwords', keywords: 'secure random strong' },
  { slug: 'qr-code-generator', cat: 'generators', name: 'QR code generator', desc: 'QR codes for links, text, Wi-Fi and email', keywords: 'qr wifi link barcode' },
  { slug: 'color-converter', cat: 'generators', name: 'Colour converter', desc: 'HEX, RGB, HSL and CMYK, with contrast check', keywords: 'color hex rgb hsl picker palette contrast' },

  { slug: 'unit-converter', cat: 'calculators', name: 'Unit converter', desc: 'Length, weight, temperature, data and more', keywords: 'convert metric imperial' },
  { slug: 'age-calculator', cat: 'calculators', name: 'Age calculator', desc: 'Exact age in years, months and days', keywords: 'birthday date difference' },
  { slug: 'percentage-calculator', cat: 'calculators', name: 'Percentage calculator', desc: 'Percent of a number, and percent change', keywords: 'percent increase decrease' },
];

export const catById = (id) => CATEGORIES.find((c) => c.id === id);
