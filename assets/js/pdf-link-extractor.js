import {$,h,controls,result,file,toggle,button,bar,note,table,csv,copy,check} from './kit.js';
import {openPdf} from './site.js';

let source, revision=0;
controls.append(file('source','Choose a PDF','.pdf,application/pdf',f=>{
  source=null;result.replaceChildren();revision++;
  check(f.size<=100*1024**2,'Choose a PDF up to 100 MiB.');
  source=f;
}),toggle('visible','Include URLs printed as selectable text',true));
controls.oninput=()=>{revision++;result.replaceChildren();};

function safeAddress(text){
  if(!/^(?:https?:\/\/|mailto:)/i.test(text))return '';
  try{
    const url=new URL(text);
    const web=(url.protocol==='http:'||url.protocol==='https:')&&url.hostname;
    return web||(url.protocol==='mailto:'&&url.pathname)?url.href:'';
  }catch{return '';}
}
function trimVisible(text){
  let end=text.replace(/[.,;:!?]+$/,'');
  for(const [left,right] of [['(',')'],['[',']'],['{','}']]){
    while(end.endsWith(right)&&end.split(right).length>end.split(left).length)end=end.slice(0,-1);
  }
  return end.replace(/[.,;:!?]+$/,'');
}
function textLines(items){
  const lines=[];
  let line='', previous;
  for(const item of items){
    if(typeof item.str!=='string')continue;
    if(previous&&item.transform&&previous.transform){
      const [,,,,x,y]=item.transform,[,,,,px,py]=previous.transform;
      const size=Math.max(1,Math.abs(item.height),Math.abs(previous.height));
      if(Math.abs(y-py)>size*.45||x<px-1){lines.push(line);line='';}
      else if(x-px-previous.width>size*.17)line+=' ';
    }else if(previous)line+=' ';
    line+=item.str;
    if(item.hasEOL){lines.push(line);line='';previous=null;}
    else previous=item;
  }
  if(line)lines.push(line);
  return lines;
}
controls.append(button('Extract PDF links',async()=>{
  check(source,'Choose a PDF first.');
  const token=++revision, input=source, scanText=$('#visible').checked;
  result.replaceChildren(note('Opening PDF…'));
  let pdf;
  try{
    pdf=await openPdf(input);
    if(token!==revision)return;
    check(pdf.numPages<=500,'This tool scans PDFs of up to 500 pages. Split the file first.');
    const rows=[];
    let truncated=false;
    for(let i=1;i<=pdf.numPages;i++){
      if(token!==revision)return;
      result.replaceChildren(note('Scanning page '+i+' of '+pdf.numPages+'…'));
      const page=await pdf.getPage(i), links=new Map();
      try{
        for(const annotation of await page.getAnnotations()){
          if(annotation.subtype!=='Link')continue;
          const url=safeAddress(annotation.url||'');
          if(url)links.set(url,'Clickable link');
        }
        if(scanText){
          const {items}=await page.getTextContent();
          for(const line of textLines(items)){
            for(const match of line.matchAll(/(?:https?:\/\/|mailto:|www\.)[^\s<>"“”’]+/gi)){
              const value=trimVisible(match[0]), url=safeAddress(/^www\./i.test(value)?'https://'+value:value);
              if(url&&links.get(url)!=='Clickable and visible')links.set(url,links.has(url)&&links.get(url)==='Clickable link'?'Clickable and visible':'Visible text');
            }
          }
        }
      }finally{page.cleanup();}
      for(const [url,type] of links){
        if(rows.length===5000){truncated=true;break;}
        rows.push([i,url,type]);
      }
      if(truncated)break;
    }
    if(token!==revision)return;
    if(!rows.length){
      result.replaceChildren(note('No web or email links found. Text printed inside scanned images requires OCR first.'));
      return;
    }
    const unique=[...new Set(rows.map(row=>row[1]))];
    const grid=table(['Page','URL','Found as'],rows);
    grid.classList.add('pdf-link-results');
    const pages=new Set(rows.map(row=>row[0])).size;
    result.replaceChildren(note(rows.length+' '+(rows.length===1?'result':'results')+' across '+pages+
      ' '+(pages===1?'page':'pages')+(truncated?' · Showing the first 5,000 results.':'.')),
      bar(button('Download CSV',()=>csv([['Page','URL','Found as'],...rows],'pdf-links'),true),
        button('Copy unique URLs',()=>copy(unique.join('\n')))),grid);
  }catch(error){
    if(token===revision){result.replaceChildren();throw error;}
  }finally{if(pdf)await pdf.destroy().catch(()=>{});}
},true));

