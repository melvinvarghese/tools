import {$,h,controls,result,tool,field,fields,area,button,bar,number,select,toggle,metrics,table,note,check,problem,live,val,num,copy,download,saveImage,fullscreen,loadLib} from './kit.js';

const big=h('div',{class:'score',role:'status'},'0');
const pad=label=>h('button',{type:'button',class:'test-pad',style:'width:100%;cursor:pointer'},label);
const space=tool==='spacebar-counter';
if(space||tool==='cps-test'){
 const target=pad(space?'Focus here and press Space':'Click or tap to start'),status=note('Ready'),stats=h('div');
 const best=new Map();let hits,start,timer,ended;
 function reset(){clearInterval(timer);ended=false;hits=0;start=null;big.textContent='0';status.textContent='Ready';stats.replaceChildren();target.disabled=false}
 function update(){
  const duration=num('seconds'),elapsed=(performance.now()-start)/1000,done=duration&&elapsed>=duration;
  const rate=hits/(done?duration:elapsed||1);
  status.textContent=done?'Complete. Reset for another round.':duration?Math.max(0,duration-elapsed).toFixed(1)+' seconds left':elapsed.toFixed(1)+' seconds elapsed';
  if(done){
   ended=true;clearInterval(timer);target.disabled=true;best.set(duration,Math.max(rate,best.get(duration)||0));
  }
  if(elapsed>.2)stats.replaceChildren(metrics([['Per second',rate.toFixed(2)],['Best this session',best.get(duration)?.toFixed(2)||'—']]));
 }
 function hit(){
  if(ended)return;
  if(start===null){start=performance.now();timer=setInterval(update,100)}
  if(num('seconds')&&performance.now()-start>=num('seconds')*1000)return update();
  big.textContent=++hits;
 }
 controls.append(select('seconds','Duration in seconds',space?[[0,'Unlimited'],5,10,30]:[5,10,30]));
 result.append(big,status,target,bar(button('Reset',()=>{reset();target.focus()})),stats);
 $('#seconds').onchange=reset;reset();
 if(space){
  target.onkeydown=e=>{if(e.code==='Space'){e.preventDefault();if(!e.repeat)hit()}};
  const touch=toggle('touch','Tap mode instead of keyboard');controls.append(touch);
  $('#touch').onchange=()=>{reset();target.textContent=$('#touch').checked?'Tap to count':'Focus here and press Space'};
  target.onclick=()=>{if($('#touch').checked)hit()};
 }else target.onclick=hit;
}
if(tool==='tally-counter'){
 const key='tools-tally',status=note('');let count=0;const undo=[];
 controls.append(number('goal','Target (0 for none)',0,0,1e9,1),toggle('keep','Remember on this device'));
 try{if(localStorage.getItem(key)!==null){count=Number(localStorage.getItem(key))||0;$('#keep').checked=true}}catch{}
 function render(){
  big.textContent=count;status.textContent=num('goal')?(count>=num('goal')?'Target reached':(num('goal')-count)+' remaining'):'Use ↑ and ↓ to count.';
  try{if($('#keep').checked)localStorage.setItem(key,count);else localStorage.removeItem(key)}catch{status.textContent='Storage unavailable. Count stays in this tab.'}
 }
 function set(x){undo.push(count);count=Math.max(0,x);render()}
 const plus=pad('+ Add one');plus.onclick=()=>set(count+1);
 result.append(big,status,plus,bar(button('Minus',()=>set(count-1)),button('Undo',()=>{if(undo.length)count=undo.pop();render()}),button('Reset',()=>set(0))));
 document.addEventListener('keydown',e=>{if(!e.target.matches('input,textarea,select')&&['ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();if(!e.repeat)set(count+(e.key==='ArrowUp'?1:-1))}});
 controls.oninput=render;render();
}
if(tool==='tap-tempo'){
 const tap=pad('Tap to the beat'),status=note('Tap at least twice.');let times=[];
 tap.onclick=()=>{
  const now=performance.now();if(now-times.at(-1)>3000)times=[];
  times.push(now);if(times.length>16)times.shift();
  big.textContent=times.length<2?'—':Math.round(60000*(times.length-1)/(now-times[0]))+' BPM';
  status.textContent=times.length+' recent taps';
 };
 result.append(big,tap,status,bar(button('Reset',()=>{times=[];big.textContent='—';status.textContent='Ready'}),h('a',{href:'../online-metronome/'},'Open metronome')));
}
if(tool==='online-clock'){
 const display=h('div',{style:'display:grid;place-content:center;text-align:center;min-height:260px;border-radius:8px'}),day=note('');
 display.append(big,day);big.style.cssText='font-size:clamp(22px,7vw,90px);white-space:nowrap';day.style.color='inherit';
 controls.append(bar(toggle('format','24-hour time',true),toggle('sec','Seconds',true),toggle('dark','Dark background',true),button('Full screen',()=>fullscreen(display))));
 function tick(){
  const date=new Date();display.style.background=$('#dark').checked?'#102020':'#fff';display.style.color=$('#dark').checked?'white':'black';
  big.textContent=date.toLocaleTimeString('en-GB',{hourCycle:$('#format').checked?'h23':'h12',hour:'2-digit',minute:'2-digit',second:$('#sec').checked?'2-digit':undefined});
  day.textContent=date.toLocaleDateString(undefined,{dateStyle:'full'});
 }
 result.append(display);controls.oninput=tick;tick();setInterval(tick,500);
}
if(tool==='online-ruler'){
 const ruler=h('canvas',{style:'width:100%;height:135px;display:block'});
 controls.append(note('Adjust the slider until the green line matches 5 cm on a physical ruler. Keep browser zoom unchanged.'),field('scale','Pixels per centimetre',38,{type:'range',min:10,max:120,step:.1}),toggle('cal','I checked the scale'));
 result.append(ruler);
 function draw(){
  const w=ruler.clientWidth,p=num('scale');ruler.width=w*2;ruler.height=270;
  const g=ruler.getContext('2d');g.scale(2,2);g.fillStyle='white';g.fillRect(0,0,w,135);
  if(5*p>w-24){$('#scale').value=(w-24)/5;return}
  g.fillStyle='#197253';g.fillRect(12,5,5*p,5);g.font='12px Arial';g.fillText('5 cm',12,24);
  g.fillStyle='#121212';
  for(const [step,div,y,unit] of [[p/10,10,33,'cm'],[p*2.54/8,8,86,'in']]){
   g.fillRect(12,y,w-24,1);
   for(let i=0;i*step<=w-24;i++){
    const x=12+i*step;g.fillRect(x,y,1,i%div===0?22:i%(div/2)===0?15:8);
    if(i%div===0)g.fillText(i?String(i/div):'0 '+unit,x-3,y+37);
   }
  }
  if(!$('#cal').checked){g.fillStyle='#ffffffee';g.fillRect(0,30,w,105);g.fillStyle='#222';g.fillText('Confirm calibration to measure',12,72)}
 }
 $('#scale').oninput=()=>{$('#cal').checked=false;draw()};$('#cal').onchange=draw;
 new ResizeObserver(()=>{$('#cal').checked=false;$('#scale').max=Math.max(10,(ruler.clientWidth-24)/5);draw()}).observe(ruler);draw();
}
