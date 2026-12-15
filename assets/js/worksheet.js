import {$,tool,controls,result,h,bar,button,note,fields,field,number,area,select,toggle,metrics,table,check,live,val,num,saveImage} from './kit.js';
import {canvas,newPdf,addPage,savePdf} from './kit.js';
export const ink='#162f39',teal='#116759';
export const range=n=>Array.from({length:n},(_,i)=>i);
export const integer=(id,label,v,min,max)=>number(id,label,v,min,max,1);
export const colour=(v=teal)=>field('colour','Colour',v,{type:'color'});
export function lines(max){
 const list=val('data').split('\n').map(v=>v.trim()).filter(Boolean);
 check(list.length&&list.length<=max,'Use 1 to '+max+' nonempty rows.');
 return list;
}
// All drawing coordinates are millimetres. Each sheet is rendered on demand.
export function sheet(land=false){
 const w=land?297:210,H=land?210:297,c=canvas(w*8,H*8),g=c.getContext('2d');
 g.scale(8,8);g.textBaseline='middle';
 function box(x,y,w,h,fill='#ffffff',edge='#82969b'){
  if(fill){g.fillStyle=fill;g.fillRect(x,y,w,h)}
  if(edge){g.strokeStyle=edge;g.lineWidth=.25;g.strokeRect(x,y,w,h)}
 }
 function line(x,y,X,Y,color='#869ba2',size=.2){
  g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.strokeStyle=color;g.lineWidth=size;g.stroke();
 }
 function text(s,x,y,max,size=4,align='left',bold=false,color=ink){
  g.font=(bold?'bold ':'')+size*8+'px Arial, sans-serif';
  const width=g.measureText(String(s)).width/8;
  check(width<=max*size/2.35,'Shorten this text to fit: '+String(s).slice(0,45));
  g.save();g.scale(1/8,1/8);g.textAlign=align;g.fillStyle=color;
  g.fillText(String(s),x*8,y*8,max*8);g.restore();
 }
 function head(title,sub=''){
  box(12,12,2,14,teal,null);text(title,18,17,w-30,7,'left',true);
  text(sub,18,24,w-30,3.4,'left',false,teal);
 }
 function cell(v,x,y,W,height,header=false,size=3.5){
  box(x,y,W,height,header?'#e1efec':'white');text(v,x+W/2,y+height/2,W-2,size,'center',header);
 }
 return {c,g,w,H,text,box,line,head,cell};
}
export function preview(count,render){
 let i=0;
 const host=h('div'),position=note(''),prev=button('Previous',()=>show(i-1)),next=button('Next',()=>show(i+1));
 let current;
 function show(n){
  const s=render(n);i=n;current=s;s.c.style.cssText='width:100%;max-width:620px;height:auto;display:block;margin:auto;border:1px solid #cdd6da';
  host.replaceChildren(s.c);position.textContent='A4 · '+(i+1)+' / '+count+' · Print at actual size';
  prev.disabled=!i;next.disabled=i===count-1;
 }
 show(0);
 result.append(bar(...(count>1?[prev,next]:[]),position,button('Download PDF',async()=>{
  controls.inert=true;
  try{
   const doc=await newPdf();
   for(let p=0;p<count;p++){
    const {c,w,H}=p===i?current:render(p);
    await addPage(doc,c,w*72/25.4,H*72/25.4);
   }
   await savePdf(doc,tool);
  }finally{controls.inert=false}
 },true)),host);
}
