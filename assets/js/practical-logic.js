import { controls, result, tool, fields, field, select, live, val, check, table, button, copy, note } from './kit.js';
import { show } from './utility-output.js';

if(tool==='truth-table-generator'){
  controls.append(field('x','Boolean expression','(A & B) | !C'),note('Use single letters, parentheses and ! (NOT), & (AND), ^ (XOR), | (OR), in that order of precedence.'));
  live(()=>{
    const s=val('x').toUpperCase().replace(/\s/g,'');
    const vars=[...new Set(s.match(/[A-Z]/g))].sort();
    check(s.length<=150&&vars.length<=8,'Use up to 8 variables and 150 characters.');
    let i=0;
    function expression(level){
      if(level===3){
        const c=s[i++];
        if(c==='!'){const inner=expression(3);return v=>1-inner(v);}
        if(c==='('){const inner=expression(0);check(s[i++]===')','Missing closing parenthesis.');return inner;}
        check(c&&/[A-Z01]/.test(c),'Expected a letter, 0, 1 or an opening parenthesis.');
        return v=>v[c]??Number(c);
      }
      const op='|^&'[level];
      let fn=expression(level+1);
      while(s[i]===op){
        i++;
        const left=fn,right=expression(level+1);
        fn=v=>op==='|'?left(v)|right(v):op==='^'?left(v)^right(v):left(v)&right(v);
      }
      return fn;
    }
    const calculate=expression(0);
    check(i===s.length,'Check the operator or parenthesis at position '+(i+1)+'.');
    const rows=Array.from({length:2**vars.length},(_,r)=>{
      const bits=vars.map((_,j)=>(r>>(vars.length-j-1))&1);
      return [...bits,calculate(Object.fromEntries(vars.map((k,j)=>[k,bits[j]])))];
    });
    const header=[...vars,'Output'];
    result.append(button('Copy table',()=>copy([header,...rows].map(row=>row.join('\t')).join('\n'))),table(header,rows));
  });
}
if(tool==='gray-code-converter'){
  controls.append(fields(select('mode','Direction',['Binary to Gray','Gray to binary']),field('x','Bits','1011')));
  live(()=>{
    const bits=val('x').replace(/\s/g,'');
    check(/^[01]{1,4096}$/.test(bits),'Use 1 to 4,096 binary digits.');
    const encode=val('mode')==='Binary to Gray';
    let out=bits[0];
    for(let i=1;i<bits.length;i++)out+=Number(bits[i])^Number((encode?bits:out)[i-1]);
    show(encode?'Gray code':'Binary',out);
    show('Decimal value',BigInt('0b'+(encode?bits:out)));
  });
}
if(tool==='bcd-converter'){
  controls.append(fields(select('mode','Direction',['Decimal to BCD','BCD to decimal']),field('x','Digits','259')));
  live(()=>{
    const s=val('x').replace(/\s/g,'');
    check(s.length<=4000,'Use up to 4,000 digits.');
    if(val('mode')==='Decimal to BCD'){
      check(/^\d+$/.test(s),'Enter unsigned decimal digits.');
      show('8421 BCD',[...s].map(d=>Number(d).toString(2).padStart(4,'0')).join(' '));
    }else{
      check(/^(?:[01]{4})+$/.test(s),'Enter groups of four bits.');
      const digits=s.match(/..../g).map(g=>parseInt(g,2));
      check(digits.every(d=>d<=9),'BCD groups cannot exceed 1001.');
      show('Decimal digits',digits.join(''));
    }
  });
}
