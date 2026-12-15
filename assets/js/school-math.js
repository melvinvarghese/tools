import {$,tool,controls,result,h,bar,button,note,fields,field,number,area,select,toggle,metrics,table,check,live,val,num,saveImage} from './kit.js';

import {integer} from './worksheet.js';
import {grid,rows} from './suite.js';
const show=(...items)=>result.append(metrics(items));
const percent=(a,b)=>(100*a/b).toFixed(2)+'%';
const places=n=>+n.toFixed(6);
const count=(id,title,v)=>integer(id,title,v,0,100000);
if(tool==='marks-percentage-calculator'){
 controls.append(area('data','Subject, earned marks, maximum marks','English,84,100\nMaths,46,50\nScience,78,100',6));
 live(()=>{
  let total=0,max=0;
  const r=rows(val('data')).map(row=>{
   const [k,a,b]=row;check(row.length===3&&k.trim()&&a.trim()&&+a>=0&&+a<=+b&&+b>0&&+b<=1e8,'Check marks for '+k);
   total+=+a;max+=+b;return [k,+a,+b,percent(a,b)];
  });
  show(['Marks',places(total)+' / '+places(max)],['Overall',percent(total,max)]);
  grid([['Subject','Earned','Maximum','Percentage'],...r,['Total',places(total),places(max),percent(total,max)]]);
 });
}
if(tool==='easy-grade-calculator'){
 controls.append(fields(integer('total','Total questions',20,1,500),count('wrong','Incorrect or unanswered',3)),field('bands','Minimum percentages for A, B, C, D','90,80,70,60'));
 live(()=>{
  const n=num('total'),w=num('wrong'),b=val('bands').split(',').map(x=>x.trim()?+x:NaN);
  check(w<=n,'Errors cannot exceed total questions.');
  check(b.length===4&&b.every((x,i)=>x>=0&&x<=100&&(!i||x<b[i-1])),'Use four descending percentages.');
  const grade=i=>'ABCDF'[b.filter(t=>(n-i)*100<t*n).length];
  show(['Correct',n-w],['Score',percent(n-w,n)],['Grade',grade(w)]);
  result.append(table(['Wrong','Correct','Score','Grade'],Array.from({length:n+1},(_,i)=>[i,n-i,percent(n-i,n),grade(i)])));
 });
}
if(tool==='negative-marking-calculator'){
 controls.append(fields(count('right','Correct',60),count('wrong','Incorrect',15),count('blank','Blank',25),number('unit','Points per correct answer',1,.001,10000),field('penalty','Points lost per error','1/3')));
 live(()=>{
  const p=val('penalty').split('/');check(p.length<=2&&p.every(x=>x.trim()&&Number.isFinite(+x)&&+x>=0)&&(!p[1]||+p[1]>0),'Use a positive fraction or a nonnegative number.');
  const lost=num('wrong')*p[0]/(p[1]||1),gross=num('right')*num('unit'),n=num('right')+num('wrong')+num('blank');
  show(['Net marks',places(gross-lost)],['Deduction',places(lost)],['Maximum',places(n*num('unit'))],['Questions',n]);
 });
}
if(tool==='long-division-calculator'){
 controls.append(fields(field('a','Dividend','9876',{maxlength:50}),field('b','Divisor','12',{maxlength:30})));
 live(()=>{
  check(/^\d+$/.test(val('a'))&&/^\d+$/.test(val('b'))&&BigInt(val('b'))>0n,'Use whole numbers and a nonzero divisor.');
  const b=BigInt(val('b')),a=BigInt(val('a'));let r=0n;
  const steps=[...val('a')].map(d=>{
   const x=r*10n+BigInt(d),q=x/b;r=x%b;
   return [d,String(x),String(q),x+' − '+q*b+' = '+r];
  });
  show(['Quotient',String(a/b)],['Remainder',String(r)]);
  result.append(table(['Bring down','Partial dividend','Digit','Subtraction'],steps),note(a+' = '+b+' × '+a/b+' + '+r));
 });
}
if(tool==='cricket-run-rate-calculator'){
 controls.append(fields(count('runs','Runs scored',95),field('overs','Overs.balls','12.3'),integer('limit','Total overs',20,1,1000),count('target','Runs needed to win (total)',171)));
 live(()=>{
  check(/^\d{1,4}(\.[0-5])?$/.test(val('overs')),'Use completed overs and 0–5 extra balls.');
  const [o,b=0]=val('overs').split('.').map(Number),played=o*6+b,left=num('limit')*6-played,need=Math.max(0,num('target')-num('runs'));
  check(left>=0,'Overs played exceed the match length.');
  show(['Current rate',played?(num('runs')*6/played).toFixed(2):'—'],['Required rate',!need?'Target reached':!left?'Innings over':(need*6/left).toFixed(2)],['Runs needed',need],['Balls left',left]);
 });
}
if(tool==='monthly-budget-planner'){
 controls.append(fields(field('month','Budget month',new Date().toISOString().slice(0,7),{type:'month',required:true}),field('currency','Currency','₹',{maxlength:6})),area('data','Income or expense, category, amount','Income,Salary,40000\nExpense,Rent,12000\nExpense,Food,6000',8));
 live(()=>{
  let income=0,spent=0;
  const r=rows(val('data')).map(row=>{
   const [type,k,v]=row,t=type.trim().toLowerCase();
   check(row.length===3&&['income','expense'].includes(t)&&k.trim()&&/^\d{1,10}(\.\d{1,2})?$/.test(v.trim()),'Check type, category and amount. Use up to two decimal places.');
   const amount=Math.round(+v*100);if(t==='income')income+=amount;else spent+=amount;
   return [type,k,amount/100];
  });
  const cash=v=>val('currency')+' '+(v/100).toLocaleString('en-IN',{minimumFractionDigits:2});
  show(['Income',cash(income)],['Expenses',cash(spent)],['Savings',cash(income-spent)]);
  grid([[val('month'),'Category','Amount '+val('currency')],...r,['Summary','Income',income/100],['Summary','Expenses',spent/100],['Summary','Savings',(income-spent)/100]]);
 });
}
