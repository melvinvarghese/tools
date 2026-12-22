
import { $, h, controls, result, tool, fields, field, number, select, toggle, button, bar, note, file, validate, check, problem, num, val, imageFile, canvasToBlob, download, csv } from './kit.js';
import { downloadZip } from './site.js';
import { effects, imageHistogram, adjustPixels } from './image-adjustments.js';

const batch=tool==='bulk-image-editor', histogram=tool==='image-histogram', channel=tool==='image-rgb-channels';
let selected=[];
const picker=file('photos',batch?'Choose up to 30 photos':'Choose an image','image/*',value=>{
  selected=[];result.replaceChildren();
  const files=Array.isArray(value)?value:[value];
  check(files.length<=30,'Choose at most 30 images per batch.');
  selected=files;
  result.append(note(files.length+' image'+(files.length===1?'':'s')+' ready.'));
},batch);
controls.append(picker);
const slider=(id,label,value,min,max)=>number(id,label,value,min,max,1);
function surface(width,height) {
  const canvas=h('canvas',{width,height}),ctx=canvas.getContext('2d',{willReadFrequently:true});
  check(ctx && width*height<=16000000,'Use images up to 16 megapixels.');
  return {canvas,ctx};
}
async function load(file) {
  const image=await imageFile(file);
  check(image.naturalWidth*image.naturalHeight<=16000000,'Use images up to 16 megapixels.');
  return image;
}
async function png(canvas) {
  const blob=await canvasToBlob(canvas);
  check(blob,'Could not export the image.');
  return blob;
}

if(histogram||channel) controls.append(button(histogram?'Show histogram':'Extract RGB channels',async()=>{
  check(selected.length,'Choose an image first.');
  const source=selected[0], image=await load(source);
  if(selected[0]!==source)return;
  const {canvas,ctx}=surface(image.naturalWidth,image.naturalHeight);
  ctx.drawImage(image,0,0);
  const pixels=ctx.getImageData(0,0,canvas.width,canvas.height);
  result.replaceChildren();
  if(histogram){
    const bins=imageHistogram(pixels.data);
    const widths=['Red','Green','Blue','Luminance'];
    const root=h('div',{class:'fields'});
    for(const [i,values] of bins.entries()){
      const chart=surface(256,110);
      const max=Math.max(1,...values);
      chart.ctx.fillStyle='#f3f4f6';chart.ctx.fillRect(0,0,256,110);
      chart.ctx.fillStyle=['#b91c1c','#15803d','#1d4ed8','#333740'][i];
      values.forEach((count,x)=>{const ht=100*count/max;chart.ctx.fillRect(x,110-ht,1,ht);});
      chart.canvas.setAttribute('role','img');
      chart.canvas.setAttribute('aria-label',widths[i]+' histogram');
      root.append(h('div',{class:'stack'},h('strong',{},widths[i]),chart.canvas));
    }
    result.append(root,note('Each panel uses its own vertical scale. Fully transparent pixels are excluded.'),
      button('Download histogram CSV',()=>csv([['Intensity',...widths],...Array.from({length:256},(_,i)=>[i,...bins.map(series=>series[i])])],tool)));
  }else{
    result.append(note('Each grayscale PNG shows one channel’s intensity. Transparency is preserved.'));
    const grid=h('div',{class:'fields'});
    for(const [c,name] of ['Red','Green','Blue'].entries()){
      for(let i=0;i<pixels.data.length;i+=4){const level=pixels.data[i+c];pixels.data.fill(level,i,i+3);}
      ctx.putImageData(pixels,0,0);
      const blob=await png(canvas),thumb=await imageFile(blob);
      thumb.alt=name+' channel preview';
      grid.append(h('div',{class:'stack'},h('strong',{},name),thumb,button('Save '+name+' PNG',()=>download(blob,name.toLowerCase()+'-channel.png'))));
      ctx.drawImage(image,0,0);
      pixels.data.set(ctx.getImageData(0,0,canvas.width,canvas.height).data);
    }
    if(selected[0]===source)result.append(grid);
  }
},true));
else {
  controls.append(
    ...(batch?[fields(
      slider('crop','Trim each edge (%)',0,0,45),select('rotate','Rotate',[['0','None'],['90','90° clockwise'],['180','180°'],['270','90° counterclockwise']]),
      toggle('flip-x','Flip horizontally'),toggle('flip-y','Flip vertically')
    )]:[]),
    fields(slider('round','Corner radius (% of short side)',0,0,50),slider('blur','Blur radius (px)',0,0,32),
      select('mono','Colour filter',['None','Grayscale','Sepia','Invert']),
      slider('brightness','Brightness (%)',100,0,200),slider('contrast','Contrast (%)',100,0,200),slider('saturation','Saturation (%)',100,0,300),slider('hue','Hue shift (degrees)',0,-360,360)),
    fields(select('effect','Special effect',effects),slider('strength','Effect strength (%)',100,0,100),
      slider('threshold','Threshold (0–255)',128,0,255),slider('levels','Posterize levels',5,2,32),
      field('tint','Tint colour','#4466aa',{type:'color'})),
    fields(slider('red','Red channel (%)',100,0,200),slider('green','Green channel (%)',100,0,200),slider('blue','Blue channel (%)',100,0,200),
      number('gamma','Gamma',1,.1,5),number('exposure','Exposure (stops)',0,-4,4)),
    fields(select('format','Output format',[['image/png','PNG (supports transparency)'],['image/jpeg','JPEG (white background)'],['image/webp','WebP (supports transparency)']]))
  );
  const fieldset=h('fieldset',{class:'stack',style:'border:0;padding:0;margin:0;min-width:0'});
  fieldset.append(...controls.children);
  controls.append(fieldset);
  function settings(){
    const out={};
    for(const el of fieldset.querySelectorAll(':is(select,input):not([type=file])')){
      out[el.id]=el.type==='number'?el.valueAsNumber:el.type==='checkbox'?el.checked:el.value;
    }
    return out;
  }
  async function render(file,o){
    const im=await load(file),crop=(o.crop||0)/100,rotation=Number(o.rotate||0);
    const sx=Math.floor(im.naturalWidth*crop),sy=Math.floor(im.naturalHeight*crop);
    const iw=im.naturalWidth-2*sx,ih=im.naturalHeight-2*sy;
    const swapped=rotation%180!==0;
    const {canvas,ctx}=surface(swapped?ih:iw,swapped?iw:ih);
    const w=canvas.width,ht=canvas.height;
    ctx.save();ctx.translate(w/2,ht/2);ctx.rotate(rotation*Math.PI/180);
    ctx.scale(o['flip-x']?-1:1,o['flip-y']?-1:1);
    const mono={None:'',Grayscale:'grayscale(1)',Sepia:'sepia(1)',Invert:'invert(1)'};
    ctx.filter='brightness('+o.brightness+'%) contrast('+o.contrast+'%) saturate('+o.saturation+'%) hue-rotate('+o.hue+'deg) blur('+o.blur+'px) '+mono[o.mono];
    ctx.drawImage(im,sx,sy,iw,ih,-iw/2,-ih/2,iw,ih);ctx.restore();
    if(o.effect==='pixelate'&&o.strength){
      const factor=1+o.strength/5;
      const small=surface(Math.max(1,Math.round(w/factor)),Math.max(1,Math.round(ht/factor)));
      small.ctx.drawImage(canvas,0,0,small.canvas.width,small.canvas.height);
      ctx.clearRect(0,0,w,ht);ctx.imageSmoothingEnabled=false;ctx.drawImage(small.canvas,0,0,w,ht);ctx.imageSmoothingEnabled=true;
    }
    if(o.effect==='glow'&&o.strength){
      const copy=surface(w,ht);copy.ctx.drawImage(canvas,0,0);
      ctx.save();ctx.globalCompositeOperation='screen';ctx.globalAlpha=o.strength/160;ctx.filter='blur(8px)';ctx.drawImage(copy.canvas,0,0);ctx.restore();
    }
    const raw=ctx.getImageData(0,0,w,ht);ctx.putImageData(adjustPixels(raw,o),0,0);
    if(o.round){
      ctx.save();ctx.globalCompositeOperation='destination-in';ctx.beginPath();
      ctx.roundRect(0,0,w,ht,Math.min(w,ht)*o.round/100);
      ctx.fill();ctx.restore();
    }
    if(o.format==='image/jpeg'){
      ctx.save();ctx.globalCompositeOperation='destination-over';ctx.fillStyle='#fff';ctx.fillRect(0,0,w,ht);ctx.restore();
    }
    const blob=await canvasToBlob(canvas,o.format,.92);
    check(blob && blob.type===o.format,'The browser could not export the chosen format.');
    return blob;
  }
  const ext=type=>type==='image/jpeg'?'jpg':type.split('/')[1];
  async function run(previewOnly){
    validate();check(selected.length,'Choose at least one image.');
    const list=[...selected],o=settings(),entries=[];
    let total=0;
    const used=new Set(),failures=[];
    result.replaceChildren(note('Working…'));fieldset.disabled=true;
    try{
      for(const [i,source] of (previewOnly?list.slice(0,1):list).entries()){
        try {
          const blob=await render(source,o);
          total+=blob.size;
          check(total<=160*1024*1024,'Output exceeds 160 MB. Divide the batch into smaller groups.');
          const stem=source.name.replace(/\.[^.]+$/,'').replace(/[<>:"/\\|?*\u0000-\u001f]/g,'_').slice(0,120)||'photo';
          let name=stem+'-edited.'+ext(blob.type), n=2;
          while(used.has(name.toLowerCase()))name=stem+'-edited-'+n+++'.'+ext(blob.type);
          used.add(name.toLowerCase());entries.push({name,blob});
        } catch(error) {failures.push(source.name+': '+error.message);}
        result.textContent='Processed '+(i+1)+' of '+(previewOnly?1:list.length);
      }
      check(entries.length,failures.join(' ')||'No images could be processed.');
      const first=await imageFile(entries[0].blob);first.alt='First edited image';
      result.replaceChildren(first,note(entries.length+' image'+(entries.length===1?'':'s')+(previewOnly?' previewed.':' ready.')));
      if(failures.length)result.append(note('Skipped '+failures.join(' · ')));
      if(entries.length===1)result.append(button('Download image',()=>download(entries[0].blob,entries[0].name),true));
      else result.append(button('Download ZIP',()=>downloadZip(entries,'edited-images.zip'),true));
    }catch(error){result.replaceChildren();throw error;}
    finally{fieldset.disabled=false;}
  }
  const actions=[...(batch?[button('Preview first',()=>run(true))]:[]),button(batch?'Apply to batch':'Apply effects',()=>run(false),true)];
  controls.append(bar(...actions));
  for(const action of actions)action.addEventListener('click',()=>{
    actions.filter(other=>other!==action).forEach(other=>{other.disabled=true;});
    new MutationObserver((_,observer)=>{
      if(!action.disabled){observer.disconnect();actions.forEach(x=>{x.disabled=false;});}
    }).observe(action,{attributes:true,attributeFilter:['disabled']});
    if(!action.disabled)actions.forEach(x=>{x.disabled=false;});
  });
  fieldset.oninput=event=>{
    if(event.target.type!=='file'){result.replaceChildren();problem();}
  };
}
