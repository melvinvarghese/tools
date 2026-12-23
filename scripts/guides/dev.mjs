// How-to steps and questions for the developer tools. [[slug]] links to another tool.
export default {
  'uptime-sla-calculator': { how: 'calculate SLA downtime or availability', steps: ['Choose whether to calculate an allowed downtime budget or availability from an outage.', 'Select the SLA period or enter a custom number of hours.', 'Enter the target uptime or outage duration and read the result.'], faq: [['Does this monitor my website?', 'No. It calculates from the figures you enter and does not monitor a service.'], ['Are these periods based on calendar months?', 'The presets use fixed durations: 30 days for a month, 90 days for a quarter and 365 days for a year.']] },
  'google-serp-preview': { how: 'preview a search result snippet', steps: ['Enter the page title, page URL and meta description.', 'Switch between desktop and mobile previews and review the estimated text widths.'], faq: [['Is this an exact Google preview?', 'No. Google can rewrite or truncate snippets based on the search query, device and result layout.'], ['Does this submit my page to Google?', 'No. The preview only uses the text and URL entered in this browser.']] },
  'html-heading-outline-checker': { how: 'check an HTML heading outline', steps: ['Paste the page HTML into the editor.', 'Review the heading order and any empty, missing or skipped levels.'], faq: [['Does this fetch my live page?', 'No. It checks only the HTML you paste into the browser.'], ['Does a warning prove an SEO problem?', 'No. The checker flags common structure issues; review the page context and accessibility needs too.']] },
  'har-file-analyzer': { how: 'inspect a HAR file safely', steps: ['Open a HAR file exported by your browser.', 'Review request details, then download a sanitized copy if needed.'], faq: [['Does this send the HAR file anywhere?', 'No. Parsing and sanitizing happen locally in your browser.'], ['Does sanitizing guarantee every secret is removed?', 'No. It removes common credential headers and sensitive query values; inspect the exported file before sharing.']] },
  'svg-to-react-jsx': { how: 'convert SVG markup to React JSX', steps: ['Paste one complete SVG document.', 'Review the JSX component and copy it into your project.'], faq: [['Does it optimize the SVG?', 'No. It converts markup and common attribute names; use the SVG optimizer to reduce file size.'], ['Are all SVG features supported?', 'Unusual namespaces, CSS or embedded content may need manual review in your app.']] },
  'file-checksum-verifier': { how: 'check a file checksum', steps: ['Choose a file and select SHA-256, SHA-384 or SHA-512.', 'Compare the calculated hexadecimal digest with the value from a trusted source.'], faq: [['Does the file leave my device?', 'No. The browser calculates the digest locally using Web Crypto.'], ['Can this prove a file is safe?', 'No. A matching digest confirms equality with a trusted reference, not that the file is harmless.']] },
  'json-to-pydantic': { how: 'generate Pydantic models from JSON', steps: ['Paste a representative JSON object or array of objects.', 'Choose a root model name and review the generated Python types.'], faq: [['Does the output validate every possible input?', 'It infers fields from your sample only; review types and constraints against the full data contract.'], ['Which Pydantic version is targeted?', 'The generated model syntax targets Pydantic v2.']] },
  'dockerfile-generator': { how: 'create a starter Dockerfile', steps: ['Choose a runtime and enter the project port and start command.', 'Review the generated build steps before using them.'], faq: [['Is this production-ready for every project?', 'No. It is a starter template; review dependencies, security and runtime requirements.'], ['Does it build or run the container?', 'No. It generates text only and does not execute Docker.']] },
  'nginx-config-generator': { how: 'create an Nginx server block', steps: ['Choose a reverse proxy or static site and enter the domain and target.', 'Review placeholders and test the configuration with your Nginx version.'], faq: [['Does this configure my server?', 'No. It generates a configuration snippet; you must review and install it yourself.'], ['Does it create HTTPS certificates?', 'No. Certificate paths are placeholders and must point to certificates configured separately.']] },
  'saml-oauth-debugger': { how: 'decode a SAML message or JWT', steps: ['Choose the message type and paste the encoded value.', 'Review decoded fields locally; do not treat decoded claims as verified.'], faq: [['Does it verify SAML or JWT signatures?', 'No. It only decodes content and does not verify signatures, issuers or trust chains.'], ['Is the pasted token uploaded?', 'No. Decoding is performed in your browser.']] },
  'openapi-viewer': { how: 'inspect an OpenAPI JSON document', steps: ['Paste a JSON OpenAPI document into the editor.', 'Review paths, HTTP methods and operation summaries.'], faq: [['Does it validate the full OpenAPI standard?', 'No. It checks JSON and displays common operation fields; use a schema validator for full conformance.'], ['Does it call the API?', 'No. It only reads the specification text you provide.']] },
  'json-field-extractor': {
    how: "use JSON field extractor",
    steps: ["Paste a JSON array and type a dot-separated field path such as user.name.","Select Run.","Review the output in record order."],
    faq: [["Can I distinguish absent values from false?","Missing fields show a marker. Zero, false and null retain their JSON values."]],
  },
  'list-to-dropdown-options': {
    how: "use List to dropdown options",
    steps: ["Enter each option on its own line or use value,label pairs.","Select Run.","Copy the option elements inside a select element."],
    faq: [["Does the first line become a header?","Every row becomes an option. Remove column headings before conversion."]],
  },
  'whitespace-visualizer': {
    how: "use the Whitespace Visualizer",
    steps: ["Reveal spaces, tabs and newlines in text.","Paste text and inspect the visible markers."],
    faq: [["What does the dot mean?","A middle dot marks each ordinary space."]],
  },
  'regex-match-extractor': {
    how: "use the Regex Match Extractor",
    steps: ["Collect matches or captured groups from text.","Enter a JavaScript pattern without delimiters and run it."],
    faq: [["Why did the matching stop?","A time limit and a match count limit protect the browser."]],
  },
  'sql-in-clause-generator': {
    how: "use the SQL IN Clause Generator",
    steps: ["Convert lines of values into an SQL IN list.","Choose text or numeric literals and review the output."],
    faq: [["How are quotes handled?","Text literals double single quotes using standard SQL syntax."]],
  },
  'ascii-table': {
    how: "use the ASCII Table",
    steps: ["Explore the 128 ASCII codes in decimal, hex and binary.","Search for a character or control name."],
    faq: [["Where are accented letters?","ASCII only includes codes zero through 127."]],
  },
  'unicode-character-inspector': {
    how: "use the Unicode Character Inspector",
    steps: ["View code points and UTF-8 bytes for pasted characters.","Compare individual components of emoji."],
    faq: [["Why does one emoji take several rows?","Combined emoji may contain several code points."]],
  },
  'yaml-formatter': {
    how: "use the YAML Formatter",
    steps: ["Reformat a YAML document with consistent indentation.","Choose the spacing and format a copy."],
    faq: [["Will comments survive?","Parsing and serializing removes comments and can change quoting."]],
  },
  'css-minifier': {
    how: "use the CSS Minifier",
    steps: ["Compact CSS for a smaller stylesheet.","Paste a stylesheet and run the minifier."],
    faq: [["Does it reorder rules?","Structural restructuring is disabled."]],
  },
  'html-minifier': {
    how: "use the HTML Minifier",
    steps: ["Reduce HTML comments and indentation.","Review whitespace before publishing the output."],
    faq: [["Are embedded scripts changed?","Script, style, pre and textarea contents are kept intact."]],
  },
  'semantic-version-calculator': {
    how: "use the Semantic Version Calculator",
    steps: ["Calculate the next major, minor and patch versions.","Enter three numeric components."],
    faq: [["What happens to prerelease suffixes?","Use a stable version as input."]],
  },
  'conventional-commit-generator': {
    how: "use the Conventional Commit Generator",
    steps: ["Compose a commit message with type and scope.","Add a summary and optional body."],
    faq: [["How are breaking changes marked?","The checkbox adds an exclamation mark before the colon."]],
  },
  'gitignore-generator': {
    how: "use the Gitignore Generator",
    steps: ["Combine ignore rules for common project types.","Select the relevant platforms and download the file."],
    faq: [["Will tracked files be ignored?","Existing tracked files remain tracked."]],
  },
  'git-command-reference': {
    how: "use the Git Command Reference",
    steps: ["Search common Git commands by task.","Review each command before using it in a terminal."],
    faq: [["Does this run Git?","It only displays command examples."]],
  },
  'query-string-parser': {
    how: "use the Query String Parser",
    steps: ["Decode query parameters into a table.","Paste a query string or full web address."],
    faq: [["What does a plus sign mean?","An unescaped plus decodes as a space."]],
  },
  'query-string-builder': {
    how: "use the Query String Builder",
    steps: ["Build an encoded query from key and value pairs.","Enter one pair per line separated by an equals sign."],
    faq: [["Can keys repeat?","Each line adds another parameter in order."]],
  },
  'url-tracking-parameter-remover': {
    how: "use the URL Tracking Parameter Remover",
    steps: ["Remove common campaign and click identifiers from links.","Review the cleaned URL before sharing."],
    faq: [["Will signed links still work?","Modifying a signed query can invalidate the link."]],
  },
  'url-parser': {
    how: "use the URL Parser",
    steps: ["Inspect the parts of a web address.","Paste an absolute HTTP or HTTPS URL."],
    faq: [["Does this visit the address?","The browser parses the text locally."]],
  },
  'http-status-code-reference': {
    how: "use the HTTP Status Code Reference",
    steps: ["Look up common HTTP responses by code or meaning.","Narrow the list with a keyword."],
    faq: [["What does the first digit indicate?","It identifies the response class from information through server error."]],
  },
  'mime-type-lookup': {
    how: "use the MIME type lookup",
    steps: ["Enter an extension such as .xlsx or a type like image/png.","Copy the result."],
    faq: [["Is this a complete registry?","The local list covers common web and office formats. File extensions alone cannot verify content."]],
  },
  'excel-to-json': {
    how: 'convert a worksheet to JSON',
    steps: [
      'Choose an XLSX workbook.',
      'Select a sheet and decide whether to use column names.',
      'Check the preview, then copy or download the JSON.',
    ],
    faq: [
      ['How are blank and repeated headers handled?', 'Blank keys use the column number. Repeated keys get a numeric suffix so values are preserved. Empty cells become null.'],
      ['What about formulas and dates?', 'Formulas use their last saved result. Dates are exported as ISO strings. Hidden cells may be included. For delimited text use [[csv-to-json]].'],
    ],
  },
  'json-formatter': {
    how: 'format and validate JSON',
    steps: [
      'Paste your JSON.',
      'Pick 2 spaces, 4 spaces or tabs, and tick Sort keys if you want.',
      'Press Format to pretty-print, or Minify to remove all spacing.',
    ],
    faq: [
      ['How do I find the error in invalid JSON?', 'Paste it and press Format. If the JSON is invalid, the tool shows the error message with its line and column, so you can go straight to the problem.'],
      ['What are the most common JSON mistakes?', 'A comma after the last item, single quotes instead of double quotes, and keys without quotes. JSON allows none of these.'],
      ['Is my JSON sent to a server?', 'No. Formatting runs in your browser, so API responses and config files with secrets stay on your device.'],
    ],
  },
  'csv-to-json': {
    how: 'convert CSV to JSON',
    steps: [
      'Paste CSV in the CSV box, or open a .csv file.',
      'Check the delimiter and whether the first row holds headers.',
      'Copy or download the JSON. Edit the JSON box to convert the other way.',
    ],
    faq: [
      ['Can it convert JSON back to CSV?', 'Yes. Paste a JSON array of objects into the JSON box and the CSV updates. Each key becomes a column.'],
      ['Does it handle commas inside values?', 'Yes. Quoted fields such as "Mumbai, India" stay as one value, and line breaks inside quotes are kept.'],
      ['Why are my numbers in quotes?', 'Tick Turn numbers and true/false into values. Numbers and true or false then become real JSON values instead of text.'],
    ],
  },
  'yaml-to-json': {
    how: 'convert YAML to JSON',
    steps: [
      'Paste YAML on the left to see JSON on the right.',
      'Or paste JSON on the right to get YAML on the left.',
      'Copy either side.',
    ],
    faq: [
      ['What is the difference between YAML and JSON?', 'They hold the same kinds of data. YAML uses indentation and is easier for people to write, while JSON uses brackets and quotes and is easier for programs to read.'],
      ['Are YAML comments kept?', 'No. JSON has no comments, so comments are dropped when converting from YAML.'],
      ['Why does my YAML give an error?', 'Most YAML errors come from mixed tabs and spaces or uneven indentation. YAML must be indented with spaces only.'],
    ],
  },
  'xml-formatter': {
    how: 'format XML',
    steps: [
      'Paste your XML.',
      'Choose the indent.',
      'Press Format or Minify, then copy or download it.',
    ],
    faq: [
      ['How do I check if XML is valid?', 'Paste it and press Format. Broken XML, such as a tag that is not closed, shows an error message instead of formatted output.'],
      ['Does formatting change my data?', 'No. Only whitespace between tags is changed. Elements, attributes and text stay the same.'],
      ['Can it format SVG and sitemap files?', 'Yes. SVG, RSS feeds and sitemaps are all XML, so they format the same way.'],
    ],
  },
  'base64': {
    how: 'encode and decode Base64',
    steps: [
      'Type text in the Text box to see its Base64.',
      'Or paste Base64 in the Base64 box to read it as text.',
      'Tick URL-safe for Base64 that goes in web addresses.',
    ],
    faq: [
      ['Is Base64 encryption?', 'No. Base64 only changes how data is written, and anyone can decode it. Never use it to hide passwords or secrets.'],
      ['Does it work with emoji and other languages?', 'Yes. Text is encoded as UTF-8 first, so Hindi, Arabic, Chinese and emoji encode and decode correctly.'],
      ['How do I convert an image to Base64?', 'Use [[image-to-base64]]. It turns an image file into a data URI you can paste into HTML or CSS.'],
    ],
  },
  'url-encoder': {
    how: 'encode and decode URLs',
    steps: [
      'Paste the text or URL.',
      'Press Encode or Decode.',
      'Read the parts of a full URL, including each query parameter, below the result.',
    ],
    faq: [
      ['What is URL encoding?', 'It replaces characters that are not allowed in web addresses with a % and two hex digits. A space becomes %20 and & becomes %26.'],
      ['When should I keep URL characters like / and ?', 'Tick that option when encoding a whole URL, so its structure stays intact. Untick it when encoding a single value to put inside a URL.'],
      ['Why does decoding fail?', 'The text has a % that is not followed by two hex digits. Encode the text first, or fix the broken code.'],
    ],
  },
  'html-entities': {
    how: 'escape HTML characters',
    steps: [
      'Type or paste text into the Text box to see it escaped.',
      'Or paste escaped HTML into the second box to read it as text.',
      'Copy either side.',
    ],
    faq: [
      ['Which characters must be escaped in HTML?', 'The five that matter are < > & " and \'. Escaping them stops text from being read as HTML tags.'],
      ['How do I show code on a web page?', 'Escape the code here and paste the result inside <pre><code>. The browser then shows the tags as text instead of running them.'],
      ['Should I escape accented letters and emoji?', 'Usually not, because pages saved as UTF-8 show them as they are. Tick the non-ASCII option only for systems that cannot handle UTF-8.'],
    ],
  },
  'hash-generator': {
    how: 'generate a hash',
    steps: [
      'Type text, or choose a file.',
      'Read the MD5, SHA-1, SHA-256, SHA-384 and SHA-512 hashes.',
      'To check a download, paste the expected hash in Compare with.',
    ],
    faq: [
      ['How do I verify a downloaded file?', 'Choose the file, then paste the checksum from the download page into Compare with. A match means the file is complete and unchanged.'],
      ['Which hash should I use?', 'Use SHA-256 for checking files and data. MD5 and SHA-1 are fine for spotting accidental changes but are no longer safe against deliberate tampering.'],
      ['Can I hash passwords with this?', 'Do not store passwords as plain SHA or MD5 hashes. Use a slow password hash such as bcrypt, which [[bcrypt-generator]] makes.'],
      ['Are my files uploaded to be hashed?', 'No. Files are read and hashed by your browser, so even large or private files stay on your device.'],
    ],
  },
  'uuid-generator': {
    how: 'generate UUIDs',
    steps: [
      'Pick version 4 or version 7.',
      'Set how many you need.',
      'Press Copy, or Generate again for a new batch.',
    ],
    faq: [
      ['What is the difference between UUID v4 and v7?', 'Version 4 is completely random. Version 7 starts with a timestamp, so new IDs sort in creation order, which makes database indexes faster.'],
      ['Can two UUIDs ever be the same?', 'In practice, no. A version 4 UUID has 122 random bits, so a duplicate is far less likely than a hardware fault.'],
      ['Is a GUID the same as a UUID?', 'Yes. GUID is Microsoft’s name for a UUID. Tick Uppercase if your system expects capital letters.'],
    ],
  },
  'jwt-decoder': {
    how: 'decode a JWT',
    steps: [
      'Paste the token.',
      'Read the header and payload as formatted JSON.',
      'Check the issued, valid-from and expiry times shown in plain dates.',
    ],
    faq: [
      ['Does decoding check the JWT signature?', 'No. Decoding only reads the token. Anyone can create a token with any payload, so your server must verify the signature before trusting it.'],
      ['Is it safe to paste a real token here?', 'The token is decoded in your browser and never sent anywhere. Still, treat live tokens like passwords and avoid sharing them.'],
      ['How do I tell if a JWT has expired?', 'Paste it here. The exp claim is shown as a date, and the tool says when the token has already expired.'],
    ],
  },
  'regex-tester': {
    how: 'test a regular expression',
    steps: [
      'Type the pattern and flags, such as g and i.',
      'Paste test text. Matches are highlighted as you type.',
      'Optionally type a replacement to preview the result.',
    ],
    faq: [
      ['Which regex flavour does it use?', 'JavaScript. Most patterns work the same in Python, Java and PHP, but lookbehind and named groups can differ slightly.'],
      ['What do the g, i and m flags do?', 'g finds every match instead of the first, i ignores case, and m makes ^ and $ match at the start and end of each line.'],
      ['How do I use a captured group in the replacement?', 'Write $1 for the first group in brackets, $2 for the second, and so on. Named groups use $<name>.'],
    ],
  },
  'cron-parser': {
    how: 'read a cron expression',
    steps: [
      'Paste a five-field cron expression, such as 0 9 * * 1-5.',
      'Read what it means in plain English.',
      'Check the next run times, shown in your time zone.',
    ],
    faq: [
      ['What do the five cron fields mean?', 'In order: minute, hour, day of the month, month and day of the week. 30 6 * * 1 means 6:30 every Monday.'],
      ['What does */15 mean in cron?', 'It means every 15th value. In the minute field, */15 runs at minutes 0, 15, 30 and 45 of every hour.'],
      ['Which time zone does cron use?', 'The server’s own time zone, often UTC. The next runs here use your time zone, so convert if your server differs.'],
    ],
  },
  'number-base-converter': {
    how: 'convert between binary, decimal and hex',
    steps: [
      'Type a whole number in any box, such as decimal or hex.',
      'Read it in binary, octal, decimal, hexadecimal and base 36 at once.',
      'Copy the one you need.',
    ],
    faq: [
      ['How do I convert decimal to binary?', 'Type the number in the decimal box. The binary box updates at once. For example, 10 in decimal is 1010 in binary.'],
      ['Does it handle very large numbers?', 'Yes. It uses whole-number arithmetic with no size limit, so 64-bit values and larger convert exactly.'],
      ['What is hexadecimal used for?', 'Hex writes each byte as two characters from 0–9 and A–F. It appears in colour codes, memory addresses and hashes.'],
    ],
  },
  'timestamp-converter': {
    how: 'convert a Unix timestamp',
    steps: [
      'Paste a Unix timestamp. Seconds and milliseconds are detected for you.',
      'Read the date in your time zone and in UTC.',
      'Or pick a date and time to get its timestamp.',
    ],
    faq: [
      ['What is a Unix timestamp?', 'It is the number of seconds since 1 January 1970 at midnight UTC. Many systems and APIs store dates this way.'],
      ['How do I know if a timestamp is in seconds or milliseconds?', 'Current timestamps in seconds have 10 digits, and in milliseconds 13 digits. The tool checks the length for you.'],
      ['What is the year 2038 problem?', 'Systems that store seconds in a signed 32-bit number overflow on 19 January 2038. Modern systems use 64-bit numbers and are not affected.'],
    ],
  },
  'meta-tag-generator': {
    how: 'make meta tags for a web page',
    steps: [
      'Fill in the page title, description, URL and share image.',
      'Check the search result preview and character counts.',
      'Press Copy tags and paste them into your page’s head.',
    ],
    faq: [
      ['How long should a title and meta description be?', 'Keep titles to about 60 characters and descriptions to about 155. Longer text is usually cut off in Google results.'],
      ['What are Open Graph tags?', 'They tell Facebook, LinkedIn, WhatsApp and other apps which title, description and image to show when your link is shared.'],
      ['What size should a share image be?', '1200 × 630 pixels works on all major platforms. Make one with [[placeholder-image]] or [[resize-image]].'],
    ],
  },
  'utm-builder': {
    how: 'build a UTM link',
    steps: [
      'Paste your website URL.',
      'Fill in source, medium and campaign. Term and content are optional.',
      'Press Copy link.',
    ],
    faq: [
      ['What are UTM parameters?', 'They are tags added to a link, such as utm_source=newsletter, that tell Google Analytics and similar tools where a visitor came from.'],
      ['Which UTM fields are required?', 'Source, medium and campaign. Source says where the link was placed, medium says how, and campaign names the promotion.'],
      ['Why should UTM values be lowercase?', 'Analytics tools treat Email and email as different sources, which splits your reports. Lowercase values keep them together.'],
    ],
  },
  'html-formatter': {
    how: 'format HTML',
    steps: [
      'Paste your HTML.',
      'Choose the indent.',
      'Press Format to make it readable, or Minify to make it smaller, then copy it.',
    ],
    faq: [
      ['Does minifying HTML break my page?', 'No. Only comments and extra spacing are removed. Code inside pre, script and style is left as it is.'],
      ['How much smaller does minified HTML get?', 'It depends on how much spacing the file has, and the tool shows the size before and after. Server compression such as gzip saves more on top.'],
      ['Can I format CSS and JavaScript too?', 'Yes, with [[css-formatter]] and [[js-formatter]].'],
    ],
  },
  'css-formatter': {
    how: 'format CSS',
    steps: [
      'Paste your CSS.',
      'Choose the indent.',
      'Press Format or Minify, then copy it.',
    ],
    faq: [
      ['What does minifying CSS do?', 'It removes spaces, line breaks and comments that browsers do not need, making the file smaller and faster to load.'],
      ['Can I make minified CSS readable again?', 'Yes. Paste it and press Format. Each rule and property goes on its own line. Removed comments cannot come back.'],
      ['Does it change how my styles work?', 'No. Only whitespace and comments change. Selectors, properties and values stay the same.'],
    ],
  },
  'js-formatter': {
    how: 'format JavaScript',
    steps: [
      'Paste your JavaScript.',
      'Choose the indent.',
      'Press Format to make it readable, or Minify to shrink it, then copy it.',
    ],
    faq: [
      ['How does it minify JavaScript?', 'It uses Terser, the minifier behind most build tools. It removes whitespace and comments and shortens variable names.'],
      ['Can I un-minify JavaScript?', 'Format adds indentation and line breaks back, which makes the code readable. Original variable names and comments cannot be recovered.'],
      ['Why does minifying fail?', 'The code has a syntax error. The message shows the line, so you can fix it and try again.'],
    ],
  },
  'sql-formatter': {
    how: 'format SQL',
    steps: [
      'Paste your SQL query.',
      'Pick your database, such as MySQL or PostgreSQL.',
      'Choose keyword case and indent, press Format, then copy it.',
    ],
    faq: [
      ['Why do I need to pick a database?', 'Each database has its own syntax, such as backticks in MySQL or :: casts in PostgreSQL. Picking the right one keeps that syntax intact.'],
      ['Does formatting change what the query does?', 'No. Only spacing, line breaks and keyword case change. The query returns the same results.'],
      ['Is my query sent anywhere?', 'No. Queries are formatted in your browser, so table names and data in them stay private.'],
    ],
  },
  'json-to-typescript': {
    how: 'generate TypeScript types from JSON',
    steps: [
      'Paste a JSON example, such as an API response.',
      'Set the root name and choose interface or type.',
      'Press Copy TypeScript.',
    ],
    faq: [
      ['How are optional fields detected?', 'In an array of objects, a field missing from some items is marked optional with a ?.'],
      ['What happens with mixed values?', 'A field that is sometimes a string and sometimes a number becomes a union type, such as string | number.'],
      ['Should I use interface or type?', 'Both work for object shapes. Interfaces can be extended and merged, and many teams use them for API data. Pick whichever your codebase uses.'],
    ],
  },
  'html-to-markdown': {
    how: 'convert HTML to Markdown',
    steps: [
      'Paste HTML in the first box.',
      'Choose a heading style and bullet character.',
      'Copy the Markdown or download it as a .md file.',
    ],
    faq: [
      ['What does it convert?', 'Headings, paragraphs, bold and italic text, links, images, lists, quotes and code blocks. Tables are not turned into Markdown tables.'],
      ['What happens to styles and scripts?', 'They are dropped. Markdown only keeps content such as headings, links, lists, images and code.'],
      ['How do I go from Markdown back to HTML?', 'Use [[markdown-editor]]. It shows a preview and lets you copy or download the HTML.'],
    ],
  },
  'chmod-calculator': {
    how: 'work out chmod permissions',
    steps: [
      'Tick read, write and execute for owner, group and others.',
      'Or type a number such as 755.',
      'Copy the number or the letters, such as rwxr-xr-x.',
    ],
    faq: [
      ['What does chmod 755 mean?', 'The owner can read, write and run the file. Group and others can read and run it. It is the usual setting for scripts and folders.'],
      ['What does chmod 644 mean?', 'The owner can read and write, and everyone else can only read. It is the usual setting for web pages and config files.'],
      ['Why should I avoid chmod 777?', '777 lets every user on the system change and run the file. That is a security risk, especially on web servers.'],
    ],
  },
  'bcrypt-generator': {
    how: 'hash a password with bcrypt',
    steps: [
      'Type the password and pick a cost.',
      'Press Hash, then copy the result.',
      'To check a password, enter it with a hash and press Check.',
    ],
    faq: [
      ['Why is the hash different every time?', 'Each hash includes its own random salt. The same password gives a new hash each time, and every one still checks as correct.'],
      ['Which cost should I choose?', 'Cost 10 or 12 suits most websites. Each step up doubles the time to hash, which slows attackers but also your logins.'],
      ['Is my password sent anywhere?', 'No. Hashing runs in your browser. Even so, use test passwords here rather than ones you use on real accounts.'],
    ],
  },
  'subnet-calculator': {
    how: 'calculate a subnet',
    steps: [
      'Type an IPv4 address with a prefix, such as 192.168.1.10/24.',
      'Or type an address and a netmask, such as 10.0.0.5 255.255.0.0.',
      'Read the network, broadcast, host range and number of hosts.',
    ],
    faq: [
      ['How many hosts are in a /24 network?', 'A /24 has 256 addresses and 254 usable hosts. The first is the network address and the last is the broadcast address.'],
      ['What is the netmask for /24?', '255.255.255.0. Each prefix has a matching netmask, and the tool shows both.'],
      ['Does it support IPv6?', 'No. It works with IPv4 addresses only.'],
    ],
  },
  'keycode-finder': {
    how: 'find a JavaScript key code',
    steps: [
      'Click the page and press any key.',
      'Read its key, code and keyCode values.',
      'Check which modifier keys were held down.',
    ],
    faq: [
      ['What is the difference between key and code?', 'key is the character typed, which changes with keyboard layout. code is the physical key position, which stays the same on every layout.'],
      ['Should I still use keyCode?', 'No. keyCode is deprecated. Use event.key for text and shortcuts, and event.code for game controls.'],
      ['Why do some shortcuts not show?', 'Some keys, such as the Windows key or browser shortcuts, are handled by the system before the page sees them.'],
    ],
  },
  'px-to-rem': {
    how: 'convert px to rem',
    steps: [
      'Set the root font size, 16px by default.',
      'Type a pixel or rem value to convert it.',
      'Or paste CSS to convert every px value at once, then copy it.',
    ],
    faq: [
      ['How many pixels is 1rem?', '16 pixels in every major browser, unless the page’s CSS or the reader’s settings change the root font size.'],
      ['Why use rem instead of px?', 'Sizes in rem grow when a reader raises their browser’s font size. That makes text easier to read for people who need larger type.'],
      ['Should borders use rem?', 'Usually not. Tick Leave 1px values as pixels so thin borders stay crisp at every size.'],
    ],
  },
  'json-compare': {
    how: 'compare two JSON files',
    steps: [
      'Paste the original JSON on the left and the changed one on the right, or open files.',
      'Read the list of what was added, removed or changed.',
      'Tick Ignore the order of lists if order does not matter to you.',
    ],
    faq: [
      ['How is this different from a text diff?', 'It compares values, not lines. Spacing, line breaks and the order of keys are ignored, so you only see real changes. To compare plain text, use [[text-diff]].'],
      ['Does the order of keys matter?', 'No. In JSON, {"a":1,"b":2} and {"b":2,"a":1} mean the same thing, so they count as equal.'],
      ['What does a path like users[0].name mean?', 'It shows where the value is: the name of the first item in the users list. Counting starts at 0.'],
      ['Is it safe to paste private data?', 'Yes. The comparison runs in your browser and the JSON is never uploaded.'],
    ],
  },
  'svg-optimizer': {
    how: 'make an SVG file smaller',
    steps: [
      'Choose one or more SVG files, or paste SVG code.',
      'Pick how many decimal places to keep.',
      'Compare the sizes, then copy or download the result.',
    ],
    faq: [
      ['Does optimizing change how an SVG looks?', 'Not visibly in most cases. It removes comments, editor data and extra digits. If a detailed drawing looks slightly off, choose more decimal places.'],
      ['Why is my SVG so large?', 'Design apps save layers, notes and very precise numbers that a browser does not need. A photo placed inside an SVG also makes it large, and this tool does not shrink photos.'],
      ['Can optimizing break animations or scripts?', 'It can. Names used as IDs may be shortened or removed, so CSS or JavaScript outside the file that looks for them will stop working. Keep the original.'],
      ['Which tool does the work?', 'SVGO, a widely used open-source optimizer, running inside your browser. To turn an SVG into a picture file, use [[svg-to-png]].'],
    ],
  },
  'curl-converter': {
    how: 'convert a cURL command',
    steps: [
      'Choose JavaScript Fetch, Axios or Python Requests.',
      'Paste your cURL command to generate the equivalent code.',
    ],
    faq: [
      ['Are API keys or tokens sent anywhere?', 'No. Parsing runs entirely in your browser.'],
    ],
  },
  'json-schema-generator': {
    how: 'generate a JSON Schema',
    steps: [
      'Paste a sample JSON object or array.',
      'Copy the inferred JSON Schema on the right.',
    ],
    faq: [
      ['Which JSON Schema draft does it target?', 'Draft 2020-12, inferring string formats such as email, uri, date and date-time.'],
    ],
  },
  'json-to-zod': {
    how: 'generate a Zod schema from JSON',
    steps: [
      'Paste sample JSON and set your schema name.',
      'Copy the TypeScript Zod schema and inferred type.',
    ],
    faq: [
      ['Can I make all fields optional?', 'Tick Make fields optional before copying the generated code.'],
    ],
  },
  'robots-txt-generator': {
    how: 'create a robots.txt file',
    steps: [
      'Pick a user-agent and list allow or disallow paths.',
      'Add your sitemap URL if you have one, then copy or download robots.txt.',
    ],
    faq: [
      ['Where should I upload robots.txt?', 'Place it at the root of your website, such as https://example.com/robots.txt.'],
    ],
  },
  'sitemap-generator': {
    how: 'generate an XML sitemap',
    steps: [
      'Paste your page URLs, one per line.',
      'Choose optional changefreq and priority defaults, then download sitemap.xml.',
    ],
    faq: [
      ['What is the maximum number of URLs per sitemap?', 'The standard sitemap protocol allows up to 50,000 URLs per file.'],
    ],
  },
  'svg-to-data-uri': {
    how: 'encode an SVG as a Data URI',
    steps: [
      'Drop an SVG file or paste SVG markup.',
      'Copy the compact URL-encoded Data URI, CSS rule or Base64 URI.',
    ],
    faq: [
      ['Should I use URL-encoded or Base64 for CSS?', 'URL-encoded SVGs are usually smaller and compress better than Base64.'],
    ],
  },
  'env-converter': {
    how: 'convert a .env file',
    steps: ['Choose JSON, YAML or docker run -e flags.', 'Paste your .env key-value pairs and copy the output.'],
    faq: [['Are comments ignored?', 'Yes. Lines starting with # and blank lines are skipped.']],
  },
  'json-to-go-struct': {
    how: 'generate Go structs from JSON',
    steps: ['Paste sample JSON and set a root struct name.', 'Copy the generated Go struct definitions.'],
    faq: [['Are json tags included?', 'Yes. Every struct field includes a matching `json:"..."` tag.']],
  },
  'cron-builder': {
    how: 'build a cron expression',
    steps: ['Pick a preset or edit each of the five cron fields.', 'Copy the generated 5-field crontab schedule.'],
    faq: [['Which platforms use 5-field cron?', 'Linux crontab, GitHub Actions, Cloudflare Workers and most cloud schedulers.']],
  },
  'ini-to-json': {
    how: 'convert INI to JSON',
    steps: ['Choose INI → JSON or JSON → INI.', 'Paste your config and copy the converted result.'],
    faq: [['Are INI sections preserved?', 'Yes. [section] headers map to nested JSON objects.']],
  },
  'jwt-signer': {
    how: 'sign or verify a test JWT',
    steps: ['Choose HS256 or HS512, enter your secret and JSON payload.', 'Press Sign JWT or Verify token.'],
    faq: [['Is my secret sent anywhere?', 'No. Signing and verification use the browser Web Crypto API locally.']],
  },
  'redirect-rules-generator': {
    how: 'generate redirect rules',
    steps: ['Choose Cloudflare Pages, Apache .htaccess or Nginx.', 'Paste old and new paths (one per line) and copy the rules.'],
    faq: [['What separator should I use between paths?', 'A space, comma or -> arrow between the old and new path.']],
  },
  'aes-text-encryptor': {
    how: 'encrypt or decrypt text with AES-256-GCM',
    steps: ['Enter a passphrase and your plaintext or encrypted Base64 payload.', 'Press Encrypt or Decrypt.'],
    faq: [['Can anyone decrypt without the passphrase?', 'No. A random 16-byte salt and 12-byte IV are generated per encryption with PBKDF2-SHA256.']],
  },
  'rsa-key-generator': {
    how: 'generate an RSA or ECDSA keypair',
    steps: ['Select RSA-2048, RSA-4096 or ECDSA P-256.', 'Press Generate keypair and copy the public or private PEM key.'],
    faq: [['Are keys generated locally?', 'Yes. crypto.subtle.generateKey runs entirely inside your browser.']],
  },
  'hmac-generator': {
    how: 'compute an HMAC signature',
    steps: ['Pick HMAC-SHA256, SHA512 or SHA1 and enter your secret key.', 'Type your message to copy the hex or Base64 signature.'],
    faq: [['Is my secret key uploaded?', 'No. Web Crypto computes the HMAC locally in your tab.']],
  },
  'xml-to-json': {
    how: 'convert XML to JSON',
    steps: ['Choose XML → JSON or JSON → XML.', 'Paste your document and copy the converted output.'],
    faq: [['Are XML attributes preserved?', 'Yes. Attributes are stored under @attributes in the JSON output.']],
  },
  'toml-to-json': {
    how: 'convert TOML to JSON',
    steps: ['Choose TOML → JSON or JSON → TOML.', 'Paste your Cargo.toml, pyproject.toml or wrangler.toml content.'],
    faq: [['Are TOML tables supported?', 'Yes. Both [section] tables and array-of-tables are parsed.']],
  },
  'json-path-tester': {
    how: 'query JSON with path expressions',
    steps: ['Paste JSON data and enter an expression like $.users[*].email.', 'Review and copy the matched values on the right.'],
    faq: [['Are wildcards supported?', 'Yes. Use [*] or .* to match all array items or object values.']],
  },
  'csp-header-generator': {
    how: 'build a Content-Security-Policy header',
    steps: ['Edit the directives such as default-src, script-src and img-src.', 'Copy the HTTP header or HTML meta tag.'],
    faq: [['Which directive prevents clickjacking?', 'Set frame-ancestors to \'none\' or \'self\'.']],
  },
  'xml-validator': { how: 'check XML syntax', steps: ['Paste XML into the editor.', 'Review whether the document is well-formed.'], faq: [['Does this validate an XML schema or sitemap rules?', 'No. It checks XML syntax only; schema, namespace and sitemap requirements are not checked.']] },
  'diff-to-patch': {
    how: 'generate a unified diff patch',
    steps: ['Enter a filename and paste the original and modified text.', 'Copy or download the .patch file.'],
    faq: [['Is the output compatible with git apply?', 'Yes. It uses standard unified diff headers and hunk markers.']],
  },
  'sql-to-json': {
    how: 'convert SQL INSERT statements to JSON',
    steps: ['Paste one or more INSERT INTO ... VALUES (...); statements.', 'Copy the parsed JSON array on the right.'],
    faq: [['Are quoted strings and NULL values handled?', 'Yes. Single-quoted strings, numbers, booleans and NULL are parsed into JSON types.']],
  },
  'json-flatten': {
    how: 'flatten or unflatten JSON',
    steps: ['Choose Flatten or Unflatten and paste JSON.', 'Copy the dot-notation or nested JSON result.'],
    faq: [['Can I use a custom delimiter?', 'Yes. Change the delimiter field from a dot to any character.']],
  },
  'markdown-table-generator': {
    how: 'build a Markdown table',
    steps: ['Set column and row counts and fill in the grid.', 'Choose Left, Center or Right alignment and copy the Markdown.'],
    faq: [['Are pipe characters escaped?', 'Yes. Literal | characters inside cells are escaped automatically.']],
  },
  'semver-range-checker': {
    how: 'check semver version ranges',
    steps: ['Enter a range like ^1.2.0 or ~1.4.0 and list versions to test.', 'See immediately which versions match.'],
    faq: [['Are || OR ranges supported?', 'Yes. You can combine ranges with || and space-separated AND bounds.']],
  },
  'svg-to-jsx': {
    how: 'convert an SVG to React JSX',
    steps: ['Drop an SVG file or paste SVG markup.', 'Copy the React JSX component output.'],
    faq: [['Which attributes are converted?', 'Hyphenated and namespaced attributes (such as stroke-width, class and for) are converted to camelCase JSX props.']],
  },
  'open-graph-previewer': {
    how: 'preview Open Graph social cards',
    steps: ['Enter your title, URL and description.', 'Check the character counts and Google / social card previews live.'],
    faq: [['What is the recommended title length?', 'Around 50 to 60 characters avoids truncation in most search and social cards.']],
  },
  'css-specificity-calculator': {
    how: 'calculate CSS selector specificity',
    steps: ['Paste CSS selectors, one per line.', 'Review the sorted list with (ID, Class, Element) weights.'],
    faq: [['How are weights compared?', 'IDs outweigh classes/attributes/pseudo-classes, which outweigh element selectors.']],
  },
  'http-header-parser': {
    how: 'parse raw HTTP headers',
    steps: ['Paste raw HTTP response headers or Set-Cookie lines.', 'Copy the structured JSON breakdown.'],
    faq: [['Are Set-Cookie attributes parsed?', 'Yes. Flags such as HttpOnly, Secure and SameSite are grouped into a cookies array.']],
  },
  'base32-encode-decode': {
    how: 'encode or decode Base32',
    steps: ['Choose Encode or Decode and enter your text or Base32 string.', 'Copy the RFC 4648 output.'],
    faq: [['Where is Base32 commonly used?', 'TOTP / 2FA secret keys and case-insensitive encoding.']],
  },
  'text-to-hex': {
    how: 'convert text to hex bytes',
    steps: ['Choose Text → Hex or Hex → Text.', 'Copy the hexadecimal bytes or decoded UTF-8 text.'],
    faq: [['Are multi-byte UTF-8 characters supported?', 'Yes. TextEncoder/TextDecoder handles all UTF-8 characters including emoji.']],
  },
  'yaml-to-toml': {
    how: 'convert YAML to TOML',
    steps: ['Choose YAML → TOML or TOML → YAML and paste your config.', 'Copy the converted config.'],
    faq: [['Does it run offline?', 'Yes, once the YAML parser module has loaded in your browser.']],
  },
  'crontab-next-runs': {
    how: 'find upcoming cron execution times',
    steps: ['Enter a 5-field cron expression.', 'Review the next 10 run timestamps in your local timezone.'],
    faq: [['Are step values like */15 supported?', 'Yes. Ranges, lists and */step syntax are supported across all 5 fields.']],
  },
  'regex-cheat-sheet': {
    how: 'look up regex patterns',
    steps: ['Filter by keyword such as email, pan or lookahead.', 'Press Copy on any pattern to paste it into your code.'],
    faq: [['Are Indian formats included?', 'Yes, including Indian PAN card and 6-digit PIN code patterns.']],
  },
  'ascii-art-text-banner': {
    how: 'generate an ASCII text banner',
    steps: ['Type short text and pick a fill character.', 'Copy the block ASCII banner for your README or comments.'],
    faq: [['How is the banner drawn?', 'It renders the text onto an offscreen canvas and samples pixels into ASCII characters.']],
  },
};
