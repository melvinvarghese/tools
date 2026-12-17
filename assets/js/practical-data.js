import { $, controls, result, tool, area, file, live, val, check, table, note, button, download, loadLib } from './kit.js';

const json=tool==='json-to-excel', vcf=tool==='vcf-to-csv';
const sample=json?'[{"name":"Alex","address":{"city":"Kochi"},"id":"001"}]':vcf?'BEGIN:VCARD\nVERSION:3.0\nFN:Alex Lee\nN:Lee;Alex;;;\nTEL:+12025550123\nEMAIL:alex@example.com\nEND:VCARD':'Name,Phone,Email\nAlex Lee,+12025550123,alex@example.com';
controls.append(file('source','Open a UTF-8 file',json?'.json':vcf?'.vcf':'.csv',async f=>{
  $('#input').value=await f.text();update();
}),area('input',json?'JSON objects':vcf?'vCard contacts':'CSV with a header row',sample,7));
const save=(s,type,name)=>download(new Blob([s],{type}),name);
const escape=s=>s.replace(/\\/g,'\\\\').replace(/\r\n?|\n/g,'\\n').replace(/[,;]/g,c=>'\\'+c);
const unescape=s=>s.replace(/\\([nN,;\\])/g,(_,c)=>/[nN]/.test(c)?'\n':c);
function fold(s){
  const lines=[''];
  let length=0;
  for(const c of s){
    const n=c.codePointAt(0),size=n<128?1:n<2048?2:n<65536?3:4;
    if(length+size>75){lines.push(' ');length=1;}
    lines[lines.length-1]+=c;length+=size;
  }
  return lines.join('\r\n');
}
function parse(text){
  const rows=[];
  let row=[],cell='',quoted=false;
  for(let i=0;i<text.length;i++){
    const c=text[i];
    if(c==='"'){
      if(quoted&&text[i+1]==='"'){cell+='"';i++;}
      else quoted=!quoted;
    }else if(!quoted&&(c===','||c==='\n')){
      row.push(cell.trim());cell='';
      if(c==='\n'){if(row.some(Boolean))rows.push(row);row=[];}
    }else cell+=c;
  }
  check(!quoted,'Close the quoted CSV field.');
  row.push(cell.trim());if(row.some(Boolean))rows.push(row);
  return rows;
}
function toVcf(text){
  const [header,...rows]=parse(text);
  check(rows.length,'Include column names and at least one contact.');
  const cols=header.map(s=>s.toLowerCase().replace(/[^a-z0-9]/g,''));
  const find=re=>cols.map((c,i)=>re.test(c)?i:-1).filter(i=>i>=0);
  const names=find(/^(name|fullname|displayname)$/);
  const first=find(/^(firstname|givenname)$/)[0], last=find(/^(lastname|familyname|surname)$/)[0];
  const phones=find(/^(phone|mobile|tel|telephone|cell)(number)?\d*(value)?$/);
  const emails=find(/^email(address)?\d*(value)?$/);
  check(names.length||first!==undefined||last!==undefined||phones.length||emails.length,'Use Name, Phone or Email columns.');
  const preview=[];
  const cards=rows.map((r,i)=>{
    check(r.length===header.length,'Check the column count for contact '+(i+1)+'.');
    const values=indices=>indices.map(j=>r[j]).filter(Boolean);
    const tel=values(phones),mail=values(emails);
    const full=r[names[0]]||[r[first],r[last]].filter(Boolean).join(' ')||tel[0]||mail[0];
    check(full,'Missing contact details on contact '+(i+1)+'.');
    preview.push([full,tel.join(', '),mail.join(', ')]);
    const family=r[last]||(!r[first]?full:'');
    return ['BEGIN:VCARD','VERSION:3.0','FN:'+escape(full),'N:'+escape(family)+';'+escape(r[first]||'')+';;;',
      ...tel.map(s=>'TEL:'+escape(s)),...mail.map(s=>'EMAIL:'+escape(s)),'END:VCARD'].map(fold).join('\r\n');
  });
  return [['Name','Phone','Email'],preview,()=>save(cards.join('\r\n')+'\r\n','text/vcard;charset=utf-8','contacts.vcf')];
}
function fromVcf(text){
  const cards=text.replace(/\n[ \t]/g,'').split(/\n/);
  let card,phones=1,emails=1;
  const contacts=[];
  for(const line of cards){
    if(!line.trim())continue;
    const colon=line.indexOf(':');
    check(colon>=0,'Invalid vCard line.');
    const label=line.slice(0,colon),key=label.split(';')[0].split('.').pop().toUpperCase();
    const value=line.slice(colon+1);
    if(key==='BEGIN'){
      check(!card&&/^VCARD$/i.test(value),'Expected a vCard contact.');
      card={name:'',fallback:'',tel:[],mail:[]};continue;
    }
    check(card,'Missing BEGIN:VCARD.');
    check(!/ENCODING=QUOTED-PRINTABLE/i.test(label),'Export contacts as UTF-8 vCard without quoted-printable encoding.');
    if(key==='FN')card.name=unescape(value);
    if(key==='N')card.fallback=value.split(/(?<!\\);/).slice(0,2).reverse().map(unescape).join(' ').trim();
    if(key==='TEL')card.tel.push(unescape(value.replace(/^tel:/i,'')));
    if(key==='EMAIL')card.mail.push(unescape(value));
    if(key==='END'){
      check(/^VCARD$/i.test(value)&&(card.name||card.fallback||card.tel.length||card.mail.length),'Missing contact details or invalid END:VCARD.');
      phones=Math.max(phones,card.tel.length);emails=Math.max(emails,card.mail.length);
      contacts.push(card);card=null;
    }
  }
  check(!card&&contacts.length,'Include complete BEGIN:VCARD and END:VCARD blocks.');
  const headers=['Name',...Array.from({length:phones},(_,i)=>'Phone '+(i+1)),...Array.from({length:emails},(_,i)=>'Email '+(i+1))];
  const rows=contacts.map(c=>[c.name||c.fallback,...Array.from({length:phones},(_,i)=>c.tel[i]||''),...Array.from({length:emails},(_,i)=>c.mail[i]||'')]);
  const quote=s=>'"'+(/^\s*[=+@-]/.test(s)&&!/^\+[\d ()-]+$/.test(s)?"'":'')+s.replaceAll('"','""')+'"';
  return [headers,rows,()=>save('\ufeff'+[headers,...rows].map(r=>r.map(quote).join(',')).join('\r\n'),'text/csv;charset=utf-8','contacts.csv')];
}
function toExcel(text){
  const parsed=JSON.parse(text),items=Array.isArray(parsed)?parsed:[parsed];
  check(items.length>0&&items.length<=50000,'Use 1 to 50,000 objects.');
  const columns=new Set();
  function flatten(obj,row,prefix='',depth=0){
    check(depth<50,'Too many nested objects.');
    for(const [k,v] of Object.entries(obj)){
      const key=prefix+k;
      if(v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).length)flatten(v,row,key+'.',depth+1);
      else{
        check(key&&!row.has(key),'Use distinct, nonempty field paths.');
        const cell=v===null?'':typeof v==='object'?JSON.stringify(v):v;
        check(!Number.isInteger(cell)||Number.isSafeInteger(cell),'Quote large integer IDs to preserve them.');
        check(String(cell).length<=32767&&key.length<=32767,'Excel cells are limited to 32,767 characters.');
        columns.add(key);row.set(key,cell);
      }
    }
  }
  const records=items.map(obj=>{
    check(obj&&typeof obj==='object'&&!Array.isArray(obj),'Use a JSON object or array of objects.');
    const row=new Map();flatten(obj,row);return row;
  });
  const headers=[...columns];
  check(headers.length&&headers.length<=16384&&headers.length*items.length<=1000000,'Use at least one field and at most one million cells within 16,384 columns.');
  const rows=records.map(r=>headers.map(k=>r.get(k)??''));
  return [headers,rows,async()=>{
    const Excel=await loadLib('exceljs'),book=new Excel.Workbook(),sheet=book.addWorksheet('Data');
    sheet.addRow(headers);sheet.addRows(rows);sheet.getRow(1).font={bold:true};
    sheet.views=[{state:'frozen',ySplit:1}];
    save(await book.xlsx.writeBuffer(),'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet','data.xlsx');
  }];
}
const update=live(()=>{
  if(!val('input'))return;
  const [headers,rows,exportFile]=(json?toExcel:vcf?fromVcf:toVcf)(val('input'));
  result.append(note(rows.length+' rows · '+headers.length+' columns. Preview shows up to 10 rows and 12 columns.'),
    table(headers.slice(0,12),rows.slice(0,10).map(r=>r.slice(0,12).map(String))),
    button('Download '+(json?'XLSX':vcf?'CSV':'VCF'),exportFile,true));
});
