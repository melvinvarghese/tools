import { $, controls, result, tool, field, fields, number, val, num, check, button, bar, download, toggle, validate, problem } from './kit.js';
import { show } from './utility-output.js';

const pool=new Uint32Array(1024);
let at=pool.length;
function pick(n) {
  const limit=2**32-(2**32%n);
  for(;;){
    if(at===pool.length){crypto.getRandomValues(pool);at=0;}
    const value=pool[at++];
    if(value<limit)return value%n;
  }
}
const dates=tool==='random-date-generator';
if(dates){
  const year=new Date().getFullYear();
  controls.append(fields(field('start','First date',year+'-01-01',{type:'date',required:true,min:'0100-01-01',max:'9999-12-31'}),
    field('end','Last date',year+'-12-31',{type:'date',required:true,min:'0100-01-01',max:'9999-12-31'})),toggle('weekday','Weekdays only'),toggle('unique','No repeats',true));
}else{
  controls.append(number('length','Characters per password',20,12,128,1),toggle('symbols','Include symbols',true),toggle('similar','Exclude similar characters (I, l, 1, O, 0)',true));
}
function generate(){
  result.replaceChildren();
  validate();
  const count=num('count'), lines=[];
  if(dates){
    const start=Date.parse(val('start')),end=Date.parse(val('end')),day=86400000;
    check(end>=start,'The last date must be on or after the first.');
    const span=(end-start)/day+1;
    check(span<=366000,'Choose a range up to 366,000 days.');
    const days=[];
    for(let i=0;i<span;i++)if(!$('#weekday').checked||((start/day+i+3)%7+7)%7<5)days.push(start+i*day);
    const unique=$('#unique').checked;
    check(days.length>0&&(!unique||days.length>=count),'Choose a wider range or request fewer dates.');
    while(lines.length<count){
      const i=pick(days.length);
      lines.push(new Date(days[i]).toISOString().slice(0,10));
      if(unique){days[i]=days[days.length-1];days.pop();}
    }
  }else{
    const groups=['abcdefghijklmnopqrstuvwxyz','ABCDEFGHIJKLMNOPQRSTUVWXYZ','0123456789'];
    if($('#symbols').checked)groups.push('!@#$%&*+-=?_');
    const sets=groups.map(s=>$('#similar').checked?s.replace(/[Il1O0]/g,''):s);
    const alphabet=sets.join('');
    const unique=new Set();
    while(unique.size<count){
      const chars=Array.from({length:num('length')},()=>alphabet[pick(alphabet.length)]);
      if(sets.every(group=>chars.some(c=>group.includes(c)))) unique.add(chars.join(''));
    }
    lines.push(...unique);
  }
  const text=lines.join('\n');
  show(dates?'Selected dates':'Passwords',text);
  result.append(bar(button('Download TXT',()=>download(new Blob([text],{type:'text/plain'}),tool+'.txt')),button('Clear',()=>result.replaceChildren())));
}
controls.append(number('count','How many?',10,1,1000,1),button('Generate',generate,true));
controls.addEventListener('input',()=>{result.replaceChildren();problem();});
