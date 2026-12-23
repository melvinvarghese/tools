import { $,h,tool,controls,result,fields,field,area,number,select,toggle,bar,block,note,button,metrics,table,problem,check,validate,num,val,loadLib,newPdf,savePdf,addPage,canvas,fullscreen } from './kit.js';
import { openPdf,renderPdfPage } from './site.js';
import { pdfText } from './pdf-extra.js';

const plain=tool==='text-to-pdf',slide=tool==='pdf-presentation',count=tool==='pdf-word-counter',mix=tool==='pdf-interleave',margin=tool==='pdf-margin-editor',bates=tool==='pdf-bates-numbering';
const input=(id,title)=>field(id,title,'',{type:'file',accept:'.pdf,application/pdf'});
if(plain){
  controls.append(field('txt','Open a text file (optional)','',{type:'file',accept:'.txt,text/plain'}),area('text','Text','',9),number('size','Font size (pt)',12,8,32,1));
  $('#txt').onchange=async e=>{
    try{const f=e.target.files[0];if(f){check(f.size<500000,'Choose a text file below 500 KB.');$('#text').value=await f.text();}}catch(e){problem(e);}
  };
}else controls.append(input('pdf',mix?'Front pages':'Choose an unlocked PDF'));
if(mix)controls.append(input('backs','Back pages'),toggle('reverse','Reverse back pages first'),
  select('backRotation','Rotate back pages clockwise',['0','90','180','270']),
  field('omit','Skip original back page numbers','',{placeholder:'Example: 2, 5'}));
if(bates)controls.append(fields(field('prefix','Prefix','DOC-'),number('start','Start',1,0,1e10,1),number('digits','Minimum digits',6,1,16,1)));
if(margin)controls.append(fields(...['Top','Right','Bottom','Left'].map(side=>number(side.toLowerCase(),side+' (mm)',10,0,250))),note('The PDF is rendered to images. Text and forms will no longer be interactive.'));
if(!mix&&!plain&&!margin&&!count&&!slide){
  if(!bates)controls.append(fields(field('header','Header'),field('footer','Footer','Page {page} of {total}')));
  controls.append(fields(select('align','Alignment',bates?['Right','Centre','Left']:['Centre','Left','Right']),number('size','Type size (pt)',10,6,36,1)),note('Text is stamped over the page. Leave space at the edges. Use {page} and {total} in header or footer text.'));
}
let revision=0;
controls.oninput=()=>{revision++;problem();result.replaceChildren();};
async function presentation(doc){
  let page=1,seq=0;
  const status=h('strong'),view=block('stack'),stage=block('paper');
  stage.style.cssText='overflow:auto;background:var(--field);padding:12px';
  const prev=button('Previous',()=>show(page-1)),next=button('Next',()=>show(page+1));
  async function show(n){
    if(n<1||n>doc.numPages)return;
    const mine=++seq;page=n;
    prev.disabled=page===1;next.disabled=page===doc.numPages;
    status.textContent=page+' / '+doc.numPages;
    const p=await doc.getPage(n),v=p.getViewport({scale:1}),c=await renderPdfPage(p,Math.min(3,2400/Math.max(v.width,v.height)));
    if(mine!==seq)return;
    c.style.cssText='max-height:calc(100vh - 140px);max-width:100%;width:auto;height:auto';
    stage.replaceChildren(c);
  }
  view.tabIndex=0;view.style.cssText='background:var(--paper);overflow:auto;padding:8px';
  view.append(bar(prev,status,next,button('Full screen',()=>fullscreen(view))),stage);
  view.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();show(page+(e.key==='ArrowRight'?1:-1)).catch(problem);}};
  result.replaceChildren(view);await show(1);view.focus();
}
async function make(){
  result.replaceChildren();validate();const token=revision;
  const current=()=>check(revision===token,'Inputs changed. Run again with the new settings.');
  if(plain){
    const text=$('#text').value.replace(/\r\n?/g,'\n').replaceAll('\t','    '),size=num('size');
    check(text.trim() && text.length<=200000,'Enter 1 to 200,000 characters.');
    const doc=await newPdf(),type=await pdfText(doc);let y=0,page;
    for(const line of text.split('\n')){
      const parts=await type.wrap(line,size,499);
      for(const s of parts.length?parts:['']){
        current();
        if(y<48){page=doc.addPage([595.28,841.89]);y=794-size;}
        if(s)await type.draw(page,s,{x:48,y,size});
        y-=size*1.4;
      }
    }
    current();await savePdf(doc,'text');return;
  }
  const file=$('#pdf').files[0];check(file,'Choose a PDF.');
  if(count||margin||slide){
    const doc=await openPdf(file);current();
    if(slide)return presentation(doc);
    const rows=[],out=margin?await newPdf():null;
    for(let i=1;i<=doc.numPages;i++){
      current();
      const p=await doc.getPage(i);
      if(count){
        const text=(await p.getTextContent()).items.map(x=>x.str).join(' ').trim();
        const words=Intl.Segmenter?[...new Intl.Segmenter(undefined,{granularity:'word'}).segment(text)].filter(s=>s.isWordLike).length:(text.match(/\S+/g)||[]).length;
        rows.push([i,words,[...text].length]);
      }else{
        const v=p.getViewport({scale:1}),k=Math.min(2,3600/Math.max(v.width,v.height));
        const img=await renderPdfPage(p,k),[t,r,b,l]=['top','right','bottom','left'].map(id=>num(id)*72/25.4);
        const page=out.addPage([v.width+l+r,v.height+t+b]);
        page.drawImage(await out.embedPng(img.toDataURL()),{x:l,y:b,width:v.width,height:v.height});
      }
    }
    current();
    if(count){
      const total=i=>rows.reduce((sum,r)=>sum+r[i],0);
      result.append(metrics([['Words',total(1)],['Characters',total(2)],['Pages',rows.length]]),table(['Page','Words','Characters'],rows),note('Counts use the extracted text. Scans, line breaks and fragmented glyphs can affect the result.'));
    }else await savePdf(out,'margins');
    return;
  }
  const {PDFDocument,degrees}=await loadLib('pdf-lib'),src=await PDFDocument.load(await file.arrayBuffer());
  if(mix){
    const back=$('#backs').files[0];check(back,'Choose the second PDF.');
    const other=await PDFDocument.load(await back.arrayBuffer());
    const skip=val('omit').trim()?val('omit').split(',').map(s=>Number(s.trim())):[];
    check(skip.every(n=>Number.isInteger(n)&&n>=1&&n<=other.getPageCount()),'Enter valid back page numbers separated by commas.');
    const backs=other.getPageIndices();
    if($('#reverse').checked)backs.reverse();
    const rotation=Number(val('backRotation')), order=[];
    for(let i=0;i<Math.max(src.getPageCount(),backs.length);i++){
      if(i<src.getPageCount())order.push({side:'Front',index:i});
      if(i<backs.length&&!skip.includes(backs[i]+1))order.push({side:'Back',index:backs[i]});
    }
    current();
    const preview=block('stack');
    const picker=select('preview-page','Preview output page',order.map(({side,index},i)=>[String(i),(i+1)+' · '+side+' '+(index+1)]));
    let request=0;
    async function showScan(){
      const visiting=++request;
      const {side,index}=order[Number(picker.querySelector('select').value)];
      const incoming=await openPdf(side==='Front'?file:back);
      try{
        const page=await incoming.getPage(index+1), v=page.getViewport({scale:1});
        const image=await renderPdfPage(page,Math.min(1,480/Math.max(v.width,v.height)));
        const angle=side==='Back'?rotation:0;
        const rotated=canvas(angle%180?image.height:image.width,angle%180?image.width:image.height);
        const ctx=rotated.getContext('2d');
        ctx.translate(rotated.width/2,rotated.height/2);ctx.rotate(angle*Math.PI/180);
        ctx.drawImage(image,-image.width/2,-image.height/2);
        rotated.style.cssText='max-width:100%;height:auto';
        if(visiting===request&&token===revision)preview.replaceChildren(rotated);
      }finally{await incoming.destroy();}
    }
    result.replaceChildren(note(order.length+' output pages'),picker,button('Show selected scan',showScan),preview,
      table(['Output page','Scan','Original page','Rotation added'],order.map(({side,index},i)=>[i+1,side,index+1,(side==='Back'?rotation:0)+'°'])),
      button('Download interleaved PDF',async()=>{
        const output=await newPdf();
        const fronts=await output.copyPages(src,src.getPageIndices());
        const backCopies=await output.copyPages(other,other.getPageIndices());
        for(const {side,index} of order){
          const page=(side==='Front'?fronts:backCopies)[index];
          if(side==='Back'&&rotation)page.setRotation(degrees((page.getRotation().angle+rotation)%360));
          output.addPage(page);
        }
        current();await savePdf(output,'interleaved');
      },true));
    return;
  }
  const type=await pdfText(src),size=num('size'),pages=src.getPages();
  if(!bates)check(val('header')||val('footer'),'Enter a header or footer.');
  for(const [i,p] of pages.entries()){
    current();
    const {x,y,width:w,height:h}=p.getCropBox(),rotation=(p.getRotation().angle+360)%360;
    const W=rotation%180?h:w,H=rotation%180?w:h;
    const expand=s=>s.replaceAll('{page}',String(i+1)).replaceAll('{total}',String(pages.length));
    const top=bates?'':expand(val('header')),bottom=bates?val('prefix')+String(i+num('start')).padStart(num('digits'),'0'):expand(val('footer'));
    for(const [s,v] of [[top,H-size-14],[bottom,15]]){
      if(!s)continue;
      const len=await type.width(s,size);
      check(len+32<=W && H>size*2+32,'The stamp does not fit page '+(i+1)+'. Shorten it or reduce the type size.');
      const u={Left:16,Centre:(W-len)/2,Right:W-16-len}[val('align')];
      const [dx,dy]=({0:[u,v],90:[w-v,u],180:[w-u,h-v],270:[v,h-u]})[rotation];
      await type.draw(p,s,{x:x+dx,y:y+dy,size,angle:rotation});
    }
  }
  current();await savePdf(src,tool);
}
controls.append(bar(button(count?'Count words':slide?'Open presentation':mix?'Preview scan order':'Download PDF',make,true)));
