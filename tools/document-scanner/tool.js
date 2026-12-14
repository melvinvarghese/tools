import { $, dropZone, debounce } from '../../assets/js/site.js';
import { check, problem, value, number, imageFile, canvas, action, saveImage, newPdf, addPage, savePdf } from '../../assets/js/workspace.js';

const editor=$('#corners'), ctx=editor.getContext('2d');
let original, points, selected=-1, output, token=0;
async function load([file]){
  if(!file) return;
  const mine=++token; $('#work').hidden=true; problem();
  try{
    const img=await imageFile(file);
    if(mine!==token) return;
    const s=Math.min(1,2400/Math.max(img.width,img.height));
    original=canvas(img.width*s,img.height*s);
    original.getContext('2d').drawImage(img,0,0,original.width,original.height);
    $('#work').hidden=false; reset();
  }catch(e){problem(e);}
}
dropZone($('#drop'),{accept:'image/*',label:'Choose a document photo',hint:'Or drop a photo here. It stays on your device.',onFiles:load});
$('#camera').onclick=()=>$('#capture').click();
$('#capture').onchange=e=>{load(e.target.files);e.target.value='';};
function reset(){
  const w=editor.width=original.width,h=editor.height=original.height;
  points=[[0,0],[w-1,0],[w-1,h-1],[0,h-1]];
  draw(); correct();
}
$('#reset').onclick=reset;
$('#rotate').onclick=()=>{
  const c=canvas(original.height,original.width), g=c.getContext('2d');
  g.translate(c.width,0); g.rotate(Math.PI/2); g.drawImage(original,0,0); original=c; reset();
};
function draw(){
  const r=Math.max(2,editor.width/Math.max(editor.clientWidth,1)*15);
  ctx.drawImage(original,0,0);ctx.beginPath();points.forEach(([x,y])=>ctx.lineTo(x,y));ctx.closePath();
  ctx.strokeStyle='#ffd400';ctx.lineWidth=r/4;ctx.stroke();
  for(const [x,y] of points){
    ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle='#ffd400';ctx.fill();
    ctx.strokeStyle='#1b1e23';ctx.lineWidth=r/6;ctx.stroke();
  }
}
const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
function at(e){
  const rect=editor.getBoundingClientRect();
  return [Math.max(0,Math.min(editor.width-1,(e.clientX-rect.left)*editor.width/rect.width)),
    Math.max(0,Math.min(editor.height-1,(e.clientY-rect.top)*editor.height/rect.height))];
}
editor.onpointerdown=e=>{
  if(!e.isPrimary) return;
  editor.setPointerCapture(e.pointerId);
  const d=points.map(p=>distance(p,at(e)));
  selected=d.indexOf(Math.min(...d)); $('#pdf').disabled=$('#jpg').disabled=true;
};
editor.onpointermove=e=>{if(selected>=0 && e.isPrimary){points[selected]=at(e);draw();}};
editor.onpointerup=editor.onpointercancel=e=>{if(e.isPrimary){selected=-1;correct();}};
function correct(){
  problem(); $('#pdf').disabled=$('#jpg').disabled=true; $('#result').replaceChildren();
  try{
    const [a,b,c,d]=points;
    for(let i=0;i<4;i++){
      const p=points[i],q=points[(i+1)%4],r=points[(i+2)%4];
      check((q[0]-p[0])*(r[1]-q[1])-(q[1]-p[1])*(r[0]-q[0])>1,'Keep the four corners in clockwise order without crossing edges.');
    }
    const w=Math.round(Math.max(distance(a,b),distance(d,c)))+1,h=Math.round(Math.max(distance(a,d),distance(b,c)))+1;
    check(w>=16 && h>=16,'Select a larger area.');
    // Map the unit square to the photographed quadrilateral with a projective transform.
    const dx=b[0]-c[0],dy=b[1]-c[1],ex=d[0]-c[0],ey=d[1]-c[1];
    const sx=a[0]-b[0]+c[0]-d[0],sy=a[1]-b[1]+c[1]-d[1],det=dx*ey-ex*dy;
    const g=(sx*ey-ex*sy)/det,k=(dx*sy-sx*dy)/det;
    const source=original.getContext('2d').getImageData(0,0,original.width,original.height).data;
    output=canvas(w,h);
    const out=output.getContext('2d'), image=out.createImageData(w,h), buf=image.data;
    const contrast=number('contrast')/100, brightness=number('brightness'),mode=value('mode');
    for(let y=0;y<h;y++) for(let x=0;x<w;x++){
      const u=x/(w-1),v=y/(h-1),den=1+g*u+k*v;
      const px=Math.round((a[0]*(1-u-v)+b[0]*(1+g)*u+d[0]*(1+k)*v)/den);
      const py=Math.round((a[1]*(1-u-v)+b[1]*(1+g)*u+d[1]*(1+k)*v)/den);
      const i=4*(py*original.width+px),j=4*(y*w+x);
      for(let l=0;l<3;l++) buf[j+l]=(source[i+l]-128)*contrast+128+brightness;
      if(mode!=='Colour'){
        const grey=.299*buf[j]+.587*buf[j+1]+.114*buf[j+2];
        buf[j]=buf[j+1]=buf[j+2]=mode==='Greyscale'?grey:grey>145?255:0;
      }
      buf[j+3]=255;
    }
    out.putImageData(image,0,0);$('#result').append(output);$('#jpg').disabled=$('#pdf').disabled=false;
  }catch(e){problem(e);}
}
const schedule=debounce(correct,100);
$('.fields').oninput=()=>{ $('#pdf').disabled=$('#jpg').disabled=true; schedule(); };
action('#jpg',()=>saveImage(output,'scan',true));
action('#pdf',async()=>{const doc=await newPdf();await addPage(doc,output);await savePdf(doc,'scan');});
