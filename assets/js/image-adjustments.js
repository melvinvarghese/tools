
export const effects = [
  ['none','None'],['denoise','Median denoise'],['equalize','Histogram equalization'],
  ['threshold','Black and white threshold'],['posterize','Posterize'],['solarize','Solarize'],
  ['emboss','Emboss'],['edges','Edge detection'],['sharpen','Edge enhancement'],
  ['vignette','Vignette'],['vibrance','Vibrance'],['pixelate','Pixelate'],
  ['noise','Noise'],['colorize','Colour tint'],['glow','Glow']
];
const luminance=(r,g,b)=>(r*77+g*150+b*29)>>8;
export function imageHistogram(data) {
  const bins=Array.from({length:4},()=>new Uint32Array(256));
  for(let i=0;i<data.length;i+=4){
    if(!data[i+3])continue;
    for(let c=0;c<3;c++)bins[c][data[i+c]]++;
    bins[3][luminance(data[i],data[i+1],data[i+2])]++;
  }
  return bins;
}
const clamp = n => Math.min(255,Math.max(0,n));
export function adjustPixels(image, options) {
  const {data,width,height}=image, {effect,strength,threshold,levels,red,green,blue,gamma,exposure,tint='#4466aa'}=options;
  const gains=[red,green,blue].map(v=>v/100);
  const factor=2**exposure;
  const tintChannels=[1,3,5].map(i=>parseInt(tint.slice(i,i+2),16));
  const gammaMap=Float64Array.from({length:256},(_,i)=>255*(i/255)**(1/gamma)*factor);
  if(gamma!==1||exposure!==0||gains.some(v=>v!==1)){
    for(let i=0;i<data.length;i+=4)for(let c=0;c<3;c++)data[i+c]=gammaMap[data[i+c]]*gains[c];
  }
  if(effect==='none'||effect==='pixelate'||effect==='glow')return image;
  const amount=strength/100;
  const neighborhood=['denoise','emboss','edges','sharpen'].includes(effect);
  const source=neighborhood?new Uint8ClampedArray(data):data;
  const input=(x,y,c)=>source[(Math.max(0,Math.min(height-1,y))*width+Math.max(0,Math.min(width-1,x)))*4+c];
  let lut;
  if(effect==='equalize'){
    const hist=imageHistogram(data)[3],first=hist.find(v=>v>0)||0,total=hist.reduce((s,n)=>s+n,0);
    let sum=0;
    lut=Array.from(hist,(n,i)=>{sum+=n;return total===first?i:255*Math.max(0,sum-first)/(total-first);});
  }
  const values=new Uint8Array(9);
  for(let y=0;y<height;y++)for(let x=0;x<width;x++){
    const i=(y*width+x)*4;
    if(!source[i+3])continue;
    const light=luminance(source[i],source[i+1],source[i+2]);
    const chroma=effect==='vibrance'?(Math.max(source[i],source[i+1],source[i+2])-Math.min(source[i],source[i+1],source[i+2]))/255:0;
    const dist=effect==='vignette'? Math.min(1,Math.hypot((x+.5-width/2)/width,(y+.5-height/2)/height)*Math.SQRT2):0;
    const noise=effect==='noise'?(Math.random()-.5)*255:0;
    for(let c=0;c<3;c++){
      const old=source[i+c]; let value=old;
      if(effect==='threshold')value=light>=threshold?255:0;
      if(effect==='equalize')value=old+lut[light]-light;
      if(effect==='posterize')value=Math.round(old*(levels-1)/255)*255/(levels-1);
      if(effect==='solarize'&&old>=threshold)value=255-old;
      if(effect==='vignette')value=old*(1-dist**2);
      if(effect==='noise')value=old+noise;
      if(effect==='colorize')value=light*tintChannels[c]/255;
      if(effect==='vibrance')value=old+(old-light)*(1-chroma);
      if(effect==='emboss')value=128+input(x+1,y+1,c)-input(x-1,y-1,c);
      if(effect==='edges')value=Math.hypot(input(x+1,y,c)-input(x-1,y,c),input(x,y+1,c)-input(x,y-1,c));
      if(effect==='sharpen')value=5*old-input(x-1,y,c)-input(x+1,y,c)-input(x,y-1,c)-input(x,y+1,c);
      if(effect==='denoise'){
        let at=0;
        for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)values[at++]=input(x+dx,y+dy,c);
        values.sort();value=values[4];
      }
      data[i+c]=old+(clamp(value)-old)*amount;
    }
  }
  return image;
}
