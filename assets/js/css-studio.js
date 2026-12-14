import {$,h,tool,controls,result,fields,field,number,select,toggle,val,num,check,live,metrics,table} from './kit.js';
import {output} from './easy-output.js';
const color=(id,label,value)=>field(id,label,value,{type:'color'});
const px=(id,label,n,min=0)=>number(id,label+' (px)',n,min,1000);
const radius=()=>px('radius','Corner radius',16);
const fmt=x=>+x.toFixed(5);
if(tool.startsWith('golden')){
  controls.append(number('length','Full length',100,.00001));
  live(()=>{
    const total=num('length'),ratio=(1+Math.sqrt(5))/2,long=total/ratio;
    result.append(metrics([['Long section',fmt(long)],['Short section',fmt(total-long)],['Ratio',fmt(ratio)]]),
      h('div',{style:'height:42px;background:linear-gradient(to right,#117363 61.8034%,#d4ead7 61.8034%)'}));
  });
}else if(tool.includes('clamp')||tool.startsWith('responsive')){
  controls.append(fields(number('lo','Minimum size (px)',16),number('hi','Maximum size (px)',32),number('start','Small viewport (px)',320,1),number('end','Large viewport (px)',1280,1)));
  live(()=>{
    const a=num('lo'),b=num('hi'),x=num('start'),y=num('end');
    check(x<y&&a<=b,'Use increasing widths and a maximum size at least as large as the minimum.');
    const slope=(b-a)/(y-x),offset=a-slope*x;
    const css='clamp('+a+'px, '+fmt(offset)+'px + '+fmt(slope*100)+'vw, '+b+'px)';
    result.append(output('font-size: '+css+';','type.css'),table(['Viewport (px)','Size (px)'],[...new Set([x,375,768,1024,1440,y])].sort((a,b)=>a-b).map(w=>[w,fmt(Math.min(b,Math.max(a,slope*w+offset)))])));
  });
}else{
  const key=tool.split('-').find(k=>['border','text','button','glassmorphism','neumorphism','pattern'].includes(k));
  const corners=['Top left','Top right','Bottom right','Bottom left'];
  const label=field('label','Sample text','Preview',{maxlength:80});
  const inputs={
    border:corners.map((k,i)=>px('r'+i,k,[12,60,12,60][i])),
    text:[label,px('x','Horizontal',3,-1000),px('y','Vertical',4,-1000),px('blur','Blur',6),color('shadow','Shadow','#59817a')],
    button:[label,color('bg','Fill','#155848'),color('fg','Text','#ffffff'),px('horizontal','Side padding',24),px('vertical','Vertical padding',12),radius()],
    glassmorphism:[number('opacity','White opacity (%)',28,0,100),px('blur','Blur',12),radius()],
    neumorphism:[color('bg','Surface','#dce7e8'),px('distance','Distance',8),px('blur','Blur',16),radius(),toggle('inset','Inset shadows')],
    pattern:[select('pattern','Pattern',['Dots','Stripes','Checks']),color('bg','Background','#e8efea'),color('fg','Pattern colour','#6d937d'),number('size','Tile size (px)',24,2,500)]
  };
  controls.append(fields(...inputs[key]));
  live(()=>{
    let bg='var(--field)',style='width:180px;height:110px;background:#34806d;',css;
    const rounded=()=> 'border-radius: '+num('radius')+'px;';
    if(key==='border')css='border-radius: '+corners.map((_,i)=>num('r'+i)+'px').join(' ')+';';
    if(key==='text'){
      style='font-size:2rem;font-weight:700;';
      css='text-shadow: '+[num('x'),num('y'),num('blur')].map(n=>n+'px').join(' ')+' '+val('shadow')+';';
    }
    if(key==='button'){
      style='';
      css='background: '+val('bg')+';\ncolor: '+val('fg')+';\npadding: '+num('vertical')+'px '+num('horizontal')+'px;\nborder: 0;\n'+rounded();
    }
    if(key==='glassmorphism'){
      bg='radial-gradient(circle at 25% 50%,#ffdc82 20%,transparent 21%),linear-gradient(125deg,#266178,#b068b3)';
      css='background: rgb(255 255 255 / '+num('opacity')+'%);\nbackdrop-filter: blur('+num('blur')+'px);\nborder: 1px solid #ffffff80;\n'+rounded();
    }
    if(key==='neumorphism'){
      bg=val('bg');
      const d=num('distance'),shadow=(n,c)=>($('#inset').checked?'inset ':'')+n+'px '+n+'px '+num('blur')+'px '+c;
      css='background: '+bg+';\nbox-shadow: '+shadow(d,'#00000033')+', '+shadow(-d,'#ffffffcc')+';\n'+rounded();
    }
    if(key==='pattern'){
      const f=val('fg'),b=val('bg'),size=num('size')+'px';
      style='width:100%;height:220px;';
      const pattern={Dots:'radial-gradient('+f+' 15%, transparent 16%)',Stripes:'linear-gradient(45deg,'+f+' 25%,transparent 25% 50%,'+f+' 50% 75%,transparent 75%)',Checks:'conic-gradient('+f+' 25%,transparent 0 50%,'+f+' 0 75%,transparent 0)'};
      css='background-color: '+b+';\nbackground-image: '+pattern[val('pattern')]+';\nbackground-size: '+size+' '+size+';';
    }
    result.append(h('div',{style:'display:grid;place-items:center;min-height:220px;overflow:hidden;max-height:360px;background:'+bg},h('div',{style:style+'max-width:100%;overflow-wrap:anywhere;'+css},$('#label')?.value||'')),output(css,'style.css'));
  });
}
