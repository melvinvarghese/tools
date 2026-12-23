import { check, loadLib } from './kit.js';

const get=(el,name)=>[...(el?.children||[])].filter(x=>x.localName===name);
const one=(el,name)=>get(el,name)[0];
const attr=(el,name)=>[...(el?.attributes||[])].find(x=>x.localName===name)?.value;
function xml(text){
  const d=new DOMParser().parseFromString(text,'application/xml');
  check(!d.querySelector('parsererror'),'The document contains invalid XML.');
  return d;
}
const escape=s=>s.replace(/[\\\x60*_{}\[\]<>|#]/g,'\\$&');
function runs(node,links){
  return [...node.children].map(el=>{
    if(el.localName==='hyperlink'){
      const label=runs(el,links),url=links.get(attr(el,'id'));
      return url&&/^(https?:|mailto:)/i.test(url)?'['+label+'](<'+url.replace(/[<>\s]/g,encodeURIComponent)+'>)':label;
    }
    if(el.localName!=='r')return '';
    const text=[...el.children].map(e=>e.localName==='t'?escape(e.textContent):e.localName==='tab'?' ':e.localName==='br'?'  \n':'').join('');
    const properties=one(el,'rPr'),active=n=>{const p=one(properties,n);return p&&!['0','false','off'].includes(attr(p,'val'));};
    if(!text.trim())return text;
    const mark=active('b')?(active('i')?'***':'**'):active('i')?'*':'';
    return text.replace(/^(\s*)([\s\S]*?)(\s*)$/,(_,a,b,c)=>a+mark+b+mark+c);
  }).join('');
}
export async function wordToMarkdown(file){
  const Zip=(await loadLib('jszip')).default;
  const zip=await Zip.loadAsync(await file.arrayBuffer());
  async function fetchEntry(name){
    const entry=zip.file(name);
    if(!entry)return '';
    const stream=entry.internalStream('uint8array');
    const decoder=new TextDecoder();
    return new Promise((resolve,reject)=>{
      let size=0,text='';
      stream.on('data',chunk=>{
        size+=chunk.length;
        if(size>8*1024*1024){stream.pause();reject(Error('A Word document section is too large.'));return;}
        text+=decoder.decode(chunk,{stream:true});
      }).on('error',reject).on('end',()=>resolve(text+decoder.decode())).resume();
    });
  }
  const [doc,rels,styles,numbering]=await Promise.all(['word/document.xml','word/_rels/document.xml.rels','word/styles.xml','word/numbering.xml'].map(fetchEntry));
  check(doc,'No Word document was found in this file.');
  const root=xml(doc),links=new Map();
  if(rels)for(const r of xml(rels).documentElement.children)links.set(attr(r,'Id'),attr(r,'Target'));
  const levels=new Map();
  if(styles)for(const s of get(xml(styles).documentElement,'style')){
    const n=one(one(s,'pPr'),'outlineLvl');
    if(n)levels.set(attr(s,'styleId'),Number(attr(n,'val'))+1);
  }
  const nums=new Map(),formats=new Map();
  if(numbering){
    const def=xml(numbering).documentElement;
    for(const el of get(def,'num'))nums.set(attr(el,'numId'),attr(one(el,'abstractNumId'),'val'));
    for(const el of get(def,'abstractNum'))for(const lvl of get(el,'lvl'))
      formats.set(attr(el,'abstractNumId')+':'+attr(lvl,'ilvl'),attr(one(lvl,'numFmt'),'val'));
  }
  function para(p){
    const text=runs(p,links).trim(), props=one(p,'pPr'),style=attr(one(props,'pStyle'),'val')||'';
    const heading=levels.get(style)||Number(style.match(/^Heading([1-6])$/i)?.[1]);
    if(heading>=1&&heading<=6)return '#'.repeat(heading)+' '+text;
    const np=one(props,'numPr'),id=attr(one(np,'numId'),'val');
    if(id&&id!=='0'){
      const level=attr(one(np,'ilvl'),'val')||'0';
      const format=formats.get(nums.get(id)+':'+level);
      return '    '.repeat(Math.min(8,Number(level)||0))+(format&&format!=='bullet'?'1. ':'- ')+text;
    }
    return text;
  }
  const body=one(root.documentElement,'body');
  check(body,'The Word document has no body.');
  const blocks=[];
  let list=false;
  for(const el of body.children){
    if(el.localName==='p'){
      const line=para(el);if(!line)continue;
      const isList=/^\s*(?:-|1\.) /.test(line);
      if(isList&&list)blocks[blocks.length-1]+='\n'+line;else blocks.push(line);
      list=isList;
    }else if(el.localName==='tbl'){
      const rows=get(el,'tr').map(row=>get(row,'tc').map(cell=>get(cell,'p').map(p=>runs(p,links).trim()).join('<br>').replace(/\n/g,' ')));
      const width=Math.max(0,...rows.map(r=>r.length));
      if(width){
        const render=r=>'| '+Array.from({length:width},(_,i)=>r[i]||'').join(' | ')+' |';
        blocks.push([render(rows[0]),render(Array(width).fill('---')),...rows.slice(1).map(render)].join('\n'));
      }
      list=false;
    }
  }
  return blocks.join('\n\n');
}

