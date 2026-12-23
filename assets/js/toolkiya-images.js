
import { $, h, controls,result,tool, file, fields, field, number, select, check, button, bar, note, val, num, validate, imageFile, canvasToBlob, download } from './kit.js';

const sticker=tool==='whatsapp-sticker-maker',card=tool==='festival-greeting-maker';
let picture, revision=0;
const canvas=(width,height)=>h('canvas',{width,height,role:'img','aria-label':'Output preview'});
const picker=file('photo',card?'Choose a photo (optional)':'Choose a photo','image/*',async f=>{
  check(f.size<=20*1024*1024,'Choose a photo up to 20 MiB.');
  const id=++revision;
  picture=null;result.replaceChildren(note('Loading photo…'));
  const loaded=await imageFile(f);
  if(revision!==id)return;
  picture=loaded;
  result.replaceChildren(note(f.name+' ready.'));
});
controls.append(picker);
const palettes={
  Diwali:['#2b1945','#e9a255','#fff0c9','Happy Diwali'],
  Onam:['#103e30','#ffb636','#fff5ce','Happy Onam'],
  Eid:['#17314a','#82cfbf','#fff3d2','Eid Mubarak'],
  Christmas:['#562638','#e3ab60','#fff2e2','Merry Christmas'],
  'New Year':['#172e52','#a1cdfa','#fff7df','Happy New Year']
};
if(card)controls.append(fields(select('festival','Festival',Object.keys(palettes)),field('heading','Custom headline (optional)','',{maxlength:42}),
  field('message','Message','Wishing you joy and good company.',{maxlength:120}),field('name','From','',{maxlength:44})));
if(sticker)controls.append(fields(select('crop','Image fit',['Fit entire photo','Square centre crop']),number('padding','Padding (px)',24,0,100,1),
  select('shape','Shape',['Rounded square','Circle','Square']),select('outline','Outline',['None','White','Black'])));
if(!card&&!sticker)controls.append(fields(select('method','Background removal',['AI portrait cutout','Solid background from edges']),
  number('tolerance','Solid background tolerance',42,0,180,1)),note('AI portrait mode downloads a vision model on first use. For a product on an even background, choose solid background removal.'));
let segmenter;
async function portrait(c){
  if(!segmenter)segmenter=(async()=>{
    const base='https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.21';
    const {FilesetResolver,ImageSegmenter}=await import(base+'/vision_bundle.mjs');
    return ImageSegmenter.createFromOptions(await FilesetResolver.forVisionTasks(base+'/wasm'),{
      baseOptions:{modelAssetPath:'https://storage.googleapis.com/mediapipe-models/image_segmenter/selfie_segmenter/float16/1/selfie_segmenter.tflite'},
      runningMode:'IMAGE',outputConfidenceMasks:true,outputCategoryMask:false
    });
  })().catch(e=>{segmenter=null;throw e;});
  const engine=await segmenter;
  const context=c.getContext('2d'),pixels=context.getImageData(0,0,c.width,c.height);
  engine.segment(c,r=>{
    const mask=r.confidenceMasks[1]||r.confidenceMasks[0];
    check(mask,'The model returned no portrait mask.');
    const values=mask.getAsFloat32Array(), w=mask.width,h=mask.height;
    for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++){
      const score=values[Math.floor(y*h/c.height)*w+Math.floor(x*w/c.width)];
      pixels.data[(y*c.width+x)*4+3]*=Math.min(1,Math.max(0,(score-.18)/.65));
    }
  });
  context.putImageData(pixels,0,0);
}
function solid(c,tolerance){
  const ctx=c.getContext('2d'),{width:w,height:h}=c;
  const pixels=ctx.getImageData(0,0,w,h), d=pixels.data;
  const ref=[0,w-1,(h-1)*w,w*h-1].map(i=>[d[i*4],d[i*4+1],d[i*4+2]]);
  const seen=new Uint8Array(w*h),queue=new Int32Array(w*h);
  let head=0,tail=0;
  function add(i){
    if(seen[i])return;
    seen[i]=1;
    const k=i*4;
    if(!d[k+3]||ref.some(([r,g,b])=>Math.hypot(r-d[k],g-d[k+1],b-d[k+2])<=tolerance))queue[tail++]=i;
  }
  for(let x=0;x<w;x++){add(x);add((h-1)*w+x);}
  for(let y=0;y<h;y++){add(y*w);add(y*w+w-1);}
  while(head<tail){
    const i=queue[head++];d[i*4+3]=0;
    if(i%w)add(i-1);if(i%w!==w-1)add(i+1);
    if(i>=w)add(i-w);if(i<(h-1)*w)add(i+w);
  }
  ctx.putImageData(pixels,0,0);
}
function fit(ctx,im,x,y,w,h,crop){
  const scale=(crop?Math.max:Math.min)(w/im.width,h/im.height);
  const width=im.width*scale,height=im.height*scale;
  ctx.drawImage(im,x+(w-width)/2,y+(h-height)/2,width,height);
}
function text(ctx,s,y,size,font,width){
  ctx.font=size+'px '+font;
  if(s)ctx.fillText(s,540,y,width);
}
controls.append(button(card?'Make greeting card':sticker?'Make sticker':'Remove background',async()=>{
  validate();
  check(card||picture,'Choose a photo first.');
  const im=picture,id=revision;
  const limit=im?Math.min(1,1800/Math.max(im.width,im.height)):1;
  const c=card?canvas(1080,1080):sticker?canvas(512,512):canvas(Math.max(1,Math.round(im.width*limit)),Math.max(1,Math.round(im.height*limit)));
  const ctx=c.getContext('2d',{willReadFrequently:true});
  result.replaceChildren(note('Processing…'));
  try{
    if(card){
      const [bg,accent,ink,defaultTitle]=palettes[val('festival')];
      ctx.fillStyle=bg;ctx.fillRect(0,0,1080,1080);
      ctx.strokeStyle=accent;ctx.lineWidth=4;ctx.strokeRect(40,40,1000,1000);ctx.strokeRect(57,57,966,966);
      ctx.fillStyle=accent;
      for(let i=0;i<12;i++){
        const angle=i*Math.PI/6,x=540+410*Math.cos(angle),y=540+410*Math.sin(angle);
        ctx.beginPath();ctx.arc(x,y,7,0,Math.PI*2);ctx.fill();
      }
      if(im){ctx.save();ctx.beginPath();ctx.roundRect(320,155,440,350,24);ctx.clip();fit(ctx,im,320,155,440,350,true);ctx.restore();}
      else{ctx.beginPath();ctx.arc(540,330,105,0,Math.PI*2);ctx.stroke();ctx.font='90px serif';ctx.textAlign='center';ctx.fillText('✦',540,361);}
      ctx.textAlign='center';ctx.fillStyle=ink;
      text(ctx,val('heading')||defaultTitle,650,88,'Georgia, serif',840);
      text(ctx,val('message'),780,40,'Arial, sans-serif',820);
      text(ctx,val('name'),905,36,'Arial, sans-serif',760);
    }else if(sticker){
      const pad=num('padding'),side=512-2*pad;
      ctx.save();ctx.beginPath();
      if(val('shape')==='Circle')ctx.arc(256,256,side/2,0,2*Math.PI);
      else ctx.roundRect(pad,pad,side,side,val('shape')==='Square'?0:side*.2);
      ctx.clip();fit(ctx,im,pad,pad,side,side,val('crop')==='Square centre crop');
      if(val('outline')!=='None'){ctx.lineWidth=12;ctx.strokeStyle=val('outline');ctx.stroke();}
      ctx.restore();
    }else{
      ctx.drawImage(im,0,0,c.width,c.height);
      if(val('method')==='Solid background from edges')solid(c,num('tolerance'));
      else await portrait(c);
    }
    if(id!==revision)return;
    const mode=sticker?'image/webp':'image/png';
    const blob=await canvasToBlob(c,mode,.85);
    check(blob&&blob.type===mode,'This browser could not export the requested image format.');
    if(id!==revision)return;
    result.replaceChildren(c,note(c.width+' × '+c.height+' pixels'),
      bar(button(sticker?'Download WebP':'Download PNG',()=>download(blob,tool+(sticker?'.webp':'.png')),true),
        ...(sticker?[button('Download PNG',async()=>download(await canvasToBlob(c),tool+'.png'))]:[])));
  }catch(error){if(revision===id)result.replaceChildren();throw error;}
},true));
