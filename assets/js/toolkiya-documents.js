
import { $, controls, result, tool, file, note, button, check, loadLib, download, csv, table, fields, select, val } from './kit.js';
import { openPdf } from './site.js';
import { show } from './utility-output.js';
import { wordToMarkdown } from './word-markdown.js';

let source;
const isWord=tool==='docx-to-markdown';
controls.append(file('document',isWord?'Choose a DOCX file':'Choose a text-based statement PDF',isWord?'.docx':'.pdf',f=>{
  source=undefined;result.replaceChildren();
  check(f.size<=15*1024*1024,'Choose a file up to 15 MiB.');
  source=f;result.append(note(f.name));
}));
if(!isWord)controls.append(fields(select('profile','Statement layout',[
  ['signed','Date · description · signed amount · balance'],
  ['separate','Date · description · debit · credit · balance']
]),select('date-format','Numeric date format',['Day first','Month first'])));
function transaction(line,profile,dateFormat){
  const match=line.match(/^(\d{1,4}[./-]\d{1,2}[./-]\d{1,4})\s+(.+)$/);
  if(!match)return null;
  const [a,b,c]=match[1].split(/[./-]/);
  const year=a.length===4?+a:c.length===4?+c:+c+2000;
  const [month,day]=a.length===4?[+b,+c]:dateFormat==='Day first'?[+b,+a]:[+a,+b];
  const d=new Date(Date.UTC(year,month-1,day));
  if(year<1900||year>2099||d.getUTCMonth()!==month-1||d.getUTCDate()!==day)return null;
  const money='(?:[-+]?\\d[\\d,]*\\.\\d{2}|[-+]?\\d[\\d,]*\\.\\d{2}\\s*(?:CR|DR)|\\(\\d[\\d,]*\\.\\d{2}\\)|[-—])';
  const parts=match[2].match(new RegExp('^(.+?)'+('(?:\\s+('+money+'))').repeat(profile==='separate'?3:2)+'$','i'));
  if(!parts)return null;
  const cents=s=>/^(?:-|—)$/.test(s)?'':s.replace(/,/g,'').match(/[\d.]+/)?.[0]||'';
  const signed=s=>{const amount=cents(s);return amount&&(/^[-(]/.test(s)||/DR$/i.test(s))?'-'+amount:amount;};
  if(profile==='separate')return [d.toISOString().slice(0,10),parts[1],cents(parts[2]),cents(parts[3]),signed(parts[4])];
  const amount=signed(parts[2]);
  if(!amount)return null;
  return [d.toISOString().slice(0,10),parts[1],amount.startsWith('-')?amount.slice(1):'',amount.startsWith('-')?'':amount,signed(parts[3])];
}

controls.append(button(isWord?'Convert to Markdown':'Extract transactions',async()=>{
  check(source,'Choose a file first.');
  const picked=source;
  result.replaceChildren(note('Reading the file…'));
  try {
    if(isWord){
      const md=await wordToMarkdown(picked);
      if(source!==picked)return;
      check(md,'No supported text was found.');
      result.replaceChildren();show('Markdown',md);
      result.append(button('Download Markdown',()=>download(new Blob([md],{type:'text/markdown;charset=utf-8'}),'document.md'),true));
      return;
    }
    const profile=val('profile'),dateFormat=val('date-format'),pdf=await openPdf(picked);
    try{
      check(pdf.numPages<=60,'Use a statement of up to 60 pages.');
      const records=[],review=[];
      for(let i=1;i<=pdf.numPages;i++){
        const page=await pdf.getPage(i),{items}=await page.getTextContent(),lines=new Map();
        for(const item of items){
          if(!('str' in item)||!item.str.trim())continue;
          const [x,y]=item.transform.slice(4);
          const key=Math.round(y/3)*3;
          if(!lines.has(key))lines.set(key,[]);
          lines.get(key).push([x,item.str]);
        }
        for(const [,items] of [...lines].sort(([a],[b])=>b-a)){
          const text=items.sort(([a],[b])=>a-b).map(([,s])=>s).join(' ').trim();
          const row=transaction(text,profile,dateFormat);
          if(row)records.push(row);
          else if(/^\d{1,4}[./-]\d/.test(text))review.push('Page '+i+' · '+text);
        }
      }
      if(source!==picked)return;
      result.replaceChildren(note(records.length+' candidate transactions. Compare them with your source before using the CSV.'));
      if(records.length){
        const headings=['Date','Description','Debit','Credit','Balance'];
        result.append(table(headings,records.slice(0,100)),button('Download CSV',()=>csv([headings,...records],tool),true));
      }else result.append(note('No matching rows found. Try the other layout or use the PDF table extractor. Scanned statements require OCR first.'));
      if(review.length)show('Date-like rows to review ('+review.length+')',review.slice(0,100).join('\n'));
    }finally{await pdf.destroy();}
  }catch(error){if(source===picked)result.replaceChildren();throw error;}
},true));
