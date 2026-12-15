import {$,h,controls,result,button,field,fields,bar,check,validate,loadLib,download,table,note,csv,tool,saveImage} from './kit.js';
import {parseCsv} from './csv.js';
import {output} from './easy-output.js';
export const files=(id='src')=>[...$('#'+id).files];
export const input=(label,accept,multiple=false,id='src')=>field(id,label,'',{type:'file',accept,multiple,required:true});
export const save=(data,ext)=>download(new Blob([data]),tool+'.'+ext);
export function form(items,fn){
 const go=button('Run',async()=>{
  result.replaceChildren();validate();
  const args=[...controls.querySelectorAll('input,textarea,select')].map(e=>e.type==='number'?+e.value:e.type==='checkbox'?e.checked:e.type==='file'?[...e.files]:e.value);
  controls.inert=true;result.setAttribute('aria-busy','true');
  try{await fn(...args)}finally{controls.inert=false;result.removeAttribute('aria-busy')}
 },true);
 controls.append(...items,bar(go));controls.oninput=()=>result.replaceChildren();
}
export function rows(s){
 const data=parseCsv(s.replace(/^\uFEFF/,''),s.split('\n')[0].includes('\t')?'\t':',');
 check(data.length&&data.every(r=>r.length===data[0].length),'Check the table for missing or extra fields.');return data;
}
export function grid(data){
 check(data.length,'No rows found.');
 result.append(note((data.length-1)+' rows. Preview limited to 100.'),table(data[0],data.slice(1,101)),bar(button('Download CSV',()=>csv(data)),button('Download XLSX',()=>excel(data))));
}
export const text=(s,ext='txt')=>result.append(output(String(s),tool+'.'+ext));
export async function qr(s,size=640){
 const lib=await loadLib('qrcode'),c=h('canvas');await (lib.default||lib).toCanvas(c,s,{width:size,margin:4});return c;
}
export async function zip(items){
 const lib=await loadLib('jszip'),z=new (lib.default||lib)();
 for(const [name,value] of items)z.file(name,value);
 save(await z.generateAsync({type:'blob'}),'zip');
}
async function workbook(){
 const lib=await loadLib('exceljs');return new lib.Workbook();
}
export async function excel(data){
 const b=await workbook(),s=b.addWorksheet('Data');s.addRows(data);s.getRow(1).font={bold:true};
 s.columns.forEach(c=>c.width=22);save(await b.xlsx.writeBuffer(),'xlsx');
}
export async function book(file,index){
 check(file.size<16e6,'Choose a workbook under 16 MB.');
 const b=await workbook();await b.xlsx.load(await file.arrayBuffer());
 const sheet=b.worksheets[index-1];check(sheet,'Sheet number out of range.');
 check(sheet.rowCount*sheet.columnCount<=250000&&sheet.rowCount,'Empty or oversized sheet.');
 result.append(note(sheet.name+' · '+sheet.state+' · Includes hidden cells and saved formula results.'));
 return Array.from({length:sheet.rowCount},(_,i)=>Array.from({length:sheet.columnCount},(_,j)=>sheet.getCell(i+1,j+1).text));
}
