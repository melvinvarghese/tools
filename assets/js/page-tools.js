import { $, $$, h, tool, controls, result, bar, block, fields, field, file, number, select, toggle, button, note, metrics, table, num, val, check, problem, validate, loadLib, canvas, newPdf, savePdf, saveImage, addPage, csv } from './kit.js';
import { openPdf, renderPdfPage, parseRanges } from './site.js';

const booklet=tool==='pdf-booklet-maker',blank=tool==='pdf-blank-page-remover',duplicate=tool==='pdf-page-duplicator',reverse=tool==='reverse-pdf-pages';
const size=tool==='pdf-page-size-checker',contact=tool==='pdf-contact-sheet',long=tool==='pdf-to-long-image',extract=tool==='pdf-page-extractor';
let current,reader,n,revision=0;
const options=block('stack'),status=note('Choose an unlocked PDF to begin.');
options.hidden=true;
controls.append(file('pdf','Choose PDF','.pdf,application/pdf',load),status,options);
if(extract||long||duplicate)options.append(field('range','Pages, such as 1-3, 5',''));
if(duplicate)options.append(fields(number('extra','Extra copies of each selected page',1,1,25,1)));
if(booklet)options.append(fields(select('paper','Paper',['A4','Letter'])),note('Blank positions are intentional when the page count is not a multiple of four.'));
if(contact)options.append(fields(number('columns','Columns',3,1,6,1),number('rows','Rows',4,1,8,1)));
if(long)options.append(fields(number('width','Output width (px)',1000,100,4000,1),select('format','Image format',['PNG','JPG'])));
if(!size&&!long&&!blank)options.append(note('Keep your original. Page processing may discard bookmarks, signatures and interactive forms.'));
async function load(f){
  const mine=++revision;options.hidden=true;result.replaceChildren();status.textContent='Opening PDF…';
  try{
    const doc=await openPdf(f);
    if(mine!==revision){doc.destroy();return;}
    current=f;reader=doc;n=reader.numPages;
    check(n<=1000,'Choose a PDF up to 1,000 pages.');
    if($('#range'))$('#range').value=duplicate?'1':'1-'+n;
    status.textContent=f.name+' · '+n+' page'+(n===1?'':'s');
    options.hidden=false;await render();
  }catch(e){if(mine===revision){status.textContent='Could not open the file.';problem(e);}}
}
function selected(){
  const s=val('range');
  check(s && s.split(',').every(part=>{
    const match=part.trim().match(/^(\d+)(?:\s*-\s*(\d+))?$/);
    return match && +match[1]>=1 && +match[1]<=n && (!match[2]||(+match[2]>=+match[1]&&+match[2]<=n));
  }),'Enter valid page numbers from 1 to '+n+'.');
  return parseRanges(s,n);
}
async function thumbnail(doc,i,width,height){
  const p=await doc.getPage(i+1),v=p.getViewport({scale:1});
  return renderPdfPage(p,Math.min(width/v.width,height/v.height));
}
async function copyPages(indices){
  check(indices.length && indices.length<=2000,'Choose 1 to 2,000 output pages.');
  const f=current,{PDFDocument}=await loadLib('pdf-lib');
  const src=await PDFDocument.load(await f.arrayBuffer()),out=await PDFDocument.create();
  for(const page of await out.copyPages(src,indices))out.addPage(page);
  await savePdf(out,tool);
}
async function identify(doc,mine){
  const gallery=block('gallery'),count=h('strong',{role:'status'}),boxes=[];
  const update=()=>{count.textContent=boxes.filter(x=>x.checked).length+' marked for removal';};
  const save=button('Download remaining pages',async()=>{
    const keep=boxes.flatMap((b,i)=>b.checked?[]:[i]);
    check(keep.length,'Keep at least one page.');
    await copyPages(keep);
  },true);
  save.disabled=true;
  result.append(note('Checked pages will be removed. Uncheck any faint or intentionally blank pages you need.'),bar(count,save),gallery);
  for(let i=0;i<doc.numPages;i++){
    const img=await thumbnail(doc,i,250,300);
    if(mine!==revision)return;
    const data=img.getContext('2d').getImageData(0,0,img.width,img.height).data;
    let dark=0;
    for(let j=0;j<data.length;j+=4)if(Math.min(data[j],data[j+1],data[j+2])<245)dark++;
    const input=h('input',{type:'checkbox',checked:dark===0,onchange:update});
    boxes.push(input);gallery.append(h('label',{class:'paper'},img,input,' Remove '+(i+1)));
    count.textContent='Checking '+(i+1)+' / '+doc.numPages;
  }
  update();save.disabled=false;
}
async function dimensions(doc,mine){
  const data=[],head=['Page','Width (mm)','Height (mm)','Width (in)','Height (in)','Width (pt)','Height (pt)','Orientation'];
  for(let i=1;i<=doc.numPages;i++){
    const {width:w,height:h}=(await doc.getPage(i)).getViewport({scale:1});
    if(mine!==revision)return;
    data.push([i,...[w*25.4/72,h*25.4/72,w/72,h/72,w,h].map(x=>x.toFixed(2)),w===h?'Square':w>h?'Landscape':'Portrait']);
  }
  result.append(table(head,data),button('Save measurements CSV',()=>csv([head,...data]),true));
}
async function impose(plan,W,H){
  const f=current,{PDFDocument,degrees}=await loadLib('pdf-lib'),out=await PDFDocument.create(),src=await PDFDocument.load(await f.arrayBuffer());
  for(const pair of plan){
    const sheet=out.addPage([W,H]);
    for(const [slot,index] of pair.entries()){
      if(index===null)continue;
      const p=src.getPage(index);if(!p.node.Contents())continue;
      const box=p.getCropBox(),rotation=(p.getRotation().angle%360+360)%360;
      const w=box.width,ht=box.height,odd=rotation%180!==0,vw=odd?ht:w,vh=odd?w:ht;
      const scale=Math.min((W/2-24)/vw,(H-24)/vh);
      const x=W/2*slot+(W/2-scale*vw)/2,y=(H-scale*vh)/2;
      const [X,Y]=({0:[x,y],90:[x,y+w*scale],180:[x+w*scale,y+ht*scale],270:[x+ht*scale,y]})[rotation];
      const page=await out.embedPage(p,{left:box.x,bottom:box.y,right:box.x+w,top:box.y+ht});
      sheet.drawPage(page,{x:X,y:Y,xScale:scale,yScale:scale,rotate:degrees(-rotation)});
    }
  }
  await savePdf(out,'booklet');
}
async function grid(doc,mine){
  const cols=num('columns'),rows=num('rows'),per=cols*rows;
  const cw=1100/cols,ch=1594/rows;
  async function sheet(first){
    const c=canvas(1190,1684),g=c.getContext('2d');
    g.font='21px Arial';g.textAlign='center';g.fillStyle='#16191c';g.strokeStyle='#ccc';
    for(let i=0;i<per && first+i<doc.numPages;i++){
      check(mine===revision,'Settings changed. Please start again.');
      const img=await thumbnail(doc,first+i,cw-18,ch-49);
      const x=45+(i%cols+.5)*cw,y=45+Math.floor(i/cols)*ch;
      const top=y+(ch-36-img.height)/2;
      g.drawImage(img,x-img.width/2,top);g.strokeRect(x-img.width/2,top,img.width,img.height);
      g.fillText(first+i+1,x,y+ch-10);
    }
    return c;
  }
  const first=await sheet(0);
  if(mine!==revision)return;
  result.append(bar(h('strong',{},Math.ceil(doc.numPages/per)+' A4 sheets · First sheet'),button('Download PDF',async()=>{
    const out=await newPdf();
    for(let start=0;start<doc.numPages;start+=per)await addPage(out,start?await sheet(start):first);
    await savePdf(out,tool);
  },true)),block('paper',first));
}
async function stack(doc,indices,width,format){
  const heights=[];
  for(const i of indices){
    const v=(await doc.getPage(i+1)).getViewport({scale:1});
    heights.push(Math.max(1,Math.round(width*v.height/v.width)));
  }
  const total=heights.reduce((a,b)=>a+b,0);
  check(total<=30000&&total*width<=24000000,'Use a smaller width or fewer pages. Maximum height is 30,000 px and maximum area is 24 megapixels.');
  const c=canvas(width,total),g=c.getContext('2d');
  let y=0;
  for(const [j,i] of indices.entries()){
    const image=await thumbnail(doc,i,width,heights[j]+1);
    g.drawImage(image,0,y,width,heights[j]);y+=heights[j];
  }
  await saveImage(c,'pages',format==='JPG');
}
async function render(){
  const mine=++revision,doc=reader;
  result.replaceChildren();problem();
  try{
    validate(options);
    if(size)return await dimensions(doc,mine);
    if(blank)return await identify(doc,mine);
    if(contact)return await grid(doc,mine);
    if(booklet){
      const count=Math.ceil(n/4)*4,plan=[];
      for(let i=0;i<count/2;i++)plan.push((i%2?[i,count-1-i]:[count-1-i,i]).map(x=>x<n?x:null));
      const dims=val('paper')==='A4'?[841.89,595.28]:[792,612];
      result.append(metrics([['Sheets',count/4],['Printed sides',plan.length],['Padding positions',count-n]]),
        table(['Sheet','Side','Left','Right'],plan.map((pair,i)=>[Math.floor(i/2)+1,i%2?'Back':'Front',...pair.map(x=>x===null?'Blank':x+1)])),
        button('Download booklet PDF',()=>impose(plan,...dims),true));return;
    }
    const all=Array.from({length:n},(_,i)=>i);
    let order=reverse?all.reverse():selected();
    if(duplicate){
      const set=new Set(order);
      order=all.flatMap(i=>Array(set.has(i)?1+num('extra'):1).fill(i));
    }
    const desc='Pages · '+order.map(x=>x+1).join(', ');
    result.append(h('strong',{},order.length+' output page'+(order.length===1?'':'s')),block('scroll',desc),
      long?button('Download image',()=>stack(doc,order,num('width'),val('format')),true):button('Download PDF',()=>copyPages(order),true));
  }catch(e){if(mine===revision)problem(e);}
}
options.oninput=render;
