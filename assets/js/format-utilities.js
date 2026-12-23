
import { $, h, controls,result,tool, file, area, fields, number, select, toggle, button, note, check, validate, val, num, table, csv, imageFile, download } from './kit.js';

if(tool==='keyword-extractor'){
  const stop=new Set('a an and are as at be been but by can could did do does for from had has have how i in is it its just may more most my no of on or our out so than that the their them then there these they this those to too up use very was we were what when which who will with would you your'.split(' '));
  controls.append(area('source','English text','A browser tool can process a local file. A local file can stay on the device. The browser tool returns the result.',7),
    fields(select('length','Word or phrase length',['1','2','3']),number('maximum','Max results',30,1,150,1),toggle('skip','Exclude common English stop words',true)));
  controls.append(button('Extract keywords',()=>{
    validate();result.replaceChildren();
    const source=$('#source').value;
    check(source.trim()&&source.length<=250000,'Enter up to 250,000 characters.');
    const counts=new Map(),length=num('length'),filter=$('#skip').checked;
    for(const part of source.toLocaleLowerCase('en').split(/[.!?;:\r\n]+/)){
      const words=part.match(/[\p{L}\p{N}]+(?:['’][\p{L}]+)*/gu)||[];
      for(let i=0;i<=words.length-length;i++){
        const group=words.slice(i,i+length);
        if(filter&&group.some(w=>stop.has(w)))continue;
        const phrase=group.join(' ');
        counts.set(phrase,(counts.get(phrase)||0)+1);
      }
    }
    const rows=[...counts].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0])).slice(0,num('maximum'));
    check(rows.length,'No words match those settings.');
    result.append(table(['Keyword or phrase','Occurrences'],rows),button('Download CSV',()=>csv([['Keyword or phrase','Occurrences'],...rows],tool)));
  },true));
}
if(tool==='zstandard-extractor'){
  let source;
  controls.append(file('source','Choose a .zst file','.zst,.zstd',f=>{source=f;result.replaceChildren(note(f.name));}),
    button('Extract Zstandard file',async()=>{
      check(source&&source.size<=32*1048576,'Choose a .zst file up to 32 MiB.');
      const selected=source;result.replaceChildren(note('Extracting…'));
      try{
        const cap=64*1048576,chunks=[];
        let total=0, stream;
        const add=chunk=>{
          total+=chunk.byteLength;
          check(total<=cap,'Decompressed data exceeds the 64 MiB limit.');
          if(chunk.byteLength)chunks.push(chunk.slice());
        };
        try{stream=new DecompressionStream('zstd');}catch{}
        if(stream){
          const reader=selected.stream().pipeThrough(stream).getReader();
          try{while(true){const {value,done}=await reader.read();if(done)break;add(value);}}
          catch(e){await reader.cancel().catch(()=>{});throw e;}
          finally{reader.releaseLock();}
        }else{
          const {Decompress}=await import('https://cdn.jsdelivr.net/npm/fzstd@0.1.1/esm/index.mjs');
          const decoder=new Decompress(add);
          for await(const chunk of selected.stream())decoder.push(chunk);
          decoder.push(new Uint8Array(),true);
        }
        if(source!==selected)return;
        const blob=new Blob(chunks,{type:'application/octet-stream'});
        const name=selected.name.replace(/\.(?:zst|zstd)$/i,'')||'extracted.bin';
        result.replaceChildren(note(total.toLocaleString()+' bytes extracted.'),button('Download '+name,()=>download(blob,name),true));
      }catch(error){if(source===selected)result.replaceChildren();throw error;}
    },true));
}
if(tool==='jpeg-quality-inspector'){
  let source;
  const reference=[16,11,10,16,24,40,51,61,12,12,14,19,26,58,60,55,14,13,16,24,40,57,69,56,14,17,22,29,51,87,80,62,18,22,37,56,68,109,103,77,24,35,55,64,81,104,113,92,49,64,78,87,103,121,120,101,72,92,95,98,112,100,103,99];
  const zigzag=Array.from({length:64},(_,i)=>i).sort((a,b)=>{
    const sum=i=>i%8+Math.floor(i/8);
    return sum(a)-sum(b)||(sum(a)%2===0?a-b:b-a)*-1;
  });
  function inspect(bytes){
    check(bytes[0]===255&&bytes[1]===216,'This is not a JPEG file.');
    const tables=[];
    for(let p=2;p<bytes.length;){
      check(bytes[p++]===255,'Invalid JPEG marker.');
      while(bytes[p]===255)p++;
      const marker=bytes[p++];
      if(marker===0xda||marker===0xd9)break;
      if(marker===0x01||marker>=0xd0&&marker<=0xd7)continue;
      const size=bytes[p]*256+bytes[p+1],end=p+size;
      check(size>=2&&end<=bytes.length,'JPEG metadata ends unexpectedly.');
      if(marker===0xdb){
        let i=p+2;
        while(i<end){
          const header=bytes[i++],precision=header>>4,id=header&15;
          check(precision<=1&&i+64*(precision+1)<=end,'Invalid JPEG quantization table.');
          const values=[];
          for(let j=0;j<64;j++)values.push(precision?bytes[i++]*256+bytes[i++]:bytes[i++]);
          tables.push({id,values});
        }
      }
      p=end;
    }
    return tables;
  }
  controls.append(file('source','JPEG image','.jpg,.jpeg,image/jpeg',f=>{source=f;result.replaceChildren(note(f.name));}),
    button('Inspect JPEG quality',async()=>{
      check(source&&source.size<=32*1048576,'Choose a JPEG up to 32 MiB.');
      const picked=source, tables=inspect(new Uint8Array(await picked.arrayBuffer()));
      if(source!==picked)return;
      check(tables.length,'No quantization tables found.');
      const first=tables.find(t=>t.id===0)||tables[0];
      const scores=Array.from({length:100},(_,n)=>{
        const q=n+1,scale=q<50?Math.floor(5000/q):200-q*2;
        const expected=zigzag.map(i=>Math.max(1,Math.min(255,Math.floor((reference[i]*scale+50)/100))));
        return {q,error:expected.reduce((sum,v,i)=>sum+Math.abs(v-first.values[i]),0)/64};
      }).sort((a,b)=>a.error-b.error);
      const best=scores[0];
      result.replaceChildren(note('Estimated encoder quality: '+best.q+'/100 · '+(best.error===0?'exact standard luminance table match':'approximate standard table match')+'.'),
        note('Quality scales differ by encoder. Custom tables can make this estimate inaccurate.'),
        table(['Table ID','Minimum','Maximum','Est. mean value'],tables.map(t=>[t.id,Math.min(...t.values),Math.max(...t.values),(t.values.reduce((a,b)=>a+b,0)/64).toFixed(2)])));
    },true));
}
if(tool==='png-to-svg-vectorizer'){
  let source;
  controls.append(file('source','Choose a PNG or JPG','image/png,image/jpeg',f=>{source=f;result.replaceChildren(note(f.name));}),
    fields(number('threshold','Brightness threshold',128,1,254,1), number('max','Maximum trace dimension',320,64,768,1),
      select('polarity','Trace',['Dark shapes','Light shapes']),toggle('white','White background')));
  controls.append(button('Vectorize image',async()=>{
    validate();check(source&&source.size<=12*1048576,'Choose an image up to 12 MiB.');
    const file=source, threshold=num('threshold'),max=num('max'),dark=val('polarity')==='Dark shapes',white=$('#white').checked;
    const picture=await imageFile(file);
    if(source!==file)return;
    const scale=Math.min(1,max/Math.max(picture.width,picture.height));
    const width=Math.max(1,Math.round(picture.width*scale)),height=Math.max(1,Math.round(picture.height*scale));
    const c=h('canvas',{width,height}),context=c.getContext('2d');context.drawImage(picture,0,0,width,height);
    const pixels=context.getImageData(0,0,width,height).data, rectangles=[];
    let prior=new Map();
    for(let y=0;y<height;y++){
      const runs=new Map();
      let start=-1;
      for(let x=0;x<=width;x++){
        const p=(y*width+x)*4, lum=(pixels[p]*77+pixels[p+1]*150+pixels[p+2]*29)/256;
        const active=x<width&&pixels[p+3]>=128&&(dark?lum<threshold:lum>=threshold);
        if(active&&start<0)start=x;
        if(!active&&start>=0){
          const key=start+':'+x, prev=prior.get(key);
          if(prev){prev.h++;runs.set(key,prev);}
          else{const box={x:start,y,w:x-start,h:1};rectangles.push(box);runs.set(key,box);}
          start=-1;
        }
      }
      prior=runs;
    }
    check(rectangles.length&&rectangles.length<=40000,'No suitable trace, or too many shapes. Adjust the threshold or lower the trace dimension.');
    const path=rectangles.map(r=>'M'+r.x+' '+r.y+'h'+r.w+'v'+r.h+'h-'+r.w+'z').join('');
    const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+picture.width+'" height="'+picture.height+'" viewBox="0 0 '+width+' '+height+'">'+
      (white?'<rect width="100%" height="100%" fill="white"/>':'')+'<path fill="black" d="'+path+'"/></svg>';
    const blob=new Blob([svg],{type:'image/svg+xml'}),url=URL.createObjectURL(blob);
    const preview=h('img',{src:url,alt:'Vector silhouette preview',style:'max-height:460px;display:block;margin:auto;background:var(--field)'});
    preview.onload=preview.onerror=()=>URL.revokeObjectURL(url);
    result.replaceChildren(preview,note(rectangles.length+' merged shapes at '+width+' × '+height+' trace resolution.'),button('Download SVG',()=>download(blob,'traced-image.svg'),true));
  },true));
}
