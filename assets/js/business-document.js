import { $, $$, h, toast } from './site.js';
import { action, canvas, value, check, newPdf, addPage, savePdf } from './workspace.js';

export function documentForm(kind){
  const pay=kind==='payslip', title=pay?'Payslip':kind==='packing-slip'?'Packing slip':'Delivery challan';
  const now=new Date();
  $('#date').value=new Date(now.getTime()-now.getTimezoneOffset()*60000).toISOString().slice(0,10);
  if(pay) $('#period').value=now.toLocaleDateString('en-GB',{month:'long',year:'numeric'});
  function add(name='',deduct=false){
    if($$('.line').length>=120) return toast('Use up to 120 lines per document.','error');
    const desc=h('input',{type:'text',maxlength:64,value:name});
    const amount=h('input',{type:'number',step:pay?'0.01':'0.001',min:pay?0:'0.001',max:999999999,placeholder:'0',value:pay?(deduct?'0':''):'1',inputmode:'decimal'});
    const type=pay?h('select',{},h('option',{},'Earning'),h('option',{},'Deduction')):h('input',{type:'text',maxlength:18,value:'pcs'});
    if(deduct) type.value='Deduction';
    const remove=h('button',{class:'icon-btn','aria-label':'Remove line'},'✕');
    const line=h('div',{class:'line'},h('label',{},'Description',desc),h('label',{},pay?'Type':'Unit',type),h('label',{},pay?'Amount':'Quantity',amount),remove);
    remove.onclick=()=>{line.remove();render();};
    $('#lines').append(line);
    return desc;
  }
  function read(){
    return $$('.line').map(line=>{
      const [name,type,amount]=$$('input,select',line);
      return {name:name.value.trim(),type:type.value.trim(),amount:amount.value,valid:amount.validity.valid};
    });
  }
  const chunks=14;
  function render(){
    const rows=read(), currency=pay?value('currency'):'';
    const fmt=new Intl.NumberFormat(currency==='INR'?'en-IN':'en-GB',{minimumFractionDigits:2,maximumFractionDigits:2});
    const money=n=>fmt.format(n/100);
    const cents=s=>Math.round(Number(s)*100);
    const sum=type=>rows.reduce((n,r)=>n+(r.type===type?cents(r.amount):0),0);
    const gross=sum('Earning'),deductions=sum('Deduction'),net=gross-deductions;
    $('#total').textContent=pay?'Net pay · '+currency+' '+money(net):rows.length+(rows.length===1?' item line':' item lines');
    const count=Math.max(1,Math.ceil(rows.length/chunks));
    $('#pages').replaceChildren();
    for(let page=0;page<count;page++){
      const c=canvas(1190,1684),g=c.getContext('2d');
      c.style.width='100%';c.style.maxWidth='700px';
      const text=(t,x,y,max,size=22,bold=false,right=false)=>{
        g.font=(bold?'bold ':'')+size+'px Arial, sans-serif';g.textAlign=right?'right':'left';
        g.fillStyle='#1b1e23';g.fillText(t,x,y,max);
      };
      const rule=y=>{g.fillStyle='#c9cdd3';g.fillRect(76,y,1038,2);};
      g.fillStyle='#ffd400';g.fillRect(76,68,75,12);
      text(title,76,150,650,55,true);text(value('ref'),1114,145,355,26,true,true);
      text((pay?'Pay period: '+value('period'):'Order: '+value('order')),76,205,560);
      text((pay?'Payment date: ':'Dispatch date: ')+value('date'),1114,205,420,22,false,true);
      rule(235);
      for(const [key,x,name] of [['from',76,pay?'Employer':'Sender'],['to',610,pay?'Employee':'Deliver to']]){
        text(name,x,285,440,22,true);
        const lines=value(key).split('\n');
        lines.slice(0,4).forEach((l,i)=>text(l,x,325+i*32,485));
      }
      if(!pay){
        text('Transport: '+value('vehicle'),76,465,480);
        text('Reason: '+value('reason'),610,465,500);
      }
      g.fillStyle='#eef0f2';g.fillRect(76,500,1038,60);
      text('Description',92,540,580,23,true);text(pay?'Type':'Unit',715,540,170,23,true);
      text(pay?'Amount ('+currency+')':'Quantity',1098,540,220,23,true,true);
      rows.slice(page*chunks,(page+1)*chunks).forEach((r,i)=>{
        const y=602+i*45;
        text(r.name,92,y,590);text(r.type,715,y,145);
        text(pay?money(cents(r.amount)):r.amount,1098,y,220,22,false,true);rule(y+13);
      });
      if(page===count-1){
        if(pay){
          [['Gross pay',gross],['Deductions',deductions],['Net pay',net]].forEach(([label,n],i)=>{
            text(label,630,1280+i*46,210,24,i===2);
            text(currency+' '+money(n),1114,1280+i*46,260,24,i===2,true);
          });
        }
        const note=value('notes');text(note.slice(0,85),76,1430,1038,20);text(note.slice(85),76,1460,1038,20);
        if(!pay){
          text('Received by / date',76,1574,420,20);
          g.fillStyle='#1b1e23';g.fillRect(76,1540,355,1);
        }
        g.fillStyle='#1b1e23';g.fillRect(745,1540,369,1);
        text('Authorised signature',745,1574,360,20);
      }
      text('Page '+(page+1)+' of '+count,1114,1630,230,18,false,true);
      $('#pages').append(c);
    }
    return {rows,net};
  }
  $('#add').onclick=()=>{add()?.focus();render();};
  if(pay){add('Basic salary');add('Deduction',true);}else add();
  $('#workspace').oninput=()=>{ $('#problem').hidden=true; render(); };
  action('#save',async()=>{
    const {rows,net}=render();
    check(value('from') && value('to') && value('date') && value(pay?'period':'ref'),'Enter both names, the date and '+(pay?'pay period.':'document number.'));
    check(['from','to'].every(id=>value(id).split('\n').length<=4),'Use at most four lines for each address block.');
    check(rows.length && rows.every(r=>r.valid && r.name && r.type && r.amount!==''),'Complete all lines or remove unused ones. Use positive quantities and non-negative amounts.');
    if(pay) check(net>=0 && rows.some(r=>r.type==='Earning'),'Add earnings and check that deductions do not exceed gross pay.');
    const pages=$$('#pages canvas'),doc=await newPdf();
    for(const c of pages) await addPage(doc,c);
    await savePdf(doc,kind);
  });
  render();
}
