import { $, h, tool, controls, result, field, number, fields, select, date, note, metrics, table, button, live, num, val, check, copy, csv } from './kit.js';

const fmt=(v,d=2)=>v.toLocaleString('en-IN',{maximumFractionDigits:d});
const rupees=x=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR'}).format(x);
const amount=(id,title,v)=>number(id,title+' (₹)',v,0,1e10,.01);
const percent=(id,title,v)=>number(id,title+' (%)',v,0,100);
const money=items=>metrics(items.map(([k,v])=>[k,rupees(v)]));
function setup(inputs,draw,hint){
  controls.append(fields(...inputs));
  if(hint) controls.append(note(hint));
  live(draw);
}
const small='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' ');
function words(n){
  if(n<20)return small[n];
  if(n<100)return 'zero ten twenty thirty forty fifty sixty seventy eighty ninety'.split(' ')[Math.floor(n/10)]+(n%10?' '+small[n%10]:'');
  const [unit,k]=[['crore',1e7],['lakh',1e5],['thousand',1e3],['hundred',100]].find(([,v])=>v<=n);
  return words(Math.floor(n/k))+' '+unit+(n%k?' '+words(n%k):'');
}
if(tool==='indian-currency-counter'){
  const amounts=[500,200,100,50,20,10,5,2,1];
  controls.append(fields(...amounts.map(n=>number('d'+n,'₹'+n+' × pieces',0,0,1e6,1))));
  controls.append(button('Clear counts',()=>{for(const n of amounts)$('#d'+n).value=0;draw();}));
  const draw=live(()=>{
    const rows=amounts.map(d=>[d,num('d'+d),num('d'+d)*d]),sum=i=>rows.reduce((s,r)=>s+r[i],0);
    result.append(metrics([['Total value',rupees(sum(2))],['Pieces',fmt(sum(1))]]),
      table(['Denomination','Count','Value'],rows.map(([d,n,v])=>['₹'+d,n,rupees(v)])),
      button('Download CSV',()=>csv([['Denomination','Count','Value'],...rows,['Total',sum(1),sum(2)]])));
  });
}
if(tool==='cheque-writing-assistant'){
  setup([field('name','Payee'),amount('sum','Amount',12500.50)],()=>{
    const cents=Math.round(num('sum')*100),n=Math.floor(cents/100),p=cents%100;
    check(cents>0,'Enter a positive amount.');
    const line=('Rupees '+words(n)+(p?' and '+words(p)+(p===1?' paisa':' paise'):'')+' only').replace(/\b\w/g,c=>c.toUpperCase());
    result.append(metrics([['Pay to',val('name')||'—'],['Amount',rupees(cents/100)]]),h('strong',{class:'large-text'},line),button('Copy words',e=>copy(line,e.currentTarget)));
  });
}
if(tool==='land-area-converter'){
  const units={Cent:40.468564224,Acre:4046.8564224,Are:100,Hectare:10000,'Square foot':.09290304,'Square metre':1,'Square yard':.83612736};
  setup([number('area','Area',1),select('unit','Unit',Object.keys(units))],()=>{
    const m=num('area')*units[val('unit')];
    result.append(metrics(Object.entries(units).map(([unit,k])=>[unit,fmt(m/k,8)])));
  });
}
if(tool==='gold-price-calculator'){
  setup([number('weight','Net gold weight (g)',10,.001),amount('rate','Price per gram',0),select('mode','Making charge',['Percent','Flat amount','Per gram']),number('making','Making charge',0),amount('extras','Other charges',0),percent('tax','Tax',0)],()=>{
    const gold=num('weight')*num('rate'),make=num('making')*({Percent:gold/100,'Flat amount':1,'Per gram':num('weight')})[val('mode')];
    const subtotal=gold+make+num('extras'),tax=subtotal*num('tax')/100;
    if(!num('rate')){result.append(note('Enter a price per gram for your estimate.'));return;}
    result.append(money([['Gold value',gold],['Making charge',make],['Tax',tax],['Estimated cost',subtotal+tax]]));
  },'Enter the rate for your gold purity. Tax is applied to the full subtotal. No live prices are used.');
}
if(['rd-calculator','ppf-calculator'].includes(tool)){
  const rd=tool==='rd-calculator';
  setup([amount('deposit',rd?'Monthly deposit':'Annual deposit',rd?1000:50000),percent('rate','Assumed annual rate',7),number('term',rd?'Months':'Full years',rd?24:15,1,rd?360:50,1)],()=>{
    const deposit=num('deposit'),term=num('term'),annual=num('rate')/100;
    const r=rd?(1+annual/4)**(1/3)-1:annual;
    let balance=0;const rows=[];
    for(let i=1;i<=term;i++){
      balance=(balance+deposit)*(1+r);
      rows.push([i,rupees(deposit*i),rupees(balance-deposit*i),rupees(balance)]);
    }
    result.append(money([['Total deposits',deposit*term],['Estimated interest',balance-deposit*term],['Projected balance',balance]]),
      table([rd?'Month':'Year','Deposited','Interest','Balance'],rows));
  },rd?'Example rate only. Monthly payments begin immediately. Interest uses the monthly equivalent of quarterly compounding.':'Illustration using a constant example rate and a deposit at the start of each full year. The opening year and account limits are excluded.');
}
if(tool==='loan-prepayment-calculator'){
  setup([amount('balance','Outstanding loan',500000),percent('rate','Annual rate',9),number('months','Remaining months',60,1,600,1),amount('extra','Prepayment now',50000)],()=>{
    const r=num('rate')/1200,n=num('months'),p=num('balance'),extra=num('extra');
    check(p>0&&extra<=p,'Enter a positive balance and a prepayment no larger than the balance.');
    const emi=r?p*r/-Math.expm1(-n*Math.log1p(r)):p/n;
    let left=p-extra,interest=0,months=0;
    while(left>1e-6 && months<n){interest+=left*r;left=left*(1+r)-emi;months++;}
    const old=Math.max(0,n*emi-p);
    result.append(money([['Monthly payment',emi],['Original interest',old],['New interest',interest],['Interest saved',Math.max(0,old-interest)]]),metrics([['New term',months+' months'],['Time saved',(n-months)+' months']]));
  },'Fixed interest and unchanged monthly instalment. Assumes an immediate prepayment with no fees.');
}
if(tool==='fuel-cost-calculator'){
  setup([number('distance','Distance (km)',100,.01),select('mode','Known value',['Mileage (km/L)','Fuel used (L)']),number('fuel','Known value amount',15,.001),amount('price','Fuel price per litre',100)],()=>{
    const d=num('distance'),litres=val('mode').startsWith('Mileage')?d/num('fuel'):num('fuel'),cost=litres*num('price');
    result.append(metrics([['Fuel used',fmt(litres)+' L'],['Mileage',fmt(d/litres)+' km/L'],['Total cost',rupees(cost)],['Per km',rupees(cost/d)]]));
  });
}
if(tool==='indian-fiscal-year'){
  setup([field('date','Date',date(),{type:'date',min:'1900-01-01',max:'9997-12-31',required:true})],()=>{
    const [year,month]=val('date').split('-').map(Number),fy=year-(month<4?1:0);
    const name=y=>y+'–'+String(y+1).slice(-2);
    result.append(metrics([['Financial year',name(fy)],['Quarter','Q'+(Math.floor((month+8)%12/3)+1)],['Following year',name(fy+1)]]),note('1 April '+fy+' to 31 March '+(fy+1)));
  });
}
if(tool==='electricity-bill-estimator'){
  setup([number('from','Previous reading',0),number('to','Current reading',280),number('a','First band ends at',100),number('b','Second band ends at',200),amount('low','Rate in first band',3),amount('mid','Rate in second band',5),amount('high','Rate above second band',7),amount('fixed','Fixed charges',50),percent('tax','Tax on subtotal',0)],()=>{
    const units=num('to')-num('from'),a=num('a'),b=num('b');
    check(units>=0 && b>=a,'Check the readings and increasing band limits.');
    const rows=[Math.min(units,a),Math.max(0,Math.min(units,b)-a),Math.max(0,units-b)].map((n,i)=>[n,num(['low','mid','high'][i])]);
    const total=rows.reduce((sum,[n,r])=>sum+n*r,num('fixed')),tax=total*num('tax')/100;
    result.append(metrics([['Units',fmt(units)],['Tax',rupees(tax)],['Estimated bill',rupees(total+tax)]]),table(['Band','Units','Rate','Charge'],rows.map(([n,r],i)=>[i+1,fmt(n),rupees(r),rupees(n*r)])));
  },'Example tariff only. Use cumulative thresholds and rates per kWh for your billing period.');
}
