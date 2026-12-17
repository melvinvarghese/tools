// How-to steps and questions for the audio, video and ZIP tools. [[slug]] links to another tool.
// Keep answers short and complete on their own: search engines and AI answers quote them as they are.
export default {
  'tap-tempo': {
    how: "use the Tap tempo",
    steps: ["Tap on successive beats.","Read the average BPM."],
    faq: [["How does a pause affect the result?","A pause longer than three seconds begins a new measurement."]],
  },
  'video-contact-sheet': {
    how: "use Video contact sheet",
    steps: ["Choose a video that plays in your browser and specify a frame count.","Select Run.","Review the time labels and download the PNG index."],
    faq: [["How are frames selected?","Each frame is sampled near the middle of an equal interval of the video."]],
  },
  'subtitle-editor-and-converter': {
    how: "use Subtitle editor and converter",
    steps: ["Paste subtitle cues or open an SRT or WebVTT file.","Select Run.","Adjust the time offset, select the output format and check the cue order."],
    faq: [["Are styling and cue settings preserved?","The conversion focuses on text and timings. Advanced layout metadata is omitted."]],
  },
  'audio-waveform-image-maker': {
    how: "use Audio waveform image maker",
    steps: ["Choose a recording, output dimensions and waveform colour.","Select Run.","Save the preview as a PNG."],
    faq: [["How are stereo channels represented?","The waveform uses the largest sample magnitude across channels in each pixel interval."]],
  },
  'audio-joiner': {
    how: "use Audio joiner",
    steps: ["Select recordings and specify their order by file number.","Select Run.","Choose the gap duration and save the joined WAV."],
    faq: [["Can I mix mono and stereo?","Mono is copied to both output channels for a stereo result."]],
  },
  'animated-gif-splitter': {
    how: "use Animated GIF splitter",
    steps: ["Open an animated GIF in a browser with ImageDecoder support.","Select Run.","Review the frame timings and download the PNG archive."],
    faq: [["Does the ZIP include animation timing?","The ZIP contains individual images. Timings appear separately in the table."]],
  },
  'file-list-to-excel': {
    how: "use the File list to Excel",
    steps: ["Choose files or a folder.","Review the rows and download the workbook."],
    faq: [["Will it show absolute paths?","Browsers provide relative folder paths when available. Full local paths are not requested."]],
  },
  'file-size-analyzer': {
    how: "use the File size analyzer",
    steps: ["Choose files together.","Check the largest items and export the report."],
    faq: [["Does it read the contents?","The report uses names and file sizes. It leaves the files unchanged."]],
  },
  'file-inspector': {
    how: "use the File inspector",
    steps: ["Choose a file.","Compare its reported type with its opening bytes."],
    faq: [["Does this prove the file is safe?","No. It displays properties and raw bytes without executing the file."]],
  },
  'online-metronome': {
    how: "use the Online metronome",
    steps: ["Set beats per minute and beats per bar.","Start the metronome and adjust the tempo."],
    faq: [["Can I change tempo while it plays?","Yes. The next bar restarts with the new timing. Keep this tab active for best results."]],
  },
  'video-metadata-viewer': {
    how: "use the Video metadata viewer",
    steps: ["Choose a local video.","Review the container and track information."],
    faq: [["Why are some fields missing?","Some formats do not store a duration or named codec that the reader recognises."]],
  },
  'video-thumbnail-generator': {
    how: "use the Video thumbnail generator",
    steps: ["Select a frame and enter a caption.","Check the crop before saving."],
    faq: [["What size is the thumbnail?","The result is 1280 × 720 pixels. The source is cropped around the centre."]],
  },
  'video-frame-extractor': {
    how: "use the Video frame extractor",
    steps: ["Choose a video and seek to the desired frame.","Capture and save the image."],
    faq: [["Can I choose a precise time?","Use seconds with decimals. The browser displays the closest decodable frame."]],
  },
  'stereo-to-mono': {
    how: "use the Stereo to mono converter",
    steps: ["Choose the mix or one channel.","Preview the resulting WAV."],
    faq: [["Why does the mix sound quieter?","Averaging channels can cancel signals that are out of phase. Try a single channel."]],
  },
  'audio-speed-changer': {
    how: "use the Audio speed changer",
    steps: ["Set a playback multiplier.","Preview and download the converted audio."],
    faq: [["Will pitch change?","Yes. This resamples the recording, changing speed and pitch together."]],
  },
  'reverse-audio': {
    how: "use the Reverse audio",
    steps: ["Open an audio file.","Process the audio and listen before saving."],
    faq: [["Does it reverse each channel?","Each channel is reversed in time without swapping the left and right sides."]],
  },
  'audio-volume-booster': {
    how: "use the Audio volume booster",
    steps: ["Choose a recording.","Set the gain and process a preview."],
    faq: [["What causes distortion?","Boosting peaks past full scale clips the signal. Lower the gain if the preview shows clipped samples."]],
  },
  'video-trimmer': {
    how: 'trim a video',
    steps: [
      'Open a video that plays in your browser.',
      'Seek to each cut point and set the start and end, or enter seconds.',
      'Preview the range, choose the output format and save the clip.',
    ],
    faq: [
      ['Why is a format unavailable?', 'Export depends on your browser and device codecs. Try another output format in a current desktop browser. Large videos can exhaust available memory.'],
      ['Can I keep just the sound?', 'Save the trimmed clip and open it with [[video-to-mp3]].'],
    ],
  },
  'duplicate-file-finder': {
    how: 'find duplicate files',
    steps: [
      'Select several files or a folder.',
      'Wait while matching sizes are compared on your device.',
      'Review each group and export a CSV for reference.',
    ],
    faq: [
      ['Can this find similar photos?', 'Only byte-for-byte copies match. Resized images and photos with different metadata may look the same but contain different data.'],
      ['Will it delete my files?', 'No. It lists copies and their sizes. Check the paths before deciding what to keep. Use [[bulk-file-renamer]] if you want numbered copies.'],
    ],
  },
  'bulk-file-renamer': {
    how: 'rename files in bulk',
    steps: [
      'Choose your files and review their order.',
      'Set the naming rule, prefix and suffix. Check the proposed names.',
      'Save the ZIP and extract it into a new folder.',
    ],
    faq: [
      ['Are the originals renamed?', 'No. The browser creates copies with new names inside the archive. File contents stay the same.'],
      ['What happens if two names match?', 'The preview flags duplicate names, including case differences. Change the rule or use numbering before saving. Open the result with [[zip-files]].'],
    ],
  },
  'video-to-mp3': {
    how: 'convert a video to MP3',
    steps: [
      'Pick MP3 or WAV and the quality you want.',
      'Choose the video, or drop it on the box.',
      'Listen to the result, then press Download.',
    ],
    faq: [
      ['Which video formats can I convert to MP3?', 'MP4, MOV, WebM and MKV videos work, as long as your browser can read the sound inside them. Audio files such as M4A, OGG and WAV can be converted to MP3 too.'],
      ['Is there a file size limit?', 'This site sets no limit, because the video is never uploaded. Very large files depend on how much memory your device has, so a computer is better than a phone for long videos.'],
      ['Which MP3 quality should I choose?', 'Choose 192 kbps for music and most videos. Use 320 kbps for the best MP3 quality, or 96 kbps for speech, where a small file matters more.'],
      ['Can I convert a YouTube link?', 'No. This tool works with video files on your device, not with links. To keep only part of the sound afterwards, use the [[audio-trimmer]].'],
    ],
  },
  'm4a-to-mp3': {
    how: 'convert an M4A file to MP3',
    steps: ['Choose an M4A audio file from your device.', 'Select an MP3 bitrate: 96 kbps for speech, 192 kbps for everyday listening or 320 kbps for a larger, higher-bitrate file.', 'Wait for conversion, preview the MP3 and download it.'],
    faq: [
      ['Are my M4A files uploaded?', 'No. The audio is decoded and converted in your browser. The audio conversion library is downloaded from a public CDN when needed.'],
      ['Will converting M4A to MP3 improve sound quality?', 'No. MP3 conversion is lossy. Choose a bitrate that suits the file size you need; converting cannot restore detail lost in the original.'],
      ['Why might an M4A file fail?', 'The file may use an unsupported codec or be damaged. Try a recent version of Chrome, Edge, Firefox or Safari and confirm the audio plays on your device.'],
    ],
  },
  'audio-trimmer': {
    how: 'cut an audio file',
    steps: [
      'Choose an audio file. A video works too: you get its sound.',
      'Drag the two yellow handles, or type the start and end times.',
      'Press Play selection to check it, and add a fade if you want one.',
      'Pick MP3 or WAV and press Download.',
    ],
    faq: [
      ['Which audio files can I trim?', 'MP3, WAV, M4A, AAC, OGG and FLAC work in most browsers. The part you choose is saved as an MP3 or a WAV file.'],
      ['Does trimming lower the sound quality?', 'Saving as WAV adds no further loss. Saving as MP3 compresses the sound again at 192 kbps, which most people cannot hear.'],
      ['How do I type an exact time?', 'Type minutes and seconds, such as 1:23.5, or just seconds, such as 83.5. Both boxes accept hundredths of a second.'],
      ['Can I make a ringtone with this?', 'Yes. Cut about 30 seconds, add a short fade out and save it as MP3. Android phones use MP3 ringtones directly. An iPhone needs its own M4R format, which this tool does not make.'],
    ],
  },
  'voice-recorder': {
    how: 'record your voice online',
    steps: [
      'Press Record and allow the microphone when your browser asks.',
      'Speak. The green bar moves when the microphone hears you. Pause whenever you like.',
      'Press Stop, then listen to the recording.',
      'Save it as MP3 or WAV.',
    ],
    faq: [
      ['Are my recordings uploaded?', 'No. The sound is recorded and saved by your browser on your own device. Recordings are gone when you close the page, so save the ones you want first.'],
      ['How long can I record?', 'There is no time limit. Recordings are kept in memory until you save them, so for anything over an hour or two, save in parts.'],
      ['Why does the recorder say the microphone is blocked?', 'The browser was told not to share the microphone. Click the icon beside the web address, allow the microphone, then press Record again.'],
      ['How do I cut the silence at the start?', 'Save the recording, open it in the [[audio-trimmer]] and drag the first handle to where you begin speaking.'],
    ],
  },
  'screen-recorder': {
    how: 'record your screen',
    steps: [
      'Choose whether to record computer sound and your microphone.',
      'Press Start recording and pick a screen, a window or a tab.',
      'Press Stop here, or Stop sharing in the browser’s own bar.',
      'Watch the video, then press Download.',
    ],
    faq: [
      ['Is there a watermark or time limit?', 'No. Recordings have no watermark and no time limit. The video is kept in memory until you download it, so very long recordings need a computer with enough free memory.'],
      ['How do I record the sound as well?', 'In Chrome or Edge, share a browser tab and turn on the switch to share its audio. On Windows you can also share sound with the entire screen. Firefox and Safari record the screen without computer sound.'],
      ['Which file format is the recording?', 'WebM in Chrome, Edge and Firefox, and MP4 in browsers that cannot record WebM. WebM plays in every modern browser and in VLC, and YouTube accepts it.'],
      ['Can I record my phone’s screen here?', 'No. Phone browsers do not let web pages record the screen. Use the screen recorder built into Android or iPhone instead.'],
    ],
  },
  'video-to-gif': {
    how: 'turn a video into a GIF',
    steps: [
      'Choose a video from your device.',
      'Set the start and end, up to 20 seconds. Use current takes the time from the player.',
      'Pick a width, smoothness and speed.',
      'Press Make GIF, then Download GIF.',
    ],
    faq: [
      ['How long can the GIF be?', 'Up to 20 seconds of video. Two to six seconds is best, because GIF files grow quickly.'],
      ['How do I make the GIF file smaller?', 'Choose a smaller width, fewer frames a second or a shorter clip. Halving the width makes the file about four times smaller.'],
      ['Why do the colours look different from the video?', 'A GIF can hold only 256 colours in each frame, while video has millions. Smooth skies and shadows may show bands of colour.'],
      ['Can I make a GIF from photos instead?', 'Yes. The [[gif-maker]] turns a set of images into an animated GIF.'],
    ],
  },
  'zip-files': {
    how: 'create or open a ZIP file',
    steps: [
      'To make a ZIP, add files or a whole folder, type a name and press Create ZIP.',
      'Add a password if the files are private.',
      'To open one, switch to Open a ZIP, choose the file and save what you need from the list.',
    ],
    faq: [
      ['Can I put a password on a ZIP file?', 'Yes. Type a password before you press Create ZIP. The files are protected with AES-256. The names of the files inside can still be seen without the password.'],
      ['Why can’t Windows open my password-protected ZIP?', 'The ZIP tool built into Windows does not support AES encryption. Open the file with 7-Zip or WinRAR, or on this page under Open a ZIP.'],
      ['Can it open RAR or 7z files?', 'No, only ZIP files. RAR and 7z are different formats and need an app such as 7-Zip.'],
      ['Will zipping photos or PDFs make them smaller?', 'Not by much. JPG, MP4 and most PDF files are already compressed. Use [[compress-image]] or [[compress-pdf]] to shrink those.'],
    ],
  },
  'torrent-to-magnet': {
    how: 'convert a torrent to a magnet link',
    steps: [
      'Choose the .torrent file, or drop it on the box.',
      'Check the name and the list of files inside.',
      'Press Copy link, or Open in torrent app.',
    ],
    faq: [
      ['What is a magnet link?', 'A magnet link is a web address that names a torrent by its info hash. Your torrent app uses the hash to find people sharing the files, so no .torrent file is needed.'],
      ['Can I turn a magnet link back into a .torrent file?', 'Not here. A magnet link holds only the hash, name and trackers. The rest has to come from other people sharing the torrent, which a torrent app does when you add the link.'],
      ['Should I include the trackers?', 'Usually yes. Trackers help your app find other people faster. Without them the link still works for public torrents, but it can be slower to start.'],
      ['Does this tool download the files in the torrent?', 'No. It only reads the .torrent file on your device and makes a link. Nothing is uploaded or downloaded. Only share and download files you have the right to.'],
      ['Does it support BitTorrent v2?', 'Yes. Version 1, version 2 and hybrid torrents all work. A hybrid torrent gets both hashes in its link.'],
    ],
  },
  'youtube-chapter-generator': {
    how: 'generate YouTube chapter timestamps',
    steps: ['Enter each segment’s duration and title (e.g. 1:30 Setup).', 'Copy the cumulative 00:00 chapter list for your video description.'],
    faq: [['Why must the first chapter start at 00:00?', 'YouTube requires the first timestamp to be 00:00 for chapters to activate on the player bar.']],
  },
  'white-noise-generator': {
    how: 'play white, pink or brown noise',
    steps: ['Choose White, Pink or Brown noise and adjust volume.', 'Press Play to synthesize continuous audio in your browser.'],
    faq: [['Does it stream audio from a server?', 'No. Web Audio API generates the noise locally with zero network bandwidth.']],
  },
  'tone-generator': {
    how: 'generate a test audio tone',
    steps: ['Enter a frequency from 20 Hz to 20,000 Hz and pick a waveform.', 'Press Play tone to hear it through your speakers or headphones.'],
    faq: [['Which waveform is purest?', 'Sine produces a single fundamental frequency with no harmonics.']],
  },
  'guitar-tuner': {
    how: 'tune a guitar or ukulele',
    steps: ['Tap a string button to hear a reference tone, or press Start mic tuner.', 'Watch the note and cents offset as you tune each string.'],
    faq: [['Does it work without a microphone?', 'Yes. You can still play reference string pitches by ear without mic permission.']],
  },
  'audio-pitch-detector': {
    how: 'detect audio pitch in real time',
    steps: ['Press Start microphone and allow browser mic access.', 'Sing or play a note to see its frequency in Hz and closest musical note.'],
    faq: [['Is any audio recorded or uploaded?', 'No. Web Audio analyses the microphone stream locally in memory.']],
  },
};
