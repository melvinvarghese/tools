
import { controls,result,tool,fields,number,select,live,num,val,check,note } from './kit.js';
import { show } from './utility-output.js';

const fmt=n=>String(Number(n.toPrecision(10)));
if(tool==='tape-measure-fractions'){
  controls.append(fields(number('input','Measurement',2.6875,-1000000,1000000),select('unit','Input unit',['Inches','Millimetres','Centimetres']),
    select('precision','Round to nearest',[['16','1/16 inch'],['8','1/8 inch'],['32','1/32 inch'],['64','1/64 inch']])));
  live(()=>{
    const v=num('input'), inches=v/({Inches:1,Millimetres:25.4,Centimetres:2.54}[val('unit')]);
    const d=num('precision'), steps=Math.round(Math.abs(inches)*d);
    const whole=Math.floor(steps/d);let r=steps%d, denom=d;
    while(r&&r%2===0){r/=2;denom/=2;}
    const rounded=steps/d*(inches<0?-1:1);
    show('Tape measure reading',(inches<0&&steps?'-':'')+(whole||!r?whole:'')+(r?(whole?' ':'')+r+'/'+denom:'')+' in');
    show('Rounded decimal (in)',fmt(rounded));
    show('Rounding difference (mm)',fmt((rounded-inches)*25.4));
  });
}
if(tool==='dough-hydration-calculator'){
  controls.append(fields(select('mode','Known weight',['Flour added (g)','Target dough (g)']),number('weight','Known weight (g)',500,.01,10000000),
    number('hydration','Hydration (%)',70,0,250),number('salt','Salt (% of total flour)',2,0,30),number('other','Other dry ingredients (% of total flour)',0,0,200)),
    fields(number('starter','Starter weight (g)',0,0,10000000),number('starterHydration','Starter hydration (%)',100,0,250)));
  live(()=>{
    const hydration=num('hydration')/100,salt=num('salt')/100,other=num('other')/100,starter=num('starter');
    const starterFlour=starter/(1+num('starterHydration')/100),starterWater=starter-starterFlour;
    const totalFlour=val('mode')==='Flour added (g)'?num('weight')+starterFlour:num('weight')/(1+hydration+salt+other);
    const flour=totalFlour-starterFlour,water=totalFlour*hydration-starterWater;
    check(flour>=-1e-9 && water>=-1e-9,'The starter contributes more flour or water than the target allows. Reduce starter weight or adjust the target.');
    for(const [label,amount] of Object.entries({'Flour to add':Math.max(flour,0),'Water to add':Math.max(water,0),'Salt':totalFlour*salt,
      'Other dry ingredients':totalFlour*other,'Starter to add':starter,'Total dough':totalFlour*(1+hydration+salt+other)}))show(label,fmt(amount)+' g');
    result.append(note('Total flour and total water include the flour and water already in the starter.'));
  });
}
