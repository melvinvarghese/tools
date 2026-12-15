import {tool} from './kit.js';
const id=(["bulk-qr-code-generator","cash-drawer-reconciliation","payment-reconciliation","invoice-due-date-tracker","customer-statement-generator","petty-cash-book","stock-movement-register","inventory-valuation","purchase-comparison-sheet","job-card-generator","rental-return-tracker","price-list-maker","thermal-receipt-layout-maker","attendance-register","shift-roster-maker","event-calendar-file-generator","numbered-ticket-generator","name-tent-card-maker","envelope-address-printer","group-expense-settlement"]).indexOf(tool)+1;
import {$,h,controls,result,button,field,area,number,select,toggle,val,num,bar,check,loadLib,download,table,note,metrics,canvas,saveImage,newPdf,addPage,savePdf,canvasToBlob,imageFile,fit} from './kit.js';
import {form,rows,grid,text,qr,zip,excel,input,files,book,save} from './suite.js';

import {date} from './kit.js';
const money=x=>x.toFixed(2),amount=s=>{check(String(s??'').trim()&&Number.isFinite(+s),'Check numeric fields.');return +s};
const day=s=>{const t=Date.parse(s+'T00:00Z');check(Number.isFinite(t)&&new Date(t).toISOString().startsWith(s),'Use YYYY-MM-DD dates.');return t/86400000};
const specs={
1:['Label,URL','Shop,https://example.org'],
2:['Opening cash, cash sales, refunds, payouts, counted cash','500,900,25,100,1275'],
3:['Reference,amount (sales)','A,100\nB,150'],
4:['Invoice,date,term days,total,paid','INV1,2026-01-01,30,100,50'],
5:['Date,description,charge,payment','2026-01-01,Goods,500,0\n2026-01-02,Payment,0,200'],
6:['Date,category,received,spent','2026-01-01,Travel,0,75'],
7:['Movement ID,SKU,opening or receipt or sale or return,units','1,A,opening,10\n2,A,sale,3'],
8:['Item,category,quantity,unit cost','Pens,Office,10,5'],
9:['Supplier,unit,pack size,packs,pack price,discount amount,delivery','Shop A,kg,5,2,100,10,5\nShop B,kg,10,1,200,0,10'],
10:['Customer,device,issue,accessories,estimate','Asha,Laptop,Display,Cable,500'],
11:['Item,borrower,due date,issued,returned','Book,Asha,2026-02-01,3,1'],
12:['Group,SKU,name,unit,price','Office,A01,Pens,box,50'],
13:['Item,quantity,price','Pens,2,25'],
14:['Name followed by daily marks (P or A or L)','Asha,P,A,P\nBen,A,P,L'],
15:['Staff,date,start,end (24h)','Asha,2026-01-01,20:00,04:00'],
16:['Event name','Team meeting'],
17:['Ticket title','Admit one'],
18:['One guest per row','Asha\nBen'],
19:['Recipient address','Asha\nMain Road\nKochi'],
20:['Payer,amount,participants separated by +','Ann,120,Ann+Ben+Cal\nBen,50,Ann+Ben']
};
const [label,sample]=specs[id],items=[area('src',label,sample,6)];
const extra=(name,v,type='text')=>items.push(field('extra'+items.length,name,v,{type,required:true}));
if(id<=15||id===18||id===20){
 items.push(note('Paste CSV without headers. Quote fields containing commas. Export before closing the tab.'));
 const file=field('csv','Load CSV into editor','',{type:'file',accept:'.csv,.txt'});
  file.querySelector('input').onchange=async e=>{
  const f=e.target.files[0];if(!f)return;
  const source=await f.text();
  try{
   if(id===2&&source.replace(/^\uFEFF/,'').startsWith('"Date","Item"')){
    const [head,...sales]=rows(source);check(head.join(',')==='Date,Item,Units,Unit price,Payment,Amount','Expected Daily Sales Register export.');
    const values=rows($('#src').value)[0];
    values[1]=money(sales.filter(r=>r[4].trim().toLowerCase()==='cash').reduce((sum,r)=>sum+amount(r[5]),0));
    $('#src').value=values.join(',');
   }else $('#src').value=source;
   result.replaceChildren(note('Loaded '+f.name+'. Check the values before running.'));
  }catch(e){result.replaceChildren(note(e.message))}
 };
 items.push(file);
}
if(id===2)items.push(note('A Daily Sales Register CSV fills only cash sales. Replace the other example amounts before running.'));
if(id===3)items.push(area('other','Reference,amount (payments)','A,100\nC,200'));
if([4,11].includes(id))extra('As of',date(),'date');
if([5,6].includes(id))extra('Opening balance',0,'number');
if(id===13)items.push(select('paper','Roll width (mm)',['58','80']));
if(id===14)extra('Month',date().slice(0,7),'month');
if(id===16){extra('Start (UTC)',date()+'T09:00','datetime-local');extra('End (UTC)',date()+'T10:00','datetime-local');extra('Location','Office');items.push(toggle('all','All day (start date)'),area('description','Event description'))}
if(id===17)items.push(field('prefix','Prefix','T'),number('first','First number',1,0,1e7,1),number('count','Count',10,1,500,1));
if(id===19)items.push(area('sender','Sender','From\nMain Street'),select('paper','Size',['DL','C5']),number('x','Left offset mm',0,-20,20),number('y','Top offset mm',0,-20,20));
form(items,async(s,...args)=>{
 const plain=[16,17,19].includes(id);
 if(!plain)args.shift();
 const [a,b,c,d]=args;
 const data=plain?[]:id===14?s.trim().split('\n').map(x=>x.split(',')):rows(s);
 const out=[],totals=new Map(),add=(k,v)=>totals.set(k,(totals.get(k)||0)+v);
 const sum=(label,v)=>result.append(metrics([[label,v]]));
 if(id===2){
  const [o,v,r,p,t]=data[0].map(amount);check(Number.isFinite(t),'Enter all five amounts.');
  sum('Expected cash',money(o+v-r-p));sum('Excess (+) or shortage (−)',money(t-o-v+r+p));return;
 }
 if(id===3){
  const other=rows(a);
  for(const ref of new Set([...data,...other].map(r=>r[0]))){
   const x=data.filter(r=>r[0]===ref),y=other.filter(r=>r[0]===ref);
   out.push([ref,x.map(r=>r[1]).join(', '),y.map(r=>r[1]).join(', '),x.length>1||y.length>1?'Duplicate':!x.length||!y.length?'Missing':amount(x[0][1])===amount(y[0][1])?'Matched':'Mismatch']);
  }
  return grid([['Reference','Sale','Payment','Status'],...out]);
 }
 if(id===4||id===11){
  for(const [key,x,y,q,r] of data){
   const due=id===4?day(x)+amount(y):day(y),balance=amount(q)-amount(r);check(balance>=0,'Overpayment or excess return for '+key);
   out.push([key,x,new Date(due*86400000).toISOString().slice(0,10),balance,!balance?'Closed':due<day(a)?'Overdue':due===day(a)?'Due today':'Open']);
  }
  return grid([['Reference',id===4?'Invoice date':'Borrower','Due','Remaining','Status'],...out]);
 }
 if(id===5||id===6){
  let balance=a;out.push(['Date','Details','In / charge','Out / paid','Balance'],['','Opening','','',money(a)]);
  for(const row of data){day(row[0]);balance+=amount(row[2])-amount(row[3]);out.push([...row,money(balance)])}
  grid(out);if(id===6)return;
 }
 if(id===7){
  const seen=new Set();
  for(const [ref,k,type,q] of data){
   check(!seen.has(ref)&&['opening','receipt','return','sale'].includes(type)&&amount(q)>=0,'Invalid or repeated movement '+ref);
   seen.add(ref);check(type==='opening'?!totals.has(k):totals.has(k),'Check opening stock for '+k);add(k,+q*(type==='sale'?-1:1));
  }
  return grid([['SKU','Closing','Status'],...[...totals].map(([k,v])=>[k,v,v<0?'Negative':'OK'])]);
 }
 if(id===8){
  for(const [k,g,q,p] of data){if(!p){out.push([k,g,'Missing cost']);continue}const v=amount(q)*amount(p);add(g,v);out.push([k,g,money(v)])}
  return grid([['Item','Category','Value'],...out,...[...totals].map(([g,v])=>['Subtotal',g,money(v)])]);
 }
 if(id===9){
  for(const [k,u,z,q,p,r,f] of data){
   check(u===data[0][1]&&amount(z)>0&&amount(q)>0,'Use identical units and positive quantities.');
   const v=q*amount(p)-amount(r)+amount(f);out.push([k,u,z*q,money(v),v/(z*q)]);
  }
  return grid([['Supplier','Unit','Quantity','Total','Per unit'],...out.sort((x,y)=>x[4]-y[4])]);
 }
 if(id===14){
  const days=new Date(Date.parse(a+'-01')+32*864e5);days.setUTCDate(0);const count=days.getUTCDate();
  for(const [name,...marks] of data){
   check(name.trim()&&marks.length<=count&&marks.every(m=>['P','A','L',''].includes(m)),'Check names, dates or marks.');
   out.push([name,...Array.from({length:count},(_,i)=>marks[i]||''),...['P','A','L'].map(k=>marks.filter(m=>m===k).length)]);
  }
  return grid([['Name',...Array.from({length:count},(_,i)=>a+'-'+(i+1)),'Present','Absent','Leave'],...out]);
 }
 if(id===15){
  const shifts=data.map(([k,t,x,y])=>{day(t);const l=Date.parse(t+'T'+x+'Z'),r=Date.parse(t+'T'+y+'Z');check(k&&l&&r,'Invalid shift');return [k,l,r<=l?r+864e5:r]});
  return grid([['Staff','Date','Start','End','Hours','Conflict'],...shifts.map(([k,l,r],i)=>[...data[i],(r-l)/36e5,shifts.some(([u,v,w],j)=>j!==i&&k===u&&v<r&&w>l)?'Overlap':''])]);
 }
 if(id===16){
  const stamp=t=>new Date(t).toISOString().replace(/[-:]|\.\d{3}/g,'');
  const esc=s=>s.replace(/[\\;,]/g,'\\$&').replaceAll('\n','\\n');
  check(d||a<b,'End must follow start.');
  const time=(k,t)=>k+(d?';VALUE=DATE:'+stamp(t).slice(0,8):':'+stamp(t));
  return text(['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Tools//Calendar//EN','BEGIN:VEVENT','UID:'+crypto.randomUUID(),'DTSTAMP:'+stamp(Date.now()),time('DTSTART',a+'Z'),time('DTEND',d?Date.parse(a+'Z')+864e5:b+'Z'),'SUMMARY:'+esc(s),'LOCATION:'+esc(c),'DESCRIPTION:'+esc(args[4]),'END:VEVENT','END:VCALENDAR',''].join('\r\n'),'ics');
 }
 if(id===20){
  for(const [p,x,names] of data){
   const people=names.split('+'),v=Math.round(amount(x)*100);check(v>=0&&people.every(Boolean),'Check participants and amount.');add(p,v);
   people.forEach((n,i)=>add(n,-Math.floor(v/people.length)-(i<v%people.length?1:0)));
  }
  for(const [p] of totals)for(const [q] of totals){
   const v=Math.min(-totals.get(p),totals.get(q));if(v>0){add(p,v);add(q,-v);out.push([p,q,money(v/100)])}
  }
  return grid([['From','To','Amount'],...out]);
 }

 const doc=await newPdf();
 let w=210,height=297,page,g;
 function start(){
  page=canvas(w*5,height*5);g=page.getContext('2d');g.scale(5,5);g.fillStyle='#151b21';g.strokeStyle='#a0a0a0';g.lineWidth=.2;
 }
 function line(s,x,y,width,size=4){
  g.font=size+'px Arial';check(g.measureText(s).width<=width*size/2,'Shorten this text to fit: '+s);
  g.fillText(s,x,y,width);
 }
 async function finish(){
  if(!doc.getPageCount()){page.style.cssText='max-width:100%;max-height:420px;width:auto;align-self:center';result.append(page)}
  await addPage(doc,page,w*72/25.4,height*72/25.4);
 }
 if([1,17,18].includes(id)){
  const capacity=id===1?12:id===17?6:3,count=id===17?c:data.length;
  check(count<=500,'Use at most 500 entries.');
  const png=[];
  for(let i=0;i<count;i++){
   const j=i%capacity;if(!j)start();
   if(id===1){
    const x=9+j%3*64,y=10+Math.floor(j/3)*69;
    check(data[i][1],'Enter label and QR content.');
    const code=await qr(data[i][1],600);g.imageSmoothingEnabled=false;g.drawImage(code,x+5,y,54,54);line(data[i][0],x+5,y+59,54);
    png.push(['qr-'+(i+1)+'.png',await canvasToBlob(code)]);
   }else if(id===17){
    const y=10+j*46,ref=a+String(b+i).padStart(4,'0');
    g.strokeRect(10,y,190,46);g.strokeRect(150,y,50,46);line(s,16,y+17,126,7);line(ref,16,y+32,125,6);line(ref,155,y+25,40,5);
   }else{
    const y=10+j*92;g.strokeRect(10,y,190,92);g.strokeRect(10,y,190,46);
    for(const sign of [1,-1]){g.save();g.translate(105,y+46);g.scale(sign,sign);g.textAlign='center';line(data[i][0],0,27,175,13);g.restore()}
   }
   if(j===capacity-1||i===count-1)await finish();
  }
  if(id===1)result.append(button('Download ZIP',()=>zip(png)));
 }else if(id===19){
  w=b==='DL'?220:229;height=b==='DL'?110:162;start();
  for(const [v,x,y] of [[a,9,10],[s,w*.46+c,height*.55+d]]){
   v.split('\n').forEach((t,i)=>{check(y+i*6<height-4,'Address too long');line(t,x,y+i*6,w-x-8)});
  }
  await finish();
 }else{
  let title='Customer statement',lines=out.map(r=>r.join('    '));
  if(id===10){
   title='Service job card';lines=[];
   for(const row of data)row.forEach((v,i)=>{
    lines.push(['Customer','Device','Reported issue','Accessories','Estimate'][i]||'Detail',...(v.match(/.{1,64}/gu)||['']),'');
   });
   lines.push('Received by __________________      Customer __________________');
  }
  if(id===12){title='Price list';lines=['Group    SKU    Product    Unit    Price',...data.sort((a,b)=>a[0].localeCompare(b[0])).map(r=>r.join('    '))]}
  if(id===13){
   title='Receipt';w=+a;let total=0;lines=[];
   for(const [k,q,p] of data){const v=amount(q)*amount(p);total+=v;lines.push(k,q+' x '+p+' = '+money(v))}
   lines.push('Total  '+money(total));height=24+lines.length*6;check(height<=1500,'Too many items for one roll.');
  }
  const cap=id===13?lines.length:37,m=id===13?4:12;
  for(let i=0;i<lines.length;i+=cap){
   start();line(title,m,10,w-2*m,5);if(i&&id===12)line(lines[0],m,17,w-2*m);
   if(i&&id===5)line('Brought forward '+out[i-1].at(-1),m,17,w-2*m);
   lines.slice(i,i+cap).forEach((v,j)=>line(v,m,id===13?18+j*6:24+j*7,w-2*m,id===13?3:4));
   await finish();
  }
 }
 result.append(note(doc.getPageCount()+' pages · '+w+' × '+height+' mm · Print at actual size.'),button('Download PDF',()=>savePdf(doc,tool)));
});
