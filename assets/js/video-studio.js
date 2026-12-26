// Merge videos, crop/rotate/speed, and burned-in subtitles. All three redraw each frame and encode it again.
import { $, h, tool, controls, result, fields, field, select, toggle, area, button, bar, note, check, problem, num, val, download, loadLib } from './kit.js';
import { dropZone, fileList, baseName, fmtBytes } from './site.js';

const RATE = 48000, MAX_BYTES = 500 * 1048576, MAX_SECONDS = 900;
const even = (n) => Math.max(2, Math.round(n / 2) * 2);
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);

/* ---------- reading ---------- */
async function openVideo(file) {
  const mb = await loadLib('mediabunny');
  const input = new mb.Input({ source: new mb.BlobSource(file), formats: mb.ALL_FORMATS });
  let video;
  try { video = await input.getPrimaryVideoTrack(); } catch { throw Error(`${file.name}: this is not a video the tool can read.`); }
  check(video, `${file.name}: no picture found in this file.`);
  check(await video.canDecode(), `${file.name}: your browser cannot read this video format. Try Chrome or Edge.`);
  let audio = await input.getPrimaryAudioTrack();
  if (audio && !await audio.canDecode()) throw Error(`${file.name}: your browser cannot read the sound in this video.`);
  const start = await video.getFirstTimestamp(), duration = await video.computeDuration() - start;
  return { file, input, video, audio, start, duration, width: await video.getDisplayWidth(), height: await video.getDisplayHeight() };
}

// The clip's whole soundtrack at 48 kHz stereo, lined up with its first frame
async function soundtrack(clip) {
  const mb = await loadLib('mediabunny');
  let data, rate;
  for await (const { buffer, timestamp } of new mb.AudioBufferSink(clip.audio).buffers(clip.start, clip.start + clip.duration)) {
    if (!data) {
      rate = buffer.sampleRate;
      data = new AudioBuffer({ length: Math.ceil(clip.duration * rate) || 1, numberOfChannels: buffer.numberOfChannels, sampleRate: rate });
    }
    const at = Math.round((timestamp - clip.start) * rate), skip = Math.max(0, -at);
    const room = Math.min(buffer.length - skip, data.length - at - skip);
    if (room > 0) for (let c = 0; c < data.numberOfChannels; c++) data.copyToChannel(buffer.getChannelData(Math.min(c, buffer.numberOfChannels - 1)).subarray(skip, skip + room), c, at + skip);
  }
  if (!data) return null;
  if (rate === RATE && data.numberOfChannels === 2) return data;
  const mix = new OfflineAudioContext(2, Math.ceil(clip.duration * RATE), RATE), src = mix.createBufferSource();
  src.buffer = data; src.connect(mix.destination); src.start();
  return mix.startRendering();
}

// Changes the speed without changing the pitch: overlapping slices are laid closer together or further
// apart, each one nudged to where it lines up best with the slice before it (WSOLA).
async function stretch(buffer, speed) {
  if (speed === 1) return buffer;
  const N = 2048, hop = N / 2, reach = 512, length = Math.ceil(buffer.length / speed);
  const ins = [0, 1].map((c) => buffer.getChannelData(c)), out = new AudioBuffer({ length, numberOfChannels: 2, sampleRate: RATE });
  const outs = [0, 1].map((c) => out.getChannelData(c)), fade = Float32Array.from({ length: N }, (_, i) => 0.5 - 0.5 * Math.cos((2 * Math.PI * i) / N));
  const mono = (i) => (ins[0][i] || 0) + (ins[1][i] || 0);
  let last = 0;
  for (let at = 0, n = 0; at < length; at += hop, n++) {
    const target = Math.round(at * speed);
    let from = target;
    if (n) {
      let best = -Infinity;
      for (let shift = -reach; shift <= reach; shift += 4) {
        const p = target + shift;
        if (p < 0) continue;
        let score = 0, power = 1e-6;
        for (let i = 0; i < hop; i += 8) { const v = mono(p + i); score += v * mono(last + hop + i); power += v * v; }
        score /= Math.sqrt(power);
        if (score > best) { best = score; from = p; }
      }
    }
    for (let c = 0; c < 2; c++) for (let i = 0; i < N && at + i < length; i++) outs[c][at + i] += (ins[c][from + i] || 0) * (n || i >= hop ? fade[i] : 1);
    last = from;
    if (n % 400 === 399) await new Promise((r) => setTimeout(r));
  }
  return out;
}

/* ---------- writing ---------- */
// Plays the clips one after another through draw(ctx, sample, clip, seconds) into one new video.
async function render(clips, { width, height, draw, speed = 1, sound = true, progress }) {
  const mb = await loadLib('mediabunny'), size = { width, height }, total = clips.reduce((sum, c) => sum + c.duration / speed, 0);
  const withSound = sound && clips.some((c) => c.audio), stereo = { numberOfChannels: 2, sampleRate: RATE };
  const mp4 = await mb.canEncodeVideo('avc', size) && (!withSound || await mb.canEncodeAudio('aac', stereo));
  const codec = mp4 ? 'avc' : await mb.getFirstEncodableVideoCodec(['vp9', 'vp8'], size);
  check(codec, 'This browser cannot save video at that size. Try a smaller size, or use Chrome or Edge.');

  const canvas = h('canvas', { width, height }), ctx = canvas.getContext('2d', { alpha: false });
  const target = new mb.BufferTarget(), out = new mb.Output({ format: mp4 ? new mb.Mp4OutputFormat() : new mb.WebMOutputFormat(), target });
  const picture = new mb.CanvasSource(canvas, { codec, bitrate: clamp(width * height * 4, 1e6, 2e7), keyFrameInterval: 2 });
  const voice = withSound && new mb.AudioBufferSource({ codec: mp4 ? 'aac' : 'opus', bitrate: 160000 });
  out.addVideoTrack(picture);
  if (voice) out.addAudioTrack(voice);
  await out.start();

  let base = 0, sent = 0, previous = -1;
  try {
    for (const clip of clips) {
      const from = sent, music = voice && clip.audio ? await stretch(await soundtrack(clip) || new AudioBuffer({ length: 1, ...stereo }), speed) : null;
      const speak = async (until) => {
        for (let end = Math.round(until * RATE); voice && sent < end;) {
          const part = new AudioBuffer({ length: Math.min(RATE, end - sent), ...stereo });
          if (music) for (let c = 0; c < 2; c++) {
            const slice = music.getChannelData(Math.min(c, music.numberOfChannels - 1)).subarray(sent - from, sent - from + part.length);
            if (slice.length) part.copyToChannel(slice, c);
          }
          await voice.add(part);
          sent += part.length;
        }
      };
      for await (const sample of new mb.VideoSampleSink(clip.video).samples(clip.start, clip.start + clip.duration)) {
        const time = base + Math.max(0, sample.timestamp - clip.start) / speed;
        if (previous < 0 || time - previous > 1 / 61) { // fast playback does not need more than 60 pictures a second
          draw(ctx, sample, clip, time);
          await picture.add(time, Math.max(sample.duration / speed, 1 / 60));
          previous = time;
          await speak(time);
          progress(time / total);
        }
        sample.close();
      }
      base += clip.duration / speed;
      await speak(base);
    }
    await out.finalize();
  } catch (e) { await out.cancel().catch(() => {}); throw e; }
  return { blob: new Blob([target.buffer], { type: mp4 ? 'video/mp4' : 'video/webm' }), ext: mp4 ? 'mp4' : 'webm' };
}

/* ---------- shared page parts ---------- */
let playing;
const status = note(''), output = h('div', { class: 'stack' });
function finish({ blob, ext }, name) {
  if (playing) URL.revokeObjectURL(playing);
  playing = URL.createObjectURL(blob);
  output.replaceChildren(h('video', { controls: true, src: playing, style: 'width:100%;max-height:460px' }),
    bar(button('Download video', () => download(blob, `${name}.${ext}`), true), note(`${fmtBytes(blob.size)} ${ext.toUpperCase()}`)));
  status.textContent = '';
}
const clearOutput = () => { output.replaceChildren(); status.textContent = ''; };
const progress = (p) => { status.textContent = `Working: ${Math.min(99, Math.round(p * 100))}%. Keep this tab open.`; };
async function make(task) {
  clearOutput(); status.textContent = 'Getting ready…';
  try { return await task(); } catch (e) { status.textContent = ''; throw e; }
}
function checkSize(clips) {
  check(clips.reduce((n, c) => n + c.file.size, 0) <= MAX_BYTES, 'Use up to 500 MB of video at a time.');
  check(clips.reduce((n, c) => n + c.duration, 0) <= MAX_SECONDS, 'Use up to 15 minutes of video at a time.');
}

/* ---------- merge ---------- */
function mergeVideos() {
  const files = [], drop = h('div'), list = h('ol', { class: 'file-list' });
  const go = button('Merge videos', () => make(async () => {
    check(files.length > 1, 'Add at least two videos.');
    const clips = [];
    try {
      for (const f of files) clips.push(await openVideo(f));
      checkSize(clips);
      const pick = val('size'), [w, t] = pick === 'first' ? [clips[0].width, clips[0].height] : pick.split('x').map(Number);
      const fill = val('fit') === 'fill', width = even(w), height = even(t);
      finish(await render(clips, { width, height, progress, draw(ctx, sample) {
        const a = sample.displayWidth, b = sample.displayHeight, k = (fill ? Math.max : Math.min)(width / a, height / b);
        ctx.fillStyle = '#000'; ctx.fillRect(0, 0, width, height);
        sample.draw(ctx, (width - a * k) / 2, (height - b * k) / 2, a * k, b * k);
      } }), 'merged-video');
    } finally { clips.forEach((c) => c.input.dispose()); }
  }), true);
  controls.append(drop, list, fields(
    select('size', 'Size', [['first', 'Same as the first video'], ['1920x1080', '1920 × 1080 (wide)'], ['1280x720', '1280 × 720 (wide)'], ['1080x1920', '1080 × 1920 (tall)'], ['1080x1080', '1080 × 1080 (square)']]),
    select('fit', 'When a video has a different shape', [['fit', 'Show all of it, with black bars'], ['fill', 'Fill the frame, cutting the edges']])), bar(go));
  const redraw = fileList(list, files, () => { go.disabled = files.length < 2; clearOutput(); });
  dropZone(drop, { accept: 'video/*,.mkv,.mov,.mp4,.webm', multiple: true, label: 'Choose videos', onFiles(added) { problem(); files.push(...added); redraw(); } });
  controls.addEventListener('input', clearOutput);
}

/* ---------- a frame of the video, with a slider to move through it ---------- */
function viewer(onOpen, paint) {
  let clip, turn = 0;
  const canvas = h('canvas'), slide = h('input', { type: 'range', id: 'moment', min: 0, max: 1, step: 0.01, value: 0 });
  const frame = h('div', { class: 'stack', hidden: true }, canvas, h('label', {}, 'Move through the video', slide)), drop = h('div');
  let sample;
  async function seek() {
    const mine = ++turn, mb = await loadLib('mediabunny');
    const next = await new mb.VideoSampleSink(clip.video).getSample(clip.start + Math.min(+slide.value, clip.duration - 0.01));
    if (mine !== turn) return next?.close();
    sample?.close(); sample = next;
    repaint();
  }
  const repaint = () => { if (sample) paint(canvas, sample, +slide.value); };
  slide.oninput = () => { repaint(); seek().catch(problem); };
  dropZone(drop, { accept: 'video/*,.mkv,.mov,.mp4,.webm', label: 'Choose a video', async onFiles([f]) {
    problem(); clearOutput();
    try {
      const next = await openVideo(f);
      try { checkSize([next]); } catch (e) { next.input.dispose(); throw e; }
      clip?.input.dispose(); clip = next;
      slide.max = clip.duration; slide.value = 0; frame.hidden = false;
      drop.querySelector('strong').textContent = 'Choose another video'; drop.classList.add('compact');
      onOpen(clip);
      await seek();
    } catch (e) { problem(e); }
  } });
  return { drop, frame, canvas, slide, repaint, get clip() { return clip; } };
}

/* ---------- crop, rotate, speed ---------- */
function editVideo() {
  let turn = 0, flip = false, box = { x: 0, y: 0, w: 1, h: 1 }, drag;
  const turned = (clip) => (turn % 180 ? [clip.height, clip.width] : [clip.width, clip.height]);
  // Draws the turned and mirrored frame so that the part inside `b` fills a w × t area
  function place(ctx, sample, b, w, t) {
    const W = w / b.w, T = t / b.h, [a, c] = turn % 180 ? [T, W] : [W, T];
    ctx.save();
    ctx.translate(-b.x * W + W / 2, -b.y * T + T / 2);
    if (flip) ctx.scale(-1, 1);
    ctx.rotate((turn * Math.PI) / 180);
    sample.draw(ctx, -a / 2, -c / 2, a, c);
    ctx.restore();
  }
  const view = viewer(() => { box = { x: 0, y: 0, w: 1, h: 1 }; $('#shape').value = 'free'; tools.hidden = false; }, (canvas, sample) => {
    const [W, T] = turned(view.clip), k = Math.min(1, 900 / Math.max(W, T));
    canvas.width = Math.round(W * k); canvas.height = Math.round(T * k);
    const ctx = canvas.getContext('2d'), { width: w, height: t } = canvas;
    place(ctx, sample, { x: 0, y: 0, w: 1, h: 1 }, w, t);
    const [x, y, bw, bh] = [box.x * w, box.y * t, box.w * w, box.h * t];
    ctx.fillStyle = 'rgba(0,0,0,.6)';
    ctx.beginPath(); ctx.rect(0, 0, w, t); ctx.rect(x, y, bw, bh); ctx.fill('evenodd');
    ctx.strokeStyle = '#ffd400'; ctx.lineWidth = 3; ctx.strokeRect(x + 1.5, y + 1.5, bw - 3, bh - 3);
    ctx.fillStyle = '#ffd400';
    for (const [cx, cy] of [[x, y], [x + bw - 16, y], [x, y + bh - 16], [x + bw - 16, y + bh - 16]]) ctx.fillRect(cx, cy, 16, 16);
    size.textContent = `New size: ${even(box.w * W)} × ${even(box.h * T)}, ${(view.clip.duration / num('speed')).toFixed(1)} seconds`;
  });
  const size = note('');
  const ratio = () => { const v = val('shape'); if (v === 'free') return 0; const [a, b] = v.split(':'), [W, T] = turned(view.clip); return (a / b) * (T / W); }; // box width ÷ height, in frame fractions
  function reshape() {
    const r = ratio();
    if (r) { const w = Math.min(1, r), t = w / r; box = { x: (1 - w) / 2, y: (1 - t) / 2, w, h: t }; }
    else box = { x: 0, y: 0, w: 1, h: 1 };
    view.repaint();
  }
  const at = (e) => { const r = view.canvas.getBoundingClientRect(); return [clamp((e.clientX - r.left) / r.width, 0, 1), clamp((e.clientY - r.top) / r.height, 0, 1), 26 / r.width, 26 / r.height]; };
  view.canvas.style.touchAction = 'none'; view.canvas.style.cursor = 'crosshair';
  view.canvas.onpointerdown = (e) => {
    const [x, y, nx, ny] = at(e), right = box.x + box.w, low = box.y + box.h;
    view.canvas.setPointerCapture(e.pointerId);
    const cx = Math.abs(x - box.x) < nx ? right : Math.abs(x - right) < nx ? box.x : null, cy = Math.abs(y - box.y) < ny ? low : Math.abs(y - low) < ny ? box.y : null;
    if (cx != null && cy != null) drag = { fixed: [cx, cy] };                                       // a corner: resize from the opposite one
    else if (x > box.x && x < right && y > box.y && y < low && (box.w < 1 || box.h < 1)) drag = { move: [x - box.x, y - box.y] };
    else drag = { fixed: [x, y] };                                                                  // anywhere else: start a new box
  };
  view.canvas.onpointermove = (e) => {
    if (!drag) return;
    const [x, y] = at(e);
    if (drag.move) { box.x = clamp(x - drag.move[0], 0, 1 - box.w); box.y = clamp(y - drag.move[1], 0, 1 - box.h); }
    else {
      const [fx, fy] = drag.fixed, r = ratio();
      let w = Math.abs(x - fx), t = Math.abs(y - fy);
      if (r) { w = Math.max(w, t * r); w = Math.min(w, x < fx ? fx : 1 - fx, (y < fy ? fy : 1 - fy) * r); t = w / r; }
      if (w < 0.04 || t < 0.04) return;
      box = { x: x < fx ? fx - w : fx, y: y < fy ? fy - t : fy, w, h: t };
    }
    clearOutput(); view.repaint();
  };
  view.canvas.onpointerup = view.canvas.onpointercancel = () => { drag = null; };
  const tools = h('div', { class: 'stack', hidden: true }, size,
    bar(button('Turn left', () => { turn = (turn + 270) % 360; clearOutput(); reshape(); }), button('Turn right', () => { turn = (turn + 90) % 360; clearOutput(); reshape(); }), button('Mirror', () => { flip = !flip; clearOutput(); view.repaint(); })),
    fields(
      select('shape', 'Crop shape', [['free', 'Any shape'], ['1:1', 'Square 1:1'], ['9:16', 'Reels and Shorts 9:16'], ['16:9', 'YouTube 16:9'], ['4:5', 'Instagram post 4:5']]),
      select('speed', 'Speed', [[0.25, '0.25× (slowest)'], [0.5, '0.5×'], [0.75, '0.75×'], [1, 'Normal'], [1.25, '1.25×'], [1.5, '1.5×'], [2, '2×'], [3, '3×'], [4, '4× (fastest)']])),
    toggle('sound', 'Keep the sound', true),
    bar(button('Make video', () => make(async () => {
      const clip = view.clip, [W, T] = turned(clip), width = even(box.w * W), height = even(box.h * T), b = { ...box };
      finish(await render([clip], { width, height, speed: num('speed'), sound: $('#sound').checked, progress, draw: (ctx, sample) => place(ctx, sample, b, width, height) }), `${baseName(clip.file.name)}-edited`);
    }), true)));
  controls.append(view.drop, view.frame, tools);
  $('#speed').value = 1;
  $('#shape').onchange = reshape;
  tools.addEventListener('input', () => { clearOutput(); view.repaint(); });
}

/* ---------- subtitles ---------- */
const stamp = (s) => { const m = s.trim().match(/^(?:(\d+):)?(\d{1,2}):(\d{1,2})(?:[.,](\d{1,3}))?$/); return m ? (+m[1] || 0) * 3600 + +m[2] * 60 + +m[3] + (+(m[4] || '0').padEnd(3, '0')) / 1000 : NaN; };
const toStamp = (t) => { const ms = Math.round(t * 1000), p = (n, l = 2) => String(n).padStart(l, '0'); return `${p(Math.floor(ms / 3600000))}:${p(Math.floor(ms / 60000) % 60)}:${p(Math.floor(ms / 1000) % 60)},${p(ms % 1000, 3)}`; };
function parseCues(text) {
  const cues = [];
  for (const block of text.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n').split(/\n\s*\n/)) {
    const lines = block.split('\n').filter((l) => l.trim()), i = lines.findIndex((l) => l.includes('-->'));
    if (i < 0) { if (lines.length && !/^(WEBVTT|NOTE|STYLE|REGION)/.test(lines[0])) throw Error(`This part has no time line: “${lines[0].slice(0, 40)}”`); continue; }
    const [a, b] = lines[i].split('-->'), from = stamp(a), to = stamp(b.trim().split(/\s+/)[0]);
    check(to > from, `Check this time line: ${lines[i]}`);
    const words = lines.slice(i + 1).join('\n').replace(/<[^>]*>|\{\\[^}]*\}/g, '');
    if (words) cues.push({ from, to, words });
  }
  return cues;
}
function drawWords(ctx, w, t, words) {
  const px = Math.max(10, (Math.min(w, t) * num('textsize')) / 100), style = val('style'), max = w * 0.9, lines = [];
  ctx.font = `600 ${px}px Archivo, "Noto Sans", "Noto Sans Malayalam", "Nirmala UI", system-ui, sans-serif`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  for (const para of words.split('\n')) {
    let line = '';
    for (const word of para.split(/\s+/)) {
      const next = line ? `${line} ${word}` : word;
      if (line && ctx.measureText(next).width > max) { lines.push(line); line = word; } else line = next;
    }
    lines.push(line);
  }
  const step = px * 1.4, height = lines.length * step, place = val('place'), top = place === 'top' ? t * 0.06 : place === 'middle' ? (t - height) / 2 : t * 0.94 - height;
  lines.forEach((line, i) => {
    const y = top + step * (i + 0.5), wide = Math.min(max, ctx.measureText(line).width);
    if (style === 'box') { ctx.fillStyle = 'rgba(0,0,0,.72)'; ctx.fillRect((w - wide) / 2 - px * 0.4, y - step / 2, wide + px * 0.8, step); }
    else { ctx.strokeStyle = '#000'; ctx.lineWidth = px * 0.2; ctx.strokeText(line, w / 2, y, max); }
    ctx.fillStyle = val('ink'); ctx.fillText(line, w / 2, y, max);
  });
}
function subtitleVideo() {
  let cues = [];
  const caption = (ctx, w, t, time) => { const now = cues.filter((c) => time >= c.from && time < c.to).map((c) => c.words).join('\n'); if (now) drawWords(ctx, w, t, now); };
  const view = viewer(() => { tools.hidden = false; }, (canvas, sample, time) => {
    const k = Math.min(1, 900 / Math.max(view.clip.width, view.clip.height));
    canvas.width = Math.round(view.clip.width * k); canvas.height = Math.round(view.clip.height * k);
    const ctx = canvas.getContext('2d');
    sample.draw(ctx, 0, 0, canvas.width, canvas.height);
    caption(ctx, canvas.width, canvas.height, time);
    clock.textContent = `At ${toStamp(time).replace(',', '.')}. The preview shows the subtitle for this moment.`;
  });
  const clock = note(''), choose = h('input', { type: 'file', id: 'subs', accept: '.srt,.vtt' });
  const read = () => { cues = parseCues($('#cues').value); };
  choose.onchange = async () => { problem(); try { $('#cues').value = (await choose.files[0].text()).replace(/^\uFEFF/, ''); read(); clearOutput(); view.repaint(); } catch (e) { problem(e); } };
  const tools = h('div', { class: 'stack', hidden: true }, clock,
    fields(field('words', 'New subtitle'), field('length', 'Show for (seconds)', '3', { type: 'number', min: 0.2, max: 60, step: 0.1 })),
    bar(button('Add at this moment', () => {
      check($('#words').value.trim(), 'Type the subtitle first.'); check(num('length') > 0, 'Enter how long to show it.');
      read();
      cues.push({ from: +view.slide.value, to: +view.slide.value + num('length'), words: $('#words').value.trim() });
      cues.sort((a, b) => a.from - b.from);
      $('#cues').value = cues.map((c, i) => `${i + 1}\n${toStamp(c.from)} --> ${toStamp(c.to)}\n${c.words}`).join('\n\n');
      $('#words').value = ''; clearOutput(); view.repaint();
    })),
    h('label', {}, 'Or open an SRT or VTT file', choose), area('cues', 'All subtitles (you can edit them here)', '', 7),
    fields(select('textsize', 'Text size', [[4, 'Small'], [5.5, 'Medium'], [7, 'Large'], [9, 'Extra large']]), select('style', 'Background', [['outline', 'Black outline'], ['box', 'Dark box']]), select('place', 'Position', [['bottom', 'Bottom'], ['middle', 'Middle'], ['top', 'Top']]), field('ink', 'Text colour', '#ffffff', { type: 'color' })),
    bar(button('Make video', () => make(async () => {
      read(); check(cues.length, 'Add at least one subtitle.');
      const clip = view.clip, width = even(clip.width), height = even(clip.height);
      check(cues.some((c) => c.from < clip.duration), 'All the subtitles start after the video ends. Check the times.');
      finish(await render([clip], { width, height, progress, draw(ctx, sample, _, time) { sample.draw(ctx, 0, 0, width, height); caption(ctx, width, height, time); } }), `${baseName(clip.file.name)}-subtitled`);
    }), true)));
  controls.append(view.drop, view.frame, tools);
  $('#textsize').value = 5.5;
  tools.addEventListener('input', (e) => {
    if (['words', 'length', 'subs'].includes(e.target.id)) return;
    clearOutput(); problem();
    try { read(); view.repaint(); } catch (err) { problem(err); }
  });
}

result.append(status, output);
if (!window.VideoDecoder || !window.VideoEncoder) problem('This browser cannot edit video. Use a recent version of Chrome, Edge, Safari or Firefox.');
else ({ 'merge-videos': mergeVideos, 'crop-rotate-video': editVideo, 'add-subtitles-to-video': subtitleVideo })[tool]();
