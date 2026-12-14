import { $, h, dropZone, loadLib } from './site.js';
import { problem, check } from './workspace.js';

function extract(cell) {
  if(cell.isMerged && cell.master.address!==cell.address) return null;
  let v=cell.value;
  if(v && typeof v==='object' && ('formula' in v || 'sharedFormula' in v)) v=v.result;
  if(v instanceof Date) return v.toISOString();
  if(v && typeof v==='object') return v.richText?.map(t=>t.text).join('') ?? v.text ?? v.error ?? null;
  return v ?? null;
}

export function workbook(render){
  let book, token=0;
  function update(){
    problem();$('#output').hidden=true;
    try{
      const sheet=book.worksheets[+$('#sheet').value];
      const n=sheet.rowCount, m=sheet.columnCount;
      check(n && m,'This worksheet is empty. Choose another sheet.');
      check(n*m<=250000,'This sheet exceeds the 250,000 cell limit. Remove unused rows or columns.');
      const rows=Array.from({length:n},(_,i)=>{
        const row=sheet.getRow(i+1);
        return Array.from({length:m},(_,j)=>extract(row.getCell(j+1)));
      });
      $('#status').textContent=n+' rows × '+m+' columns · Includes hidden cells. Check saved formula results.';
      render(rows);
      $('#output').hidden=false;
    }catch(e){$('#status').textContent='';problem(e);}
  }
  $('#controls').onchange=update;
  dropZone($('#drop'),{accept:'.xlsx',label:'Open an Excel workbook (.xlsx)',hint:'Or drop one XLSX file here.',async onFiles([file]){
    const mine=++token;
    $('#output').hidden=$('#controls').hidden=true;
    $('#status').textContent='Reading workbook…';problem();
    try{
      check(file.size<=15*1024**2,'Choose an XLSX file up to 15 MB.');
      const Excel=await loadLib('exceljs'), b=new Excel.Workbook();
      await b.xlsx.load(await file.arrayBuffer());
      if(token!==mine) return;
      check(b.worksheets.length,'No worksheets were found.');
      book=b;
      $('#sheet').replaceChildren(...book.worksheets.map((s,i)=>h('option',{value:String(i)},s.name+(s.state==='visible'?'':' (hidden)'))));
      $('#controls').hidden=false; update();
    }catch(e){if(mine===token){$('#status').textContent='';problem('Cannot read this workbook. Use an unlocked XLSX file. '+e.message);}}
  }});
}
