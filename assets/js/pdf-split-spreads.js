import {$,h,controls,result,field,select,toggle,button,note,val,check,loadLib,newPdf,savePdf} from './kit.js';
import {openPdf,renderPdfPage} from './site.js';

const directions=['Left then right','Top then bottom','Right then left','Bottom then top'];
controls.append(field('source','Choose an unlocked PDF','',{type:'file',accept:'.pdf,application/pdf'}),
  select('direction','Split direction',directions),toggle('cover','Keep the first page whole'));
let version=0;
controls.addEventListener('input',()=>{version++;result.replaceChildren();});
controls.append(button('Preview split',async()=>{
  const file=$('#source').files[0], token=version, direction=directions.indexOf(val('direction')), keep=$('#cover').checked;
  check(file&&file.size<=100*1024*1024,'Choose a PDF up to 100 MiB.');
  const {PDFDocument}=await loadLib('pdf-lib');
  const source=await PDFDocument.load(await file.arrayBuffer()), pages=source.getPages();
  check(pages.length&&pages.length<=300,'Choose a PDF with 1 to 300 pages.');
  const preview=await openPdf(file);
  try{
    const index=keep&&pages.length>1?2:1, p=await preview.getPage(index), viewport=p.getViewport({scale:1});
    const sample=await renderPdfPage(p,Math.min(1,540/Math.max(viewport.width,viewport.height)));
    if(token!==version)return;
    const vertical=direction%2, reverse=direction>=2;
    const slices=keep&&pages.length===1?[sample]:[0,1].map(i=>{
      const half=reverse?1-i:i, offset=Math.floor((vertical?sample.height:sample.width)/2);
      const cut=h('canvas',{width:vertical?sample.width:half?sample.width-offset:offset,height:vertical?half?sample.height-offset:offset:sample.height,style:'max-width:100%;height:auto'});
      cut.getContext('2d').drawImage(sample,vertical?0:half*offset,vertical?half*offset:0,cut.width,cut.height,0,0,cut.width,cut.height);
      return cut;
    });
    result.replaceChildren(note('Output: '+(pages.length*2-Number(keep))+' pages. Preview from source page '+index+'.'),
      h('div',{class:'fields'},slices.map((slice,i)=>h('figure',{style:'margin:0'},slice,h('figcaption',{},'Preview '+(i+1))))),
      button('Download split PDF',async()=>{
        const output=await newPdf();
        for(const [i,page] of pages.entries()){
          const {x,y,width:w,height:h}=page.getCropBox();
          const halves=[[x,y,w/2,h],[x,y+h/2,w,h/2],[x+w/2,y,w/2,h],[x,y,w,h/2]];
          const rotation=(page.getRotation().angle%360+360)%360;
          const side=(direction-rotation/90+4)%4, full=keep&&i===0;
          const copies=await output.copyPages(source,full?[i]:[i,i]);
          copies.forEach((copy,j)=>{
            if(!full){
              const bounds=halves[(side+2*j)%4];
              copy.setCropBox(...bounds);copy.setMediaBox(...bounds);
            }
            output.addPage(copy);
          });
        }
        if(token===version)await savePdf(output,'split-spreads');
      },true));
  }finally{await preview.destroy();}
},true));

