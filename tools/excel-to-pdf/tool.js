import { $ } from '../../assets/js/site.js';
import { workbook } from '../../assets/js/workbook.js';
import { action, row, check, canvas, newPdf, addPage, savePdf } from '../../assets/js/workspace.js';

let sheets;
workbook(data=>{
  const landscape=$('#orientation').value==='Landscape',repeat=$('#repeat').checked;
  const w=landscape?1684:1190,height=landscape?1190:1684;
  const per=landscape?8:5, size=Math.min(per,data[0].length), cw=(w-120)/size;
  const ctx=canvas(1,1).getContext('2d');
  ctx.font='18px Arial';
  const sheet=$('#sheet').selectedOptions[0].textContent;
  sheets=[];
  check(data.length<=4000 && data[0].length<=100,'Export up to 4,000 rows and 100 columns at a time.');
  function wrap(v){
    const lines=[''];
    for(const char of String(v??'')){
      const line=lines.at(-1);
      if(char==='\n'||ctx.measureText(line+char).width>cw-22)lines.push(char==='\n'?'':char);
      else lines[lines.length-1]+=char;
      check(lines.length<=18,'A cell has more than 18 lines. Shorten it before printing.');
    }
    return lines;
  }
  for(let start=0;start<data[0].length;start+=size){
    const title=sheet+'   /   Columns '+(start+1)+'–'+Math.min(start+size,data[0].length);
    let page, y, head;
    function next(){
      page={w,height,cw,title,rows:[]}; sheets.push(page); y=100;
      check(sheets.length<=80,'The table exceeds 80 pages. Split it into smaller worksheets.');
      if(head){page.rows.push(head);y+=head.height;}
    }
    next();
    data.forEach((r,i)=>{
      const cells=r.slice(start,start+size).map(wrap);
      const line={cells,height:Math.max(...cells.map(c=>c.length))*23+16,header:i===0 && repeat};
      if(y+line.height>height-70)next();
      page.rows.push(line);y+=line.height;
      if(line.header)head=line;
    });
  }
  $('tbody').replaceChildren(...data.slice(0,20).map(row));
  $('#pages').textContent=sheets.length+' PDF page(s) · Preview shows up to 20 rows';
});

action('#save',async button=>{
  const pages=sheets, doc=await newPdf();
  for(const [i,page] of pages.entries()){
    button.textContent='Page '+(i+1)+' / '+pages.length;
    const {w,height,cw}=page, c=canvas(w,height),ctx=c.getContext('2d');
    ctx.fillStyle='#1b1e23';ctx.font='bold 24px Arial';ctx.fillText(page.title,60,67,w-120);
    ctx.font='18px Arial'; ctx.fillText((i+1)+' / '+pages.length,w-125,height-30);
    let y=100;
    for(const line of page.rows){
      line.cells.forEach((cell,j)=>{
        const x=60+cw*j;
        ctx.fillStyle=line.header?'#ffd400':'#ffffff';ctx.fillRect(x,y,cw,line.height);
        ctx.strokeStyle='#abb1ba';ctx.strokeRect(x,y,cw,line.height);
        ctx.fillStyle='#1b1e23';
        cell.forEach((text,k)=>ctx.fillText(text,x+10,y+25+23*k,cw-20));
      });
      y+=line.height;
    }
    await addPage(doc,c);
  }
  await savePdf(doc,'worksheet');
});
