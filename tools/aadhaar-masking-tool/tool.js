import { $, dropZone, openPdf, renderPdfPage, busy } from '../../assets/js/site.js';
import { check, imageFile, problem, canvas, newPdf, addPage, savePdf, saveImage } from '../../assets/js/workspace.js';

const surface=$('#surface'), ctx=surface.getContext('2d');
let doc, image, page=1, total=1, source, boxes=[], start, run=0, pending=false;
const visited=new Set();
function update(){
  $('#prev').disabled=pending || page===1; $('#next').disabled=pending || page===total;
  $('#undo').disabled=pending || !boxes.some(b=>b.page===page);
  $('#page').textContent='Page '+page+' of '+total;
  $('#count').textContent=boxes.length+' masks · '+visited.size+' of '+total+' pages viewed';
  $('#confirm').disabled=pending || !boxes.length || visited.size<total;
  $('#save').disabled=$('#confirm').disabled || !$('#confirm').checked;
}
function paint(extra){
  ctx.drawImage(source,0,0);
  ctx.fillStyle='#000';
  for(const b of boxes.concat(extra || [])) if(b.page===page) ctx.fillRect(b.x,b.y,b.w,b.h);
}
async function raster(index){
  if(image) return image;
  const p=await doc.getPage(index), {width,height}=p.getViewport({scale:1});
  return renderPdfPage(p,Math.min(3,3600/Math.max(width,height)));
}
async function show(n){
  const token=++run; pending=true; start=null; update(); problem();
  try {
    const next=await raster(n);
    if(token!==run) return;
    source=next; page=n;
    surface.width=source.width; surface.height=source.height;
    paint(); visited.add(n); $('#editor').hidden=false; $('#stage').scrollTop=0;
  } catch(e){if(token===run) problem(e);}
  finally{if(token===run){pending=false;update();}}
}
dropZone($('#drop'),{accept:'image/jpeg,image/png,image/webp,application/pdf,.pdf',label:'Choose a JPG, PNG, WebP or unlocked PDF',async onFiles([file]){
  if(pending && !$('#editor').hidden) return;
  const token=++run; $('#editor').hidden=true; $('#confirm').checked=false;
  visited.clear(); boxes=[]; doc=image=null; problem();
  try{
    if(file.type==='application/pdf'||/\.pdf$/i.test(file.name)) {
      const pdf=await openPdf(file);
      if(token!==run) return;
      check(pdf.numPages<=25,'Use a PDF with at most 25 pages.');
      doc=pdf; total=pdf.numPages;
    } else {
      const img=await imageFile(file);
      if(token!==run) return;
      const s=Math.min(1,4000/Math.max(img.width,img.height));
      image=canvas(img.width*s,img.height*s); image.getContext('2d').drawImage(img,0,0,image.width,image.height); total=1;
    }
    $('#save').textContent=doc?'Save masked PDF':'Save masked PNG';
    await show(1);
  } catch(e){if(token===run){pending=false;problem(e);}}
}});
$('#prev').onclick=()=>show(page-1); $('#next').onclick=()=>show(page+1);
$('#confirm').onchange=update;
function point(e){
  const r=surface.getBoundingClientRect();
  return [Math.max(0,Math.min(surface.width,Math.round((e.clientX-r.left)*surface.width/r.width))),
    Math.max(0,Math.min(surface.height,Math.round((e.clientY-r.top)*surface.height/r.height)))];
}
function box(e){
  const [x,y]=point(e);
  return {page,x:Math.min(start[0],x),y:Math.min(start[1],y),w:Math.abs(x-start[0]),h:Math.abs(y-start[1])};
}
surface.onpointerdown=e=>{
  if(pending || e.button || !e.isPrimary) return;
  surface.setPointerCapture(e.pointerId); start=point(e); $('#confirm').checked=false; update();
};
surface.onpointermove=e=>{if(start && e.isPrimary) paint(box(e));};
surface.onpointerup=e=>{
  if(!start || !e.isPrimary) return;
  const b=box(e); start=null;
  if(b.w>2 && b.h>2) boxes.push(b);
  paint(); update();
};
surface.onpointercancel=()=>{start=null;paint();};
$('#undo').onclick=()=>{
  boxes.splice(boxes.findLastIndex(b=>b.page===page),1);
  $('#confirm').checked=false; paint(); update();
};
$('#save').onclick=async()=>{
  pending=true; busy($('#save'),true); update(); problem();
  try {
    if(!doc) return await saveImage(surface,'masked-copy');
    const out=await newPdf();
    for(let i=1;i<=total;i++){
      const c=await raster(i), g=c.getContext('2d');
      g.fillStyle='#000';
      for(const b of boxes) if(b.page===i) g.fillRect(b.x,b.y,b.w,b.h);
      const {width,height}=(await doc.getPage(i)).getViewport({scale:1});
      await addPage(out,c,width,height);
    }
    await savePdf(out,'masked-copy');
  } catch(e){problem(e);}
  finally{pending=false;busy($('#save'),false);update();}
};
