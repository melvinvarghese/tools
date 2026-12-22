
import { controls,result,tool,h,fields,field,select,number,button,validate,num,val,check,canvasToBlob,download } from './kit.js';

const bitmap=tool==='random-bitmap-generator';
controls.append(fields(number('w','Width (px)',bitmap?256:1200,1,4096,1),number('height','Height (px)',bitmap?256:720,1,4096,1)));
if(bitmap)controls.append(fields(select('mode','Pixel style',['Colour','Grayscale','Black and white'])));
else controls.append(fields(select('mode','Gradient',['Linear','Radial']),field('first','First colour','#11696b',{type:'color'}),
  field('last','Second colour','#fbb358',{type:'color'}),number('angle','Linear angle (degrees)',90,0,360)));
controls.append(button(bitmap?'Generate bitmap':'Generate gradient',async()=>{
  validate();const width=num('w'),height=num('height');
  check(width*height<=8000000,'Use at most 8 million pixels.');
  const c=h('canvas',{width,height,role:'img','aria-label':'Generated image preview'}),ctx=c.getContext('2d');
  if(bitmap){
    const pixels=ctx.createImageData(width,height),bytes=pixels.data;
    const mode=val('mode');
    for(let i=0;i<bytes.length;i+=65536)crypto.getRandomValues(bytes.subarray(i,i+65536));
    for(let i=0;i<bytes.length;i+=4){
      if(mode!=='Colour')bytes.fill(mode==='Black and white'?(bytes[i]>=128?255:0):bytes[i],i,i+3);
      bytes[i+3]=255;
    }
    ctx.putImageData(pixels,0,0);
  }else {
    const angle=num('angle')*Math.PI/180, x=width/2,y=height/2;
    const dx=Math.sin(angle),dy=-Math.cos(angle),range=(Math.abs(width*dx)+Math.abs(height*dy))/2;
    const gradient=val('mode')==='Radial'?ctx.createRadialGradient(x,y,0,x,y,Math.hypot(x,y)):
      ctx.createLinearGradient(x-dx*range,y-dy*range,x+dx*range,y+dy*range);
    gradient.addColorStop(0,val('first'));gradient.addColorStop(1,val('last'));ctx.fillStyle=gradient;ctx.fillRect(0,0,width,height);
  }
  const blob=await canvasToBlob(c);check(blob,'Could not save this image.');
  result.replaceChildren(c,button('Download PNG',()=>download(blob,tool+'.png'),true));
},true));
controls.oninput=()=>result.replaceChildren();
