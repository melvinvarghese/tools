import { controls, result, tool, field, fields, area, select, number, live, val, num, check, button, copy, table, note } from './kit.js';
import { show } from './utility-output.js';

if(tool==='excel-column-converter'){
  controls.append(area('x','Column letters or numbers, separated by spaces or lines','A Z AA 100 XFD'));
  live(()=>{
    if(!val('x'))return;
    const items=val('x').toUpperCase().split(/[\s,]+/);
    check(items.length<=5000,'Convert up to 5,000 entries at once.');
    const rows=items.map(s=>{
      let n=/^[A-Z]{1,3}$/.test(s)?[...s].reduce((a,c)=>a*26+c.charCodeAt(0)-64,0):/^\d+$/.test(s)?Number(s):0;
      check(n>=1&&n<=16384,'Use A through XFD or 1 through 16384.');
      const value=n;
      let letters='';
      while(n){n--;letters=String.fromCharCode(65+n%26)+letters;n=Math.floor(n/26);}
      return [letters,value];
    });
    result.append(button('Copy columns',()=>copy(rows.map(r=>r.join('\t')).join('\n'))),table(['Column','Number'],rows));
  });
}
if(tool==='excel-serial-date-converter'){
  controls.append(fields(select('system','Date system',['1900','1904']),field('x','Serial or YYYY-MM-DD HH:MM:SS','45292.5')));
  live(()=>{
    const old=val('system')==='1900', epoch=old?Date.UTC(1899,11,31):Date.UTC(1904,0,1);
    const day=86400000, raw=val('x');
    let serial,stamp;
    if(/^\d+(\.\d+)?$/.test(raw)){
      serial=Number(raw);
      check(serial<3000000,'Serial exceeds the supported date range.');
      const seconds=Math.round(serial*86400);
      serial=seconds/86400;
      stamp=epoch+seconds*1000-(old&&serial>=61?day:0);
    }else{
      const m=raw.match(/^(\d{4}-\d\d-\d\d)(?:[ T](\d\d:\d\d)(:\d\d)?)?$/);
      check(m,'Enter a serial number or YYYY-MM-DD with optional HH:MM:SS.');
      const iso=m[1]+'T'+(m[2]||'00:00')+(m[3]||':00');
      stamp=Date.parse(iso+'Z');
      check(Number.isFinite(stamp)&&new Date(stamp).toISOString().startsWith(iso),'Enter a valid calendar date and time.');
      serial=(stamp-epoch)/day+(old&&stamp>=Date.UTC(1900,2,1)?1:0);
    }
    check(serial>=0&&stamp<Date.UTC(10000,0,1),'Date outside the selected system through year 9999.');
    const fake=old&&Math.floor(serial)===60;
    const iso=new Date(stamp).toISOString();
    show('Spreadsheet date and time',(fake?'1900-02-29':iso.slice(0,10))+' '+iso.slice(11,19));
    if(fake)result.append(note('Excel compatibility date only. February 29, 1900 was not a real calendar date.'));
    show('Serial (nearest second)',Number(serial.toFixed(10)));
  });
}

function parseDecimal(raw) {
  const m=raw.match(/^([+-]?)(\d*\.?\d+|\d+\.)(?:e([+-]?\d+))?$/i);
  check(m&&raw.length<=500&&Math.abs(Number(m[3]||0))<=1000,'Enter a decimal such as 0.00450 or 4.50e-3. Exponents must be within ±1000.');
  const [whole,part='']=m[2].split('.');
  const all=whole+part, start=all.search(/[1-9]/);
  const digits=start<0?'0':all.slice(start);
  const exp=start<0?0:whole.length-start-1+Number(m[3]||0);
  return {digits,exp,sign:start>=0&&m[1]==='-'?'-':'',count:start<0?part.length||1:m[2].includes('.')||m[3]!==undefined?digits.length:digits.replace(/0+$/,'').length};
}
function display(digits,exp,sign) {
  const p=exp+1;
  const plain=p<=0?'0.'+'0'.repeat(-p)+digits:p>=digits.length?digits.padEnd(p,'0'):digits.slice(0,p)+'.'+digits.slice(p);
  const mantissa=sign+digits[0]+(digits.length>1?'.'+digits.slice(1):'');
  show('Ordinary decimal',sign+plain);
  show('Scientific notation (standard form)',mantissa+' × 10^'+exp);
  show('E notation',mantissa+'e'+exp);
}
if(tool==='scientific-notation-converter'||tool==='significant-figures-calculator'){
  const rounding=tool==='significant-figures-calculator';
  controls.append(fields(field('x','Decimal or E notation',rounding?'0.009995':'0.0000456'),...(rounding?[number('precision','Round to significant figures',3,1,100,1)]:[])));
  live(()=>{
    let {digits,exp,sign,count}=parseDecimal(val('x'));
    if(rounding){
      show('Significant figures in input',count);
      const n=num('precision');
      if(digits==='0'){show('Rounded zero',n===1?'0':'0.'+'0'.repeat(n));return;}
      const up=digits[n]>='5';
      digits=digits.slice(0,n).padEnd(n,'0');
      if(up)digits=String(BigInt(digits)+1n);
      if(digits.length>n){digits=digits.slice(0,n);exp++;}
    }
    display(digits,exp,sign);
  });
}
if(tool==='percentage-error-calculator'){
  controls.append(fields(number('x','Measured value',98,-1e15,1e15),number('ref','Accepted value',100,-1e15,1e15)));
  live(()=>{
    const r=num('ref'),d=num('x')-r;
    check(r!==0,'Percentage error is undefined for a zero accepted value.');
    const pct=Math.abs(d/r)*100;
    check(Number.isFinite(pct),'The ratio is too large.');
    show('Percentage error',Number(pct.toPrecision(12))+'%');
    show('Absolute error',Number(Math.abs(d).toPrecision(12)));
    show('Signed difference',Number(d.toPrecision(12)));
  });
}
if(tool==='prime-factorization'){
  controls.append(number('x','Whole number',360,2,1e12,1));
  live(()=>{
    let n=num('x');
    const factors=[],steps=[];
    for(let d=2;d*d<=n;d+=d===2?1:2){
      let count=0;
      while(n%d===0){steps.push([n,d,n/d]);n/=d;count++;}
      if(count)factors.push(d+(count>1?'^'+count:''));
    }
    if(n>1){factors.push(n);steps.push([n,n,1]);}
    show(steps.length===1?'Prime number':'Prime factors',factors.join(' × '));
    result.append(table(['Number','Divide by','Quotient'],steps));
  });
}
