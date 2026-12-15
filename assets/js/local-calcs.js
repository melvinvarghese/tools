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
if(tool==='speed-distance-time-calculator'){
  controls.append(fields(
    select('solve','Calculate',['speed','distance','time']),
    number('speed','Speed (km/h)',60,0,1e9,.01),
    number('distance','Distance (km)',120,0,1e12,.01),
    number('time','Time (hours)',2,0,1e9,.01),
  ),note('Enter any two values. The selected value is calculated. This uses average speed and does not include stops.'));
  const refresh=live(()=>{
    const target=val('solve');
    for(const id of ['speed','distance','time'])$('#'+id).disabled=id===target;
    const speed=num('speed'),distance=num('distance'),time=num('time');
    let answer,label,unit;
    if(target==='speed'){
      check(distance>=0&&time>0,'Enter a non-negative distance and a time greater than zero.');
      answer=distance/time;label='Average speed';unit='km/h';
    }else if(target==='distance'){
      check(speed>=0&&time>=0,'Enter non-negative speed and time.');
      answer=speed*time;label='Distance';unit='km';
    }else{
      check(speed>0&&distance>=0,'Enter a speed greater than zero and a non-negative distance.');
      answer=distance/speed;label='Travel time';unit='hours';
    }
    check(Number.isFinite(answer),'These values are outside the supported calculation range.');
    result.append(metrics([[label,fmt(answer)+' '+unit]]));
  });
  $('#solve').addEventListener('change',refresh);
}
if(tool==='speed-distance-time-calculator'){
  const ids=['run-distance','run-unit','run-hours','run-minutes','run-seconds'];
  const output=$('#run-result');
  const clock=seconds=>{let s=Math.round(seconds);const h=Math.floor(s/3600);s%=3600;const m=Math.floor(s/60);s%=60;return h?`${h}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`:`${m}:${String(s).padStart(2,'0')}`;};
  const draw=()=>{
    const distance=Number($('#run-distance').value), unit=$('#run-unit').value, hours=Number($('#run-hours').value), minutes=Number($('#run-minutes').value), seconds=Number($('#run-seconds').value), total=hours*3600+minutes*60+seconds;
    output.replaceChildren();
    if(!Number.isFinite(distance)||distance<=0||!Number.isFinite(total)||total<=0||minutes<0||minutes>59||seconds<0||seconds>59){output.append(el('p',{class:'msg bad'},'Enter a positive distance and a valid finish time.'));return;}
    const km=distance*(unit==='mi'?1.609344:1), paceKm=total/km, paceMi=total/(km/1.609344), speed=km/(total/3600), races=[['5K',5],['10K',10],['Half marathon',21.0975],['Marathon',42.195]];
    const metric=(label,value)=>el('div',{class:'stat'},el('b',{},value),el('span',{},label));
    output.append(metric('Pace per kilometre',`${clock(paceKm)} /km`),metric('Pace per mile',`${clock(paceMi)} /mi`),metric('Average speed',`${speed.toFixed(2)} km/h`),...races.map(([name,kmDistance])=>metric(`${name} estimate`,clock(paceKm*kmDistance))));
  };
  ids.forEach(id=>$('#'+id).addEventListener('input',draw));draw();
}
if(tool==='weighted-average-calculator'){
  controls.append(fields(
    area('values','Values (comma or space separated)','80, 90, 70'),
    area('weights','Matching weights in the same order','20, 30, 50'),
  ),note('Weights may be counts, credits or percentages. They do not need to add up to 100.'));
  live(()=>{
    const values=val('values').split(/[\s,;]+/).filter(Boolean).map(Number);
    const weights=val('weights').split(/[\s,;]+/).filter(Boolean).map(Number);
    check(values.length>0&&values.length===weights.length,'Enter the same number of values and weights.');
    check(values.every(Number.isFinite)&&weights.every(Number.isFinite)&&weights.every(w=>w>=0),'Enter valid numbers and non-negative weights.');
    const total=weights.reduce((sum,w)=>sum+w,0),weighted=values.reduce((sum,value,i)=>sum+value*weights[i],0);
    check(total>0,'At least one weight must be greater than zero.');
    check(Number.isFinite(weighted)&&Number.isFinite(weighted/total),'These values are outside the supported calculation range.');
    result.append(metrics([['Weighted average',fmt(weighted/total)],['Total weight',fmt(total)]]));
  });
}
if(tool==='batting-average-calculator'){
  controls.append(fields(
    number('runs','Runs scored',100,0,1e9,1),
    number('innings','Innings batted',3,1,1e6,1),
    number('not-outs','Not-out innings',1,0,1e6,1),
  ),note('Batting average = total runs ÷ times dismissed. Not-out innings are not counted as dismissals.'));
  live(()=>{
    const runs=num('runs'),innings=num('innings'),notOuts=num('not-outs'),dismissals=innings-notOuts;
    check(Number.isInteger(runs)&&Number.isInteger(innings)&&Number.isInteger(notOuts),'Enter whole-number runs and innings.');
    check(runs>=0&&innings>=1&&notOuts>=0&&notOuts<=innings,'Not-out innings cannot exceed innings batted.');
    if(dismissals===0){result.append(metrics([['Batting average','Not out yet'],['Dismissals',0]]));return;}
    result.append(metrics([['Batting average',fmt(runs/dismissals)],['Dismissals',dismissals]]));
  });
}
if(tool==='playback-speed-calculator'){
  controls.append(fields(
    number('duration','Original duration (minutes)',60,.000001,1e9,.01),
    number('playback-speed','Playback speed (×)',1.5,.01,100,.01),
  ),note('Estimated time assumes uninterrupted playback at the selected speed.'));
  live(()=>{
    const duration=num('duration'),speed=num('playback-speed'),minutes=duration/speed;
    check(Number.isFinite(minutes)&&minutes>0,'Enter a valid duration and playback speed.');
    const totalSeconds=Math.round(minutes*60),hours=Math.floor(totalSeconds/3600),mins=Math.floor(totalSeconds%3600/60),seconds=totalSeconds%60;
    result.append(metrics([['Playback time',fmt(minutes)+' minutes'],['Time format',hours?`${hours}h ${mins}m ${seconds}s`:`${mins}m ${seconds}s`]]));
  });
}
