import { $,controls,result,tool,area,fields,field,number,select,toggle,file,button,bar,note,metrics,val,num,validate,check,csv,problem } from './kit.js';
import { parseCsv } from './csv.js';
import { output,simpleTable } from './easy-output.js';

const json=tool==='json-to-sql', sql=json||tool==='csv-to-sql';
const sample=json?'[{"name":"Ann","units":3},{"name":"Lee","units":5}]':'Name,City,Code\nAnn Joseph,Kochi,001\nAnn Joseph,Kochi,001\nRavi Kumar,,002';
controls.append(file('upload',json?'JSON file':'CSV file',json?'.json':'.csv,.tsv,.txt',async f=>{
  check(f.size<=5e6,'Choose a file under 5 MB.');
  $('#source').value=(await f.text()).replace(/^\uFEFF/,'');result.replaceChildren();
}),area('source',json?'JSON array':'Data with a header row',sample,6));
if(!json)controls.append(select('delimiter','Input delimiter',[['comma','Comma'],['semi','Semicolon'],['tab','Tab'],['pipe','Pipe']]));
if(sql)controls.append(field('table','Table name','items'));
if(tool==='csv-cleaner')controls.append(fields(select('case','Letter case',['Keep','Uppercase','Lowercase']),toggle('trim','Trim whitespace',true),toggle('empty','Remove blank rows',true)));
if(tool==='csv-missing-values')controls.append(fields(select('mode','Empty fields',['Report','Fill','Remove row']),field('fill','Fill with','Unknown')));
if(tool==='csv-column-splitter')controls.append(fields(number('column','Column number',1,1,10000,1),field('sep','Separator',' ')));
if(tool==='csv-column-merger'||tool==='csv-duplicate-remover')controls.append(field('keys','Column numbers (1, 2, …)',tool==='csv-column-merger'?'1,2':''));
if(tool==='csv-column-merger')controls.append(fields(field('sep','Join with',' - '),field('label','New header','Combined')));
function sqlValue(v){
  if(v==null)return 'NULL';
  if(typeof v==='boolean')return v?'TRUE':'FALSE';
  if(typeof v==='number'){check(Number.isFinite(v),'Use finite numbers.');return String(v);}
  return "'"+(typeof v==='string'?v:JSON.stringify(v)).replaceAll("'","''")+"'";
}
const id=s=>'"'+s.replaceAll('"','""')+'"';
function run(){
  result.replaceChildren();validate();
  const text=$('#source').value.replace(/\r\n?/g,'\n');
  check(text.trim() && text.length<=5000000,'Enter up to 5 million characters.');
  let header,rows;
  if(json){
    const items=JSON.parse(text);
    check(Array.isArray(items)&&items.length && items.every(x=>x&&typeof x==='object'&&!Array.isArray(x)),'Use an array of objects.');
    header=[...new Set(items.flatMap(x=>Object.keys(x)))];
    check(header.length*items.length<=500000,'Reduce the number of fields or rows.');
    rows=items.map(obj=>header.map(k=>Object.hasOwn(obj,k)?obj[k]:null));
  }else{
    const d={comma:',',semi:';',tab:'\t',pipe:'|'}[val('delimiter')];
    check((text.match(/"/g)||[]).length%2===0,'Check for unclosed quoted values.');
    [header,...rows]=parseCsv(text,d);
    check(header&&header.length<=1000&&header.length*rows.length<=500000,'Use at most 1,000 columns and 500,000 cells.');
    for(const [i,r] of rows.entries()){
      check(r.length<=header.length,'Row '+(i+2)+' has extra cells. Check the delimiter.');
      while(r.length<header.length)r.push('');
    }
  }
  check(header?.length && rows.length,'Provide headers and at least one data row.');
  if(sql){
    check(/^[A-Za-z_][A-Za-z0-9_]*$/.test(val('table')),'Use a simple table name with letters, numbers and underscores.');
    check(header.every(x=>x.trim())&&new Set(header).size===header.length,'Use unique, non-empty headers.');
    const start='INSERT INTO '+id(val('table'))+' ('+header.map(id).join(', ')+') VALUES (';
    check(start.length*rows.length<15000000,'Split the input into smaller batches.');
    result.append(note('ANSI-style quoting. Review the statements before use. Nothing is executed.'),output(rows.map(r=>start+r.map(sqlValue).join(', ')+');').join('\n'),'insert.sql'));return;
  }
  const count=rows.length;
  let missing=0;
  if(tool==='csv-cleaner'){
    if($('#empty').checked)rows=rows.filter(r=>r.some(s=>s.trim()));
    if($('#trim').checked)header=header.map(x=>x.trim());
    rows=rows.map(r=>r.map(s=>{
      const v=$('#trim').checked?s.trim():s;
      return val('case')==='Uppercase'?v.toUpperCase():val('case')==='Lowercase'?v.toLowerCase():v;
    }));
  }
  if(tool==='csv-missing-values'){
    const mode=val('mode'),fill=$('#fill').value;
    rows=rows.map(r=>r.map(x=>{if(x.trim())return x;missing++;return mode==='Fill'?fill:x;}));
    if(mode==='Remove row')rows=rows.filter(r=>r.every(v=>v.trim()));
  }
  if($('#keys')){
    const keys=val('keys')?val('keys').split(',').map(s=>Number(s)-1):header.map((_,i)=>i);
    check(keys.every(i=>Number.isInteger(i)&&i>=0&&i<header.length),'Check column numbers against your header.');
    if(tool==='csv-duplicate-remover'){
      const seen=new Set();
      rows=rows.filter(r=>{const k=JSON.stringify(keys.map(i=>r[i]));if(seen.has(k))return false;seen.add(k);return true;});
    }else{
      const sep=$('#sep').value;
      header.push(val('label')||'Combined');
      for(const r of rows)r.push(keys.map(i=>r[i]).join(sep));
    }
  }
  if(tool==='csv-column-splitter'){
    const i=num('column')-1,sep=$('#sep').value;
    check(i<header.length&&sep,'Choose an existing column and a nonempty separator.');
    const split=rows.map(r=>r[i].split(sep));
    const n=split.reduce((max,r)=>Math.max(max,r.length),1);
    check(n<=1000 && n*rows.length<=500000,'This would make too many cells.');
    header.splice(i,1,...Array.from({length:n},(_,j)=>header[i]+' '+(j+1)));
    rows.forEach((r,j)=>r.splice(i,1,...Array.from({length:n},(_,k)=>split[j][k]??'')));
  }
  const info=[['Input rows',count],['Output rows',rows.length],['Removed',count-rows.length]];
  if(tool==='csv-missing-values')info.push(['Empty fields found',missing]);
  result.append(metrics(info),simpleTable([header,...rows.slice(0,50)]),note('Preview shows up to 50 rows. CSV export prefixes formula-like values with an apostrophe.'),
    button('Download CSV',()=>csv([header,...rows]),true));
}
controls.append(bar(button(sql?'Generate SQL':'Preview changes',run,true)));
controls.oninput=()=>{result.replaceChildren();problem();};
