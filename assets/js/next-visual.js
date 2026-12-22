
import { $, h, controls,result,tool,fields,number,select,area,file,live,num,val,check,button,bar,download,loadLib,note,problem } from './kit.js';

if(tool==='local-font-preview'){
  let fonts=[], generation=0;
  controls.append(file('fonts','Choose up to six font files','.ttf,.otf,.woff,.woff2',async files=>{
    const revision=++generation;
    check(files.length<=6&&files.every(f=>f.size<=10*1024*1024),'Choose up to six fonts, each up to 10 MiB.');
    const loaded=[],failed=[];
    for(const [i,font] of files.entries()){
      try{
        const face=new FontFace('LocalPreview'+revision+'_'+i,await font.arrayBuffer());
        await face.load();
        loaded.push({face,name:font.name});
      }catch{failed.push(font.name);}
    }
    if(revision!==generation)return;
    check(loaded.length,'None of these files could be loaded as fonts.');
    fonts.forEach(({face})=>document.fonts.delete(face));
    fonts=loaded;
    fonts.forEach(({face})=>document.fonts.add(face));
    render();
    if(failed.length)result.append(note('Could not load '+failed.join(', ')));
  },true),area('sample','Sample text','The quick brown fox jumps over the lazy dog.\n0123456789 · Typography preview'),
  fields(number('size','Size (px)',36,8,120),number('leading','Line height',1.4,.8,3),number('spacing','Letter spacing (px)',0,-2,16)),
  button('Clear fonts',()=>{
    generation++;fonts.forEach(({face})=>document.fonts.delete(face));fonts=[];$('#fonts').value='';render();
  }));
  const render=live(()=>{
    if(!fonts.length){result.append(note('Open a TTF, OTF, WOFF or WOFF2 file to begin.'));return;}
    const samples=h('div',{class:'cols'});
    for(const {face,name} of fonts){
      const text=h('p',{style:'margin:0;white-space:pre-wrap;overflow-wrap:anywhere'},$('#sample').value);
      Object.assign(text.style,{fontFamily:face.family,fontSize:num('size')+'px',
        lineHeight:String(num('leading')),letterSpacing:num('spacing')+'px'});
      samples.append(h('section',{class:'panel stack'},h('h2',{},name),text));
    }
    result.append(samples);
  });
}
if(tool==='printable-guitar-diagrams'){
  controls.append(fields(select('layout','Template',['Chord boxes','Fretboards']),select('paper','Page size',['A4','Letter']),
    number('strings','Strings',6,4,8,1),number('frets','Frets',5,3,24,1),number('rows','Rows',4,1,10,1),
    number('columns','Chord box columns',4,1,6,1)));
  let current;
  function layout(){
    const [w,height]=val('paper')==='A4'?[595.28,841.89]:[612,792];
    const margin=42, chord=val('layout')==='Chord boxes', columns=chord?num('columns'):1;
    const rows=num('rows'), strings=num('strings'),frets=num('frets');
    const dw=(w-2*margin)/columns,dh=(height-2*margin)/rows,lines=[];
    const add=(x,y,X,Y,weight=.75)=>lines.push([x,y,X,Y,weight]);
    for(let r=0;r<rows;r++)for(let c=0;c<columns;c++){
      const x=margin+c*dw+10,y=margin+r*dh+20;
      const cw=chord?Math.min(dw-20,85):dw-20,ch=chord?Math.min(dh-35,100):Math.min(dh-35,55);
      check(cw>=20&&ch>=15,'Use fewer diagrams on each page.');
      const top=chord?frets:strings-1, across=chord?strings-1:frets;
      for(let j=0;j<=top;j++)add(x,y+j*ch/top,x+cw,y+j*ch/top,chord&&j===0?2:.75);
      for(let j=0;j<=across;j++)add(x+j*cw/across,y,x+j*cw/across,y+ch,!chord&&j===0?2:.75);
      add(x,y-8,x+Math.min(cw,85),y-8,.4);
    }
    return {w,height,lines};
  }
  function render(){
    current=null;
    const {w,height,lines}=layout();
    const  svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+height+'" width="'+w+'" height="'+height+'"><rect width="100%" height="100%" fill="white"/>'+
      lines.map(([x,y,X,Y,weight])=>'<line x1="'+x+'" y1="'+y+'" x2="'+X+'" y2="'+Y+'" stroke="black" stroke-width="'+weight+'"/>').join('')+'</svg>';
    const url=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'})), image=h('img',{src:url,alt:'Preview of printable guitar diagrams',style:'max-height:680px;max-width:100%;display:block;margin:auto'});
    image.onload=image.onerror=()=>URL.revokeObjectURL(url);
    current={w,height,lines};
    result.append(image);
  }
  live(render);
  controls.append(bar(button('Download PDF',async()=>{
    check(current,'Choose valid page settings.');
    const {w,height,lines}=current;
    const {PDFDocument}=await loadLib('pdf-lib');
    const doc=await PDFDocument.create(),page=doc.addPage([w,height]);
    for(const [x,y,X,Y,thickness] of lines)page.drawLine({start:{x,y:height-y},end:{x:X,y:height-Y},thickness});
    download(new Blob([await doc.save()],{type:'application/pdf'}),'guitar-diagrams.pdf');
  },true)));
}
