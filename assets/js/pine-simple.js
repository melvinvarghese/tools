
import { $, h, controls, result, tool, fields, field, number, select, toggle, area, live, val, num, check, button, note, validate, download } from './kit.js';
import { show } from './utility-output.js';

function display(n){
  check(Number.isFinite(n),'The result is outside the numeric range.');
  return String(Number(n.toPrecision(13)));
}
function randomInteger(n) {
  const sample=new Uint32Array(1), max=4294967296, ceiling=max-max%n;
  do crypto.getRandomValues(sample); while(sample[0]>=ceiling);
  return sample[0]%n;
}
function output(data){
  show('Result',data);
  result.append(button('Download TXT',()=>download(new Blob([data],{type:'text/plain;charset=utf-8'}),tool+'.txt')));
}
if(tool==='line-filter-prefix-suffix'){
  controls.append(area('source','One entry per line','apple\napricot\nbanana'),
    fields(field('match','Contains (blank for all)','ap'),select('mode','Filter mode',['Keep matches','Remove matches']),toggle('case','Match case')),
    fields(field('prefix','Prefix',''),field('suffix','Suffix','')));
  live(()=>{
    const source=$('#source').value;
    if(!source)return;
    const match=$('#match').value,fold=s=>$('#case').checked?s:s.toLowerCase();
    const kept=source.split(/\r\n|\r|\n/).filter(line=>!match||(fold(line).includes(fold(match))===(val('mode')==='Keep matches')));
    output(kept.map(line=>$('#prefix').value+line+$('#suffix').value).join('\n'));
    result.append(note(kept.length+' lines.'));
  });
}
if(tool==='tabs-spaces-converter'){
  controls.append(area('source','Indented text','\tFirst line\n\t\tIndented line'),
    fields(select('mode','Conversion',['Tabs to spaces','Spaces to tabs']),number('width','Tab width',4,1,16,1),toggle('indent','Only change indentation',true)));
  live(()=>{
    const width=num('width'),expand=val('mode')==='Tabs to spaces';
    function swap(text){
      let col=0, out='';
      for(let i=0;i<text.length;i++){
        const c=text[i], stop=width-col%width;
        if(expand&&c==='\t'){out+=' '.repeat(stop);col+=stop;}
        else if(!expand&&c===' '&&stop>1&&text.slice(i,i+stop)===' '.repeat(stop)){out+='\t';i+=stop-1;col+=stop;}
        else{out+=c;col+=c==='\t'?stop:1;}
      }
      return out;
    }
    output($('#source').value.split('\n').map(line=>$('#indent').checked?line.replace(/^[ \t]+/,swap):swap(line)).join('\n'));
  });
}
if(tool==='number-list-generator'){
  controls.append(fields(number('first','Start',1,-1e9,1e9),number('last','End',20,-1e9,1e9),number('step','Step',1,-1e9,1e9),select('sep','Separator',[['newline','New line'],['comma','Comma']])));
  live(()=>{
    const a=num('first'),b=num('last'),step=num('step');
    check(step&&(b-a)/step>=0,'Set a nonzero step that moves toward the end.');
    const end=(b-a)/step, count=Math.floor(end+8*Number.EPSILON*Math.max(1,end))+1;
    check(count<=10000,'Adjust the range or step to generate up to 10,000 entries.');
    output(Array.from({length:count},(_,i)=>display(a+i*step)).join(val('sep')==='newline'?'\n':', '));
  });
}
if(tool==='number-list-filter'){
  controls.append(area('source','List of numbers','2, 7, 12, 25, 10.5'),
    fields(number('min','Minimum (inclusive)',5,-1e15,1e15),number('max','Maximum (inclusive)',20,-1e15,1e15),
      select('mode','Keep',['All in range','Integers in range','Even integers in range','Odd integers in range'])));
  live(()=>{
    check(num('min')<=num('max'),'Minimum cannot exceed maximum.');
    const parts=val('source').split(/[\s,;]+/).filter(Boolean);
    check(parts.length<=10000&&parts.every(p=>/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(p)&&Number.isFinite(Number(p))),'Use up to 10,000 numbers separated by spaces, commas or line breaks.');
    const mode=val('mode');
    const kept=parts.filter(str=>{
      const n=Number(str);
      return n>=num('min')&&n<=num('max')&&(mode==='All in range'||Number.isSafeInteger(n)&&(mode==='Integers in range'||(mode==='Even integers in range'?n%2===0:n%2!==0)));
    });
    output(kept.join('\n'));result.append(note(kept.length+' of '+parts.length+' kept.'));
  });
}
if(tool==='angle-unit-converter'){
  controls.append(fields(number('angle','Angle',180,-1e12,1e12),select('unit','Input unit',['Degrees','Radians','Turns'])));
  live(()=>{
    const v=num('angle'),unit=val('unit'),degrees=unit==='Radians'?v*180/Math.PI:unit==='Turns'?v*360:v;
    show('Degrees',display(degrees));show('Radians',display(degrees*Math.PI/180));show('Turns',display(degrees/360));
  });
}
if(tool==='inverse-proportion-calculator'){
  controls.append(fields(number('a','Known input',4,.000001),number('b','Known result',6,.000001),number('x','New input',3,.000001)));
  live(()=>{const constant=num('a')*num('b');show('New result',display(constant/num('x')));show('Constant product',display(constant));});
}
if(tool==='color-mixer-generator'){
  const color=(id,label,value)=>field(id,label,value,{type:'color'});
  controls.append(fields(select('mode','Operation',['Blend','Lighten','Darken','Invert','Greyscale','Saturation','Hue shift','Random']),
    color('first','First colour','#3366cc'),color('second','Second colour','#fbaa27'),
    number('amount','Amount or saturation (%)',50,0,100,1),number('hue','Hue shift (degrees)',60,-360,360),number('count','Random colours',5,1,50,1)));
  const rgb=hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));
  const hex=rgb=>'#'+rgb.map(n=>Math.round(Math.min(255,Math.max(0,n))).toString(16).padStart(2,'0')).join('');
  function hsv([r,g,b]){
    const max=Math.max(r,g,b),min=Math.min(r,g,b),delta=max-min;
    const h=delta?(max===r?(g-b)/delta:max===g?2+(b-r)/delta:4+(r-g)/delta)*60:0;
    return [(h+360)%360,max?delta/max:0,max/255];
  }
  function toRgb([h,s,v]){
    return [5,3,1].map(n=>{const k=(n+h/60)%6;return 255*(v-v*s*Math.max(0,Math.min(k,4-k,1)));});
  }
  function paint(colors){
    show('Colour values',colors.join('\n'));
    result.append(h('div',{class:'fields'},colors.map(c=>h('div',{class:'stack'},
      h('div',{style:'height:52px;border:1px solid var(--line);background:'+c,'aria-hidden':'true'}),h('code',{},c)))));
  }
  const update=live(()=>{
    const mode=val('mode');
    if(mode==='Random'){paint(Array.from({length:num('count')},()=>hex(Array.from({length:3},()=>randomInteger(256)))));return;}
    const a=rgb(val('first')), b=rgb(val('second')), amount=num('amount')/100;
    const blend=target=>a.map((v,i)=>v+(target[i]-v)*amount);
    let mixed;
    switch(mode){
      case 'Blend':mixed=blend(b);break;
      case 'Lighten':mixed=blend([255,255,255]);break;
      case 'Darken':mixed=blend([0,0,0]);break;
      case 'Invert':mixed=a.map(v=>255-v);break;
      case 'Greyscale':mixed=Array(3).fill(a[0]*.2126+a[1]*.7152+a[2]*.0722);break;
      case 'Saturation':{const [h,,v]=hsv(a);mixed=toRgb([h,amount,v]);break;}
      case 'Hue shift':{const [h,s,v]=hsv(a);mixed=toRgb([(h+num('hue')+360)%360,s,v]);break;}
    }
    paint([hex(mixed)]);
  });
  controls.append(button('Refresh result',update));
}
if(['dice-roller','normal-random-number-generator','random-string-generator'].includes(tool)){
  const dice=tool==='dice-roller',normal=tool==='normal-random-number-generator';
  controls.append(fields(number('count','Quantity',10,1,10000,1),...(dice?[number('sides','Sides per die',6,2,1000000,1)]:
    normal?[number('mean','Mean',0,-1e12,1e12),number('sd','Standard deviation',1,0,1e12)]:
    [number('length','Characters per string',16,1,512,1),field('alphabet','Alphabet','abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789',{required:true,maxlength:512})])));
  controls.append(button(dice?'Roll dice':'Generate',()=>{
    validate();result.replaceChildren();
    const count=num('count');
    check(dice||normal||count*num('length')<=500000,'Generate up to 500,000 characters per batch.');
    let values;
    if(dice)values=Array.from({length:count},()=>1+randomInteger(num('sides')));
    else if(normal)values=Array.from({length:count},()=>{
      const u=(1+randomInteger(0x100000000))/0x100000001;
      const v=randomInteger(0x100000000)/0x100000000;
      return display(num('mean')+num('sd')*Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v));
    });
    else{
      const alphabet=[...new Set(Array.from($('#alphabet').value))];
      check(alphabet.length&&!alphabet.some(c=>/[\r\n]/.test(c)),'Enter at least one character for the alphabet.');
      values=Array.from({length:count},()=>Array.from({length:num('length')},()=>alphabet[randomInteger(alphabet.length)]).join(''));
    }
    output(values.join('\n'));
    if(dice)result.append(note('Sum: '+values.reduce((a,b)=>a+b,0)));
  },true));
}
