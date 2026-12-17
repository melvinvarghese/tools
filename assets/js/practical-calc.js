import { controls, result, tool, fields, field, select, number, live, val, num, check, table, note } from './kit.js';
import { show } from './utility-output.js';

function value(label,n){
  check(Number.isFinite(n),'Use smaller inputs.');
  show(label,Number(n.toPrecision(12)));
}
const whole=(id,label,n,max=10000)=>number(id,label,n,0,max,1);
if(tool==='reverse-percentage-calculator'){
  controls.append(fields(number('final','Final amount',800),select('mode','Change',['Decrease','Increase']),number('rate','Change (%)',20)));
  live(()=>{
    const factor=1+(val('mode')==='Decrease'?-1:1)*num('rate')/100;
    check(factor>0,'A decrease must be less than 100%.');
    const original=num('final')/factor;
    value('Original amount',original);
    value('Amount changed',Math.abs(original-num('final')));
    result.append(note('Divide the final amount by '+Number(factor.toPrecision(12))+'.'));
  });
}
if(tool==='percentage-point-calculator'){
  controls.append(fields(number('a','Starting rate (%)',20,-1e6,1e6),number('b','Ending rate (%)',25,-1e6,1e6)));
  live(()=>{
    const a=num('a'),change=num('b')-a;
    value('Percentage point change',change);
    value('Basis point change',change*100);
    if(a>0)value('Relative change (%)',100*change/a);
    else result.append(note('Relative change is shown only for positive starting rates.'));
  });
}
if(['permutation-combination-calculator','factorial-calculator'].includes(tool)){
  const single=tool==='factorial-calculator';
  controls.append(fields(whole('n',single?'Number (n)':'Total items (n)',single?6:10,2000),...(single?[]:[whole('r','Items chosen (r)',3,2000)])));
  live(()=>{
    const n=num('n'),r=single?n:num('r');
    check(r<=n,'Choose at most n items.');
    let product=1n, divisor=1n;
    for(let i=0;i<r;i++){product*=BigInt(n-i);divisor*=BigInt(i+1);}
    show(single?n+' factorial':'Permutations (order matters)',product);
    if(!single)show('Combinations (order ignored)',product/divisor);
    const factors=Array.from({length:Math.min(r,20)},(_,i)=>n-i);
    result.append(note(r===0?'The empty product equals 1.':factors.join(' × ')+(r>20?' × … × '+(n-r+1):'')));
    if(!single)result.append(note('Divide the ordered count by '+r+'! to remove duplicate orderings.'));
  });
}
if(tool==='printer-ink-cost-calculator'){
  controls.append(fields(number('price','Cartridge cost',1200),number('yield','Rated pages',600,1,1e8,1),number('paper','Paper per page',0.5),whole('pages','Pages to print',100,1e8)));
  live(()=>{
    const ink=num('price')/num('yield'),total=ink+num('paper');
    value('Ink per page',ink);value('Including paper per page',total);value('Print job cost',total*num('pages'));
  });
}
if(tool==='internet-speed-requirement-calculator'){
  const uses=[['Video streams',2,5,0],['Video calls',1,3,3],['Other devices',2,1,0.25]];
  uses.forEach(([name,count,down,up],i)=>controls.append(fields(whole('count'+i,name,count,10000),number('down'+i,'Download each (Mbps)',down),number('up'+i,'Upload each (Mbps)',up))));
  controls.append(number('extra','Extra capacity (%)',25,0,1000));
  live(()=>{
    for(const side of ['down','up']){
      const sum=uses.reduce((s,_,i)=>s+num('count'+i)*num(side+i),0);
      value((side==='down'?'Download':'Upload')+' with extra capacity (Mbps)',sum*(1+num('extra')/100));
    }
    result.append(note('Use the rates for your own apps. The defaults are example assumptions.'));
  });
}
if(tool==='frames-to-timecode'){
  controls.append(fields(select('mode','Convert',['Frames to timecode','Timecode to frames']),select('fps','Frames per second',['24','25','30','50','60','23.976','29.97','59.94'])));
  controls.append(field('x','Frame count or HH:MM:SS:FF','1500'),note('Non-drop frame numbering. Fractional rates use the corresponding 1000/1001 rate.'));
  live(()=>{
    const fps=Math.round(num('fps')),actual=fps===num('fps')?fps:fps*1000/1001;
    let count;
    if(val('mode')==='Frames to timecode'){
      check(/^\d{1,12}$/.test(val('x')),'Enter a nonnegative frame count up to 12 digits.');
      count=num('x');
    }else{
      check(/^\d{1,8}:[0-5]\d:[0-5]\d:\d\d$/.test(val('x')),'Use HH:MM:SS:FF with colons.');
      const [h,m,s,f]=val('x').split(':').map(Number);
      check(f<fps,'Frame field must be less than '+fps+'.');
      count=((h*60+m)*60+s)*fps+f;
    }
    const secs=Math.floor(count/fps);
    show('Timecode',[Math.floor(secs/3600),Math.floor(secs/60)%60,secs%60,count%fps].map(n=>String(n).padStart(2,'0')).join(':'));
    show('Frame count',count);value('Elapsed seconds',count/actual);
  });
}
