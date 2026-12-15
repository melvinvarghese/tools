import {$,h,controls,result,tool,field,fields,area,button,bar,number,select,toggle,metrics,table,note,check,problem,live,val,num,copy,download,saveImage,fullscreen,loadLib} from './kit.js';

import {newPdf,savePdf,imageFile,canvasToBlob,date} from './kit.js';
import {pdfText} from './pdf-extra.js';
import {openPdf,renderPdfPage} from './site.js';
if(tool==='stamp-maker'){
 controls.append(fields(field('name','Business name','Sample Studio',{maxlength:55}),field('city','Location','Kochi',{maxlength:40}),field('middle','Centre line','PAID',{maxlength:24}),select('shape','Shape',['Round','Rectangle']),field('ink','Ink','#174ba6',{type:'color'}),toggle('today','Use today’s date')));
 live(()=>{
  const round=val('shape')==='Round',c=h('canvas',{width:1200,height:round?1200:700,style:'width:280px;max-width:100%;height:auto;align-self:center'});
  const g=c.getContext('2d');g.translate(600,c.height/2);g.strokeStyle=g.fillStyle=val('ink');g.textAlign='center';g.textBaseline='middle';
  for(const pad of [25,60]){
   g.lineWidth=pad===25?20:6;g.beginPath();
   if(round)g.arc(0,0,600-pad,0,2*Math.PI);
   else g.rect(pad-600,pad-350,1200-2*pad,700-2*pad);
   g.stroke();
  }
  function write(s,y,size,w){
   if(!s)return;g.font='bold '+size+'px Arial';const actual=Math.min(size,size*w/g.measureText(s).width);
   check(actual>=28,'Shorten the label for a legible stamp.');
   g.font='bold '+actual+'px Arial';g.fillText(s,0,y);
  }
  const dy=round?290:185;
  write(val('name'),-dy,96,round?780:1000);write(val('city'),dy,84,round?780:1000);write($('#today').checked?date():val('middle'),0,140,960);
  for(const y of [-108,108])g.fillRect(-415,y,830,6);
  result.append(c,bar(button('Download PNG',()=>saveImage(c,'stamp'),true)));
 });
}else{
 const bio=tool.startsWith('marriage'),sections=bio?['About me','Education and career','Family','Interests','Preferences']:['Profile','Education','Skills','Projects','Experience'];
 controls.append(fields(field('name','Full name','',{required:true,maxlength:90}),field('contact','Contact details','',{maxlength:180}),field('accent','Accent colour','#17554b',{type:'color'})));
 if(bio)controls.append(field('photo','Portrait (optional)','',{type:'file',accept:'image/*'}));
 sections.forEach((title,i)=>controls.append(fields(field('head'+i,'Heading '+(i+1),title,{maxlength:50}),area('body'+i,'Details','',3))));
 let rev=0;
 controls.oninput=()=>{rev++;result.replaceChildren()};
 controls.append(note('Only filled sections appear. Preview before downloading. A4 · one page.'),bar(button('Preview PDF',async()=>{
  const ticket=++rev;result.replaceChildren();check(val('name'),'Enter your name.');
  const doc=await newPdf(),page=doc.addPage([595.28,841.89]),font=await pdfText(doc),accent=val('accent');
  const photo=$('#photo')?.files[0];let y=780;
  if(photo){
   const img=await imageFile(photo),k=Math.min(80/img.width,100/img.height),w=img.width*k,height=img.height*k;
   const c=h('canvas',{width:Math.ceil(w*5),height:Math.ceil(height*5)});c.getContext('2d').drawImage(img,0,0,c.width,c.height);
   page.drawImage(await doc.embedPng(await (await canvasToBlob(c)).arrayBuffer()),{x:552-w,y:808-height,width:w,height});
  }
  async function lines(value,size,bold=false,width=505){
   if(!value)return;
   check(value.length<=3000&&!/\S{201}/u.test(value),'Please shorten the text or split long words.');
   for(const s of await font.wrap(value,size,width,bold)){
    check(y>=42,'Content exceeds one page. Shorten your details and preview again.');
    await font.draw(page,s,{x:45,y,size,bold,color:bold?accent:'#202829'});y-=size*1.45;
   }
  }
  await lines(val('name'),23,true,photo?400:505);
  await lines(val('contact'),11,false,photo?400:505);
  if(photo)y=Math.min(y,690);
  for(let i=0;i<sections.length;i++){
   const body=val('body'+i);if(!body)continue;
   y-=14;await lines(val('head'+i),14,true);await lines(body,11);
  }
  const bytes=await doc.save(),view=await openPdf(new Blob([bytes]));
  const preview=await renderPdfPage(await view.getPage(1),1.5);await view.destroy();
  if(ticket!==rev)return;
  preview.style.cssText='width:100%;max-width:540px;height:auto;margin:auto;border:1px solid #aaa';
  result.append(preview,button('Download PDF',()=>download(new Blob([bytes],{type:'application/pdf'}),tool+'.pdf'),true));
 },true)));
}
