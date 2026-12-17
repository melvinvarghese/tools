import { $, h, controls, result, tool, field, fields, select, number, val, num, check, button, bar, download, note, validate } from './kit.js';

import { file, imageFile, canvas, saveImage, loadLib } from './kit.js';
import { downloadZip } from './site.js';

if(tool==='file-hex-viewer'){
  let source, offset=0, revision=0;
  const size=256;
  async function display(hit=-1,len=0){
    const id=++revision;
    const bytes=new Uint8Array(await source.slice(offset,offset+size).arrayBuffer());
    if(id!==revision)return;
    const pre=h('pre',{class:'out'});
    for(let i=0;i<bytes.length;i+=16){
      const row=bytes.slice(i,i+16);
      pre.append((offset+i).toString(16).padStart(8,'0')+': ');
      row.forEach((b,j)=>{
        const s=b.toString(16).padStart(2,'0');
        pre.append(hit>=0&&i+j+offset>=hit&&i+j+offset<hit+len?h('mark',{},s):s,' ');
      });
      pre.append('   '.repeat(16-row.length)+'|'+Array.from(row,b=>b>=32&&b<127?String.fromCharCode(b):'.').join('')+'|\n');
    }
    result.replaceChildren(note(source.name+' · '+source.size+' bytes · offset '+offset+(hit>=0?' · match at '+hit:'')),pre);
    $('#offset').value=offset;
    prev.disabled=offset===0;
    next.disabled=offset+size>=source.size;
  }
  const prev=button('Previous',()=>{offset=Math.max(0,offset-size);return display();});
  const next=button('Next',()=>{offset+=size;return display();});
  const search=button('Find bytes',async()=>{
    const raw=val('hex').replace(/\s/g,'');
    check(/^(?:[a-f0-9]{2}){1,64}$/i.test(raw),'Enter 1 to 64 complete hex bytes.');
    const key=raw.match(/../g).map(s=>parseInt(s,16));
    const id=++revision;
    const chunk=1024*1024;
    for(let p=0;p<source.size;p+=chunk){
      const block=new Uint8Array(await source.slice(p,p+chunk+key.length-1).arrayBuffer());
      if(id!==revision)return;
      outer:for(let i=block.indexOf(key[0]);i>=0&&i<chunk;i=block.indexOf(key[0],i+1)){
        for(let j=1;j<key.length;j++)if(block[i+j]!==key[j])continue outer;
        offset=p+i;
        return display(offset,key.length);
      }
    }
    throw Error('No matching bytes in this file.');
  });
  const nav=h('div',{class:'stack',hidden:true},bar(prev,next),fields(number('offset','Go to byte (decimal)',0,0,Number.MAX_SAFE_INTEGER,1),button('Go',()=>{
    validate();check(num('offset')<source.size,'Offset is outside this file.');
    offset=num('offset');return display();
  })),fields(field('hex','Hex pattern','50 4B'),search));
  controls.append(file('source','Choose any file','',async f=>{
    revision++;nav.hidden=true;result.replaceChildren();
    check(f.size,'This file has no bytes.');
    source=f;offset=0;nav.hidden=false;await display();
  }),nav);
}

if(tool==='split-pdf-by-size'){
  const pick=field('pdf','PDF file','',{type:'file',accept:'.pdf,application/pdf',required:true});
  const limit=select('unit','Size unit',['MB','KB']);
  const form=h('fieldset',{class:'fields',style:'padding:0;border:0;margin:0;min-width:0'},pick,number('limit','Maximum per PDF',2,0.001,100000),limit);
  controls.append(form,note('Uses decimal MB and KB. Pages stay in order and cannot be divided. The ZIP itself can be larger.'),button('Split PDF',async()=>{
    result.replaceChildren();validate();
    const cap=Math.floor(num('limit')*(val('unit')==='MB'?1000000:1000));
    form.disabled=true;
    try{
      const {PDFDocument}=await loadLib('pdf-lib');
      const src=await PDFDocument.load(await $('#pdf').files[0].arrayBuffer());
      const total=src.getPageCount(), entries=[];
      check(total,'This PDF has no pages.');
      async function pack(start,end){
        const dst=await PDFDocument.create();
        const pages=await dst.copyPages(src,Array.from({length:end-start},(_,i)=>start+i));
        pages.forEach(page=>dst.addPage(page));
        return dst.save();
      }
      for(let start=0;start<total;){
        result.replaceChildren(note('Packing page '+(start+1)+' of '+total+'…'));
        let low=start,high=total+1,end=start+1,best;
        while(end<high){
          const bytes=await pack(start,end);
          if(bytes.length<=cap){best=bytes;low=end;}
          else high=end;
          if(low===start||low===total||high-low<=1)break;
          end=high>total?Math.min(total,start+(low-start)*2):Math.floor((low+high)/2);
        }
        check(best,'Page '+(start+1)+' alone exceeds the limit. Increase it or compress the original PDF first.');
        entries.push({name:'pages-'+(start+1)+'-'+low+'.pdf',blob:new Blob([best],{type:'application/pdf'})});
        start=low;
      }
      result.replaceChildren(button('Download all as ZIP',()=>downloadZip(entries,'split-pdfs.zip'),true));
      for(const entry of entries)result.append(bar(button(entry.name,()=>download(entry.blob,entry.name)),note(entry.blob.size+' bytes')));
    }catch(e){result.replaceChildren();throw e;}
    finally{form.disabled=false;}
  },true));
  form.oninput=()=>result.replaceChildren();
}

if(tool==='photo-to-coloring-page'){
  let image,revision=0;
  function draw(){
    if(!image)return;
    const ratio=Math.min(1,2400/Math.max(image.width,image.height));
    const w=Math.max(1,Math.round(image.width*ratio)),height=Math.max(1,Math.round(image.height*ratio));
    const c=canvas(w,height),ctx=c.getContext('2d');
    const coloring=val('mode')==='Colouring page';
    ctx.filter=coloring?'blur(2px)':'blur(0.6px)';
    ctx.drawImage(image,0,0,w,height);
    const pixels=ctx.getImageData(0,0,w,height), data=pixels.data;
    const gray=new Uint8Array(w*height);
    for(let p=0;p<gray.length;p++)gray[p]=(data[p*4]*77+data[p*4+1]*150+data[p*4+2]*29)>>8;
    data.fill(255);
    const threshold=Number(val('threshold'));
    for(let y=1;y<height-1;y++)for(let x=1;x<w-1;x++){
      const i=y*w+x;
      const dx=gray[i+1-w]+2*gray[i+1]+gray[i+1+w]-gray[i-1-w]-2*gray[i-1]-gray[i-1+w];
      const dy=gray[i+w-1]+2*gray[i+w]+gray[i+w+1]-gray[i-w-1]-2*gray[i-w]-gray[i-w+1];
      if(Math.abs(dx)+Math.abs(dy)>threshold){
        data.fill(0,i*4,i*4+3);
        if(coloring)data.fill(0,i*4+4,i*4+7);
      }
    }
    ctx.putImageData(pixels,0,0);
    result.replaceChildren(bar(button('Download PNG',()=>saveImage(c,tool),true),button('Save A4 PDF',async()=>{
      const {PDFDocument}=await loadLib('pdf-lib');
      const doc=await PDFDocument.create(),page=doc.addPage([595,842]);
      const png=await doc.embedPng(c.toDataURL());
      const scale=Math.min(547/w,794/height);
      page.drawImage(png,{x:(595-w*scale)/2,y:(842-height*scale)/2,width:w*scale,height:height*scale});
      download(new Blob([await doc.save()],{type:'application/pdf'}),tool+'.pdf');
    }),note(w+' × '+height+' px')),c);
  }
  controls.append(file('photo','Photo','image/jpeg,image/png,image/webp',async f=>{
    const id=++revision;image=null;result.replaceChildren();
    const loaded=await imageFile(f);
    if(id!==revision)return;
    check(loaded.width>=3&&loaded.height>=3,'Choose a larger image.');
    image=loaded;draw();
  }),fields(select('mode','Style',['Colouring page','Detailed outline']),field('threshold','Edge threshold',100,{type:'range',min:5,max:400})),note('Move left for more detail or right for fewer lines.'));
  $('#mode').onchange=draw;
  $('#threshold').onchange=draw;
}
