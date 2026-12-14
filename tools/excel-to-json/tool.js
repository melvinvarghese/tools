import { $, download, copy } from '../../assets/js/site.js';
import { workbook } from '../../assets/js/workbook.js';
let json;
workbook(rows=>{
  const used=new Set();
  const keys=rows[0].map((v,i)=>{
    const name=String(v??'').trim() || 'column'+(i+1);
    let key=name, suffix=2;
    while(used.has(key)) key=name+'_'+suffix++;
    used.add(key); return key;
  });
  const data=$('#mode').value==='arrays' ? rows : rows.slice(1).map(r=>Object.fromEntries(keys.map((k,i)=>[k,r[i]])));
  json=JSON.stringify(data,null,2);
  $('#preview').textContent=json.length>20000 ? json.slice(0,20000)+'\n… Preview shortened. Copy and download include all rows.' : json;
});
$('#save').onclick=()=>download(new Blob([json],{type:'application/json'}),'worksheet.json');
$('#copy').onclick=e=>copy(json,e.currentTarget);
