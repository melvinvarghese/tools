import {tool} from './kit.js';
const id=(["scanned-pdf-to-text","pdf-form-filler","pdf-bookmark-editor","pdf-attachment-extractor","split-pdf-by-bookmarks","remove-duplicate-pdf-pages","search-across-pdfs","pdf-table-extractor","pdf-mail-merge","printable-poster-tiler","screenshot-stitcher","colour-replacement-tool","photo-contact-sheet","animated-gif-splitter","audio-joiner","audio-waveform-image-maker","subtitle-editor-and-converter","video-contact-sheet","excel-worksheet-comparison","csv-lookup-and-join"]).indexOf(tool)+1;
import {$,h,controls,result,button,field,area,number,select,toggle,val,num,bar,check,loadLib,download,table,note,metrics,canvas,saveImage,newPdf,addPage,savePdf,canvasToBlob,imageFile,fit} from './kit.js';
import {form,rows,grid,text,qr,zip,excel,input,files,book,save} from './suite.js';

import {openPdf,renderPdfPage} from './site.js';
import {decodeAudio,encodeAudio} from './media.js';
const n=(id,label,v,min=0,max=10000)=>number(id,label,v,min,max,1);
const pdf=input('Select PDF','.pdf',id===7);
const pdfBtn=doc=>result.append(button('Download PDF',()=>savePdf(doc,tool)));
const show=c=>{c.style.cssText='max-width:100%;max-height:420px;object-fit:contain';result.append(c,button('Save PNG',()=>saveImage(c,tool)))};
const safe=s=>s.replace(/[^\p{L}\p{N}_. -]/gu,'_').slice(-100);
const load=async f=>(await loadLib('pdf-lib')).PDFDocument.load(await f.arrayBuffer());
async function scaled(page,k=2){
 const v=page.getViewport({scale:1});return renderPdfPage(page,Math.min(k,Math.sqrt(12e6/v.width/v.height)));
}
if(id===1)form([pdf,select('lang','Language',[['eng','English'],['mal','Malayalam'],['hin','Hindi'],['tam','Tamil']]),n('from','First page',1,1),n('to','Last page (0 for end)',0),select('rotate','Clockwise correction',['0','90','180','270'])],async([f],lang,start,end,angle)=>{
 const doc=await openPdf(f);end=end||doc.numPages;check(start<=end&&end<=doc.numPages&&end-start<40,'Choose up to 40 valid pages.');
 const status=note('Loading recognition engine and language data…');let stop=false,worker;
 result.append(status,button('Cancel',()=>{stop=true;status.textContent='Finishing current operation…'}));
 try{
  worker=await (await loadLib('tesseract')).default.createWorker(lang);
  const parts=[];
  for(let i=start;i<=end&&!stop;i++){
   status.textContent='Reading page '+i+' of '+end;
   const page=await doc.getPage(i),img=await scaled(page,2.5);
   const c=canvas(+angle%180?img.height:img.width,+angle%180?img.width:img.height),g=c.getContext('2d');
   g.translate(c.width/2,c.height/2);g.rotate(angle*Math.PI/180);g.drawImage(img,-img.width/2,-img.height/2);
   parts.push('Page '+i+'\n'+(await worker.recognize(c)).data.text);
  }
  result.replaceChildren(note(stop?'Cancelled':'Check recognized text for errors.'));text(parts.join('\n\n'));
 }finally{await worker?.terminate();await doc.destroy()}
});
if(id===2)form([pdf],async([f])=>{
 const lib=await loadLib('pdf-lib'),doc=await load(f);
 check(!doc.catalog.lookup(lib.PDFName.of('AcroForm'))?.has(lib.PDFName.of('XFA')),'XFA forms are unsupported.');
 const fields=doc.getForm().getFields();
 check(fields.length&&!fields.some(v=>v instanceof lib.PDFSignature),'Choose a standard form without signature fields.');
 const edits=[];
 for(const [i,v] of fields.entries()){
  const k='entry'+i,name=v.getName();
  if(v instanceof lib.PDFTextField){result.append(area(k,name,v.getText()||''));edits.push(()=>v.setText($('#'+k).value))}
  else if(v instanceof lib.PDFCheckBox){result.append(toggle(k,name,v.isChecked()));edits.push(()=>$('#'+k).checked?v.check():v.uncheck())}
  else if(v instanceof lib.PDFRadioGroup||v instanceof lib.PDFDropdown){
   result.append(select(k,name,['',...v.getOptions()]));$('#'+k).value=[v.getSelected()].flat()[0]||'';edits.push(()=>val(k)?v.select(val(k)):v.clear());
  }
 }
 check(edits.length,'No editable text, checkbox or selection fields.');
 result.append(note('Use Latin text for standard PDF fonts.'),button('Download PDF',async()=>{edits.forEach(fn=>fn());await savePdf(doc,tool)}));
});
async function outline(f){
 const doc=await openPdf(f),items=await doc.getOutline()||[],links=[];
 for(const item of items){
  const dest=typeof item.dest==='string'?await doc.getDestination(item.dest):item.dest;
  check(dest?.length,'Unsupported bookmark destination.');
  links.push([Number.isInteger(dest[0])?dest[0]+1:await doc.getPageIndex(dest[0])+1,item.title]);
 }
 return {links,items};
}
if(id===3)form([pdf],async([f])=>{
 const {links,items}=await outline(f);check(!items.some(t=>t.items.length),'Only flat outlines can be edited.');
 result.append(area('marks','Page number, title in display order. Replaces existing outline.',links.map(v=>v.join(',')).join('\n')||'1,Start',8),button('Download PDF',async()=>{
  const {PDFName,PDFHexString}=await loadLib('pdf-lib'),doc=await load(f),ctx=doc.context;
  const entries=$('#marks').value.trim().split('\n').map(l=>{
   const [p,...name]=l.split(',');check(+p>=1&&+p<=doc.getPageCount()&&Number.isInteger(+p)&&name.join(','),'Check bookmark page and title.');
   return [doc.getPage(+p-1).ref,PDFHexString.fromText(name.join(','))];
  });
  const root=ctx.nextRef(),refs=entries.map(()=>ctx.nextRef());
  ctx.assign(root,ctx.obj({Type:'Outlines',First:refs[0],Last:refs.at(-1),Count:refs.length}));
  entries.forEach(([page,Title],i)=>ctx.assign(refs[i],ctx.obj({Parent:root,Title,Dest:[page,'Fit'],Prev:refs[i-1],Next:refs[i+1]})));
  doc.catalog.set(PDFName.of('Outlines'),root);await savePdf(doc,tool);
 }));
});
if(id===4)form([pdf],async([f])=>{
 const items=Object.values(await (await openPdf(f)).getAttachments()||{});
 result.append(note(items.length+' embedded files. Only open trusted files.'));
 items.forEach(({filename,content},i)=>result.append(button('Save '+filename,()=>download(new Blob([content]),(i+1)+'-'+safe(filename)))));
});
if(id===5)form([pdf],async([f])=>{
 const {links}=await outline(f),doc=await load(f);check(links.length,'No bookmarks found.');
 if(links[0][0]>1)links.unshift([1,'Front matter']);
 const parts=[];
 for(const [i,[start,name]] of links.entries()){
  const end=links[i+1]?.[0]||doc.getPageCount()+1;check(start>=1&&start<end&&end<=doc.getPageCount()+1,'Bookmarks must be in increasing page order.');
  const part=await newPdf();for(const p of await part.copyPages(doc,Array.from({length:end-start},(_,j)=>start+j-1)))part.addPage(p);
  parts.push([(i+1)+'-'+safe(name)+'.pdf',await part.save()]);
 }
 result.append(button('Download ZIP',()=>zip(parts)));
});
if(id===6)form([pdf],async([f])=>{
 const doc=await openPdf(f),seen=new Map(),idx=[];
 result.append(note('Review candidates. Identical previews can hide different forms, links or annotations.'));
 for(let i=1;i<=doc.numPages;i++){
  const page=await doc.getPage(i),c=await scaled(page,1);
  const key=String(await crypto.subtle.digest('SHA-256',await (await canvasToBlob(c)).arrayBuffer()).then(x=>new Uint8Array(x)));
  if(seen.has(key)){idx.push(i);result.append(toggle('drop'+i,'Remove page '+i+' (looks like '+seen.get(key)+')'))}else seen.set(key,i);
 }
 result.append(note(idx.length+' candidates'),button('Download PDF',async()=>{
  const copy=await load(f);for(const i of [...idx].reverse())if($('#drop'+i).checked)copy.removePage(i-1);await savePdf(copy,tool);
 }));
});

if(id===7)form([pdf,field('query','Search phrase','Page',{required:true})],async(fs,q)=>{
 const data=[['File','Page','Excerpt']],status=note('Reading files');let stop=false;
 result.append(status,button('Cancel',()=>stop=true));
 for(const f of fs){
  if(stop)break;
  const doc=await openPdf(f);
  for(let i=1;i<=doc.numPages&&!stop;i++){
   status.textContent=f.name+' · '+i;
   const s=(await (await doc.getPage(i)).getTextContent()).items.map(v=>v.str).join(' '),at=s.toLowerCase().indexOf(q.toLowerCase());
   if(!s.trim()||at>=0)data.push([f.name,i,!s.trim()?'No selectable text':s.slice(Math.max(0,at-50),at+q.length+60)]);
  }
  await doc.destroy();
 }
 result.replaceChildren(note(stop?'Partial results':'Search complete'));grid(data);
});
if(id===8)form([pdf,n('p','Page',1,1),field('box','Left, top, right, bottom (% of page)','0,0,100,100'),field('cuts','Column breaks (% from left)','50')],async([f],p,b,c)=>{
 const page=await (await openPdf(f)).getPage(p),view=page.getViewport({scale:1}),[l,t,r,y]=b.split(',').map(Number),cuts=c?c.split(',').map(Number):[];
 check(l<r&&t<y&&cuts.every((x,i)=>x>(cuts[i-1]??l)&&x<r),'Check bounds and columns.');
 const lines=[];
 for(const item of (await page.getTextContent()).items){
  if(!item.str)continue;
  const [x0,y0]=view.convertToViewportPoint(...item.transform.slice(4)),x=x0/view.width*100,v=y0/view.height*100;
  if(x<l||x>r||v<t||v>y)continue;
  let line=lines.find(a=>Math.abs(a.y-y0)<3);
  if(!line){line={y:y0,c:Array(cuts.length+1).fill('')};lines.push(line)}
  line.c[cuts.filter(z=>x>=z).length]+=item.str+' ';
 }
 check(lines.length,'No selectable text in this area.');
 const edit=area('review','Review tab-separated cells. Each text block uses its starting position.',lines.sort((a,b)=>a.y-b.y).map(a=>a.c.join('\t')).join('\n'),8);
 result.append(edit,button('Save CSV',async()=>{const {csv}=await import('./kit.js');csv($('#review').value.split('\n').map(r=>r.split('\t')))}));
});
if(id===9)form([pdf,area('values','CSV with header row','Name,City\nAsha,Kochi'),area('layout','Field, left %, top %, font size in points','Name,10,20,16\nCity,10,30,12')],async([f],s,l)=>{
 const doc=await openPdf(f),[head,...data]=rows(s),layout=rows(l),out=await newPdf();
 check(doc.numPages===1&&data.length&&data.length<=100,'Use one template page and up to 100 records.');
 const base=await scaled(await doc.getPage(1)),view=(await doc.getPage(1)).getViewport({scale:1});
 for(const row of data){
  const c=canvas(base.width,base.height),g=c.getContext('2d');g.drawImage(base,0,0);g.fillStyle='black';g.textBaseline='top';
  for(const [k,x,y,z] of layout){
   const v=row[head.indexOf(k)];check(v!=null&&+x>=0&&+y>=0&&+z>0,'Check field names and placement.');
   g.font=(z*c.width/view.width)+'px sans-serif';check(g.measureText(v).width<=c.width*(1-x/100)&&+y+100*z/view.height<100,'Text exceeds page.');
   g.fillText(v,c.width*x/100,c.height*y/100);
  }
  await addPage(out,c,view.width,view.height);
 }
 result.append(note(data.length+' flattened pages'));pdfBtn(out);
});
const images=input('Choose images','image/*',true);
if(id===10)form([input('Poster','image/*'),n('wide','Poster width in mm',350,10,2000),n('over','Overlap in mm',10,0,50)],async([f],w,o)=>{
 const img=await imageFile(f),height=w*img.height/img.width,doc=await newPdf();
 check(Math.ceil(w/(190-o))*Math.ceil(height/(277-o))<=64,'Use a smaller poster.');
 for(let y=0;y<height;y+=277-o){
  for(let x=0;x<w;x+=190-o){
   const c=canvas(1050,1485),g=c.getContext('2d');g.scale(5,5);g.save();g.beginPath();g.rect(10,10,190,277);g.clip();
   g.drawImage(img,10-x,10-y,w,height);g.restore();g.lineWidth=.15;g.strokeRect(10,10,190,277);
   g.fillStyle='black';g.font='3px Arial';g.fillText(x+', '+y+' mm · print actual size',10,7);
   await addPage(doc,c,210*72/25.4,297*72/25.4);
   if(x+190>=w)break;
  }
  if(y+277>=height)break;
 }
 result.append(note(doc.getPageCount()+' tiles'));pdfBtn(doc);
});
if(id===11)form([images,field('crop','Top pixels to remove from each following image, comma separated','0')],async(fs,s)=>{
 const imgs=await Promise.all(fs.map(imageFile)),cuts=s.split(',').map(Number);
 let y=0;const parts=imgs.map((img,i)=>{
  const cut=i?cuts[i-1]??cuts[0]:0;check(cut>=0&&cut<img.height&&img.width===imgs[0].width,'Check overlaps and use equal widths.');
  const top=y;y+=img.height-cut;return {img,cut,top};
 });
 check(y<=30000&&y*imgs[0].width<32e6,'Use fewer images.');
 const c=canvas(imgs[0].width,y);for(const {img,cut,top} of parts)c.getContext('2d').drawImage(img,0,cut,img.width,img.height-cut,0,top,img.width,img.height-cut);
 show(c);
});
if(id===12)form([input('Image','image/*'),field('old','Replace','#ffa500',{type:'color'}),field('new','With','#128765',{type:'color'}),n('tol','RGB distance',10,0,442)],async([f],a,b,t)=>{
 const img=await imageFile(f),c=canvas(img.width,img.height),g=c.getContext('2d');g.clearRect(0,0,c.width,c.height);g.drawImage(img,0,0);
 const pixels=g.getImageData(0,0,c.width,c.height),v=pixels.data,rgb=s=>s.slice(1).match(/../g).map(x=>parseInt(x,16)),[r,u,z]=rgb(a),to=rgb(b);
 for(let i=0;i<v.length;i+=4)if(Math.hypot(v[i]-r,v[i+1]-u,v[i+2]-z)<=t)v.set(to,i);
 g.putImageData(pixels,0,0);show(c);
});
if(id===13)form([images,toggle('dates','Include file modification dates')],async(fs,dates)=>{
 const doc=await newPdf();let c;
 for(const [i,f] of fs.entries()){
  if(i%12===0)c=canvas(1260,1782);
  const g=c.getContext('2d'),x=i%3*400+36,y=Math.floor(i%12/3)*420+42;
  fit(g,await imageFile(f),x,y,380,350);g.font='20px Arial';g.fillStyle='black';g.fillText(f.name,x,y+380,380);if(dates)g.fillText(new Date(f.lastModified).toLocaleDateString(),x,y+405);
  if(i%12===11||i===fs.length-1)await addPage(doc,c,595.28,841.89);
 }
 pdfBtn(doc);
});
if(id===14)form([input('GIF','image/gif')],async([f])=>{
 check(window.ImageDecoder,'Use a browser with ImageDecoder support.');
 const decoder=new ImageDecoder({type:'image/gif',data:await f.arrayBuffer()});await decoder.completed;await decoder.tracks.ready;
 const count=decoder.tracks.selectedTrack.frameCount,items=[],timings=[];
 try{
  for(let i=0;i<count;i++){
   const {image}=await decoder.decode({frameIndex:i});check(count*image.displayWidth*image.displayHeight<=60e6&&count<=500,'Use a smaller animation.');
   const c=h('canvas',{width:image.displayWidth,height:image.displayHeight});c.getContext('2d').drawImage(image,0,0);timings.push([i+1,image.duration/1000]);image.close();
   items.push(['frame-'+String(i+1).padStart(4,'0')+'.png',await canvasToBlob(c)]);
  }
 }finally{decoder.close()}
 result.append(table(['Frame','Milliseconds'],timings),button('Download ZIP',()=>zip(items)));
});

if(id===15||id===16){
 const join=id===15;
 form([input('Audio','audio/*',join),...(join?[field('order','File order (1,2,… or blank for selected order)'),number('gap','Gap seconds',0,0,60)]:[n('w','Width',1200,100,4000),n('h','Height',300,50,2000),field('color','Wave colour','#227660',{type:'color'})])],async(fs,a,b,color)=>{
  if(join){
   const order=a?a.split(',').map(x=>+x-1):fs.map((_,i)=>i);check(order.length===fs.length&&new Set(order).size===fs.length&&order.every(i=>fs[i]),'List each file number once.');
   const buffers=[];let length=0;
   for(const i of order){
    const buffer=await decodeAudio(fs[i]);buffers.push(buffer);length+=buffer.length;
    check(length<=24000000,'Use less than eight minutes of audio.');
   }
   const sampleRate=buffers[0].sampleRate,gap=Math.round(b*sampleRate);
   length+=gap*(buffers.length-1);check(length<=24000000,'Reduce gap or duration.');
   const out=new AudioBuffer({length,sampleRate,numberOfChannels:2});let pos=0;
   for(const buf of buffers){
    for(let j=0;j<2;j++)out.copyToChannel(buf.getChannelData(j%buf.numberOfChannels),j,pos);
    pos+=buf.length+gap;
   }
   result.append(note(out.duration.toFixed(3)+' seconds'),button('Save WAV',async()=>download(await encodeAudio(out,{format:'wav'}),'joined.wav')));
  }else{
   const buf=await decodeAudio(fs[0]),c=canvas(a,b),g=c.getContext('2d');g.fillStyle=color;
   for(let x=0;x<a;x++){
    let max=0;
    for(let j=0;j<buf.numberOfChannels;j++){
     const ch=buf.getChannelData(j);
     for(let i=Math.floor(x*buf.length/a);i<(x+1)*buf.length/a;i++)max=Math.max(max,Math.abs(ch[i]));
    }
    g.fillRect(x,(1-max)*b/2,1,Math.max(1,max*b));
   }
   show(c);
  }
 });
}

if(id===17)form([field('file','Optional subtitle file','',{type:'file',accept:'.srt,.vtt'}),area('src','Edit subtitles','1\n00:00:01,000 --> 00:00:03,000\nHello',9),number('shift','Shift seconds',0,-36000,36000),select('fmt','Output',['vtt','srt'])],(_,s,delta,fmt)=>{
 let end=0;const sep=fmt==='vtt'?'.':',';
 function stamp(v){
  const p=v.replace(',','.').split(':').map(Number);const ms=Math.round((p.reduce((a,b)=>a*60+b,0)+delta)*1000);
  check(ms>=0,'Negative or invalid time.');return ms;
 }
 const time=m=>[Math.floor(m/36e5),Math.floor(m/60000)%60,Math.floor(m/1000)%60].map(x=>String(x).padStart(2,'0')).join(':')+sep+String(m%1000).padStart(3,'0');
 const blocks=s.trim().replace(/^WEBVTT[^\n]*\n+/,'').split(/\n\s*\n/).map((block,i)=>{
  const lines=block.split('\n'),at=lines.findIndex(x=>x.includes('-->'));check(at>=0,'Missing timestamp in cue '+(i+1));
  const [a,b]=lines[at].split(/\s+-->\s+/);const x=stamp(a),y=stamp(b.split(' ')[0]);check(y>x,'Check duration.');
  if(x<end)result.append(note('Overlap at cue '+(i+1)));end=y;
  return (fmt==='srt'?(i+1)+'\n':'')+time(x)+' --> '+time(y)+'\n'+lines.slice(at+1).join('\n');
 });
 text((fmt==='vtt'?'WEBVTT\n\n':'')+blocks.join('\n\n'),fmt);
});
if(id===17)$('#file').onchange=async()=>{$('#src').value=await files('file')[0].text()};
if(id===18)form([input('Video','video/*'),n('count','Frames',9,1,36)],async([f],k)=>{
 const v=h('video',{muted:true,playsinline:true}),url=URL.createObjectURL(f);
 const ready=event=>new Promise((ok,no)=>{
  const timer=setTimeout(()=>no(Error('Video timed out. Try a supported codec.')),15000);
  v.onerror=()=>{clearTimeout(timer);no(Error('Unsupported video.'))};v['on'+event]=()=>{clearTimeout(timer);ok()};
 });
 try{
  const loaded=ready('loadeddata');v.src=url;await loaded;check(Number.isFinite(v.duration),'Duration is unavailable.');
  const c=canvas(1200,Math.ceil(k/3)*260),g=c.getContext('2d');
  for(let i=0;i<k;i++){
   const seek=ready('seeked');v.currentTime=v.duration*(i+.5)/k;await seek;
   const x=i%3*400,y=Math.floor(i/3)*260,scale=Math.min(390/v.videoWidth,220/v.videoHeight);
   g.drawImage(v,x,y,v.videoWidth*scale,v.videoHeight*scale);g.fillStyle='black';g.font='20px Arial';g.fillText(v.currentTime.toFixed(2)+' s',x+5,y+244);
  }
  show(c);
 }finally{URL.revokeObjectURL(url)}
});
if(id===19||id===20){
 const x=id===19;
 form([input('First file',x?'.xlsx':'.csv'),input('Second file',x?'.xlsx':'.csv',false,'other'),n('key','Key column number in both files',1,1),...(x?[n('a','First sheet number',1,1),n('b','Second sheet number',1,1)]:[field('columns','Columns to add (numbers, blank for all except key)')])],async([f],[g],key,a,b)=>{
  const [h1,...l]=x?await book(f,a):rows(await f.text()),[h2,...r]=x?await book(g,b):rows(await g.text());
  const k=key-1;check(k<h1.length&&k<h2.length,'Check column number.');
  const index=data=>{const m=new Map();for(const row of data){const v=row[k];if(!m.has(v))m.set(v,[]);m.get(v).push(row)}return m};
  const left=index(l),right=index(r);
  if(x){
   check(JSON.stringify(h1)===JSON.stringify(h2),'Use sheets with matching headers.');
   const out=[['Key','Change','Before','After']];
   for(const value of new Set([...left.keys(),...right.keys()])){
    const p=left.get(value)||[],q=right.get(value)||[];
    if(!value||p.length>1||q.length>1)out.push([value,'Missing or duplicate key',p.length,q.length]);
    else if(JSON.stringify(p)!==JSON.stringify(q))out.push([value,!p.length?'Added':!q.length?'Removed':'Changed',JSON.stringify(p[0]),JSON.stringify(q[0])]);
   }
   grid(out);
  }else{
   const cols=a?a.split(',').map(s=>+s-1):h2.map((_,i)=>i).filter(i=>i!==k);
   check(cols.every(i=>h2[i]!=null),'Check output columns.');
   const out=[[...h1,...cols.map(i=>h2[i])]];
   for(const row of l)for(const match of (row[k]&&right.get(row[k]))||[[]]){
    check(out.length<100001,'Too many joined rows.');out.push([...row,...cols.map(i=>match[i]??'')]);
   }
   result.append(note(l.length+' source rows · '+(out.length-1)+' after matching'));grid(out);
  }
 });
}
