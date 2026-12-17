import { $, controls, result, tool, field, fields, select, number, live, val, num, check, table, note } from './kit.js';
import { show } from './utility-output.js';

const width = () => select('width','Bit width',['8','16','32','64','4']);
const binary = (n,w) => BigInt.asUintN(w,n).toString(2).padStart(w,'0');
function integer(s,base) {
  check(s.length<=128 && (base===2 ? /^[01]+$/ : base===16 ? /^[0-9a-f]+$/i : /^-?\d+$/).test(s),'Enter a valid base '+base+' integer with up to 128 digits.');
  return BigInt((base===2?'0b':base===16?'0x':'')+s);
}
if(tool==='binary-calculator'){
  controls.append(fields(field('a','First binary number','1011'),select('op','Operation',['+','−','×','÷']),field('b','Second binary number','101')));
  live(()=>{
    const a=integer(val('a'),2), b=integer(val('b'),2), op=val('op');
    check(op!=='÷'||b!==0n,'The divisor must be greater than zero.');
    const n=op==='+'?a+b:op==='−'?a-b:op==='×'?a*b:a/b;
    show('Binary result',n.toString(2)+(op==='÷'?' remainder '+(a%b).toString(2):''));
    show('Decimal check',a+' '+op+' '+b+' = '+n+(op==='÷'?' remainder '+a%b:''));
    const steps=[];
    if(op==='+'||op==='−'){
      let x=a,y=b,carry=0;
      if(n<0n){ [x,y]=[b,a]; result.append(note('Subtract the smaller magnitude from the larger, then apply the minus sign.')); }
      do {
        const l=Number(x&1n),r=Number(y&1n);
        const t=op==='+'?l+r+carry:l-r-carry;
        const next=Number(t<0||t>1);
        steps.push([steps.length,l,r,carry,t&1,next]);
        carry=next;x>>=1n;y>>=1n;
      }while(x||y||carry);
      const label=op==='+'?'Carry':'Borrow';
      result.append(table(['Bit','Left','Right',label+' in','Write',label+' out'],steps));
    } else if(op==='×'){
      let sum=0n;
      for(const [i,bit] of [...val('b')].reverse().entries()){
        const term=bit==='1'?a<<BigInt(i):0n;
        sum+=term;steps.push([i,bit,term.toString(2),sum.toString(2)]);
      }
      result.append(table(['Bit','Multiplier bit','Partial product','Running sum'],steps));
    } else {
      let rest=0n;
      for(const bit of val('a')){
        const before=2n*rest+BigInt(bit);
        rest=before%b;steps.push([bit,before.toString(2),String(before/b),rest.toString(2)]);
      }
      result.append(table(['Bring down','Current value','Quotient bit','Remainder'],steps));
    }
  });
}
if(tool==='twos-complement-calculator'){
  controls.append(fields(width(),select('base','Input format',[['10','Signed decimal'],['2','Binary']]),field('x','Value','-5')));
  live(()=>{
    const w=num('width'),base=num('base'),n=integer(val('x'),base);
    const limit=1n<<BigInt(w-1);
    check(base===2 ? val('x').length<=w : n>=-limit && n<limit,'Use up to '+w+' bits or a signed decimal from '+(-limit)+' to '+(limit-1n)+'.');
    show('Bit pattern',binary(n,w));
    show('Signed decimal',BigInt.asIntN(w,n));
    show('Unsigned decimal',BigInt.asUintN(w,n));
    show('Negated bits (invert and add one)',binary(-n,w));
    if(BigInt.asIntN(w,n)===-limit) result.append(note('Signed overflow. The positive magnitude needs another bit.'));
  });
}
if(tool==='bitwise-calculator'){
  controls.append(fields(width(),select('base','Input base',[['10','Decimal'],['2','Binary'],['16','Hex']]),select('op','Operation',['AND','OR','XOR','NOT','Shift left','Shift right'])),
    fields(field('a','A','10'),field('b','B','3'),number('shift','Shift count',1,0,64,1)));
  function setOperands(){
    const op=val('op'),shift=op.startsWith('Shift');
    $('#b').parentElement.hidden=shift||op==='NOT';
    $('#shift').parentElement.hidden=!shift;
  }
  $('#op').addEventListener('input',setOperands);
  setOperands();
  live(()=>{
    const w=num('width'),base=num('base'),op=val('op'),shift=op.startsWith('Shift');
    const a=integer(val('a'),base), b=shift||op==='NOT'?0n:integer(val('b'),base);
    check([a,b].every(n=>BigInt.asUintN(w,n)===n),'Enter unsigned values that fit the selected width.');
    const k=shift?BigInt(num('shift')):0n;
    const n=BigInt.asUintN(w,({AND:a&b,OR:a|b,XOR:a^b,NOT:~a,'Shift left':a<<k,'Shift right':a>>k})[op]);
    show('Bit comparison','A   '+binary(a,w)+(shift||op==='NOT'?'':'\nB   '+binary(b,w))+'\n=   '+binary(n,w));
    show('Unsigned decimal',n);
    show('Hexadecimal',n.toString(16).toUpperCase());
  });
}
if(tool==='ieee-754-converter'){
  controls.append(fields(select('width','Precision',[['32','32-bit float'],['64','64-bit double']]),select('base','Input',['Decimal','Hex','Binary']),field('x','Value','0.1')));
  live(()=>{
    const w=num('width'),base=val('base'),raw=val('x'), view=new DataView(new ArrayBuffer(w/8));
    let bits;
    if(base==='Decimal'){
      check(/^(?:[+-]?(?:(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?|Infinity)|NaN)$/i.test(raw),'Enter a decimal, Infinity or NaN.');
      const value=/infinity/i.test(raw)?(raw[0]==='-'?-Infinity:Infinity):Number(raw);
      if(w===32)view.setFloat32(0,value);else view.setFloat64(0,value);
      bits=Array.from(new Uint8Array(view.buffer),b=>b.toString(2).padStart(8,'0')).join('');
    }else{
      const s=raw.replace(/\s/g,'').replace(base==='Hex'?/^0x/i:/^0b/i,'');
      check(s.length===(base==='Hex'?w/4:w),'Enter the complete '+w+'-bit pattern.');
      bits=binary(integer(s,base==='Hex'?16:2),w);
      for(let i=0;i<w/8;i++)view.setUint8(i,parseInt(bits.slice(i*8,i*8+8),2));
    }
    const value=w===32?view.getFloat32(0):view.getFloat64(0);
    const end=w===32?9:12;
    show('Stored value',Object.is(value,-0)?'-0':value);
    show('Hex',BigInt('0b'+bits).toString(16).padStart(w/4,'0').toUpperCase());
    show('Sign · exponent · fraction',[bits[0],bits.slice(1,end),bits.slice(end)].join(' '));
  });
}
