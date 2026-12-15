import {$,tool,controls,result,h,bar,button,note,fields,field,number,area,select,toggle,metrics,table,check,live,val,num,saveImage} from './kit.js';
import {sheet,preview,integer,colour,lines,range,ink,teal} from './worksheet.js';

const data=(title,value)=>area('data',title,value,6);
const heading=v=>field('title','Title',v);
const left=()=>sheet();
if(tool==='multiplication-table-generator'){
 controls.append(fields(integer('base','Table of',7,0,99999),integer('first','Start at',1,0,999),integer('last','Through',12,1,1000)),toggle('hide','Practice mode · hide answers'));
 live(()=>{
  const start=num('first'),len=num('last')-start+1,n=num('base'),blank=$('#hide').checked;
  check(len>0&&len<=200,'Choose an increasing range of up to 200 entries.');
  preview(Math.ceil(len/20),p=>{
   const s=left();s.head(n+' times table',blank?'Fill in each product':'Multiplication facts');
   for(const i of range(Math.min(20,len-p*20))){
    const k=start+i+p*20,y=38+i*12;
    s.box(18,y,174,12,i%2?'white':'#eff6f5',null);
    s.text(n+' × '+k+'  =',100,y+6,74,5,'right',true);
    if(blank)s.line(108,y+9,166,y+9);else s.text(n*k,110,y+6,72,5,'left',true,teal);
   }
   return s;
  });
 });
}
if(tool==='graph-paper-generator'||tool==='lined-paper-generator'){
 const graph=tool.startsWith('graph');
 controls.append(fields(graph?integer('major','Bold every N squares',5,1,20):select('style','Style',['Ruled','Dotted','Double lines']),integer('gap','Spacing (mm)',graph?5:9,2,25),colour('#447499'),...graph?[]:[integer('margin','Margin (mm)',22,0,60)]));
 live(()=>preview(1,()=>{
  const s=left(),d=num('gap'),col=val('colour'),w=Math.floor(190/d),hgt=Math.floor(277/d),x=(210-w*d)/2,y=(297-hgt*d)/2;
  const thick=i=>graph ? (i%num('major')===0 ? .35 : .16) : .28;
  if(graph)for(const i of range(w+1))s.line(x+i*d,y,x+i*d,297-y,col,thick(i));
  for(const j of range(hgt+1)){
   const Y=y+j*d;
   if(!graph&&val('style')==='Dotted'){
    for(const i of range(w+1))s.box(x+i*d-.45,Y-.45,.9,.9,col,null);
   }else{
    s.line(x,Y,210-x,Y,col,thick(j));
    if(!graph&&val('style')==='Double lines'&&j<hgt)s.line(x,Y+d*.38,210-x,Y+d*.38,col,.13);
   }
  }
  if(!graph&&num('margin'))s.line(num('margin'),y,num('margin'),297-y,'#c76767');
  return s;
 }));
}
if(tool==='omr-sheet-generator'){
 controls.append(heading('OMR practice sheet'),fields(select('count','Questions',[25,50,100,200]),select('choices','Choices',[4,5,3,2])),note('For practice only. Use the official answer sheet at the exam.'));
 live(()=>preview(Math.ceil(num('count')/100),p=>{
  const s=left(),cols=Math.min(4,num('count')/25);
  s.head(val('title'),'Practice only   /   Sheet '+(p+1));s.text('Name ____________________________    Roll number __________________    Date ______________',12,36,184);
  for(const j of range(cols)){
   const x=105-cols*23+j*46;
   for(const i of range(25)){
    const y=51+i*9.3;
    if(i%2===0)s.box(x,y-4,45,8,'#f0f5f6',null);
    s.text(100*p+25*j+i+1,x+8,y,7,3.5,'right',true);
    for(const k of range(num('choices'))){
     const X=x+13+k*6.9;
     s.g.beginPath();s.g.arc(X,y,2.65,0,Math.PI*2);s.g.strokeStyle=ink;s.g.lineWidth=.24;s.g.stroke();
     s.text('ABCDE'[k],X,y,4,2.7,'center');
    }
   }
  }
  return s;
 }));
}
if(tool==='school-timetable-maker'){
 controls.append(heading('Weekly timetable'),field('days','Days, separated by commas','Mon,Tue,Wed,Thu,Fri'),data('Time, then one subject per day or a shared label','09:00,English,Maths,Hindi,Science,Art\n10:00,Maths,Art,Science,English,Hindi\n11:00,Break\n11:15,Science,English,Art,Hindi,Maths'));
 live(()=>preview(1,()=>{
  const days=val('days').split(',').map(d=>d.trim()),r=lines(14),s=sheet(true);check(days.length<=7&&days.every(Boolean),'Enter one to seven day names.');
  s.head(val('title'),'Weekly schedule');const w=240/days.length,h=Math.min(27,160/(r.length+1));
  ['Time',...days].forEach((v,i)=>s.cell(v,i?45+(i-1)*w:12,34,i?w:33,h,true));
  r.forEach((v,i)=>{
   const [t,...items]=v.split(','),y=34+(i+1)*h;
   check(items.length===1||items.length===days.length,'Check the subject count at '+t);
   s.cell(t,12,y,33,h,true);
   items.forEach((a,j)=>s.cell(a,45+j*w,y,items.length===1?240:w,h));
  });return s;
 }));
}
if(tool==='flashcard-maker'){
 controls.append(data('Question and answer separated by |','Capital of Kerala | Thiruvananthapuram\n9 × 8 | 72\nWater | H₂O'));
 live(()=>{
  const cards=lines(80).map(v=>v.split('|').map(a=>a.trim()));
  check(cards.every(r=>r.length===2&&r.every(Boolean)),'Use Question | Answer on every line.');
  preview(Math.ceil(cards.length/8),p=>{
   const s=left();s.head('Flashcards','Cut across each row and fold along the centre line.');
   cards.slice(p*8,p*8+8).forEach(([a,b],i)=>{
    s.cell(a,12,34+i*31,93,31,false,4);s.cell(b,105,34+i*31,93,31,true,4);
   });return s;
  });
 });
}
if(tool==='handwriting-practice-sheet'){
 controls.append(field('sample','Letters or words','Hello',{maxlength:50,required:true}),integer('size','Letter size (mm)',14,8,24),toggle('dots','Dotted tracing',true));
 live(()=>preview(1,()=>{
  const s=left(),z=num('size'),g=s.g;s.head('Handwriting practice','Trace each sample and repeat it on the next line.');
  check(val('sample'),'Enter a sample.');
  g.font=z*8+'px Arial';check(g.measureText(val('sample')).width<=180*8,'Shorten the text or reduce the letter size.');
  for(let y=36;y+z*3<286;y+=z*3.4){
   s.text(val('sample'),15,y+z*.6,180,z,'left',false,$('#dots').checked?'#565f67':'#bec5ca');
   if($('#dots').checked){
    g.save();g.strokeStyle='#ffffff';g.lineWidth=.48;g.beginPath();
    for(let x=14;x<198;x+=1){g.moveTo(x,y-3);g.lineTo(x,y+z*1.35)}
    for(let a=y-3;a<y+z*1.35;a+=1){g.moveTo(14,a);g.lineTo(198,a)}
    g.stroke();g.restore();
   }
   for(const dy of [1.23,2.9])s.line(12,y+z*dy,198,y+z*dy);
  }
  return s;
 }));
}
