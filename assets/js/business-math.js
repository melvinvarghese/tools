import { controls,result,tool,fields,number,field,note,metrics,live,val,num,check } from './kit.js';

const format=(x,d=2)=>x.toLocaleString('en-IN',{minimumFractionDigits:d,maximumFractionDigits:d});
const cash=x=>val('currency')+' '+format(x);
const pct=x=>format(x)+'%';
const input=(id,title,v,min=0,step='any')=>number(id,title,v,min,1e12,step);
function setup(items,calculate,hint){
  controls.append(fields(...items,field('currency','Currency symbol','₹',{maxlength:5})),note(hint));
  live(()=>result.append(metrics(calculate())));
}
if(tool==='break-even-calculator'){
  setup([input('fixed','Fixed costs',20000),input('price','Selling price per unit',250),input('cost','Variable cost per unit',150)],()=>{
    const margin=num('price')-num('cost');
    check(margin>0,'The selling price must exceed the variable cost.');
    const units=Math.ceil(num('fixed')/margin);
    return [['Contribution per unit',cash(margin)],['Units to break even',format(units,0)],['Sales at break-even',cash(units*num('price'))]];
  },'Use fixed costs for the same period as the sales target.');
}
if(tool==='roi-calculator'){
  setup([input('invest','Initial investment',10000,.01),input('proceeds','Final proceeds',12500),input('costs','Additional expenses',0)],()=>{
    const cost=num('invest')+num('costs'),gain=num('proceeds')-cost;
    return [['Total cost',cash(cost)],['Net gain',cash(gain)],['Return on total cost',pct(gain*100/cost)]];
  },'Final proceeds include the return of capital. Expenses are included in the cost base.');
}
