import { $,h,controls,result,tool,file,field,fields,number,select,button,bar,note,check,validate,imageFile,saveImage,table,problem } from './kit.js';

async function formatOf(file){
  const b=new Uint8Array(await file.slice(0,16).arrayBuffer());
  const ascii=(start,end)=>String.fromCharCode(...b.slice(start,end));
  if(b[0]===0xff&&b[1]===0xd8&&b[2]===0xff)return 'JPEG';
  if(b[0]===0x89&&ascii(1,4)==='PNG'&&b[4]===13&&b[5]===10&&b[6]===26&&b[7]===10)return 'PNG';
  if(ascii(0,4)==='RIFF'&&ascii(8,12)==='WEBP')return 'WebP';
  if(['GIF87a','GIF89a'].includes(ascii(0,6)))return 'GIF';
  throw Error('Choose a JPEG, PNG, WebP or GIF image.');
}
const accept='.jpg,.jpeg,.png,.webp,.gif,image/jpeg,image/png,image/webp,image/gif';
const fmt=n=>n.toLocaleString(undefined,{maximumFractionDigits:3});

function uploadChecker(){
  let metadata, revision=0;
  const optional=(id,label,max,step)=>field(id,label,'',{type:'number',min:step,max,step});
  controls.append(file('source','Choose a photo or signature',accept,async f=>{
    const token=++revision;
    metadata=null;result.replaceChildren();
    try{
      check(f.size<=30*1024**2,'Choose an image up to 30 MiB.');
      const [format,img]=await Promise.all([formatOf(f),imageFile(f)]);
      if(token!==revision)return;
      metadata={format,width:img.naturalWidth,height:img.naturalHeight,bytes:f.size};
      draw();
    }catch(error){if(token===revision)throw error;}
  }),
  fields(select('format','Required format',['Any supported format','JPEG','PNG','WebP','GIF']),
    optional('width','Exact width (px)',50000,1),optional('height','Exact height (px)',50000,1)),
  fields(optional('min-kb','Minimum size (KB)',100000,.001),optional('max-kb','Maximum size (KB)',100000,.001)),
  note('Leave limits blank when the form does not specify them. File size uses 1 KB = 1,000 bytes.'));
  const draw=()=>{
    result.replaceChildren();validate();
    if(!metadata)return;
    const {format,width,height,bytes}=metadata;
    const required=$('#format').value, min=$('#min-kb').value, max=$('#max-kb').value;
    check(!min||!max||Number(min)<=Number(max),'Minimum size must be less than or equal to maximum size.');
    const rows=[];
    function add(label,actual,requirement,pass){
      rows.push([label,actual,requirement||'Any',requirement?(pass?'Pass':'Fail'):'—']);
    }
    add('File format',format,required==='Any supported format'?'':required,format===required);
    for(const [id,pixels] of [['width',width],['height',height]]){
      const value=$('#'+id).value;
      add(id==='width'?'Width':'Height',fmt(pixels)+' px',value?fmt(Number(value))+' px':'',pixels===Number(value));
    }
    const actual=fmt(bytes/1000)+' KB ('+fmt(bytes)+' bytes)';
    add('Minimum file size',actual,min?min+' KB':'',bytes>=Math.round(Number(min)*1000));
    add('Maximum file size',actual,max?max+' KB':'',bytes<=Math.round(Number(max)*1000));
    const failed=rows.filter(row=>row[3]==='Fail').length, configured=rows.some(row=>row[3]!=='—');
    const help=h('p',{},h('a',{href:'/tools/exam-photo-signature-maker/'},'Resize photo or signature'),' · ',
      h('a',{href:'/tools/compress-image-to-kb/'},'Compress image to KB'));
    result.append(h('p',{role:'status'},failed?failed+' '+(failed===1?'requirement failed.':'requirements failed.'):
      configured?'Passes all entered requirements.':'Enter your form’s requirements to check this file.'),
      table(['Check','Actual','Required','Result'],rows),help);
  };
  for(const input of controls.querySelectorAll('input:not([type=file]),select'))input.oninput=()=>{
    problem();try{draw();}catch(error){problem(error);}
  };
  controls.append(button('Check image',()=>{check(metadata,'Choose a photo or signature first.');draw();},true));
}

function signatureCropper(){
  let original, pixels, autoBox, revision=0;
  const dimension=(id,title)=>number(id,title,id==='left'||id==='top'?0:1,id==='left'||id==='top'?0:1,12000,1);
  const bounds=fields(dimension('left','Left (px)'),dimension('top','Top (px)'),dimension('width','Crop width (px)'),dimension('height','Crop height (px)'));
  bounds.hidden=true;
  controls.append(file('source','Choose a signature image',accept,async f=>{
    const token=++revision;
    original=pixels=autoBox=null;
    bounds.hidden=true;result.replaceChildren();
    try{
      check(f.size<=25*1024**2,'Choose an image up to 25 MiB.');
      await formatOf(f);
      const img=await imageFile(f);
      if(token!==revision)return;
      const w=img.naturalWidth,hgt=img.naturalHeight;
      check(w<=12000&&hgt<=12000&&w*hgt<=16_000_000,'Choose an image up to 16 megapixels and 12,000 pixels per side.');
      const src=h('canvas',{width:w,height:hgt}),ctx=src.getContext('2d',{willReadFrequently:true});
      ctx.drawImage(img,0,0);
      pixels=ctx.getImageData(0,0,w,hgt).data;
      original=src;
      bounds.hidden=false;
      preset([0,0,w,hgt]);
      detect();
    }catch(error){if(token===revision)throw error;}
  }),fields(number('sensitivity','Ink threshold',35,5,160,1),number('padding','Padding (px)',12,0,200,1),
    select('format','Download format',['PNG','JPEG'])),
  note('Auto crop detects marks against white or transparent backgrounds. Raise the threshold to ignore light marks and paper shadows.'),
  bar(button('Auto crop',()=>{check(original,'Choose a signature first.');detect();}),
    button('Reset crop',()=>{check(original,'Choose a signature first.');autoBox=null;preset([0,0,original.width,original.height]);preview();})),
  bounds,button('Preview crop',()=>{check(original,'Choose a signature first.');autoBox=null;preview();},true));
  function preset([x,y,w,hgt]){
    for(const [id,value] of [['left',x],['top',y],['width',w],['height',hgt]])$('#'+id).value=value;
  }
  function detect(){
    validate();
    const {width:w,height:hgt}=original, threshold=Number($('#sensitivity').value);
    let x0=w,y0=hgt,x1=-1,y1=-1;
    for(let y=0,i=0;y<hgt;y++)for(let x=0;x<w;x++,i+=4){
      const darkness=(255-(pixels[i]*.2126+pixels[i+1]*.7152+pixels[i+2]*.0722))*pixels[i+3]/255;
      if(darkness<threshold)continue;
      x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);
    }
    check(x1>=x0,'No dark marks found. Lower the sensitivity value or set the crop manually.');
    autoBox=[x0,y0,x1,y1];
    pad();
  }
  function pad(){
    if(!autoBox)return;
    const p=Number($('#padding').value),[x0,y0,x1,y1]=autoBox,x=Math.max(0,x0-p), y=Math.max(0,y0-p);
    preset([x,y,Math.min(original.width,x1+p+1)-x,Math.min(original.height,y1+p+1)-y]);
    preview();
  }
  function preview(){
    validate();
    const [x,y,w,hgt]=['left','top','width','height'].map(id=>Number($('#'+id).value));
    check(x+w<=original.width&&y+hgt<=original.height,'Keep the crop inside the source image ('+original.width+' × '+original.height+' px).');
    const jpg=$('#format').value==='JPEG', c=h('canvas',{width:w,height:hgt,style:'max-width:100%;height:auto;display:block;border:1px solid var(--line)'});
    const ctx=c.getContext('2d');
    if(jpg){ctx.fillStyle='#fff';ctx.fillRect(0,0,w,hgt);}
    ctx.drawImage(original,x,y,w,hgt,0,0,w,hgt);
    result.replaceChildren(note(original.width+' × '+original.height+' px → '+w+' × '+hgt+' px'),c,
      button('Download '+(jpg?'JPEG':'PNG'),()=>saveImage(c,'cropped-signature',jpg),true));
  }
  for(const input of controls.querySelectorAll('input:not([type=file]),select')){
    input.oninput=()=>{result.replaceChildren();problem();};
    input.onchange=()=>{
      if(!original)return;
      try{
        if(input.id==='padding'&&autoBox){validate();pad();}
        else if(input.id==='sensitivity'&&autoBox)detect();
        else{if(bounds.contains(input))autoBox=null;preview();}
      }catch(error){problem(error);}
    };
  }
}
(tool==='photo-signature-upload-checker'?uploadChecker:signatureCropper)();

