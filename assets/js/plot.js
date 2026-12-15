import {$,tool,controls,result,h,bar,button,note,fields,field,number,area,select,toggle,metrics,table,check,live,val,num,saveImage} from './kit.js';

import {rows,book} from './suite.js';
import {canvas} from './kit.js';
import {problem} from './workspace.js';
const pie=tool==='pie-chart-maker';
controls.append(field('title','Chart title','Monthly expenses',{maxlength:48}),area('values','Label, value and optional HEX colour','Rent,12000\nFood,6500,#cb7044\nTravel,3500,#517ca3\nOther,2000',6),
 fields(field('base','Palette base colour','#246253',{type:'color'}),...(pie?[]:[select('direction','Bars',['Horizontal','Vertical'])])));
const importFile=h('input',{type:'file',accept:'.csv,.xlsx'});
controls.append(h('label',{class:'field'},'Import CSV or Excel workbook (.csv, .xlsx)',importFile));
const update=live(()=>{
 const raw=val('values');check(raw,'Enter at least one row.');
 const palette=val('base').slice(1).match(/../g).map(v=>parseInt(v,16));
 const data=raw.split('\n').filter(x=>x.trim()).map((line,i)=>{
  const [name,value,colour,...other]=rows(line)[0].map(s=>s.trim());
  check(name&&name.length<=32&&value&&+value>=0&&+value<=1e12&&!other.length&&(!colour||/^#[0-9a-f]{6}$/i.test(colour)),'Check row '+(i+1)+'. Use up to 32 characters per label, a nonnegative value and optional #rrggbb.');
  const color=colour||(i===0?val('base'):'hsl('+((palette[0]+palette[1]*2+palette[2]*3+i*137.5)%360)+' 52% 43%)');
  return [name,+value,color];
 });
 const total=data.reduce((s,v)=>s+v[1],0),max=Math.max(...data.map(r=>r[1]));
 check(total>0&&data.length<=16,'Enter up to 16 rows with a positive total.');
 const c=canvas(1600,1000),g=c.getContext('2d');
 function label(v,x,y,w,align='left',size=24){
  g.textBaseline='middle';g.fillStyle='#173345';g.textAlign=align;g.font='bold '+size+'px Arial';g.fillText(v,x,y,w);
 }
 label(val('title'),64,65,1472,'left',42);
 const step=808/data.length;let angle=-Math.PI/2;
 data.forEach(([k,v,color],i)=>{
  const y=130+step*(i+.5);
  g.fillStyle=color;
  if(pie){
   const end=angle+Math.PI*2*v/total;
   g.beginPath();g.moveTo(430,535);g.arc(430,535,360,angle,end);g.fill();angle=end;
   g.fillRect(876,y-13,26,26);label(k,922,y,310);label(v+' · '+(100*v/total).toFixed(1)+'%',1530,y,270,'right');
  }else if(val('direction')==='Horizontal'){
   const w=1000*v/max,H=Math.min(95,step*.62);g.fillRect(350,y-H/2,w,H);
   label(k,325,y,290,'right');label(v,365+w,y,194);
  }else{
   const W=1480/data.length,x=60+W*(i+.5),H=630*v/max;
   g.fillRect(x-W*.33,810-H,W*.66,H);label(v,x,780-H,W*.92,'center');
   g.save();g.translate(x,840);g.rotate(Math.PI/4);label(k,0,0,Math.min(170,W*1.45),'left',21);g.restore();
  }
 });
 c.style.cssText='display:block;width:100%;height:auto';
 result.append(c,bar(button('Download PNG',()=>saveImage(c,tool),true)),table(['Label','Value','Share'],data.map(([k,v])=>[k,v,(100*v/total).toFixed(2)+'%'])));
});
importFile.addEventListener('change',async()=>{
 const f=importFile.files?.[0];if(!f)return;problem();
 try{
  const data=/\.csv$/i.test(f.name)?rows(await f.text()):await book(f,1);
  const mapped=data.map(r=>[String(r[0]??'').trim(),Number(String(r[1]??'').trim())]).filter(([label,value])=>label&&Number.isFinite(value));
  if(mapped.length>16)throw Error('Use a file with at most 16 chart rows.');
  if(!mapped.length)throw Error('The first two columns must contain a label and a numeric value.');
  $('#values').value=mapped.map(([label,value])=>`"${label.replaceAll('"','""')}",${value}`).join('\n');
  update();
 }catch(e){problem(e);}
});
