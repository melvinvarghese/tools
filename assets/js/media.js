// Audio and video helpers for the media tools, built on Mediabunny and the browser's own codecs.
import { loadLib } from './site.js';
import { LIBS } from './config.js';

let loading;
// Mediabunny plus its MP3 encoder. The encoder imports "mediabunny" by name, which a browser cannot
// resolve, so its source is pointed at the same pinned copy first.
export function loadMedia() {
  return (loading ||= (async () => {
    const [mb, code] = await Promise.all([loadLib('mediabunny'), fetch(LIBS['mp3-encoder']).then((r) => r.text())]);
    const url = URL.createObjectURL(new Blob([code.replace(/(from\s*)["']mediabunny["']/g, `$1"${LIBS.mediabunny}"`)], { type: 'text/javascript' }));
    (await import(url)).registerMp3Encoder();
    return mb;
  })().catch((e) => { loading = null; throw e; }));
}

// Any audio or video file the browser can play, as one mono or stereo AudioBuffer
export async function decodeAudio(file) {
  const buf = await new OfflineAudioContext(2, 1, 48000).decodeAudioData(await file.arrayBuffer());
  if (buf.numberOfChannels <= 2) return buf;
  const mix = new OfflineAudioContext(2, buf.length, buf.sampleRate), src = mix.createBufferSource(); // surround to stereo
  src.buffer = buf; src.connect(mix.destination); src.start();
  return mix.startRendering();
}

const MIME = { mp3: 'audio/mpeg', wav: 'audio/wav' };
function output(mb, format) {
  const target = new mb.BufferTarget();
  return new mb.Output({ format: format === 'wav' ? new mb.WavOutputFormat() : new mb.Mp3OutputFormat(), target });
}
const codec = (format, bitrate) => (format === 'wav' ? { codec: 'pcm-s16' } : { codec: 'mp3', bitrate });

// AudioBuffer -> MP3 or WAV, in short pieces so the page keeps responding
export async function encodeAudio(buffer, { format = 'mp3', bitrate = 192000, onProgress } = {}) {
  const mb = await loadMedia(), out = output(mb, format), src = new mb.AudioBufferSource(codec(format, bitrate));
  out.addAudioTrack(src);
  await out.start();
  const step = buffer.sampleRate * 5;
  for (let at = 0; at < buffer.length; at += step) {
    const part = new AudioBuffer({ length: Math.min(step, buffer.length - at), numberOfChannels: buffer.numberOfChannels, sampleRate: buffer.sampleRate });
    for (let c = 0; c < buffer.numberOfChannels; c++) part.copyToChannel(buffer.getChannelData(c).subarray(at, at + part.length), c);
    await src.add(part);
    onProgress?.(Math.min(1, (at + step) / buffer.length));
    await new Promise((r) => setTimeout(r));
  }
  await out.finalize();
  return new Blob([out.target.buffer], { type: MIME[format] });
}

// The sound of a video or audio file, as MP3 or WAV
export async function extractAudio(file, { format = 'mp3', bitrate = 192000, onProgress } = {}) {
  const mb = await loadMedia();
  const input = new mb.Input({ source: new mb.BlobSource(file), formats: mb.ALL_FORMATS });
  let track;
  try { track = await input.getPrimaryAudioTrack(); } catch { /* a container Mediabunny cannot read; the browser may */ }
  if (track === null) throw new Error('This video has no sound');
  if (track && await track.canDecode()) {
    const out = output(mb, format), channels = track.numberOfChannels, rate = track.sampleRate;
    const job = await mb.Conversion.init({
      input, output: out, video: { discard: true },
      audio: { ...codec(format, bitrate), forceTranscode: true, ...(channels > 2 && { numberOfChannels: 2 }), ...(format === 'mp3' && ![32000, 44100, 48000].includes(rate) && { sampleRate: 48000 }) },
    });
    if (job.isValid) {
      job.onProgress = onProgress;
      await job.execute();
      return new Blob([out.target.buffer], { type: MIME[format] });
    }
  }
  let buffer;
  try { buffer = await decodeAudio(file); } catch { throw new Error('This browser cannot read the sound in that file'); }
  return encodeAudio(buffer, { format, bitrate, onProgress });
}

// Browser recordings have no length written in them, so players cannot seek. Rewriting the file fixes that.
export async function seekable(blob) {
  const mb = await loadMedia(), mp4 = blob.type.includes('mp4');
  const out = new mb.Output({ format: mp4 ? new mb.Mp4OutputFormat() : new mb.WebMOutputFormat(), target: new mb.BufferTarget() });
  const job = await mb.Conversion.init({ input: new mb.Input({ source: new mb.BlobSource(blob), formats: mb.ALL_FORMATS }), output: out });
  if (!job.isValid) return blob;
  await job.execute();
  return new Blob([out.target.buffer], { type: mp4 ? 'video/mp4' : 'video/webm' });
}

export const clock = (s) => {
  const t = Math.max(0, s), m = Math.floor(t / 60);
  return `${m}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
};
// "1:23.5", "83.5" or "1:02:03" -> seconds, or NaN
export const seconds = (str) => {
  const parts = str.trim().split(':').map((p) => (/^\d+(\.\d+)?$/.test(p) ? +p : NaN));
  return parts.length <= 3 ? parts.reduce((a, b) => a * 60 + b, 0) : NaN;
};
