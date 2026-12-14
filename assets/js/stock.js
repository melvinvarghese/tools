import { $, h, controls, result, tool, fields, field, number, file, button, bar, note, val, num, check, problem, date, loadLib, download, csv, table, metrics } from './kit.js';
import { parseCsv } from './csv.js';

const inventory=tool==='barcode-inventory-counter', log=tool==='barcode-to-excel', audit=tool==='stock-verification';
const expiry=tool==='product-expiry-tracker', sales=tool==='daily-sales-register';
const headers=expiry?['Product','Batch','Expiry','Quantity']:sales?['Date','Item','Units','Unit price','Payment','Amount']:log?['Code','Time']:audit?['Code','Expected','Counted','Difference']:['Code','Quantity'];
let records=[];
const today=date();
function add(){
  const code=$('#code')?.value.trim(),quantity=log?1:num('quantity');
  check(log || (Number.isSafeInteger(quantity)&&quantity>0&&quantity<=1e7),'Enter a positive whole quantity.');
  if(sales||expiry){
    check(val('item') && val('day') && $('#day').validity.valid,'Enter the item and date.');
    if(expiry) records.push([val('item'),val('batch'),val('day'),quantity]);
    else{
      check(val('price') && $('#price').validity.valid,'Check the unit price.');
      const price=num('price');
      records.push([val('day'),val('item'),quantity,price,val('method'),quantity*Math.round(price*100)/100]);
    }
    $('#item').value='';$('#item').focus();
  }else{
    check(code,'Enter a code or scan a barcode.');
    if(log)records.push([code,new Date().toISOString()]);
    else{
      const row=records.find(r=>r[0]===code);
      if(row) row[row.length-1]+=quantity;
      else records.push(audit?[code,0,quantity]:[code,quantity]);
    }
    $('#code').value='';$('#code').focus();
  }
  if(!log)$('#quantity').value=1;
  render();
}
const qty=()=>number('quantity','Quantity',1,1,1e7,1);
if(sales||expiry){
  controls.append(fields(field('day',expiry?'Expiry date':'Sale date',today,{type:'date'}),field('item','Item'),qty()));
  controls.append(fields(...(expiry?[field('batch','Batch reference')]:[number('price','Price (₹)',0,0,1e7,.01),field('method','Payment method','Cash')])));
  controls.append(bar(button(expiry?'Add batch':'Add sale',add,true),expiry?number('days','Warn within days',30,0,3650,1):field('filter','Show date (blank for all)','',{type:'date'})));
  $(expiry?'#days':'#filter').oninput=render;
}else{
  controls.append(fields(field('code','Barcode / item code','',{placeholder:'Type or scan, then Enter'}),...(log?[]:[qty()])));
  const submit=button(log?'Add row':'Add count',add,true);
  $('#code').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();submit.click();}};
  const video=h('video',{playsinline:true,muted:true,hidden:true,style:'max-height:300px'});
  const camera=button('Scan with camera',()=>{if(active)stop();else start();});
  const status=note('A USB scanner can enter a code in the field above.');
  controls.append(bar(submit,camera),video,status);
  let token=0,active=false,stream,timer;
  function stop(){
    token++;active=false;clearTimeout(timer);
    stream?.getTracks().forEach(t=>t.stop());stream=video.srcObject=null;video.hidden=true;
    camera.textContent='Scan with camera';status.textContent='Camera off.';
  }
  async function start(){
    const mine=++token;active=true;camera.textContent='Stop camera';status.textContent='Starting…';
    try{
      check(navigator.mediaDevices?.getUserMedia,'Camera access needs HTTPS or localhost.');
      const z=await loadLib('zxing');
      if(mine!==token)return;
      const feed=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}},audio:false});
      if(token!==mine)return feed.getTracks().forEach(t=>t.stop());
      stream=video.srcObject=feed;video.hidden=false;await video.play();
      if(token!==mine)return;
      const reader=new z.MultiFormatReader(),c=h('canvas'),g=c.getContext('2d',{willReadFrequently:true});
      reader.setHints(new Map([[z.DecodeHintType.POSSIBLE_FORMATS,['CODE_128','CODE_39','EAN_13','EAN_8','UPC_A','UPC_E','ITF'].map(k=>z.BarcodeFormat[k])]]));
      status.textContent='Hold one barcode steady. Review the value before adding it.';
      function scan(){
        if(token!==mine)return;
        try{
          c.width=video.videoWidth;c.height=video.videoHeight;g.drawImage(video,0,0);
          const code=reader.decodeWithState(new z.BinaryBitmap(new z.HybridBinarizer(new z.HTMLCanvasElementLuminanceSource(c))));
          $('#code').value=code.getText();stop();status.textContent='Code read. Confirm to add it.';submit.focus();
        }catch(e){
          if(e instanceof z.NotFoundException)timer=setTimeout(scan,200);
          else{stop();problem(e);}
        }finally{reader.reset();}
      }
      scan();
    }catch(e){if(mine===token){stop();problem(e);}}
  }
  window.addEventListener('pagehide',stop);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
}
function csvImport(data){
  const rows=parseCsv(data.replace(/^\uFEFF/,''),',');
  if(rows[0]?.[0]?.trim().toLowerCase()===headers[0].toLowerCase())rows.shift();
  check(rows.length && rows.length<=5000,'Use 1 to 5,000 rows.');
  const seen=new Set();
  const clean=rows.map((r,i)=>{
    const error='Check CSV data row '+(i+1)+'.';
    if(audit){
      const code=r[0].trim();
      check(code && !seen.has(code) && /^\d+$/.test(r[1]) && Number.isSafeInteger(+r[1]),error+' Use unique codes with whole expected quantities.');
      seen.add(code);
      const counted=r[2]||'0';
      check(/^\d+$/.test(counted)&&Number.isSafeInteger(+counted),error);
      return [code,+r[1],+counted];
    }
    check(r[0] && /^\d{4}-\d\d-\d\d$/.test(r[2]) && Number.isFinite(Date.parse(r[2])) && /^\d+$/.test(r[3]) && +r[3]>0,error);
    return [r[0],r[1],r[2],+r[3]];
  });
  if(!records.length||confirm('Replace the current list with the imported records?')){records=clean;render();}
}
if(audit||expiry)controls.prepend(file('csv',audit?'CSV — Code, Expected, optional Counted':'CSV — Product, Batch, Expiry (YYYY-MM-DD), Quantity','.csv,text/csv',async f=>{
  check(f.size<=1024*1024,'Choose a CSV under 1 MB.');csvImport(await f.text());
}));
controls.append(note('Records stay in this tab. Export before reloading or leaving the page.'));
function render(){
  result.replaceChildren();
  const visible=sales&&val('filter')?records.filter(r=>r[0]===val('filter')):[...records];
  if(expiry)visible.sort((a,b)=>a[2].localeCompare(b[2]));
  const total=i=>visible.reduce((sum,r)=>sum+r[i],0);
  const info=[['Rows',visible.length]];
  if(inventory||expiry)info.push(['Units',total(inventory?1:3)]);
  if(log)info.push(['Unique codes',new Set(visible.map(r=>r[0])).size]);
  if(audit)info.push(['Counted units',total(2)],['Mismatches',visible.filter(r=>r[1]!==r[2]).length]);
  if(sales)info.push(['Sales',total(5).toLocaleString('en-IN',{style:'currency',currency:'INR'})]);
  const data=visible.map(row=>{
    if(audit)return [...row,row[2]-row[1]];
    if(expiry){
      const n=(Date.parse(row[2])-Date.parse(date()))/86400000;
      return [...row,n<0?'Expired':n===0?'Today':n<=num('days')?'Due in '+n+' days':'Later'];
    }
    return [...row];
  });
  const columns=expiry?[...headers,'Status']:headers;
  const rows=data.map((cells,i)=>{
    const source=visible[i];
    if(inventory||audit){
      const idx=audit?2:1;
      const input=h('input',{type:'number',value:source[idx],min:0,max:1e10,required:true,'aria-label':'Count for '+source[0]});
      input.onchange=()=>{if(input.validity.valid)source[idx]=+input.value;else problem('Invalid quantity. Original count kept.');render();};
      cells=[...cells];cells[idx]=input;
    }
    return [...cells,button('Remove',()=>{records.splice(records.indexOf(source),1);render();})];
  });
  result.append(metrics(info));
  if(rows.length){
    result.append(table([...columns,'Action'],rows));
    const save=button('Download CSV',()=>csv([columns,...data]));
    result.append(bar(...(log?[button('Download Excel',async()=>{
      const Excel=await loadLib('exceljs'),book=new Excel.Workbook(),sheet=book.addWorksheet('Scans');
      sheet.addRows([headers,...data]);sheet.getColumn(1).numFmt='@';sheet.getColumn(1).width=36;sheet.getColumn(2).width=30;
      download(new Blob([await book.xlsx.writeBuffer()],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}),'scans.xlsx');
    },true)]:[]),save,button('Clear all',()=>{if(confirm('Remove all rows, including hidden rows?')){records=[];render();}})));
  }else result.append(note('No matching entries yet.'));
}
render();
