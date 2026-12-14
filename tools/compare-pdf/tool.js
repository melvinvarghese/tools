import { $, openPdf, renderPdfPage } from '../../assets/js/site.js';
import { action, number, problem, canvas, saveImage } from '../../assets/js/workspace.js';
let docs=[], page=1, token=0, pixels, output;
async function load(){
  const mine=++token;
  const files=[$('#original').files[0],$('#revised').files[0]];
  $('#work').hidden=true; output=null; problem();
  if(!files.every(Boolean)) return;
  try{
    const result=await Promise.all(files.map(openPdf));
    if(mine!==token) return;
    docs=result; await show(1);
  }catch(e){if(mine===token) problem(e);}
}
$('#original').onchange=$('#revised').onchange=load;
async function show(n){
  const mine=++token;
  const total=Math.max(...docs.map(d=>d.numPages));
  $('#prev').disabled=$('#next').disabled=$('#save').disabled=true;problem();
  try{
    const pages=await Promise.all(docs.map(d=>n<=d.numPages ? d.getPage(n) : null));
    const sizes=pages.filter(Boolean).map(p=>p.getViewport({scale:1}));
    const w=Math.max(...sizes.map(s=>s.width)),height=Math.max(...sizes.map(s=>s.height)),scale=1500/Math.max(w,height);
    const views=await Promise.all(pages.map(p=>p && renderPdfPage(p,scale)));
    if(mine!==token) return;
    page=n;
    output=canvas(Math.ceil(w*scale),Math.ceil(height*scale));
    pixels=views.map((c,i)=>{
      const base=canvas(output.width,output.height),g=base.getContext('2d');
      if(c) g.drawImage(c,0,0);
      $(i?'#right':'#left').replaceChildren(c||'Page missing');
      return g.getImageData(0,0,base.width,base.height).data;
    });
    $('#info').textContent='Page '+n+' of '+total+' · '+docs[0].numPages+' vs '+docs[1].numPages+' pages';
    $('#work').hidden=false; $('#diff').replaceChildren(output); compare();
  } catch(e){if(mine===token)problem(e);}
  finally{if(mine===token){$('#prev').disabled=page===1;$('#next').disabled=page>=total;$('#save').disabled=!output;}}
}
function compare(){
  const [a,b]=pixels, g=output.getContext('2d'), image=g.createImageData(output.width,output.height), dest=image.data;
  const limit=number('threshold'),missing=docs.some(d=>page>d.numPages);
  let hits=0;
  for(let i=0;i<a.length;i+=4){
    if(missing||Math.max(Math.abs(a[i]-b[i]),Math.abs(a[i+1]-b[i+1]),Math.abs(a[i+2]-b[i+2]))>=limit){
      dest[i]=225;dest[i+1]=35;dest[i+2]=66;hits++;
    } else dest[i]=dest[i+1]=dest[i+2]=140+(b[i]+b[i+1]+b[i+2])*.15;
    dest[i+3]=255;
  }
  g.putImageData(image,0,0);
  $('#level').textContent=limit;
  $('#percent').textContent=missing?'Page missing in one file':hits?hits.toLocaleString()+' changed pixels in red':'No visible differences at this threshold';
}
$('#threshold').oninput=compare;
$('#prev').onclick=()=>show(page-1);$('#next').onclick=()=>show(page+1);
action('#save',()=>saveImage(output,'comparison-page-'+page));
