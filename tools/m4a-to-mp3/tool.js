import { $, dropZone, download, baseName, fmtBytes, toast } from '../../assets/js/site.js';
import { extractAudio } from '../../assets/js/media.js';

let file = null, result = null, filename = '', objectUrl = '';

async function convert() {
  if (!file) return;
  $('#work').hidden = false;
  $('#result').hidden = true;
  $('#progress').hidden = false;
  $('#progress').value = 0;
  $('#info').textContent = `Converting ${file.name}…`;
  try {
    result = await extractAudio(file, {
      format: 'mp3',
      bitrate: +$('#bitrate').value,
      onProgress: (progress) => { $('#progress').value = progress; },
    });
    filename = `${baseName(file.name)}.mp3`;
    if (objectUrl) URL.revokeObjectURL(objectUrl);
    objectUrl = URL.createObjectURL(result);
    $('#preview').src = objectUrl;
    $('#info').textContent = `MP3 ready · ${fmtBytes(result.size)}`;
    $('#progress').hidden = true;
    $('#result').hidden = false;
  } catch (error) {
    result = null;
    $('#progress').hidden = true;
    $('#info').textContent = error.message || 'Could not convert this M4A file.';
    toast(error.message || 'Could not convert this M4A file.', 'error');
  }
}

dropZone($('#drop'), {
  accept: '.m4a,audio/mp4,audio/x-m4a',
  label: 'Choose an M4A file',
  hint: 'or drop an .m4a audio file here. It stays on your device.',
  onFiles: async ([selected]) => { file = selected; await convert(); },
});

$('#bitrate').addEventListener('change', convert);
$('#download').addEventListener('click', () => { if (result) download(result, filename); });
addEventListener('pagehide', () => { if (objectUrl) URL.revokeObjectURL(objectUrl); });
