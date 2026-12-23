import { $, dropZone, download, loadLib, openPdf, renderPdfPage, canvasToBlob, fmtBytes, baseName } from './site.js';

const info=$('#info'), downloadButton=$('#dl'), compressButton=$('#compress'), level=$('#level'), target=$('#target');
const targetProfiles=[[1.8,.82],[1.5,.69],[1.2,.57],[.96,.47],[.76,.36],[.60,.28],[.46,.21],[.33,.16]];
let source=null, result=null, revision=0, running=false, pending=false;

function updateControls(){
  $('#target-options').hidden=level.value!=='target';
  target.disabled=level.value!=='target';
  result=null;
  downloadButton.disabled=true;
  compressButton.disabled=!source;
}
function changed(){
  revision++;
  pending=false;
  updateControls();
  if(source)info.textContent='Settings updated. Select Compress PDF to apply them.';
}
function requestCompression(){
  if(!source)return;
  revision++;
  result=null;
  downloadButton.disabled=true;
  pending=true;
  if(!running)void processQueue();
}
async function processQueue(){
  running=true;
  try{
    while(pending){
      pending=false;
      const file=source, token=revision, targetMode=level.value==='target', useOriginal=$('#keep-original').checked;
      const max=targetMode?Math.round(Number(target.value)*1000):0;
      let pdf;
      try{
        if(targetMode&&!target.reportValidity()){
          info.textContent='Enter a target from 1 to 100,000 KB.';continue;
        }
        info.textContent='Opening PDF…';
        pdf=await openPdf(file);
        if(token!==revision)continue;
        if(targetMode&&useOriginal&&file.size<=max){
          info.textContent='Original already fits: '+fmtBytes(file.size)+' ('+file.size.toLocaleString()+' bytes).';
          result={data:file, name:file.name};downloadButton.textContent='Download original PDF';downloadButton.disabled=false;
          continue;
        }
        const {PDFDocument}=await loadLib('pdf-lib');
        if(token!==revision)continue;
        if(targetMode&&pdf.numPages>100)throw Error('Target mode supports up to 100 pages. Try a preset or split the PDF first.');
        const profiles=targetMode?targetProfiles:[level.value.split(',').map(Number)];
        let best;
        for(const [index,[scale,quality]] of profiles.entries()){
          if(token!==revision)break;
          const out=await PDFDocument.create();
          for(let i=1;i<=pdf.numPages;i++){
            if(token!==revision)break;
            info.textContent=(targetMode?'Pass '+(index+1)+' of '+profiles.length+' · ':'')+'Compressing page '+i+' of '+pdf.numPages+'…';
            const page=await pdf.getPage(i);
            const {width,height}=page.getViewport({scale:1});
            const safeScale=Math.min(scale,Math.sqrt(4_000_000/(width*height)),4096/Math.max(width,height));
            const canvas=await renderPdfPage(page,safeScale);
            try{
              const image=await canvasToBlob(canvas,'image/jpeg',quality);
              if(!image)throw Error('Could not encode page '+i+'.');
              const jpg=await out.embedJpg(await image.arrayBuffer());
              out.addPage([width,height]).drawImage(jpg,{x:0,y:0,width,height});
            }finally{
              canvas.width=canvas.height=0;
              page.cleanup();
            }
          }
          if(token!==revision)break;
          const data=new Blob([await out.save()],{type:'application/pdf'});
          if(!best||data.size<best.size)best=data;
          if(targetMode&&data.size<=max)break;
        }
        if(token!==revision||!best)continue;
        const hit=targetMode&&best.size<=max;
        const reduced=best.size<file.size;
        const label=fmtBytes(best.size)+' ('+best.size.toLocaleString()+' bytes)';
        if(targetMode)info.textContent=hit?
          'Target met. Output: '+label+'. Original: '+fmtBytes(file.size)+'.':
          'Target not reached. Smallest attempted result: '+label+'. Original: '+fmtBytes(file.size)+'.';
        else info.textContent=reduced?
          fmtBytes(file.size)+' → '+fmtBytes(best.size)+', '+Math.round((1-best.size/file.size)*100)+'% smaller.':
          'The result ('+fmtBytes(best.size)+') is not smaller than the original ('+fmtBytes(file.size)+').';
        if(hit||reduced){
          result={data:best,name:baseName(file.name)+'-compressed.pdf'};
          downloadButton.textContent=targetMode&&!hit?'Download smallest attempt':'Download compressed PDF';
          downloadButton.disabled=false;
        }
      }catch(error){
        if(token===revision)info.textContent='Could not compress that PDF. '+error.message;
      }finally{
        if(pdf)await pdf.destroy().catch(()=>{});
      }
    }
  }finally{running=false;}
}
dropZone($('#drop'),{accept:'.pdf,application/pdf',label:'Choose a PDF',onFiles:([file])=>{
  source=file;$('#work').hidden=false;updateControls();requestCompression();
}});
level.onchange=changed;
target.oninput=changed;
$('#keep-original').onchange=changed;
for(const button of document.querySelectorAll('[data-target]')){
  button.onclick=()=>{target.value=button.dataset.target;changed();};
}
compressButton.onclick=requestCompression;
downloadButton.onclick=()=>{if(result)download(result.data,result.name);};
updateControls();

