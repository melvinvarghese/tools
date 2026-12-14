import { $, h, tool, controls, result, fields, field, number, select, file, button, note, bar, block, check, problem, validate, val, num, date, canvas, imageFile, fit, download, saveImage, canvasToBlob, loadLib, table, copy, debounce } from './kit.js';
import { fmtBytes, downloadZip } from './site.js';

const psc=tool==='kerala-psc-photo-maker', signature=tool==='signature-resize-to-kb', collage=tool==='image-collage-maker';
const metadata=tool==='image-metadata-viewer', compare=tool==='image-comparison-slider', ascii=tool==='image-to-ascii', pixel=tool==='pixel-art-generator';
const negative=tool==='photo-negative',rounded=tool==='rounded-image-corners',instant=tool==='polaroid-photo-maker',thumb=tool==='youtube-thumbnail-maker',grid=tool==='instagram-grid-splitter';
let images=[],files=[],loading=0,revision=0;
async function load(list){
  const ticket=++loading;revision++;result.replaceChildren();images=[];
  files=Array.isArray(list)?list:[list];
  check(files.length<=24&&files.reduce((n,f)=>n+f.size,0)<=100*1024**2,'Choose up to 24 images totalling at most 100 MB.');
  const ready=[];
  for(const f of files){
    const img=await imageFile(f);
    if(ticket!==loading)return;
    if(collage){
      const s=Math.min(1,1200/Math.max(img.width,img.height)),c=canvas(img.width*s,img.height*s);
      c.getContext('2d').drawImage(img,0,0,c.width,c.height);ready.push(c);
    }else ready.push(img);
  }
  images=ready;await render();
}
if(compare){
  const pick=(i,title)=>file('file'+i,title,'image/*',async f=>{
    images[i]=null; revision++; result.replaceChildren();
    const img=await imageFile(f);
    if($('#file'+i).files[0]===f){images[i]=img;await render();}
  });
  controls.append(fields(pick(0,'Before'),pick(1,'After')));
}else controls.append(file('image',collage?'Choose photos together':'Choose image',metadata?'image/*': 'image/jpeg,image/png,image/webp,image/avif,image/gif',load,collage));
const range=(key,title,v,min=0,max=100)=>field(key,title,v,{type:'range',min,max});
const colour=(value='#ffffff')=>field('colour','Colour',value,{type:'color'});
if(psc)controls.append(fields(field('name','Candidate name','',{maxlength:45}),field('date','Date photo was taken','',{type:'date',max:date()})),
  fields(range('zoom','Zoom',100,100,300),range('x','Horizontal position',50),range('y','Vertical position',50)),
  note('Preset: 150 × 200 pixels, JPG under 30 KB. Confirm the latest instructions for your application.'));
if(signature)controls.append(fields(number('width','Width (px)',140,20,3000,1),number('height','Height (px)',60,15,3000,1),number('limit','Maximum KB',20,1,5000,1)));
if(collage)controls.append(fields(number('columns','Columns',2,1,6,1),number('gap','Gap (px)',10,0,100,1),colour()));
if(compare)controls.append(range('split','Before / after divider',50));
if(ascii)controls.append(fields(number('width','Characters per line',80,10,200,1),select('shade','Background',['Light','Dark'])));
if(pixel)controls.append(fields(number('width','Blocks across',48,4,300,1),number('levels','Levels per channel',4,2,32,1)));
if(negative)controls.append(select('mode','Negative',['Colour','Greyscale']));
if(rounded)controls.append(range('radius','Corner radius (%)',20,0,50));
if(instant)controls.append(fields(field('caption','Caption','',{maxlength:55}),colour()));
if(thumb)controls.append(fields(field('title','Headline','Your title',{maxlength:85}),select('place','Text position',['Bottom','Middle','Top']),colour('#ffd400')));
if(grid)controls.append(number('rows','Rows of three',3,1,6,1));

function text(ctx,t,x,y,w,px){
  ctx.font='bold '+px+'px Arial, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(t,x,y,w);
}
function normal(img){
  const scale=Math.min(1,4000/Math.max(img.width,img.height));
  const c=canvas(img.width*scale,img.height*scale);
  c.getContext('2d').drawImage(img,0,0,c.width,c.height);
  return c;
}
async function compact(img,mine){
  const w=psc?150:num('width'),ht=psc?200:num('height'),limit=psc?29999:num('limit')*1000;
  const c=canvas(w,ht),ctx=c.getContext('2d');
  if(psc){
    const k=Math.max(w/img.width,168/img.height)*num('zoom')/100;
    const a=img.width*k,b=img.height*k;
    ctx.drawImage(img,(w-a)*num('x')/100,(168-b)*num('y')/100,a,b);
    ctx.fillStyle='white';ctx.fillRect(0,168,150,32);ctx.fillStyle='black';
    text(ctx,val('name')||'Name',75,176,144,12);
    text(ctx,val('date').split('-').reverse().join('-')||'DD-MM-YYYY',75,192,144,11);
  }else fit(ctx,img,0,0,w,ht);
  let blob;
  for(let quality=.98;quality>.01;quality-=.04){
    blob=await canvasToBlob(c,'image/jpeg',quality);
    if(mine!==revision)return;
    if(blob&&blob.size<=limit)break;
  }
  check(blob&&blob.size<=limit,'Cannot meet this limit at these dimensions. Reduce the size or choose a higher KB limit.');
  const preview=await imageFile(blob);
  if(mine!==revision)return;
  result.append(block('paper',preview),bar(h('strong',{},w+' × '+ht+' · '+blob.size.toLocaleString()+' bytes'),
    button('Save JPG',()=>{
      if(psc)check(val('name')&&val('date'),'Enter your name and the date the photograph was taken.');
      download(blob,tool+'.jpg');
    },true)));
}
async function inspect(img,mine){
  const f=files[0],rows=[['Name',f.name],['Type',f.type],['Size',fmtBytes(f.size)],['Dimensions',img.width+' × '+img.height]];
  const mod=await loadLib('exifr');
  const tags=await (mod.default||mod).parse(f);
  if(mine!==revision)return;
  const entries=Object.entries(tags||{}).filter(([,v])=>!ArrayBuffer.isView(v)).map(([k,v])=>[k,String(v).slice(0,500)]);
  result.append(table(['Field','Value'],rows.concat(entries)),note(entries.length?'Metadata may include GPS coordinates. Review before sharing.':'No supported EXIF tags were found.'),
    button('Save JSON',()=>download(new Blob([JSON.stringify(Object.fromEntries(rows.concat(entries)),null,2)],{type:'application/json'}),'metadata.json')));
}
function asciiArt(img){
  const width=num('width'),height=Math.max(1,Math.round(width*img.height/img.width*.49));
  check(height<=1200,'Reduce the width for this tall image.');
  const c=canvas(width,height),g=c.getContext('2d');g.drawImage(img,0,0,width,height);
  const data=g.getImageData(0,0,width,height).data,light=val('shade')==='Light',palette=light?'@%#*+=-:. ':' .:-=+*#%@';
  let s='';
  for(let i=0;i<data.length;i+=4){
    s+=palette[Math.round((.299*data[i]+.587*data[i+1]+.114*data[i+2])*9/255)];
    if((i/4+1)%width===0)s+='\n';
  }
  result.append(h('pre',{class:'scroll',style:'padding:12px;font:10px/1 monospace;white-space:pre;'+(light?'background:white;color:black':'background:black;color:white')},s),
    bar(button('Copy text',e=>copy(s,e.currentTarget)),button('Download TXT',()=>download(new Blob([s],{type:'text/plain'}),'ascii.txt'))));
}
function collageImage(){
  const cols=Math.min(num('columns'),images.length),rows=Math.ceil(images.length/cols);
  const gap=num('gap'),side=Math.min(900,Math.floor((4200-gap*(Math.max(cols,rows)+1))/Math.max(cols,rows)));
  check(side>=100,'Reduce the gap or use more columns.');
  const c=canvas((side+gap)*cols+gap,(side+gap)*rows+gap),g=c.getContext('2d');
  g.fillStyle=val('colour');g.fillRect(0,0,c.width,c.height);
  const list=block('stack');
  images.forEach((img,i)=>{
    fit(g,img,gap+i%cols*(side+gap),gap+Math.floor(i/cols)*(side+gap),side,side,true);
    const up=button('Move up',()=>{
      [images[i-1],images[i]]=[images[i],images[i-1]];
      [files[i-1],files[i]]=[files[i],files[i-1]];render();
    });
    up.disabled=i===0;list.append(bar(h('strong',{},files[i].name),up));
  });
  result.append(list);return c;
}
function tileGrid(img){
  const rows=num('rows'),side=Math.min(1080,Math.floor(Math.min(img.width/3,img.height/rows)));
  check(side>=1,'Choose a larger image.');
  const c=canvas(side*3,side*rows),g=c.getContext('2d');
  fit(g,img,0,0,c.width,c.height,true);
  const gallery=block('gallery');gallery.style.gridTemplateColumns='repeat(3,minmax(0,1fr))';
  const tiles=[];
  for(let i=0;i<rows*3;i++){
    const tile=canvas(side,side);tile.getContext('2d').drawImage(c,i%3*side,Math.floor(i/3)*side,side,side,0,0,side,side);
    tiles.push(tile);gallery.append(tile);
  }
  result.append(gallery,bar(h('strong',{},tiles.length+' tiles · '+side+' × '+side+' px'),
    button('Download ZIP',async()=>downloadZip(await Promise.all(tiles.map(async(t,i)=>({name:String(i+1).padStart(2,'0')+'.png',blob:await canvasToBlob(t)}))),'tiles.zip'),true)));
}
async function render(){
  const mine=++revision;result.replaceChildren();problem();
  const img=images[0];if(!img||compare&&!images[1])return;
  try{
    validate();
    if(signature||psc)return await compact(img,mine);
    if(metadata)return await inspect(img,mine);
    if(ascii)return asciiArt(img);
    if(grid)return tileGrid(img);
    let c;
    if(collage)c=collageImage();
    if(compare){
      c=normal(img);const g=c.getContext('2d'),x=c.width*num('split')/100;
      g.save();g.beginPath();g.rect(x,0,c.width-x,c.height);g.clip();
      g.fillStyle='white';g.fillRect(0,0,c.width,c.height);fit(g,images[1],0,0,c.width,c.height);g.restore();
      if(x>0&&x<c.width){g.fillStyle='#ffd400';g.fillRect(x,0,Math.max(2,c.width/400),c.height);}
    }
    if(pixel){
      const w=num('width'),height=Math.max(1,Math.round(img.height*w/img.width)),step=255/(num('levels')-1);
      check(height<=2000,'Reduce the block count for this tall photo.');
      const mini=canvas(w,height),g=mini.getContext('2d');g.drawImage(img,0,0,w,height);
      const p=g.getImageData(0,0,w,height);
      for(let i=0;i<p.data.length;i++)if(i%4!==3)p.data[i]=Math.round(p.data[i]/step)*step;
      g.putImageData(p,0,0);
      const factor=Math.max(1,Math.floor(1800/Math.max(w,height)));
      c=canvas(w*factor,height*factor);const out=c.getContext('2d');out.imageSmoothingEnabled=false;out.drawImage(mini,0,0,c.width,c.height);
    }
    if(negative){
      c=normal(img);const g=c.getContext('2d'),p=g.getImageData(0,0,c.width,c.height),data=p.data,grey=val('mode')==='Greyscale';
      for(let i=0;i<data.length;i+=4){
        const l=.299*data[i]+.587*data[i+1]+.114*data[i+2];
        for(let j=0;j<3;j++)data[i+j]=255-(grey?l:data[i+j]);
      }
      g.putImageData(p,0,0);
    }
    if(rounded){
      c=normal(img);const g=c.getContext('2d');g.clearRect(0,0,c.width,c.height);
      g.beginPath();g.roundRect(0,0,c.width,c.height,Math.min(c.width,c.height)*num('radius')/100);g.clip();g.drawImage(img,0,0,c.width,c.height);
    }
    if(instant||thumb){
      c=canvas(instant?1200:1280,instant?1390:720);const g=c.getContext('2d');
      if(instant){
        g.fillStyle=val('colour');g.fillRect(0,0,c.width,c.height);
        fit(g,img,65,65,1070,1070,true);
        const rgb=val('colour').slice(1).match(/../g).map(x=>parseInt(x,16));
        g.fillStyle=rgb[0]+rgb[1]+rgb[2]>380?'#141618':'#fff';text(g,val('caption'),600,1250,1070,68);
      }else{
        fit(g,img,0,0,1280,720,true);
        const y={Top:125,Middle:360,Bottom:595}[val('place')];
        g.fillStyle='rgba(0,0,0,.78)';g.fillRect(0,y-102,1280,204);
        g.fillStyle=val('colour');g.fillRect(0,y-102,18,204);g.fillStyle='white';text(g,val('title'),640,y,1150,102);
      }
    }
    result.append(block(rounded?'preview':'paper',c),bar(h('strong',{},c.width+' × '+c.height+' px'),button('Save PNG',()=>saveImage(c,tool),true)));
  }catch(e){if(mine===revision)problem(e);}
}
const schedule=debounce(render,80);
controls.oninput=e=>{if(e.target.type!=='file'){revision++;result.replaceChildren();schedule();}};
