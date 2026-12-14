import { $, h, controls, fields, bar, block, button, field, number, num, validate, fullscreen } from './kit.js';
const score=[0,0],history=[];
let remaining=600000,end=0,interval;
const clock=h('strong',{class:'score'});
function display(){
  const t=Math.max(0,Math.ceil((end?end-performance.now():remaining)/1000));
  clock.textContent=String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0');
  if(!t && end)pause();
}
function pause(){
  if(end)remaining=Math.max(0,end-performance.now());
  end=0;clearInterval(interval);start.textContent='Start';display();
}
const start=button('Start',()=>{
  if(end) return pause();
  if(!remaining)return;
  end=performance.now()+remaining;interval=setInterval(display,100);start.textContent='Pause';display();
},true);
const draw=()=>score.forEach((v,i)=>$('#score'+i).textContent=v);
const teams=score.map((_,i)=>block('paper',field('team'+i,'Team '+(i+1),i?'Away':'Home'),h('div',{class:'score',id:'score'+i},0),
  bar(...[-1,1,2,3].map(n=>button(n>0?'+'+n:'−1',()=>{
    if(score[i]+n<0)return;
    history.push([...score]);score[i]+=n;draw();
  },n===1)))));
controls.append(block('cols',teams),bar(button('Undo',()=>{if(history.length){score.splice(0,2,...history.pop());draw();}}),
  button('Reset scores',()=>{history.push([...score]);score.fill(0);draw();}),button('Full screen',()=>fullscreen($('#workspace')))),
  clock,bar(number('minutes','Minutes',10,1,240,1),button('Set clock',()=>{validate();pause();remaining=num('minutes')*60000;display();}),start));
display();
