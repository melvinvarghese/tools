import { $,tool,controls,result,field,number,fields,file,note,button,bar,block,check,validate,val,num,problem,imageFile,canvas,saveImage,debounce,download,canvasToBlob,fit } from './kit.js';
const browser=tool==='browser-window-mockup',mac=tool==='macos-screenshot-frame',win=tool==='windows-screenshot-frame';
const frame=browser||win||mac,ico=tool==='image-to-ico';
let img,sequence=0;
const colour=(id,title,v)=>field(id,title,v,{type:'color'});
controls.append(file('image','Choose an image','image/*',async f=>{
  const mine=++sequence;img=null;result.replaceChildren();
  const ready=await imageFile(f);if(mine===sequence){img=ready;draw();}
}));
if(frame)controls.append(fields(field('title',browser?'Address label':'Window title',browser?'example.com':'My window'),number('pad','Outer padding (px)',48,0,500,1),colour('bg','Background','#e5e9ef')));
if(tool==='duotone-generator')controls.append(fields(colour('low','Shadow','#1a1840'),colour('high','Highlight','#ffdf69')));
if(tool==='gamma-correction')controls.append(number('gamma','Gamma',1.3,.1,5,.05));
if(tool==='sharpen-image')controls.append(number('amount','Strength',1,0,5,.1));
if(tool==='film-grain')controls.append(number('amount','Grain intensity',28,0,150,1));
if(tool==='remove-white-background')controls.append(number('amount','White tolerance',20,0,254,1));
if(ico)controls.append(note('Includes 16, 32, 48, 64, 128 and 256 pixel PNG icons with transparent padding.'));
else controls.append(note('The longest input edge is limited to 3,200 pixels for processing.'));
async function saveIcon(){
  const sizes=[16,32,48,64,128,256],header=new ArrayBuffer(6+16*sizes.length),v=new DataView(header),blobs=[];
  v.setUint16(2,1,true);v.setUint16(4,sizes.length,true);
  let offset=header.byteLength;
  for(const [i,n] of sizes.entries()){
    const c=canvas(n,n),g=c.getContext('2d');g.clearRect(0,0,n,n);fit(g,img,0,0,n,n);
    const blob=await canvasToBlob(c),pos=6+i*16;
    v.setUint8(pos,n%256);v.setUint8(pos+1,n%256);v.setUint16(pos+4,1,true);v.setUint16(pos+6,32,true);
    v.setUint32(pos+8,blob.size,true);v.setUint32(pos+12,offset,true);blobs.push(blob);offset+=blob.size;
  }
  download(new Blob([header,...blobs],{type:'image/x-icon'}),'icons.ico');
}
function draw(){
  result.replaceChildren();problem();if(!img)return;
  try{
    validate();
    const k=Math.min(1,3200/Math.max(img.width,img.height)),w=Math.max(1,Math.round(img.width*k)),h=Math.max(1,Math.round(img.height*k));
    const pad=frame?num('pad'):0,head=frame?Math.min(92,Math.max(38,w*.048)):0;
    const c=canvas(w+pad*2,h+Math.ceil(head)+pad*2),g=c.getContext('2d');
    g.clearRect(0,0,c.width,c.height);
    if(frame){
      check(w>=190,'Choose a screenshot at least 190 pixels wide.');
      g.fillStyle=val('bg');g.fillRect(0,0,c.width,c.height);g.save();g.translate(pad,pad);
      g.beginPath();g.roundRect(0,0,w,h+head,win?0:head*.24);g.clip();
      g.fillStyle=win?'#f9f9fa':'#e1e4e8';g.fillRect(0,0,w,head);
      const unit=Math.min(head,w/6);
      if(!win) ['#ff6258','#ffbc2d','#29c940'].forEach((col,i)=>{g.fillStyle=col;g.beginPath();g.arc(unit*(.45+i*.5),head/2,unit*.15,0,2*Math.PI);g.fill();});
      g.font=unit*.4+'px Arial';g.textBaseline='middle';
      if(browser){g.fillStyle='white';g.beginPath();g.roundRect(unit*2,head*.17,w-unit*2.4,head*.66,head*.33);g.fill();}
      if(win){g.fillStyle='#30343a';g.fillText('—     □     ×',w-2.5*unit,head/2,unit*2.2);}
      g.fillStyle='#222';g.textAlign=win?'left':'center';
      g.fillText(val('title'),win?unit*.3:browser?w/2+unit*.8:w/2,head/2,w-unit*4);
      g.drawImage(img,0,head,w,h);g.restore();
    }else if(ico){
      c.width=c.height=256;fit(g,img,0,0,256,256);
    }else{
      g.drawImage(img,0,0,w,h);
      const pixels=g.getImageData(0,0,w,h),d=pixels.data,orig=tool==='sharpen-image'?d.slice():null;
      const tint=id=>val(id).slice(1).match(/../g).map(s=>parseInt(s,16));
      const amount=$('#amount')?num('amount'):0,dark=$('#low')?tint('low'):null,light=dark?tint('high'):null,power=$('#gamma')?1/num('gamma'):1;
      for(let i=0;i<d.length;i+=4){
        if(tool==='remove-white-background'){
          if(Math.min(d[i],d[i+1],d[i+2])>=255-amount)d[i+3]=0;
          continue;
        }
        const ratio=(.299*d[i]+.587*d[i+1]+.114*d[i+2])/255,grain=tool==='film-grain'?(Math.random()*2-1)*amount:0;
        for(let j=i;j<i+3;j++){
          if(dark)d[j]=dark[j-i]+ratio*(light[j-i]-dark[j-i]);
          else if(orig){
            if(i>=4*w&&i<d.length-4*w&&i%(4*w)!==0&&i%(4*w)!==4*w-4)d[j]+=amount*(orig[j]-(orig[j-4]+orig[j+4]+orig[j-4*w]+orig[j+4*w])/4);
          }else d[j]=power===1?d[j]+grain:255*(d[j]/255)**power;
        }
      }
      g.putImageData(pixels,0,0);
    }
    result.append(block('preview',c),bar(ico?button('Download ICO',saveIcon,true):button('Download PNG',()=>saveImage(c,tool),true)));
  }catch(e){problem(e);}
}
const refresh=debounce(draw,110);
controls.oninput=e=>{if(e.target.type!=='file'){result.replaceChildren();refresh();}};
