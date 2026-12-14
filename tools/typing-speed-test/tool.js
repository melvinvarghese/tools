import { $, h, download, toast } from '../../assets/js/site.js';

const words = [
  'red green light home city sky new tree cat dog run slow now day place think open look back see find moon sun lake road big sit time here make read soft cup pen my the you and it we us in to of on from all as at is with can for',
  'silver summer morning letter journey station yellow garden picture country middle window camera paper winter quiet return almost around number basket before listen ocean island water forest between behind lovely market bright minute',
  'independent responsibility architecture rhythm extraordinary fluorescent questionnaire perseverance hierarchy mischievous occasionally accommodation coincidence entrepreneur knowledge equilibrium algorithm punctuation maintenance symmetry'
];
const passages = [
  'The sun was low in the sky. A red bus came up the hill and went past the shop. We took a seat by the lake and saw a duck swim out to the far bank. The rain came at noon. We ran back home with wet feet and hot tea on our minds.',
  'Every morning, the baker opens the small window facing the harbour. Boats carrying fruit and flowers arrive just after sunrise. By the time the first train crosses the bridge, the market is busy and the last loaf has already found a home.',
  'At 7:45 a.m., the expedition reached checkpoint 12. "Where is the compass?" asked Mira. Despite a temperature of -3 degrees, the photographer unpacked two lenses, a tripod and 16 batteries. Their destination, a centuries-old observatory, stood another 2.5 kilometres away.'
];
const input = $('#input'), prompt = $('#prompt'), key = 'tools.typing.scores';
let history = [], target = '', start, timer, last, duration, mode, difficulty, seed;
try { history = JSON.parse(localStorage.getItem(key)) || []; } catch {}
function showHistory() {
  $('#past').hidden = !history.length;
  $('#best').textContent = 'Personal best · '+Math.max(0,...history.map(x=>x.wpm))+' WPM';
  $('tbody').replaceChildren(...history.slice(0,10).map(x=>h('tr',{},[x.date,x.mode+' · '+x.duration+'s',x.wpm,x.accuracy].map(v=>h('td',{},v)))));
}
function store() {
  try { localStorage.setItem(key,JSON.stringify(history)); } catch { toast('Scores available for this session only'); }
  showHistory();
}
$('#clear').onclick = () => { history = []; store(); };
function reset(fresh) {
  clearInterval(timer); start = null; last = null;
  duration = +$('#seconds').value; mode = $('#mode').value; difficulty = $('#difficulty').selectedIndex;
  $('#level').hidden = mode === 'Custom'; $('#source').hidden = mode !== 'Custom';
  if (fresh) {
    const pool = words[difficulty].split(' ');
    seed = mode === 'Custom' ? $('#custom').value.trim().replace(/\s+/g,' ') :
      mode === 'Paragraph' ? passages[difficulty] :
      Array.from({length:600},()=>pool[Math.floor(Math.random()*pool.length)]).join(' ');
  }
  target = seed ? (seed+' ').repeat(Math.ceil(4000/(seed.length+1))) : '';
  input.value = ''; input.disabled = !target;
  $('#result').textContent = ''; $('#instruction').textContent = target ? 'Start typing to begin' : 'Add practice text above';
  $('#save').hidden = true; $('#new').hidden = mode !== 'Words';
  paint(); score(0);
}
function paint() {
  const typed = Array.from(input.value), chars = Array.from(target);
  const nodes = [];
  let errors = 0;
  for (let i=0;i<typed.length;i++) {
    const wrong = typed[i] !== chars[i];
    if (wrong) errors++;
    if (i >= typed.length-240) nodes.push(h('span',{class:wrong?'wrong':'right'},chars[i]));
  }
  const cursor = h('mark',{},chars[typed.length]);
  prompt.replaceChildren(...nodes,cursor,chars.slice(typed.length+1,typed.length+650).join(''));
  prompt.scrollTop += cursor.getBoundingClientRect().top-prompt.getBoundingClientRect().top-42;
  last = {errors,count:typed.length};
}
function score(seconds) {
  const {errors,count} = last;
  const rate = (count-errors)*60/Math.max(1,seconds);
  last.wpm = Math.round(rate/5);
  last.accuracy = (count ? 100*(count-errors)/count : 100).toFixed(1)+'%';
  $('#time').textContent = Math.ceil(duration-seconds);
  $('#wpm').textContent = last.wpm; $('#cpm').textContent = Math.round(rate);
  $('#accuracy').textContent = last.accuracy;
}
function tick() {
  const elapsed = (performance.now()-start)/1000;
  score(Math.min(duration,elapsed));
  if (elapsed < duration) return;
  clearInterval(timer);
  input.disabled = true; $('#save').hidden = false;
  $('#instruction').textContent = 'Test complete';
  $('#result').textContent = last.wpm+' WPM · '+last.count+' characters · '+last.errors+' errors · '+duration+' seconds';
  history.unshift({...last,date:new Date().toLocaleDateString(),mode:mode+(mode==='Custom'?'':' / '+$('#difficulty').value),duration});
  store();
}
input.onpaste = input.ondrop = e => e.preventDefault();
input.oninput = e => {
  if (start !== null && performance.now()-start >= duration*1000) { tick(); return; }
  if (start === null && input.value) {
    start = performance.now(); timer = setInterval(tick,100);
    $('#instruction').textContent = 'Keep typing until the timer ends';
  }
  while (target && input.value.length+700 > target.length) target += target;
  paint(); if (start !== null) tick();
};
$('#options').onchange = $('#custom').oninput = () => reset(true);
$('#retry').onclick = () => { reset(false); input.focus(); };
$('#new').onclick = () => { reset(true); input.focus(); };
document.addEventListener('keydown',e => { if (e.key === 'Escape') $('#retry').click(); });
$('#save').onclick = () => {
  const c = h('canvas',{width:1000,height:500}), ctx = c.getContext('2d');
  ctx.fillStyle = '#ffd400'; ctx.fillRect(0,0,1000,500); ctx.fillStyle = '#1b1e23';
  ctx.font = 'bold 40px Arial'; ctx.fillText('Typing speed test · '+duration+' seconds',60,90);
  ctx.font = 'bold 130px Arial'; ctx.fillText(last.wpm+' WPM',60,250);
  ctx.font = '40px Arial'; ctx.fillText(last.accuracy+' accuracy · '+last.errors+' errors',60,340);
  ctx.font = '30px Arial'; ctx.fillText('tools.melvinvarghese.in',60,445);
  download(c.toDataURL(),'typing-result.png');
};
showHistory(); reset(true);
