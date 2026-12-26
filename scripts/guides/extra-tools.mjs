export default {
  'merge-videos': {
    how: 'merge videos',
    steps: ['Choose two or more videos, or drop them on the page.', 'Use the arrows to put them in order.', 'Pick the size, and what to do with videos of a different shape.', 'Press Merge videos, watch the result, then download it.'],
    faq: [['Can I join videos of different sizes?', 'Yes. Every video is fitted to the size you pick. Choose black bars to keep the whole picture, or fill the frame to cut the edges.'], ['What file do I get?', 'An MP4 when your browser can write one, and a WebM when it cannot. Both play in current browsers and most phones.'], ['How long can the videos be?', 'Up to 15 minutes and 500 MB in total. The work is done by your own device, so a longer video takes more time. Keep the tab open until it finishes.'], ['Are my videos uploaded?', 'No. They are read and joined in your browser. To cut a clip first, use [[video-trimmer]].']],
  },
  'crop-rotate-video': {
    how: 'crop, rotate or speed up a video',
    steps: ['Choose a video.', 'Turn or mirror it if needed.', 'Pick a crop shape, or drag on the picture to draw your own. Drag a corner to resize it.', 'Set the speed, press Make video, then download it.'],
    faq: [['Does the voice sound strange when I change the speed?', 'The pitch stays the same, so voices do not turn high or deep. Very slow or very fast sound can still have a slight echo.'], ['How do I make a wide video fit Reels or Shorts?', 'Choose the 9:16 shape and drag the box over the part you want to keep. Everything outside the box is cut off.'], ['Can I only rotate the video?', 'Yes. Turn it, leave the crop box around the whole picture and keep the speed at normal.'], ['Is there a limit?', 'Up to 15 minutes and 500 MB. To shorten the video, use [[video-trimmer]].']],
  },
  'add-subtitles-to-video': {
    how: 'add subtitles to a video',
    steps: ['Choose a video.', 'Move the slider to a moment, type the words and press Add at this moment. Or open an SRT or VTT file.', 'Choose the text size, colour, background and position.', 'Press Make video, then download it.'],
    faq: [['Can viewers turn these subtitles off?', 'No. The words become part of the picture, so they show everywhere, including WhatsApp and Instagram.'], ['Can I write subtitles in Hindi or Malayalam?', 'Yes. Any language your device can display works. To type Malayalam with English letters, use [[english-to-malayalam-typing]].'], ['Does it write the subtitles by listening to the video?', 'No. You type them or open a subtitle file.'], ['Is the video uploaded?', 'No. The video and your subtitles stay on your device.']],
  },
  'annotate-pdf': {
    how: 'annotate a PDF',
    steps: ['Choose a PDF and go to the page you need.', 'Pick a tool: highlight, draw, text, line, arrow, box or sticky note.', 'Drag on the page to mark it. For text and notes, type first and then click the page.', 'Press Download PDF.'],
    faq: [['Will everyone see my marks?', 'Highlights, drawings and text become part of the page, so every PDF reader shows them. Sticky notes are PDF comments. Some phone viewers do not show those.'], ['Can I remove a mark?', 'Use Undo or Clear this page before you download. This page cannot take marks out of the downloaded file, so keep your original.'], ['Does a box hide the words under it?', 'No. The words stay in the file. To remove private details, use [[redact-pdf]].'], ['Is my PDF uploaded?', 'No. It is opened and changed in your browser.']],
  },
  'pdf-form-maker': {
    how: 'make a fillable PDF',
    steps: ['Choose the PDF you want people to fill in.', 'Add text boxes, tick boxes or drop-down lists.', 'Drag each field into place and drag its corner to resize it.', 'Name each field, then press Download fillable PDF.'],
    faq: [['How do people fill in the form?', 'They open the PDF in a reader that supports forms, such as Adobe Acrobat Reader, Chrome or Edge, and type in the boxes.'], ['What is the field name for?', 'It identifies the box, and it labels the answer if the form data is exported. Each name can be used once.'], ['Does “Must be filled in” stop people from sending an empty form?', 'Not by itself. It marks the field as required, and each PDF reader decides what to do with that.'], ['Can I start from a Word file?', 'Save it as a PDF first, then add the fields here.']],
  },
  'increase-image-size-kb': {
    how: 'increase an image size in KB',
    steps: ['Choose a JPG, PNG or WebP image.', 'Enter the size you need in KB, or pick one of the common sizes.', 'Press Increase size, then download the image.'],
    faq: [['Does this improve the picture?', 'No. The file gets bigger, but the picture and its width and height stay the same. It is for forms that reject a file for being too small.'], ['How is the size added?', 'Unused bytes are added inside the file, where image viewers skip them. A JPG or PNG kept in the same type is not compressed again.'], ['What if the form wants more pixels?', 'Change the width and height with [[resize-image]] first, then set the KB here.'], ['Can the size shrink again later?', 'Yes. Apps that compress photos can drop the added bytes, so upload the downloaded file directly.']],
  },
  'lock-file': {
    how: 'lock a file with a password',
    steps: ['Choose any file.', 'Type a strong password twice and press Lock file.', 'Download the .locked file.', 'To open it later, choose the .locked file here and enter the same password.'],
    faq: [['What happens if I forget the password?', 'The file cannot be opened. The password is never saved or sent anywhere, so nobody can recover it. Keep a copy of the original until you have tested the locked file.'], ['How strong is the lock?', 'It uses AES-256-GCM encryption, with a key made from your password by PBKDF2 with 600,000 rounds. A short or common password can still be guessed.'], ['Can I open a .locked file with other software?', 'No, only with this page. To send a file to someone who uses other software, make a ZIP with a password in [[zip-files]], or use [[protect-pdf]] for a PDF.'], ['How big can the file be?', 'Up to 1 GB, if your device has enough memory.']],
  },
  'english-to-hindi-typing': {
    how: 'type Hindi in English letters',
    steps: ['Type Hindi the way it sounds. For example, mera naam Ravi hai gives मेरा नाम रवि है.', 'If a word looks wrong, click it in the top box and pick another spelling.', 'Correct the result if needed, then copy it or download it.'],
    faq: [['Is this a translation?', 'No. It changes the letters, not the language. Type Hindi words in English letters, not English words.'], ['Why is a word spelled wrong?', 'Common everyday words are stored with their correct spelling. Other words follow the letter guide, where t gives त and T gives ट. Pick another spelling above the result when one is offered.'], ['How do I type the full stop used in Hindi?', 'Type the | key to get ।'], ['Is my text sent anywhere?', 'No. The letters are changed in your browser. For Malayalam, use [[english-to-malayalam-typing]].']],
  },
  '8th-pay-commission-calculator': {
    how: 'estimate your 8th Pay Commission salary',
    steps: ['Choose employee or pensioner and enter your present basic pay or pension.', 'Pick a fitment factor, or type your own.', 'Check the DA, HRA and transport figures, then compare the results.'],
    faq: [['What is the 8th Pay Commission fitment factor?', 'It has not been announced. The number here multiplies your present basic pay. The 7th Pay Commission used 2.57. Other figures on this page come from forecasts and staff demands.'], ['Why is the real increase smaller than the fitment factor?', 'Your present basic pay already earns DA. DA is expected to start again near zero with the new pay, so part of the new basic only replaces it.'], ['Which DA rate should I use?', 'The page starts with 63%, reported from 1 July 2026. Change it if a newer rate applies to you.'], ['Does this show take-home pay?', 'No. It shows pay before income tax, NPS, CGHS and other deductions. For private jobs, use [[salary-calculator]].']],
  },
  'kerala-stamp-duty-calculator': {
    how: 'work out Kerala stamp duty and registration fees',
    steps: ['Choose the type of deed.', 'Enter the price in the deed and the government fair value.', 'Check the rates, add other costs if you like, and read the total.'],
    faq: [['How much is stamp duty in Kerala?', 'For a normal sale, published guides give 8% stamp duty and a 2% registration fee, so about 10% in total. Confirm the present rate with your Sub-Registrar Office.'], ['Is it charged on the price or the fair value?', 'On whichever is higher. If you agree on ₹40 lakh and the fair value is ₹45 lakh, the charges are worked out on ₹45 lakh.'], ['Who counts as family for a gift deed?', 'Published guides list parents, grandparents, husband or wife, children, grandchildren, brothers and sisters, and the legal heirs of one who has died. In-laws, uncles, aunts and cousins are usually charged the full rate.'], ['Where do I find the fair value?', 'On the Kerala Registration Department website, or at your Sub-Registrar Office.']],
  },
};
