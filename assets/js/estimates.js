import {controls,result,tool,fields,number,metrics,live,num,check,note} from './kit.js';
const format=x=>x.toLocaleString('en-IN',{maximumFractionDigits:6});
const cases={
 roas:[[['Ad spend',5000,.01],['Attributed revenue',20000]],(a,b)=>[['Revenue per unit spent',format(b/a)+'×'],['ROAS',format(100*b/a)+'%']]],
 revenue:[[['Unit price',100],['Units sold',50,0,1e9,1],['Discounts',200],['Returns',0]],(a,b,c,d)=>[['Gross sales',a*b],['Net sales',a*b-c-d]]],
 commission:[[['Eligible sales',10000],['Commission (%)',5,0,100],['Base pay',0]],(a,b,c)=>[['Commission',a*b/100],['Total pay',c+a*b/100]]],
 freelance:[[['Annual income target',600000],['Annual expenses',60000],['Working weeks',48,1,52],['Billable hours per week',25,.01,168]],(a,b,c,d)=>[['Annual billable hours',c*d],['Hourly rate before taxes',(a+b)/c/d]]],
 unit:[[['Pack A price',80],['A quantity',500,.000001],['Pack B price',130],['B quantity',1000,.000001]],(a,b,c,d)=>[['A per unit',a/b],['B per unit',c/d],['Better value',a*d===b*c?'Equal':a*d<b*c?'A':'B']]],
 savings:[[['Target',100000],['Current balance',40000],['Months left',12,1,1200,1]],(a,b,c)=>[['Remaining',Math.max(0,a-b)],['Monthly deposit',Math.ceil(Math.max(0,a-b)*100/c)/100]]],
 inflation:[[['Current price',100],['Annual rate (%)',5,-99,100],['Years',10,1,100,1]],(a,b,c)=>[['Future price',a*(1+b/100)**c],['Current purchasing power of same amount',a/(1+b/100)**c]]],
 cagr:[[['Starting value',10000,.01],['Ending value',12100],['Years',2,.01,1000]],(a,b,c)=>{const rate=100*((b/a)**(1/c)-1);check(Number.isFinite(rate),'Use a longer period.');return [['Annual growth',format(rate)+'%'],['Total change',format(100*(b/a-1))+'%']]}]
};
const [inputs,calc]=cases[tool.split('-')[0]];
controls.append(fields(...inputs.map((args,i)=>number('v'+i,...args))),note('Use the same currency for every amount. Results are estimates.'));
live(()=>result.append(metrics(calc(...inputs.map((_,i)=>num('v'+i))).map(([k,v])=>[k,typeof v==='number'?format(v):v]))));
