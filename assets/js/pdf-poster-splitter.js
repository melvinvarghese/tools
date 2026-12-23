import {$,h,controls,result,file,fields,number,select,toggle,button,bar,note,check,validate,loadLib,savePdf} from './kit.js';
import {openPdf,renderPdfPage} from './site.js';

const pt=72/25.4, maxTiles=100;
const paperSizes={A4:[210,297],'US Letter':[215.9,279.4],A3:[297,420]};
let source,revision=0;
controls.append(file('source','Choose a PDF poster','.pdf,application/pdf',f=>{
  source=null;result.replaceChildren();revision++;
  check(f.size<=100*1024**2,'Choose a PDF up to 100 MiB.');
  source=f;
}),
fields(number('page','Source page number',1,1,10000,1),number('scale','Poster scale (%)',100,10,1000,1),
  select('paper','Paper size',Object.keys(paperSizes)),select('orientation','Orientation',['Portrait','Landscape'])),
fields(number('margin','Printer margin (mm)',8,0,35,.5),number('overlap','Tile overlap (mm)',10,0,40,.5)),
toggle('marks','Add alignment marks and tile numbers',true),
note('Print the resulting PDF at Actual Size or 100%. Use a margin your printer can print within. PDF page artwork remains vector where possible.'));

function buildLayout(width,height,options){
  const [paperW,paperH]=options.paper.map(n=>n*pt), margin=options.margin*pt, overlap=options.overlap*pt;
  const contentW=paperW-2*margin,contentH=paperH-2*margin,stepX=contentW-overlap,stepY=contentH-overlap;
  check(stepX>0&&stepY>0,'Overlap must be smaller than the printable width and height.');
  if(options.marks)check(options.margin>=5,'Use at least a 5 mm margin for alignment marks and tile numbers.');
  const scale=options.scale/100, w=width*scale,h=height*scale;
  const cols=Math.max(1,1+Math.ceil((w-contentW-1e-6)/stepX)),rows=Math.max(1,1+Math.ceil((h-contentH-1e-6)/stepY));
  check(cols*rows<=maxTiles,'That layout requires '+cols*rows+' sheets. Reduce the scale or use larger paper.');
  return {paperW,paperH,margin,overlap,contentW,contentH,stepX,stepY,scale,w,h,cols,rows,marks:options.marks};
}

function printMarks(page,layout,row,col,lib,font){
  const {margin,paperH,contentW,contentH,overlap,rows,cols}=layout, ink=lib.rgb(.25,.25,.25);
  const left=margin,right=margin+contentW,top=paperH-margin,bottom=top-contentH;
  const tick=3*pt, gap=pt/2;
  function line(x,y,X,Y){
    page.drawLine({start:{x,y},end:{x:X,y:Y},color:ink,thickness:.45});
  }
  // Boundary marks sit in the margins, leaving artwork untouched.
  for(const x of [left,right]){
    line(x,bottom-gap,x,bottom-tick);line(x,top+gap,x,top+tick);
  }
  for(const y of [top,bottom]){
    line(left-gap,y,left-tick,y);line(right+gap,y,right+tick,y);
  }
  if(overlap>0&&col>0){
    line(left+overlap,top+gap,left+overlap,top+tick);
    line(left+overlap,bottom-gap,left+overlap,bottom-tick);
  }
  if(overlap>0&&row>0){
    line(left-gap,top-overlap,left-tick,top-overlap);
    line(right+gap,top-overlap,right+tick,top-overlap);
  }
  page.drawText('Row '+(row+1)+' of '+rows+' | Column '+(col+1)+' of '+cols,{x:left,y:3,size:7,font,color:ink});
}
async function exportPoster(p,box,rotation,layout,lib,token){
  const out=await lib.PDFDocument.create();
  const hasContent=Boolean(p.node.Contents());
  // pdf-lib can embed a page copied from another document. Normalize its crop origin before rotation.
  const embedded=hasContent?await out.embedPage(p,{left:box.x,bottom:box.y,right:box.x+box.width,top:box.y+box.height}):null;
  const font=layout.marks?await out.embedFont(lib.StandardFonts.Helvetica):null;
  const dimensions=[box.width*layout.scale,box.height*layout.scale];
  const offset={0:[0,0],90:[0,dimensions[0]],180:dimensions,270:[dimensions[1],0]}[rotation];
  const {paperW,paperH,margin,contentW,contentH,stepX,stepY,cols,rows}=layout;
  for(let row=0;row<rows;row++)for(let col=0;col<cols;col++){
    if(token!==revision)return;
    const sheet=out.addPage([paperW,paperH]);
    if(embedded){
      sheet.pushOperators(lib.pushGraphicsState(),lib.rectangle(margin,margin,contentW,contentH),lib.clip(),lib.endPath());
      sheet.drawPage(embedded,{x:margin-col*stepX+offset[0],y:paperH-margin-layout.h+row*stepY+offset[1],
        xScale:layout.scale,yScale:layout.scale,rotate:lib.degrees(-rotation)});
      sheet.pushOperators(lib.popGraphicsState());
    }
    if(layout.marks)printMarks(sheet,layout,row,col,lib,font);
  }
  if(token===revision)await savePdf(out,'tiled-poster');
}
controls.oninput=()=>{revision++;result.replaceChildren();};
controls.append(button('Preview poster tiles',async()=>{
  validate();check(source,'Choose a PDF poster first.');
  const token=++revision,input=source,pageNo=Number($('#page').value);
  const paper=[...paperSizes[$('#paper').value]];
  if($('#orientation').value==='Landscape')paper.reverse();
  const options={paper,scale:Number($('#scale').value),margin:Number($('#margin').value),overlap:Number($('#overlap').value),marks:$('#marks').checked};
  result.replaceChildren(note('Preparing the poster preview…'));
  let preview;
  try{
    const lib=await loadLib('pdf-lib'), src=await lib.PDFDocument.load(await input.arrayBuffer());
    check(pageNo<=src.getPageCount(),'Choose a page from 1 to '+src.getPageCount()+'.');
    const p=src.getPage(pageNo-1), crop=p.getCropBox(), media=p.getMediaBox();
    const x=Math.max(crop.x,media.x),y=Math.max(crop.y,media.y);
    const box={x,y,width:Math.min(crop.x+crop.width,media.x+media.width)-x,height:Math.min(crop.y+crop.height,media.y+media.height)-y};
    const rotation=(p.getRotation().angle%360+360)%360;
    check(box.width>0&&box.height>0&&rotation%90===0,'The selected page has unsupported bounds or rotation.');
    const [w,hgt]=rotation%180?[box.height,box.width]:[box.width,box.height];
    const layout=buildLayout(w,hgt,options);
    if(token!==revision)return;
    preview=await openPdf(input);
    const rendered=await renderPdfPage(await preview.getPage(pageNo),Math.min(1,680/Math.max(w,hgt)));
    if(token!==revision)return;
    const ctx=rendered.getContext('2d'), sx=rendered.width/layout.w,sy=rendered.height/layout.h;
    for(let row=0;row<layout.rows;row++)for(let col=0;col<layout.cols;col++){
      const x=col*layout.stepX*sx,y=row*layout.stepY*sy;
      ctx.strokeStyle='#047c83';ctx.lineWidth=1.5;
      ctx.strokeRect(x+.75,y+.75,Math.max(0,Math.min(layout.contentW*sx,rendered.width-x)-1.5),
        Math.max(0,Math.min(layout.contentH*sy,rendered.height-y)-1.5));
    }
    rendered.setAttribute('aria-label','Poster with tile boundaries');
    rendered.setAttribute('role','img');
    rendered.className='poster-preview';
    const format=n=>Math.round(n/pt*10)/10;
    result.replaceChildren(
      note(layout.cols+' columns × '+layout.rows+' rows · '+layout.cols*layout.rows+' sheets · poster '+format(layout.w)+' × '+format(layout.h)+' mm'),
      rendered,note('Tiles are ordered left to right, then top to bottom. Use the overlap to align neighboring sheets.'),
      bar(button('Download tiled PDF',()=>exportPoster(p,box,rotation,layout,lib,token),true)));
  }catch(error){
    if(token===revision){result.replaceChildren();throw error;}
  }finally{if(preview)await preview.destroy().catch(()=>{});}
},true));

