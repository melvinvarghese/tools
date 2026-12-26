// How-to steps and questions for the text tools. [[slug]] links to another tool.
export default {
  'character-frequency-counter': { how: 'count character frequency', steps: ['Paste text into the editor.', 'Review character counts and shares; change the case or whitespace options as needed.'], faq: [['Are emoji counted as one character?', 'Modern browsers count visible grapheme clusters when Intl.Segmenter is available; older browsers use Unicode code points.'], ['Is my text uploaded?', 'No. Counting runs locally in the current page.']] },
  'line-counter': { how: 'count lines in text', steps: ['Paste text into the editor.', 'Review total, non-empty and blank line counts.'], faq: [['Does a trailing line break count as a blank line?', 'Yes. A final line break creates a final empty line in the count.'], ['Is my text uploaded?', 'No. The count is calculated in your browser.']] },
  'online-notepad': {
    how: "use the Online notepad",
    steps: ["Type a note and find a phrase.","Save as a UTF-8 text file."],
    faq: [["Where are saved notes kept?","Optional autosave uses this browser on this device. Clear the note to remove the saved copy."]],
  },
  'english-to-malayalam-typing': {
    how: "use the English to Malayalam typing",
    steps: ["Type the sounds in English letters. For example, njaan malayaaLi aaN gives ഞാൻ മലയാളി ആണ്.","If a word looks wrong, click it in the top box and pick another spelling.","For full control, use the letter guide. Sounds such as ള, ണ and ഏ need a capital letter.","Correct the result if needed, then copy it or download it as a text file."],
    faq: [["Is this translation?","No. It converts the sounds you type into Malayalam letters, using the Swanalekha keyboard. Malayalam text you paste stays unchanged."],["Why is my word spelled wrong?","Common everyday words, such as njan and aanu, are stored with their correct spelling. Other words follow the letter guide, where capital letters matter. Click the word and pick another spelling. If two sounds are wrong, pick twice."],["How do I keep the ് mark at the end of a word?","Type ~ after the word. For example, athin gives അതിൻ and athin~ gives അതിന്. Words ending in N keep the mark without it."]],
  },
  'teleprompter': {
    how: "use Teleprompter",
    steps: ["Paste your script and choose a font size and scrolling speed.","Select Run.","Press Play and use Pause to hold your place."],
    faq: [["When should I mirror the script?","Use the mirrored view when reading through a reflective teleprompter."]],
  },
  'compare-two-lists': {
    how: "use Compare two lists",
    steps: ["Put one entry per line in each box and choose how to handle spaces and case.","Select Run.","Filter the downloaded table by First, Second or Both."],
    faq: [["Are duplicates retained?","Each distinct matching key appears once using its first spelling."]],
  },
  'line-number-generator': {
    how: "use the Line Number Generator",
    steps: ["Prefix each line with a sequence number.","Set the first number, padding and separator."],
    faq: [["Are blank lines counted?","Yes, numbering follows physical lines including empty ones."]],
  },
  'fancy-text-to-plain-text': {
    how: "use the Fancy Text to Plain Text",
    steps: ["Normalize decorative Unicode lettering to standard characters.","Paste styled text and inspect the plain version."],
    faq: [["Does every symbol convert?","Only characters with Unicode compatibility mappings change."]],
  },
  'smart-quotes-converter': {
    how: "use the Smart Quotes Converter",
    steps: ["Convert straight quotes to curly quotes or reverse them.","Choose the direction and review punctuation."],
    faq: [["How are apostrophes treated?","Quotes within words become right single quotes in smart mode."]],
  },
  'html-tag-remover': {
    how: "use the HTML Tag Remover",
    steps: ["Extract readable plain text from HTML.","Paste markup to remove tags and decode common entities."],
    faq: [["Are embedded scripts run?","The tool parses markup as data and omits script and style contents."]],
  },
  'markdown-link-extractor': {
    how: "use the Markdown Link Extractor",
    steps: ["List destinations from Markdown links.","Include images if you need asset paths."],
    faq: [["Can it extract reference links?","It scans inline links and angle-bracket web addresses outside code blocks."]],
  },
  'markdown-toc-generator': {
    how: "use the Markdown TOC Generator",
    steps: ["Generate a nested contents list from Markdown headings.","Paste Markdown and copy the anchor links."],
    faq: [["Which headings are included?","Hash-prefixed headings outside fenced code blocks are included."]],
  },
  'duplicate-word-finder': {
    how: "use the Duplicate Word Finder",
    steps: ["Count repeated words and rank them by frequency.","Toggle case sensitivity to compare spelling variants."],
    faq: [["Do punctuation marks count?","Punctuation generally separates words while internal apostrophes are kept."]],
  },
  'number-extractor': {
    how: "use the Number Extractor",
    steps: ["Extract signed numbers and decimals from text.","Paste the source and review the list."],
    faq: [["Which decimal separator is supported?","A period separates fractions and commas can group thousands."]],
  },
  'phone-number-extractor': {
    how: "use the Phone Number Extractor",
    steps: ["Find potential phone numbers in text.","Review matches before copying them."],
    faq: [["Are the numbers verified?","The tool looks for plausible digit patterns and cannot verify ownership or service."]],
  },
  'hashtag-formatter': {
    how: "use the Hashtag Formatter",
    steps: ["Turn keywords into hashtags and remove repeats.","Separate phrases with commas or new lines."],
    faq: [["Can I keep non-English letters?","Unicode letters and combining marks are supported."]],
  },
  'thread-splitter': {
    how: "use the Thread Splitter",
    steps: ["Divide a long post into numbered parts.","Set a limit that includes numbering."],
    faq: [["What happens to long words?","Words that exceed the available space are split."]],
  },
  'social-media-character-counter': {
    how: "use the Social Media Character Counter",
    steps: ["Measure post length against a custom limit.","Paste text and adjust the character budget."],
    faq: [["Do platforms count links differently?","Yes, the estimate counts Unicode code points without platform-specific weighting."]],
  },
  'malayalam-unicode-converter': {
    how: "use the Malayalam Unicode converter",
    steps: ["Choose the input encoding and paste your Malayalam text."],
    faq: [["Why might some symbols look different?","Legacy encodings vary by font. Check conjuncts and punctuation with the original and use a matching font map when possible."]],
  },
  'malayalam-typing-test': {
    how: "use the Malayalam typing speed test",
    steps: ["Enable a Malayalam keyboard and type the sample passage."],
    faq: [["How are letters counted?","The test counts visible character clusters, including spaces. Five correct clusters count as one word for the speed estimate."]],
  },
  'typing-speed-test': {
    how: 'test your typing speed',
    steps: [
      'Choose a duration and a practice mode.',
      'Type the highlighted character to start. Correct mistakes with Backspace.',
      'Review your score and press Escape to try again.',
    ],
    faq: [
      ['How can I compare two typing tests fairly?', 'Use the same duration, mode and difficulty. Restart repeats the prompt. New test in Words mode changes the sequence. The personal best covers all modes, so check the recent results for a matching test.'],
      ['Can I practise a short paragraph for 60 seconds?', 'Choose Custom, set Seconds to 60 and paste the paragraph into Practice text. Type in the lower box to start. The paragraph repeats if you reach the end before time runs out.'],
      ['How is WPM calculated?', 'Five correct characters count as one word, including spaces. CPM counts correct characters per minute. Accuracy compares the remaining typed characters with the prompt, so correcting an error restores accuracy. Only scores and test settings are saved locally.'],
    ],
  },
  'word-counter': {
    how: 'count words',
    steps: [
      'Type or paste your text into the box.',
      'Read the counts as you write: words, characters, sentences and paragraphs.',
      'Check the reading and speaking time for talks and articles.',
    ],
    faq: [
      ['How can I measure how fast I type a passage?', 'Copy the passage into Custom mode in the [[typing-speed-test]]. It measures correct characters in groups of five, so the WPM score can differ from the number of whole words in the passage.'],
      ['How is reading time worked out?', 'Reading time assumes 238 words a minute, the average adult silent reading speed. Speaking time assumes 150 words a minute, a comfortable pace for a talk.'],
      ['Does it count characters with and without spaces?', 'Yes. It shows both, because some forms and essay limits count spaces and others do not.'],
      ['Does the word counter work for Hindi and other languages?', 'Yes, for languages that put spaces between words, such as Hindi, Malayalam, Tamil and Arabic. Chinese and Japanese do not use spaces, so use the character count for those.'],
      ['Is my text saved or sent anywhere?', 'No. Counting happens in your browser as you type, and the text is gone when you close the page.'],
    ],
  },
  'case-converter': {
    how: 'change text case',
    steps: [
      'Paste your text into the box.',
      'Press the case you want, such as Title Case or camelCase.',
      'Press Copy text.',
    ],
    faq: [
      ['Which cases can I convert to?', 'UPPER CASE, lower case, Title Case, Sentence case, camelCase, PascalCase, snake_case, kebab-case, CONSTANT_CASE, alternating case and inverse case.'],
      ['How does Title Case treat small words?', 'Small words such as a, and, of and the stay lower case unless they start the title, following common headline style.'],
      ['How do I fix text typed with Caps Lock on?', 'Paste it and press Sentence case. Each sentence starts with a capital and the rest becomes lower case. Check names afterwards.'],
    ],
  },
  'find-and-replace': {
    how: 'find and replace text',
    steps: [
      'Paste your text.',
      'Type what to find and what to replace it with.',
      'Tick Match case or Whole words only if needed, then press Replace all.',
    ],
    faq: [
      ['Can I undo a replace?', 'Yes. Press Undo to bring back the text from before the last Replace all.'],
      ['How do I replace only whole words?', 'Tick Whole words only. Then replacing cat changes "cat" but leaves "category" alone.'],
      ['Can I use regular expressions?', 'Yes. Tick Regular expression to use JavaScript regex patterns, with $1 and $2 in the replacement for captured groups. To test a pattern first, use [[regex-tester]].'],
    ],
  },
  'remove-line-breaks': {
    how: 'remove line breaks from text',
    steps: [
      'Paste text copied from a PDF or email.',
      'Choose Keep paragraphs, join the rest, or Remove all.',
      'Copy the result.',
    ],
    faq: [
      ['Why does text copied from a PDF break in the middle of sentences?', 'PDFs store each printed line separately, so copying adds a line break at the end of every line. This tool joins those lines back into sentences.'],
      ['Will it keep my paragraphs?', 'Yes, with Keep paragraphs, join the rest. Blank lines between paragraphs stay, and single line breaks inside a paragraph are removed.'],
      ['What does Rejoin words split with a hyphen do?', 'It joins words that were hyphenated across two printed lines, so "exam-" at the end of one line and "ple" on the next become "example" again.'],
    ],
  },
  'sort-lines': {
    how: 'sort lines and remove duplicates',
    steps: [
      'Paste your list, one item per line.',
      'Pick an order, such as A to Z or numbers smallest first.',
      'Tick Remove duplicates or Remove empty lines, then copy the result.',
    ],
    faq: [
      ['How do I remove duplicate lines from a list?', 'Paste the list and tick Remove duplicates. Tick Ignore case as well so "Apple" and "apple" count as the same line.'],
      ['Does it sort numbers correctly?', 'Yes. Choose Numbers, smallest first, so 2 comes before 10 instead of after it.'],
      ['Can I shuffle a list?', 'Yes. Choose Shuffle in Order. To pick a single winner instead, use [[random-picker]].'],
    ],
  },
  'text-diff': {
    how: 'compare two texts',
    steps: [
      'Paste the original text on the left.',
      'Paste the changed text on the right.',
      'Press Compare. Added lines are green and removed lines are red.',
    ],
    faq: [
      ['How does the comparison work?', 'The two texts are compared line by line. Lines only in the new version are marked as added, and lines only in the old version as removed.'],
      ['Can I ignore small differences?', 'Yes. Tick Ignore spaces at line ends, or Ignore case, so those changes are not shown as differences.'],
      ['Is it safe to compare private documents?', 'Yes. Both texts are compared in your browser and never uploaded.'],
    ],
  },
  'fancy-text': {
    how: 'make fancy text',
    steps: [
      'Type your text.',
      'Find a style you like, such as bold, italic or script.',
      'Press Copy next to it and paste it into your bio, post or name.',
    ],
    faq: [
      ['How does fancy text work in Instagram bios?', 'The letters are special Unicode characters, not a font, so they paste anywhere text is accepted: Instagram, WhatsApp, X and most apps.'],
      ['Why do some fancy letters show as boxes?', 'Older phones and some apps lack these characters in their fonts. Bold and italic styles are the most widely supported.'],
      ['Is fancy text bad for accessibility?', 'Screen readers may read these characters oddly or skip them. Use plain text for names and important information.'],
    ],
  },
  'text-to-speech': {
    how: 'turn text into speech',
    steps: [
      'Paste or type the text.',
      'Pick a voice, speed and pitch.',
      'Press Read aloud. Use Pause and Stop as needed.',
    ],
    faq: [
      ['Why are the voices different on my phone and computer?', 'The tool uses the voices built into your device and browser. Windows, Mac, Android and iPhone each come with their own set.'],
      ['Is my text sent anywhere?', 'Device voices speak the text locally. Voices marked "online" are provided by your browser maker, and the text is sent to them to be spoken.'],
      ['Can I download the speech as an MP3?', 'No. Browsers do not let websites record their built-in voices, so the speech can only be played.'],
    ],
  },
  'markdown-editor': {
    how: 'write and preview Markdown',
    steps: [
      'Type Markdown on the left.',
      'See the formatted preview on the right as you type.',
      'Copy the HTML, or download a .md or .html file.',
    ],
    faq: [
      ['Is my text saved if I close the page?', 'Yes. Your Markdown is kept in this browser on this device until you press Clear. It is not sent to any server.'],
      ['Does it support tables and task lists?', 'Yes. It follows GitHub Flavored Markdown, including tables, strikethrough and task lists.'],
      ['How do I turn Markdown into HTML?', 'Write or paste your Markdown, then press Copy HTML or Download .html. To go the other way, use [[html-to-markdown]].'],
    ],
  },
  'slug-generator': {
    how: 'make a URL slug',
    steps: [
      'Paste one title per line.',
      'Pick a hyphen or underscore, and a maximum length if you need one.',
      'Copy the slugs.',
    ],
    faq: [
      ['What is a URL slug?', 'A slug is the readable part of a web address that names the page, such as how-to-merge-pdf in example.com/how-to-merge-pdf.'],
      ['Should slugs use hyphens or underscores?', 'Use hyphens. Google treats a hyphen as a space between words, while an underscore joins words together.'],
      ['What happens to accents and other languages?', 'Accented letters become plain letters, so café becomes cafe. Words in Hindi and other scripts are kept as they are.'],
    ],
  },
  'email-extractor': {
    how: 'extract emails from text',
    steps: [
      'Paste any text, such as a web page, spreadsheet or email thread.',
      'Choose Emails, Links or Phone numbers.',
      'Choose how to separate them, then copy the list.',
    ],
    faq: [
      ['Does it remove duplicate email addresses?', 'Yes. Each address appears once, however many times it is in the text. Tick Sort A to Z to order the list.'],
      ['How do I paste emails into Gmail or Outlook?', 'Choose One line, commas for Gmail, or One line, semicolons for Outlook, then paste into the To box.'],
      ['Is the pasted text uploaded?', 'No. Addresses are found by your browser, so customer lists and email threads stay private.'],
    ],
  },
  'binary-to-text': {
    how: 'convert binary to text',
    steps: [
      'Paste binary digits in groups of eight or as one continuous string. Keep the leading zeros.',
      'Read the decoded text as you type. If a byte is incomplete, check the source before adding any digits.',
      'Copy the text or download it as a UTF-8 text file.',
    ],
    sections: [{
      heading: 'What does 01001000 01101001 mean?',
      paragraphs: ['01001000 01101001 spells Hi. The first byte has the decimal value 72, the code for uppercase H. The second is 105, the code for lowercase i. You can look up other letters in the [[ascii-table]].'],
    }],
    faq: [
      ['Can I decode binary without spaces?', 'Yes. The converter reads eight bits at a time from the left. Both 0100000101000010 and 01000001 01000010 spell AB.'],
      ['Why does a complete byte sometimes produce an error?', 'Some UTF-8 characters span several bytes. For example, 11000011 needs a following byte. Together, 11000011 10101001 decode to é. Check that the original data uses UTF-8.'],
      ['How do I turn a message into binary?', 'Use [[text-to-binary]] to encode a message and copy the resulting bytes.'],
    ],
  },
  'text-to-binary': {
    how: 'convert text to binary',
    steps: [
      'Type text in the first box to see it as binary, hex or decimal.',
      'Or paste code into the second box to turn it back into text.',
      'Copy either side.',
    ],
    faq: [
      ['How is text turned into binary?', 'Each character is encoded as UTF-8, then each byte is written as eight 0s and 1s. The letter A is 01000001.'],
      ['Why does one emoji give four bytes?', 'UTF-8 uses one byte for English letters and up to four for other characters. Most emoji take four bytes.'],
      ['Can it convert binary back to text?', 'Yes. Paste the bytes into the code box, or use [[binary-to-text]] to check byte lengths and download the decoded text.'],
    ],
  },
  'morse-code': {
    how: 'translate Morse code',
    steps: [
      'Type text to see it in Morse, or type Morse to see the text.',
      'Use a space between letters and a slash between words.',
      'Press Play sound to hear it.',
    ],
    faq: [
      ['What is SOS in Morse code?', 'SOS in Morse code is ... --- ...: three short signals, three long, then three short. It is sent as one run, without the usual gap between letters.'],
      ['How do I write spaces between words in Morse?', 'Put a slash between words, with spaces around it, for example .... .. / - .... . .-. .'],
      ['Can I change the playback speed?', 'Yes. Choose Slow, Medium or Fast before pressing Play sound.'],
    ],
  },
  'text-repeater': {
    how: 'repeat text many times',
    steps: [
      'Type the word or message.',
      'Set how many times, up to 10,000.',
      'Choose a separator, such as a new line or a space, and press Copy.',
    ],
    faq: [
      ['How many times can I repeat text?', 'Up to 10,000 times. The character count shows how long the result is before you copy it.'],
      ['Can I number each line?', 'Yes. Tick Number each line to get 1., 2., 3. at the start of each repeat.'],
      ['Will WhatsApp send a very long repeated message?', 'WhatsApp limits one message to roughly 65,000 characters. Keep the character count below that.'],
    ],
  },
  'upside-down-text': {
    how: 'write upside down text',
    steps: [
      'Type your text.',
      'Find the version you want: upside down, backwards, mirrored or words reversed.',
      'Press Copy next to it.',
    ],
    faq: [
      ['How does upside-down text work?', 'Each letter is swapped for a Unicode character that looks like it turned over, and the order is reversed, so the text reads correctly when the screen is flipped.'],
      ['Why do some letters not flip?', 'A few letters have no upside-down look-alike in Unicode, so they stay as they are.'],
      ['Where can I paste upside-down text?', 'Anywhere that accepts text, including Instagram, WhatsApp, Discord and X.'],
    ],
  },
  'invisible-character': {
    how: 'copy an invisible character',
    steps: [
      'Press Copy next to a character.',
      'Paste it where you need a blank name or message.',
      'If the app rejects it, try the next character in the list.',
    ],
    faq: [
      ['How do I send an empty message on WhatsApp?', 'Copy the Hangul filler (U+3164), paste it in the chat and send. WhatsApp sees a character, so it allows the message, but nothing shows.'],
      ['Which invisible character works for game names?', 'The Hangul filler works in most games and apps. If a game rejects it, try the Braille blank (U+2800).'],
      ['How do I check the character works?', 'Paste it into the test box on this page. The cursor moves along even though nothing shows, which means the character is there.'],
    ],
  },
  'text-to-handwriting': {
    how: 'convert text to handwriting',
    steps: [
      'Type or paste your text.',
      'Pick a handwriting style, ink colour, paper and size.',
      'Press Download PDF, or Download images for one JPG per page.',
    ],
    faq: [
      ['Does it look like real handwriting?', 'Each word sits slightly unevenly and varies a little in angle and darkness, so the page looks written by hand rather than printed.'],
      ['Can I write Hindi text in handwriting?', 'Yes. The Neat style includes Devanagari letters, so Hindi and Marathi text show in handwriting too.'],
      ['How long can the text be?', 'There is no fixed limit. Long text flows onto as many A4 pages as it needs, and all pages go into one PDF.'],
    ],
  },
  'word-frequency': {
    how: 'count word frequency',
    steps: [
      'Paste your text.',
      'Choose Words, Two-word phrases or Three-word phrases.',
      'Read the table, or press Copy as CSV for a spreadsheet.',
    ],
    faq: [
      ['How do I find the keyword density of an article?', 'Paste the article. The Share column shows each word’s count as a percentage of all words, which is its keyword density.'],
      ['Why are words like "the" missing?', 'Skip common words is ticked, which hides words such as the, and and of. Untick it to count every word.'],
      ['Are capital letters counted separately?', 'No. "The" and "the" count as the same word.'],
    ],
  },
  'caesar-cipher': {
    how: 'encode and decode a Caesar cipher',
    steps: [
      'Type your message.',
      'Set the shift, or press ROT13.',
      'Choose Encode or Decode and copy the result.',
    ],
    faq: [
      ['What is a Caesar cipher?', 'It replaces each letter with the letter a fixed number of places further along the alphabet. With a shift of 3, A becomes D and B becomes E.'],
      ['How do I decode a Caesar cipher without the key?', 'Paste the message and read the table of every shift below. One of the 25 lines will be readable English.'],
      ['What is ROT13?', 'ROT13 is a Caesar shift of 13. Since the alphabet has 26 letters, applying ROT13 twice gives back the original text.'],
    ],
  },
  'nato-alphabet': {
    how: 'spell with the NATO phonetic alphabet',
    steps: [
      'Type a name, booking code or email address.',
      'Read out the spelling, such as Alfa, Bravo, Charlie.',
      'To decode, type NATO words in the second box.',
    ],
    faq: [
      ['What is the NATO phonetic alphabet?', 'It is a set of code words for letters, from Alfa for A to Zulu for Z, used so letters are not confused over the phone or radio.'],
      ['Why is it spelled Alfa and Juliett?', 'Those spellings make sure speakers of every language pronounce them correctly. Alpha and Juliet are also understood.'],
      ['How do I spell an email address over the phone?', 'Type the address here. Letters become NATO words, and @ and . are read as At and Dot.'],
    ],
  },
  'lorem-ipsum': {
    how: 'generate lorem ipsum',
    steps: [
      'Choose how many paragraphs, sentences or words.',
      'Tick Start with “Lorem ipsum dolor sit amet” for the classic opening.',
      'Press Copy text, or Generate new text for a different version.',
    ],
    faq: [
      ['What is lorem ipsum?', 'It is scrambled Latin placeholder text used in designs and mockups, so people judge the layout without being distracted by real words.'],
      ['Where does lorem ipsum come from?', 'It comes from a passage of Cicero’s "De finibus bonorum et malorum", written in 45 BC, with words cut and altered.'],
      ['Can I use lorem ipsum on a live website?', 'Replace it before publishing. Search engines see it as low-value content, and visitors find it confusing.'],
    ],
  },
  'bulk-slug-generator': {
    how: 'clean titles into URL slugs in bulk',
    steps: ['Paste titles or filenames, one per line.', 'Choose hyphen or underscore and copy the clean slugs.'],
    faq: [['Are accented characters handled?', 'Yes. Accents are normalised to plain ASCII letters before slugifying.']],
  },
  'whatsapp-product-list-formatter': {
    how: 'format a product price list for WhatsApp',
    steps: ['Enter a menu title, currency symbol and "Item, Price" lines.', 'Copy the formatted WhatsApp message.'],
    faq: [['Why are product names wrapped in asterisks?', 'WhatsApp uses *text* to render bold headings and item names.']],
  },
  'password-strength-checker': {
    how: 'check password strength',
    steps: ['Type or paste a password into the field.', 'Review the bit entropy and estimated brute-force resistance.'],
    faq: [['Is my password sent anywhere?', 'No. All calculations run offline in your browser.']],
  },
  'zero-width-steganography': {
    how: 'hide secret text inside normal text',
    steps: ['Enter visible cover text and a hidden secret message.', 'Copy the encoded text or paste encoded text below to reveal its secret.'],
    faq: [['How does it stay invisible?', 'It encodes bits as zero-width Unicode characters between visible letters.']],
  },
  'braille-translator': {
    how: 'translate text to Unicode Braille',
    steps: ['Choose Text → Braille or Braille → Text and type your message.', 'Copy the Unicode Braille output.'],
    faq: [['Which Braille grade is used?', 'Grade-1 (uncontracted) English Braille with standard number sign prefixes.']],
  },
  'typing-number-pad-test': {
    how: 'practise numpad typing speed',
    steps: ['Click the input box and type the shown number, pressing Enter or Space after each.', 'Review your KPM speed and accuracy over 60 seconds.'],
    faq: [['Does it work on laptops without a numpad?', 'Yes, you can also use the top number row.']],
  },
  'markdown-preview-print': {
    how: 'print Markdown cleanly',
    steps: ['Write or paste Markdown in the editor.', 'Press Print / Save as PDF to print the formatted A4 sheet.'],
    faq: [['Is the editor hidden when printing?', 'Yes. Print styles hide the editor and site chrome automatically.']],
  },
};
