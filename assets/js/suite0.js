import {tool} from './kit.js';
const id=(["excel-to-csv","csv-to-excel","merge-csv-files","whatsapp-link-generator","time-duration-adder","csv-file-splitter","compare-two-lists","table-transposer","csv-to-markdown-table","list-to-dropdown-options","indian-number-format-converter","sku-generator","reorder-point-calculator","selling-price-after-fees","volumetric-weight-calculator","css-clip-path-generator","css-flexbox-playground","json-field-extractor","teleprompter","meeting-cost-calculator"]).indexOf(tool)+1;
import {$,h,controls,result,button,field,area,number,select,toggle,val,num,bar,check,loadLib,download,table,note,metrics,canvas,saveImage,newPdf,addPage,savePdf,canvasToBlob,imageFile,fit} from './kit.js';
import {form,rows,grid,text,qr,zip,excel,input,files,book,save} from './suite.js';

const n=(label,v,min=0,max=1e9)=>number('n'+label.split(' ')[0],label,v,min,max);
const a=(s,label='Paste text')=>area('src',label,s,6);
const sample='Name,Code\nAna,001\nBen,002';
const list=s=>s.split('\n').filter(Boolean);
if(id===1)form([input('Workbook','.xlsx'),number('sheet','Sheet number',1,1,1000,1)],async([f],i)=>grid(await book(f,i)));
if(id===3)form([input('CSV files','.csv',true)],async fs=>{
 const data=[];
 for(const f of fs){
  const [head,...r]=rows(await f.text());
  if(!data.length)data.push(head);
  const map=data[0].map(k=>head.indexOf(k));
  check(new Set(head).size===head.length&&map.length===head.length&&!map.includes(-1),'Use matching unique headers.');
  for(const row of r)data.push(map.map(i=>row[i]));
 }
 grid(data);
});
if([2,6,8,9,10].includes(id)){
 const upload=field('upload','Optional file instead of pasted data','',{type:'file',accept:'.csv,.tsv,.txt'});
 const options=id===6?[select('by','Split by',['Row count','Column groups']),number('size','Rows per file or grouping column number',1,1,100000,1)]:id===9?[select('align','Alignment',['Left','Right','Center'])]:[];
 form([a(sample,'Comma or tab separated data'),upload,...options],async(s,[f],mode,k)=>{
  const data=rows(f?await f.text():s),[head,...r]=data;
  if(id===2)return grid(data);
  if(id===8)return grid(head.map((_,i)=>data.map(row=>row[i])));
  if(id===10)return text(data.map(([v,l=v])=>{const opt=h('option',{value:v},l);return opt.outerHTML}).join('\n'),'html');
  if(id===9){
   const line=row=>'| '+row.map(v=>v.replaceAll('|','\\|').replace(/\r?\n/g,'<br>')).join(' | ')+' |';
   return text([line(head),line(head.map(()=>({Left:':---',Right:'---:',Center:':---:'})[mode])),...r.map(line)].join('\n'),'md');
  }
  const groups=new Map();
  r.forEach((row,i)=>{
   const key=mode==='Row count'?Math.floor(i/k):row[k-1];check(key!==undefined,'Invalid column.');
   if(!groups.has(key))groups.set(key,[head]);groups.get(key).push(row);
  });
  check(groups.size&&groups.size<=1000,'Choose 1–1000 groups.');
  const items=[...groups].map(([key,g],i)=>['part-'+(i+1)+'-'+String(key).replace(/\W/g,'_').slice(0,40)+'.csv',g.map(row=>row.map(v=>'"'+(/^\s*[+=@-]/.test(v)?"'":'')+v.replaceAll('"','""')+'"').join(',')).join('\r\n')]);
  result.append(button('Download '+items.length+' files',()=>zip(items)));
 });
}
if(id===4)form([field('phone','Phone with country code'),a('Hello','Message')],async(p,m)=>{
 const d=p.replace(/[\s()+-]/g,'');check(/^[1-9]\d{6,14}$/.test(d),'Check the number and country code.');
 const url='https://wa.me/'+d+'?text='+encodeURIComponent(m),c=await qr(url);
 text(url);c.style.cssText='width:240px;max-width:100%;height:auto';result.append(c,button('Save QR',()=>saveImage(c,tool)));
});
if(id===5)form([a('23:45:00\n01:30:00','One duration per line, HH:MM:SS or MM:SS')],s=>{
 const total=list(s).reduce((t,x)=>{check(/^(?:\d+:)?[0-5]?\d:[0-5]\d$/.test(x.trim()),'Check duration '+x);return t+x.split(':').reduce((m,v)=>m*60+Number(v),0)},0);
 text([Math.floor(total/3600),Math.floor(total/60)%60,total%60].map(v=>String(v).padStart(2,'0')).join(':'));
});
if(id===7)form([a('A\nB','First list'),area('second','Second list','B\nC'),toggle('case','Ignore case'),toggle('trim','Trim spaces')],(x,y,c,t)=>{
 const map=s=>{const m=new Map();for(let v of list(s)){if(t)v=v.trim();const k=c?v.toLowerCase():v;if(!m.has(k))m.set(k,v)}return m};
 const l=map(x),r=map(y);result.append(note('Duplicates counted once.'));
 grid([['Entry','List'],...[...l].map(([k,v])=>[v,r.has(k)?'Both':'First']),...[...r].filter(([k])=>!l.has(k)).map(([,v])=>[v,'Second'])]);
});
if(id===11)form([a('12345678.90','One number per line'),select('style','Grouping',['Indian','International'])],(s,m)=>text(list(s).map(v=>{
 const [i,d]=v.replaceAll(',','').split('.');check(/^-?[\d,]+(?:\.\d+)?$/.test(v),'Invalid number');
 return BigInt(i).toLocaleString(m==='Indian'?'en-IN':'en-US')+(d?'.'+d:'');
}).join('\n')));
if(id===12)form([field('product','Product','TEE'),field('sizes','Sizes','S,M,L'),field('colors','Colours','Red,Blue')],(p,s,c)=>{
 const out=[['SKU','Size','Colour']];
 for(const size of s.split(','))for(const color of c.split(',')){
 check(out.length<=10000,'Reduce combinations.');out.push([[p,size,color].map(x=>x.trim().toUpperCase()).join('-')+'-'+String(out.length).padStart(4,'0'),size,color]);}
 grid(out);
});
const calc={
13:[[['Daily usage',10],['Lead days',5],['Reserve',15]],(a,b,c)=>'Reorder at '+Math.ceil(a*b+c)+' units'],
14:[[['Cost',100],['Fixed fee',10],['Percentage fee',5,0,99.99],['Target profit',20]],(a,b,c,d)=>{const p=Math.ceil((a+b+d)*100/(1-c/100))/100;return 'Price '+p.toFixed(2)+' · Profit '+(p*(1-c/100)-a-b).toFixed(2)}],
15:[[['Length (cm)',30],['Width (cm)',20],['Height (cm)',15],['Divisor (cm³/kg)',5000,1],['Actual kg',1]],(a,b,c,d,e)=>'Volumetric '+a*b*c/d+' kg · Higher weight '+Math.max(e,a*b*c/d)+' kg'],
20:[[['Minutes',30],['Occurrences',1]],(a,b,s)=>{let cost=0;for(const [p,r] of rows(s)){check(+p>=0&&+r>=0,'Check rates');cost+=p*r*a/60}return 'Per meeting '+cost.toFixed(2)+' · Series '+(cost*b).toFixed(2)}]};
if(calc[id]){
 const [args,fn]=calc[id];form([...args.map(x=>n(...x)),...(id===20?[a('4,500\n2,800','People, hourly cost per person')]:[])],(...v)=>text(fn(...v)));
}
if(id===16)form([a('50,0\n100,100\n0,100','X,Y percentages per vertex')],s=>{
 const points=rows(s);check(points.length>=3&&points.every(r=>r.length===2&&r.every(v=>+v>=0&&+v<=100)),'Enter three or more pairs from 0 to 100.');
 const preview=h('div',{style:'position:relative;height:240px;background:var(--field);margin:14px;touch-action:none'});
 const poly=h('div',{style:'position:absolute;inset:0;background:#389987'}),code=h('div');
 preview.append(poly);result.append(preview,code);
 function draw(){
  const shape='polygon('+points.map(([x,y])=>+x+'% '+ +y+'%').join(', ')+')';
  poly.style.clipPath=shape;$('#src').value=points.map(r=>r.join(',')).join('\n');
  code.replaceChildren();text('clip-path: '+shape+';','css');code.append(result.lastChild);
 }
 points.forEach((pt,i)=>{
  const dot=h('button',{type:'button','aria-label':'Vertex '+(i+1),style:'position:absolute;transform:translate(-50%,-50%);border-radius:50%;width:25px;height:25px;background:#123;color:white;touch-action:none'},i+1);
  function move(x,y){pt[0]=Math.min(100,Math.max(0,Math.round(x)));pt[1]=Math.min(100,Math.max(0,Math.round(y)));dot.style.left=pt[0]+'%';dot.style.top=pt[1]+'%'}
  move(...pt);dot.onpointerdown=e=>dot.setPointerCapture(e.pointerId);
  dot.onpointermove=e=>{if(dot.hasPointerCapture(e.pointerId)){const b=preview.getBoundingClientRect();move(100*(e.clientX-b.left)/b.width,100*(e.clientY-b.top)/b.height);draw()}};
  dot.onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();move(pt[0]+(e.key==='ArrowRight')-(e.key==='ArrowLeft'),pt[1]+(e.key==='ArrowDown')-(e.key==='ArrowUp'));draw()}};preview.append(dot);
 });draw();
});
if(id===17)form([select('dir','Direction',['row','column','row-reverse']),select('align','Justify',['center','space-between','flex-start','flex-end']),toggle('wrap','Wrap',true),n('Gap',10)],(d,j,w,g)=>{
 const css='display:flex;flex-direction:'+d+';justify-content:'+j+';flex-wrap:'+(w?'wrap':'nowrap')+';gap:'+g+'px;';
 result.append(h('div',{style:css+'overflow:auto'},[1,2,3,4,5].map(i=>h('div',{style:'padding:20px;background:#167466;color:white'},i))));text(css,'css');
});
if(id===18)form([a('[{"a":{"b":0}},{"a":{"b":false}},{}]','JSON array'),field('path','Field path','a.b')],(s,k)=>text(JSON.parse(s).map(obj=>{for(const p of k.split('.'))obj=obj!=null&&Object.hasOwn(obj,p)?obj[p]:undefined;return JSON.stringify(obj)??'[missing]'}).join('\n')));
if(id===19)form([a('Hello','Script'),n('Speed px/s',35,1,500),n('Font size',32,12,100),toggle('mirror','Mirror')],(s,v,z,m)=>{
 const box=h('div',{style:'white-space:pre-wrap;overflow:auto;height:50vh;font-size:'+z+'px;'+(m?'transform:scaleX(-1)':'')},s);
 let timer;const play=button('Play',()=>{if(timer){clearInterval(timer);timer=null;play.textContent='Play';return}
 let y=box.scrollTop;play.textContent='Pause';timer=setInterval(()=>{box.scrollTop=y+=v/30;if(!box.isConnected||document.hidden||y>=box.scrollHeight-box.clientHeight)play.click()},1000/30)});
 result.append(play,box);
});
