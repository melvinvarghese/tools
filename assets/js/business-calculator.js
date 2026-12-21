import { controls, result, tool, number, fields, live, num, h, metrics, table, csv, copy, button, bar } from './kit.js';
import { businessCalculations } from './business-calculations.js';

const {inputs, calculate} = businessCalculations[tool];
const format = value => typeof value === 'number' ? (value !== 0 && Math.abs(value) < .0001 ? value.toExponential(4) : value.toLocaleString(undefined,{maximumFractionDigits:4})) : value;
controls.append(fields(...inputs.map(([label,start,min,max,step],i)=>number('business-value-'+i,label,start,min,max,step))));
live(()=>{
  const model=calculate(inputs.map((_,i)=>num('business-value-'+i)));
  const values=Object.entries(model.values||model);
  result.append(metrics(values.map(([label,value])=>[label,format(value)])),bar(button('Copy results',()=>copy(values.map(([label,value])=>label+': '+format(value)).join('\n')))));
  if(model.rows){
    result.append(h('h2',{},'Monthly forecast'),table(model.columns,model.rows.map(row=>row.map(format))),
      button('Download forecast CSV',()=>csv([model.columns,...model.rows],tool)));
  }
});
