
import { $, controls, result, tool, fields, file, number, select, area, button, note, check, validate, num, val, table, csv, download, loadLib } from './kit.js';
import { downloadZip } from './site.js';

const split=tool==='split-excel-workbook';
let source;
const xlsxMime='application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
const recordValue=v=>v&&typeof v==='object'&&'formula' in v?v.result??'':v;
if(split){
  controls.append(file('source','Workbook (.xlsx)','.xlsx',f=>{source=f;result.replaceChildren(note(f.name));}),
    fields(select('mode','Split method',['One workbook per sheet','Row batches from one sheet']),number('sheet','Sheet number for row batches',1,1,500,1),
      number('batch','Data rows per batch',1000,1,5000,1)));
  controls.append(button('Split workbook',async()=>{
    validate();check(source&&source.size<=12*1048576,'Choose an XLSX workbook up to 12 MiB.');
    const selected=source;
    result.replaceChildren(note('Reading workbook…'));
    try{
      const Excel=await loadLib('exceljs'),book=new Excel.Workbook();
      await book.xlsx.load(await selected.arrayBuffer());
      if(source!==selected)return;
      const sheets=book.worksheets,mode=val('mode'),size=num('batch'),index=num('sheet')-1;
      check(sheets.length,'This workbook has no sheets.');
      const chosen=mode==='One workbook per sheet'?sheets:[sheets[index]];
      check(chosen.every(Boolean),'Enter a sheet number that exists.');
      const entries=[];
      async function write(sheet,first,last,name,header){
        check(entries.length<60,'Limit output to 60 workbooks. Use larger batches or fewer sheets.');
        const out=new Excel.Workbook(),target=out.addWorksheet(sheet.name);
        target.columns=Array.from({length:sheet.columnCount},(_,i)=>({width:sheet.getColumn(i+1).width||15}));
        function move(from,to){
          const old=sheet.getRow(from), row=target.getRow(to);
          row.height=old.height;
          old.eachCell((cell,i)=>{
            const next=row.getCell(i);
            next.value=cell.type===Excel.ValueType.Formula?cell.result??null:recordValue(cell.value);
            if(cell.numFmt)next.numFmt=cell.numFmt;
            if(cell.font)next.font=cell.font;
          });
        }
        if(header)move(1,1);
        for(let r=first;r<=last;r++)move(r,r-first+1+(header?1:0));
        entries.push({name,blob:new Blob([await out.xlsx.writeBuffer()],{type:xlsxMime})});
      }
      for(const sheet of chosen){
        check(sheet.rowCount<=100000&&sheet.columnCount<=250&&sheet.rowCount*Math.max(sheet.columnCount,1)<=750000,'Limit each sheet to 100,000 rows, 250 columns and 750,000 cells.');
        const name=sheet.name.replace(/[<>:"/\\|?*\u0000-\u001f]/g,'_');
        if(mode==='One workbook per sheet')await write(sheet,1,sheet.rowCount,'sheet-'+sheet.id+'-'+name+'.xlsx',false);
        else{
          check(sheet.rowCount>1,'The chosen worksheet needs a header and at least one data row.');
          for(let r=2;r<=sheet.rowCount;r+=size)await write(sheet,r,Math.min(sheet.rowCount,r+size-1),name+'-part-'+(entries.length+1)+'.xlsx',true);
        }
      }
      result.replaceChildren(note(entries.length+' workbooks ready. Formulas were exported as their cached values.'),
        button('Download workbook ZIP',()=>downloadZip(entries,'split-workbooks.zip'),true));
      for(const entry of entries)result.append(button(entry.name,()=>download(entry.blob,entry.name)));
    }catch(error){if(source===selected)result.replaceChildren();throw error;}
  },true));
}else{
  controls.append(select('mode','Direction',['XML to table','XLSX to XML']),
    area('xml','XML records','<products>\n  <product id="A1"><name>Pen</name><price>12</price></product>\n  <product id="A2"><name>Paper</name><price>25</price></product>\n</products>',8),
    file('source','XLSX for reverse conversion','.xlsx',f=>{source=f;result.replaceChildren(note(f.name));}),
    fields(number('sheet','XLSX sheet number',1,1,500,1),select('record','XML record element',[])),button('Load XML elements',inspect));
  function parse(){
    const raw=$('#xml').value;
    check(raw.trim()&&raw.length<=4000000,'Paste XML up to 4 million characters.');
    check(!/<!DOCTYPE/i.test(raw),'Remove the DOCTYPE before converting.');
    const doc=new DOMParser().parseFromString(raw,'application/xml');
    check(!doc.querySelector('parsererror'),'The XML contains a syntax error.');
    return doc.documentElement;
  }
  function inspect(){
    const root=parse(),counts=new Map();
    for(const el of root.querySelectorAll('*'))if(el.children.length||el.attributes.length)counts.set(el.tagName,(counts.get(el.tagName)||0)+1);
    const record=root.querySelector('*'), el=$('#record');
    if(!counts.size)counts.set(record?.tagName||root.tagName,1);
    const prior=el.value;
    el.replaceChildren();
    for(const [tag,count] of [...counts].sort((a,b)=>b[1]-a[1]))el.add(new Option(tag+' ('+count+')',tag));
    if(counts.has(prior))el.value=prior;
  }
  function addValues(out,node,prefix=''){
    for(const a of node.attributes)out.set(prefix+'@'+a.name,a.value);
    for(const child of node.children){
      const key=prefix+child.tagName;
      if(child.children.length)addValues(out,child,key+'.');
      else out.set(key,out.has(key)?out.get(key)+' | '+child.textContent.trim():child.textContent.trim());
    }
    if(!node.children.length&&!out.size)out.set('value',node.textContent.trim());
  }
  controls.append(button('Convert table',async()=>{
    result.replaceChildren();
    if(val('mode')==='XLSX to XML'){
      validate();check(source&&source.size<=12*1048576,'Choose an XLSX up to 12 MiB.');
      const Excel=await loadLib('exceljs'),book=new Excel.Workbook();
      await book.xlsx.load(await source.arrayBuffer());
      const sheet=book.worksheets[num('sheet')-1];
      check(sheet&&sheet.rowCount&&sheet.rowCount<=20000&&sheet.columnCount<=120&&sheet.rowCount*sheet.columnCount<=500000,'Select an existing sheet with up to 20,000 rows and 500,000 cells.');
      const doc=document.implementation.createDocument('','records'),root=doc.documentElement;
      const headings=Array.from({length:sheet.columnCount},(_,i)=>sheet.getRow(1).getCell(i+1).text||'Column '+(i+1));
      for(let r=2;r<=sheet.rowCount;r++){
        const item=doc.createElement('record');
        headings.forEach((name,i)=>{
          const field=doc.createElement('field');field.setAttribute('name',name);
          field.textContent=sheet.getRow(r).getCell(i+1).text;
          item.append(field);
        });
        root.append(item);
      }
      const body='<?xml version="1.0" encoding="utf-8"?>\n'+new XMLSerializer().serializeToString(doc);
      result.append(note((sheet.rowCount-1)+' records ready.'),button('Download XML',()=>download(new Blob([body],{type:'application/xml'}),'worksheet.xml'),true));
      return;
    }
    inspect();
    const root=parse(),target=val('record');
    const matches=[root,...root.querySelectorAll('*')].filter(el=>el.tagName===target);
    check(matches.length&&matches.length<=25000,'Choose a record element with up to 25,000 occurrences.');
    const records=matches.map(el=>{const row=new Map();addValues(row,el);return row;});
    const headers=[...new Set(records.flatMap(r=>[...r.keys()]))];
    check(headers.length&&headers.length<=150&&headers.length*records.length<=500000,'Limit output to 150 columns and 500,000 cells.');
    const rows=records.map(r=>headers.map(name=>r.get(name)||''));
    result.append(note(rows.length+' records · showing up to 20 rows and 12 columns'),
      table(headers.slice(0,12),rows.slice(0,20).map(row=>row.slice(0,12))),
      button('Download CSV',()=>csv([headers,...rows],tool)),button('Download XLSX',async()=>{
        const Excel=await loadLib('exceljs'),book=new Excel.Workbook(),sheet=book.addWorksheet('Records');
        sheet.addRow(headers);sheet.addRows(rows);sheet.getRow(1).font={bold:true};
        download(new Blob([await book.xlsx.writeBuffer()],{type:xlsxMime}),'records.xlsx');
      },true));
  },true));
  inspect();
}
