import {$,h,tool,controls,result,field,area,fields,number,select,button,bar,note,check,validate,val,num,download,newPdf,savePdf,loadLib} from './kit.js';
import {grid} from './melon-puzzles.js';
import {page,showPrint} from './melon-print.js';

const box=tool==='box-template-generator', calendar=tool==='photo-calendar-maker';
const symbols='123456789ABCDEFGHIJKLMN';
async function image(file,width,height,cover=false){
  check(file&&file.size<=20*1024*1024,'Choose an image up to 20 MiB.');
  const bmp=await createImageBitmap(file);
  try{
    const scale=cover?Math.max(width/bmp.width,height/bmp.height):Math.min(width/bmp.width,height/bmp.height);
    const canvas=document.createElement('canvas');
    canvas.width=cover?width:Math.max(1,Math.round(bmp.width*scale));
    canvas.height=cover?height:Math.max(1,Math.round(bmp.height*scale));
    const ctx=canvas.getContext('2d',{willReadFrequently:true});
    ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.drawImage(bmp,(canvas.width-bmp.width*scale)/2,(canvas.height-bmp.height*scale)/2,bmp.width*scale,bmp.height*scale);
    return {canvas,ctx};
  }finally{bmp.close();}
}
function makeBox(){
  const w=num('width'), d=num('depth'), t=num('height'), glue=9, tuck=val('kind')==='Tuck box', flap=Math.min(40,d), wing=Math.min(w,d)*.45;
  const span=glue+2*w+2*d, tall=2*(flap+(tuck?10:0))+t, top=(tall-t)/2, bottom=top+t;
  const paper=val('paper')==='A4'?[210,297]:[215.9,279.4];
  if(span>paper[0]-16&&span<=paper[1]-16&&tall<=paper[0]-16)paper.reverse();
  check(span<=paper[0]-16&&tall<=paper[1]-16,'The template cannot fit this paper at actual size. Reduce a dimension.');
  const cut=[],fold=[];
  const add=(lines,x,y,X,Y)=>lines.push([x,y,X,Y]);
  const tabs=(x,wide,depth,y,dir,hasTuck)=>{
    const end=y+dir*depth;
    add(fold,x,y,x+wide,y);
    add(cut,x,y,x,end);add(cut,x+wide,y,x+wide,end);
    if(hasTuck){
      const edge=end+dir*10;
      add(fold,x,end,x+wide,end);
      add(cut,x,end,x+3,edge);add(cut,x+3,edge,x+wide-3,edge);add(cut,x+wide-3,edge,x+wide,end);
    }else add(cut,x,end,x+wide,end);
  };
  let x=glue;
  [w,d,w,d].forEach((wide,i)=>{
    add(fold,x,top,x,bottom);
    tabs(x,wide,i%2?wing:flap,top,-1,tuck&&i===0);
    tabs(x,wide,i%2?wing:flap,bottom,1,tuck&&i===2);
    x+=wide;
  });
  add(cut,span,top,span,bottom);
  add(cut,glue,top,0,top+3);add(cut,0,top+3,0,bottom-3);add(cut,0,bottom-3,glue,bottom);
  const [pw,ph]=paper, ox=(pw-span)/2, oy=(ph-tall)/2;
  const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+pw+'mm" height="'+ph+'mm" viewBox="0 0 '+pw+' '+ph+'">'+
    [cut,fold].map((lines,i)=>'<g fill="none" stroke="#111" stroke-width=".25" '+(i?'stroke-dasharray="2 1"':'')+'>'+
      lines.map(([x,y,X,Y])=>'<path d="M '+(x+ox)+' '+(y+oy)+' L '+(X+ox)+' '+(Y+oy)+'"/>').join('')+'</g>').join('')+'</svg>';
  const blob=new Blob([svg],{type:'image/svg+xml'});
  const url=URL.createObjectURL(blob);
  const preview=h('img',{src:url,alt:'Box net with solid cut lines and dashed fold lines',style:'width:100%;max-height:400px;object-fit:contain'});
  preview.onload=preview.onerror=()=>URL.revokeObjectURL(url);
  result.replaceChildren(note('Solid lines are cuts. Dashed lines are folds. Print at 100% / Actual Size.'),preview,bar(
    button('Download PDF',async()=>{
      const pdf=await newPdf(),{rgb}=await loadLib('pdf-lib'),pt=72/25.4;
      const sheet=pdf.addPage([pw*pt,ph*pt]);
      [cut,fold].forEach((lines,i)=>lines.forEach(([x,y,X,Y])=>sheet.drawLine({
        start:{x:(ox+x)*pt,y:(ph-oy-y)*pt},end:{x:(ox+X)*pt,y:(ph-oy-Y)*pt},
        thickness:.65,color:rgb(.07,.07,.07),...(i?{dashArray:[5,3]}:{})
      })));
      await savePdf(pdf,'box-template');
    },true),button('Download SVG',()=>download(blob,'box-template.svg'))));
}
async function makeCalendar(revision){
  const [year,month]=val('month').split('-').map(Number), files=[...$('#photo').files], annual=$('#duration').value==='Full year';
  check(Number.isInteger(year)&&year>=1900&&year<=2200&&month>=1&&month<=12,'Choose a month between 1900 and 2200.');
  check(files.length<=(annual?12:1),'Choose at most one photo per month.');
  const events=new Map();
  for(const line of val('birthdays').split(/\r?\n/).map(x=>x.trim()).filter(Boolean)){
    const match=line.match(/^(\d\d)-(\d\d)\s+(.{1,60})$/),m=+match?.[1],d=+match?.[2];
    check(match&&m>=1&&m<=12&&d>=1&&d<=new Date(2000,m,0).getDate(),'Use MM-DD followed by an event name of up to 60 characters.');
    const key=m+'-'+d, list=events.get(key)||[];
    check(list.length<2,'Use up to two events per date.');events.set(key,[...list,match[3]]);
  }
  const pages=[];
  for(let i=0;i<(annual?12:1);i++){
    const m=annual?i+1:month, first=new Date(year,m-1,1), count=new Date(year,m,0).getDate();
    const offset=(first.getDay()+(val('week')==='Monday'?6:0))%7;
    const photo=files[i]?h('img',{class:'calendar-photo',alt:'Calendar photo',src:(await image(files[i],1000,500,true)).canvas.toDataURL('image/jpeg',.85)}):null;
    const days=val('week')==='Monday'?['Mon','Tue','Wed','Thu','Fri','Sat','Sun']:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
    const dates=Array.from({length:Math.ceil((count+offset)/7)},(_,r)=>h('tr',{},Array.from({length:7},(_,c)=>{
      const n=r*7+c-offset+1;
      return h('td',{},n>=1&&n<=count?h('div',{},h('strong',{},n),(events.get(m+'-'+n)||[]).map(t=>h('div',{},t))):'');
    })));
    pages.push(page(first.toLocaleDateString('en',{month:'long',year:'numeric'}),...(photo?[photo]:[]),
      h('table',{class:'calendar'},h('thead',{},h('tr',{},days.map(d=>h('th',{},d)))),h('tbody',{},dates))));
  }
  if(revision===inputVersion)showPrint('Photo calendar',pages);
}
function paletteFor(pixels,limit){
  let buckets=[pixels];
  while(buckets.length<limit){
    const ranges=buckets.map(bucket=>[0,1,2].map(c=>Math.max(...bucket.map(p=>p[c]))-Math.min(...bucket.map(p=>p[c]))));
    const scores=ranges.map(r=>Math.max(...r)), max=Math.max(...scores);
    if(!max)break;
    const i=scores.indexOf(max), channel=ranges[i].indexOf(max), bucket=buckets[i].sort((a,b)=>a[channel]-b[channel]), middle=Math.floor(bucket.length/2);
    buckets.splice(i,1,bucket.slice(0,middle),bucket.slice(middle));
  }
  return buckets.map(b=>[0,1,2].map(c=>Math.round(b.reduce((s,p)=>s+p[c],0)/b.length)));
}
async function makeStitch(revision){
  const size=num('stitches'), {canvas,ctx}=await image($('#photo').files[0],size,size);
  const source=ctx.getImageData(0,0,canvas.width,canvas.height).data;
  const pixels=Array.from({length:source.length/4},(_,i)=>Array.from(source.slice(i*4,i*4+3)));
  const palette=paletteFor(pixels,num('colors')), counts=palette.map(()=>0);
  const distance=(a,b)=>a.reduce((sum,c,i)=>sum+(c-b[i])**2,0);
  const chart=Array.from({length:canvas.height},(_,y)=>Array.from({length:canvas.width},(_,x)=>{
    const pixel=pixels[y*canvas.width+x];
    const distances=palette.map(c=>distance(c,pixel)), i=distances.indexOf(Math.min(...distances));
    counts[i]++;return i;
  }));
  const hex=c=>'#'+c.map(n=>n.toString(16).padStart(2,'0')).join('').toUpperCase();
  const key=h('ul',{},palette.map((c,i)=>counts[i]?h('li',{},
    h('span',{class:'sample',style:'background:'+hex(c),'aria-hidden':'true'}),' '+symbols[i]+' · '+hex(c)+' · '+counts[i]+' stitches'):null).filter(Boolean));
  if(revision===inputVersion)showPrint('Cross-stitch pattern',[page('Cross-stitch chart',h('p',{},canvas.width+' × '+canvas.height+' stitches'),
    grid(chart,i=>({text:symbols[i]}))),page('Colour key',h('p',{},'Match these colours visually. Thread-brand codes are not assigned.'),key)]);
}
if(box)controls.append(fields(number('width','Width (mm)',45,12,150),number('height','Height (mm)',65,12,170),number('depth','Depth (mm)',25,12,100)),
  fields(select('kind','Template',['Gift box','Tuck box']),select('paper','Paper',['A4','US Letter'])));
else{
  controls.append(field('photo',calendar?'Photos in month order (optional)':'Choose a photo','',{type:'file',accept:'image/*',multiple:calendar}));
  if(calendar)controls.append(fields(field('month','Month / year',new Date().toISOString().slice(0,7),{type:'month',required:true}),
    select('duration','Calendar length',['One month','Full year']),select('week','Week starts',['Sunday','Monday'])),area('birthdays','Birthdays and events · MM-DD name','',3));
  else controls.append(fields(number('stitches','Maximum stitches per side',30,10,45,1),number('colors','Maximum colours',8,2,20,1)));
}
let inputVersion=0;
controls.addEventListener('input',()=>{inputVersion++;result.replaceChildren();});
controls.append(button(box?'Make box template':calendar?'Make calendar':'Make pattern',()=>{
  validate();
  return box?makeBox():calendar?makeCalendar(inputVersion):makeStitch(inputVersion);
},true));

