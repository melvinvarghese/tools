import { $, controls, result, tool, fields, field, number, live, val, num, check, note, date, toggle, select, button, validate, problem } from './kit.js';
import { show } from './utility-output.js';

const calendar=(id,name,v)=>field(id,name,v,{type:'date',required:true,min:'1000-01-01',max:'9999-12-31'});
const whole=(id,label,v,max)=>number(id,label,v,0,max,1);
function yearsBefore(iso,n){
  const d=new Date(iso);
  const day=d.getUTCDate();
  d.setUTCDate(1);
  d.setUTCFullYear(d.getUTCFullYear()-n);
  const last=new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+1,0)).getUTCDate();
  d.setUTCDate(Math.min(last,day));
  return d.toISOString().slice(0,10);
}
if(tool==='exam-age-eligibility'){
  controls.append(fields(calendar('dob','Date of birth','2003-05-20'),calendar('cut','Cutoff date',date())),fields(whole('min','Minimum age (inclusive)',18,150),whole('max','Maximum age (inclusive)',30,150)));
  live(()=>{
    const birth=val('dob'),cut=val('cut');
    check(birth<=cut,'The cutoff must be on or after birth.');
    check(num('min')<=num('max'),'Minimum age exceeds maximum age.');
    const age=Number(cut.slice(0,4))-Number(birth.slice(0,4))-Number(cut.slice(5)<birth.slice(5));
    show('Completed years',age);
    show('Age range check',age<num('min')?'Below minimum':age>num('max')?'Above maximum':'Within the entered age range');
    result.append(note('Both limits are inclusive. February 29 birthdays advance on March 1 in non-leap years. Check the exam notice for other rules.'));
  });
}
if(tool==='birth-date-from-age'){
  controls.append(fields(whole('age','Completed years',25,150),calendar('asof','Age on date',date())));
  live(()=>{
    const ref=val('asof'),age=num('age');
    const first=new Date(yearsBefore(ref,age+1));
    first.setUTCDate(first.getUTCDate()+1);
    show('Earliest possible birthday',first.toISOString().slice(0,10));
    show('Latest possible birthday',yearsBefore(ref,age));
    result.append(note('Both endpoints count. A February 29 birthday advances on March 1 in a non-leap year.'));
  });
}
function randomBelow(n){
  const word=new Uint32Array(1),limit=2**32-(2**32%n);
  do{crypto.getRandomValues(word);}while(word[0]>=limit);
  return word[0]%n;
}
if(tool==='random-pin-generator'||tool==='random-time-generator'){
  const pins=tool==='random-pin-generator';
  if(pins)controls.append(fields(select('digits','PIN length',['4','6','8','10','12']),toggle('zero','Allow leading zero',true)));
  else controls.append(fields(field('from','First time','09:00',{type:'time',required:true}),field('to','Last time','17:00',{type:'time',required:true}),number('step','Interval in minutes',15,1,1440,1)));
  controls.append(number('count','Quantity',5,1,500,1),button('Generate',()=>{
    validate();result.replaceChildren();
    const list=new Set(),count=num('count');
    if(pins){
      while(list.size<count){
        let pin=$('#zero').checked?'':String(1+randomBelow(9));
        while(pin.length<num('digits'))pin+=randomBelow(10);
        list.add(pin);
      }
    }else{
      const mins=id=>$('#'+id).valueAsNumber/60000;
      const start=mins('from'),span=(mins('to')-start+1440)%1440;
      const choices=Math.floor(span/num('step'))+1;
      check(count<=choices,'Only '+choices+' distinct times fit. Reduce the quantity or interval.');
      while(list.size<count){
        const m=(start+randomBelow(choices)*num('step'))%1440;
        list.add(String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0'));
      }
    }
    show(pins?'Generated PINs':'Selected times',[...list].join('\n'));
  },true),button('Clear',()=>{result.replaceChildren();problem();}));
  controls.oninput=()=>{result.replaceChildren();problem();};
}
