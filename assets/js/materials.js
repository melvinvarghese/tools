import {$,tool,controls,result,h,bar,button,note,fields,field,number,area,select,toggle,metrics,table,check,live,val,num,saveImage} from './kit.js';

import {sheet,preview} from './worksheet.js';
const key=tool.replace(/-calculator$/,'');
const shapes={
 concrete:['Slab','Footing','Rectangular column','Circular column'],
 'water-tank-capacity':['Rectangular tank','Cylindrical tank'],
 area:['Rectangle','Circle','Triangle','Trapezium'],
 volume:['Box','Cube','Cylinder','Cone','Sphere'],
 'garden-soil':['Bed','Pot']
};
const units={m:1,ft:.3048,in:.0254,cm:.01,mm:.001};
const options=h('div'), n=num;
const priced=!['area','volume','cubic-feet','water-tank-capacity'].includes(key);
if(shapes[key])controls.append(select('shape','Shape',shapes[key]));
controls.append(options);
if(priced)controls.append(select('currency','Currency',['₹','$','€','£','AED','CAD','AUD','SAR','QAR','KWD','USD','NPR']));
const shape=()=>shapes[key]?val('shape'):'';
let dims=[];
function setup(){
 options.replaceChildren();dims=[];
 const add=(...items)=>options.append(fields(...items));
 function dim(id,label,v,u='m',min=.000001){
  dims.push([id,label]);
  add(number(id,label,v,min,1e7),select(id+'Unit',label+' unit',[u,...Object.keys(units).filter(x=>x!==u)]));
 }
 const room=()=>{dim('x','Length',5);dim('y','Width',4)};
 const height=()=>dim('z','Height',3);
 const qty=()=>add(number('q','Quantity',1,1,1000000,1));
 const extra=()=>add(number('waste','Extra allowance (%)',10,0,200));
 const price=(label,v)=>add(number('rate',label,v));
 const labour=()=>add(number('labour','Installation per m²',100));
 const round=['Circular column','Cylinder','Cone','Sphere','Pot','Circle','Cylindrical tank'].includes(shape());
 switch(key){
 case 'tile':room();dim('a','Tile length',60,'cm');dim('b','Tile width',60,'cm');add(number('pack','Tiles per box',4,1,100000,1));extra();price('Price per box',800);break;
 case 'paint':room();height();add(number('open','Wall openings (m²)',2),toggle('ceiling','Include ceiling'));add(number('coverage','Coverage (m²/L per coat)',10,.001),number('coats','Coats',2,1,50,1));extra();price('Price per litre',300);break;
 case 'brick':dim('x','Wall length',5);height();dim('a','Brick length',190,'mm');dim('b','Brick height',90,'mm');dim('joint','Joint',10,'mm',0);add(number('open','Openings (m²)',0),number('q','Layers',1,1,100,1));extra();price('Price per brick',10);break;
 case 'construction-cost':add(number('size','Area per floor',1000,.001),select('basis','Area and rate unit',['ft²','m²']));add(number('q','Floors',1,1,500,1),number('extras','Other expenses',0));price('Price per area unit',2000);extra();break;
 case 'flooring-cost':room();extra();price('Material per m²',750);labour();break;
 case 'wallpaper':dim('x','Wall width',5);height();dim('a','Roll width',53,'cm');dim('b','Roll length',10);dim('trim','Total trim per strip',10,'cm',0);dim('repeat','Pattern repeat',0,'cm',0);extra();price('Price per roll',900);break;
 case 'plywood-sheet':dim('x','Panel length',80,'cm');dim('y','Panel width',60,'cm');dim('a','Sheet length',8,'ft');dim('b','Sheet width',4,'ft');dim('gap','Saw gap',3,'mm',0);qty();extra();price('Price per sheet',1800);break;
 case 'curtain-fabric':dim('x','Track width',2);dim('z','Drop',2.2);dim('a','Usable fabric width',140,'cm');dim('hem','Combined hems',20,'cm',0);add(number('full','Fullness factor',2,1,10));extra();price('Price per linear metre',350);break;
 case 'area':
 if(round)dim('x','Diameter',3);
 else{dim('x','Base',5);dim('y',shape()==='Rectangle'?'Width':'Perpendicular height',4);if(shape()==='Trapezium')dim('a','Second base',3)}
 break;
 case 'carpet':room();dim('a','Roll width',3);add(select('direction','Strip direction',['Least material','Along length','Along width']));extra();price('Carpet per m²',650);labour();break;
 case 'gravel-and-sand':room();dim('z','Depth',10,'cm');add(number('density','Bulk density (kg/m³)',1600,.01));extra();price('Price per tonne',1500);break;
 default:
 if(round)dim('x','Diameter',1);
 else if(shape()==='Cube')dim('x','Side',2);
 else room();
 if(!['Sphere','Cube'].includes(shape()))dim('z',['Slab','Footing','Pot','Bed'].includes(shape())?'Depth':'Height',key==='concrete'&&!shape().includes('column')?.15:key==='garden-soil'?.25:2);
 if(key==='water-tank-capacity')add(number('usable','Usable capacity (%)',90,0,100));
 else if(key!=='volume')qty();
 if(key==='garden-soil'){add(number('bag','Litres per bag',25,.01));extra();price('Price per bag',250)}
 if(key==='concrete'){extra();price('Price per m³',5500)}
 }
}
setup();
if(shapes[key])$('#shape').oninput=()=>{
 const saved=new Map([...options.querySelectorAll('input,select')].map(el=>[el.parentNode.firstChild.textContent,el.value]));
 setup();
 for(const el of options.querySelectorAll('input,select')){
  const label=el.parentNode.firstChild.textContent;
  if(saved.has(label))el.value=saved.get(label);
 }
};
const fmt=v=>v!==0&&Math.abs(v)<.00001?v.toExponential(4):v.toLocaleString('en-US',{maximumFractionDigits:6});
const ceil=v=>Math.max(v>0?1:0,Math.ceil(v-Number.EPSILON*v*4));
const floor=v=>Math.floor(v+Number.EPSILON*v*4);
live(()=>{
 const d=id=>$('#'+id)?n(id)*units[val(id+'Unit')]:0;
 const x=d('x'),y=d('y'),z=d('z'),a=d('a'),b=d('b'),S=shape();
 const q=$('#q')?n('q'):1, factor=$('#waste')?1+n('waste')/100:1;
 const disc=Math.PI*x*x/4,base=y?x*y:disc;
 const rows=[];
 const put=(k,v,u='')=>{check(Number.isFinite(v)&&Math.abs(v)<1e15,'Use smaller measurements or rates.');rows.push([k,fmt(v)+' '+u]);return v};
 const money=(k,v)=>{check(v<1e15,'Use smaller prices or quantities.');rows.push([k,val('currency')+' '+v.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:3})])};
 let amount=0,other=0;
 switch(key){
 case 'tile':{
 put('Floor',base,'m²');const tiles=put('Tiles with allowance',ceil(base*factor/(a*b)));
 amount=put('Whole boxes',ceil(tiles/n('pack')));put('Tiles purchased',amount*n('pack'));break}
 case 'paint':case 'brick':{
 const wall=(key==='paint'?2*(x+y):x)*z-n('open');
 check(wall>0,'Openings must be smaller than the wall area.');
 put('Net walls',wall,'m²');
 if(key==='paint'){
 const total=put('All coats',(wall+($('#ceiling').checked?base:0))*n('coats'),'m²');
 amount=put('Paint with allowance',total*factor/n('coverage'),'L');
 }else{
 const per=wall/((a+d('joint'))*(b+d('joint')));
 put('Per layer',ceil(per));amount=put('Total bricks',ceil(per*q*factor))}
 break}
 case 'construction-cost':{
 const area=put('Built-up area',q*n('size'),val('basis'));
 amount=area;other=n('extras');money('Base plus extras',amount*n('rate')+other);
 money('Allowance',(amount*n('rate')+other)*(factor-1));break}
 case 'flooring-cost':case 'carpet':{
 put('Floor area',base,'m²');let order=base;
 if(key==='carpet'){
 const l=put('Along length',ceil(y/a)*x,'linear m'),w=put('Along width',ceil(x/a)*y,'linear m');
 const along=val('direction')==='Along length'||(val('direction')==='Least material'&&l<=w);
 put(along?'Lengthwise strips':'Widthwise strips',ceil((along?y:x)/a));
 order=put('Roll with allowance',(along?l:w)*factor,'linear m')*a;
 }else order*=factor;
 amount=put('Material',order,'m²');other=base*n('labour');money('Material cost',amount*n('rate'));money('Installation',other);break}
 case 'wallpaper':{
 const r=d('repeat'),drop=z+d('trim');
 const len=put('Cut length',r?ceil(drop/r)*r:drop,'m');
 const per=put('Strips per roll',floor(b/len));check(per,'Roll too short for one drop.');
 amount=put('Rolls',ceil(put('Strips with allowance',ceil(ceil(x/a)*factor))/per));break}
 case 'plywood-sheet':{
 const gap=d('gap'),fit=(l,w)=>floor((a+gap)/(l+gap))*floor((b+gap)/(w+gap));
 const per=Math.max(put('Panels per sheet',fit(x,y)),put('Rotated per sheet',fit(y,x)));
 check(per,'Panel does not fit on a sheet.');amount=put('Sheets',ceil(q*factor/per));break}
 case 'curtain-fabric':{
 const drops=put('Full drops',ceil(x*n('full')/a));amount=put('Fabric with allowance',drops*(z+d('hem'))*factor,'m');break}
 case 'area':{
 const area=S==='Triangle'?base/2:S==='Trapezium'?(x+a)*y/2:base;
 put('Area',area,'m²');put('Square feet',area/.3048**2,'ft²');put('Square centimetres',area*10000,'cm²');break}
 default:{
 const volume=put('Volume',q*(S==='Cube'?x**3:S==='Sphere'?disc*x*2/3:S==='Cone'?base*z/3:base*z),'m³');
 put('Cubic feet',volume/.3048**3,'ft³');
 if(key==='water-tank-capacity'){put('Full capacity',volume*1000,'L');put('Usable',volume*10*n('usable'),'L')}
 else if(key==='volume')put('Litres',volume*1000,'L');
 else if(key==='garden-soil')amount=put('Bags',ceil(put('Soil with allowance',volume*1000*factor,'L')/n('bag')));
 else if(key==='gravel-and-sand')amount=put('Weight',put('Order volume',volume*factor,'m³')*n('density')/1000,'t');
 else if(key==='concrete')amount=put('Order volume',volume*factor,'m³');
 }
 }
 if(priced)money('Estimated total',(amount*n('rate')+other)*(key==='construction-cost'?factor:1));
 const warning='Estimate only. Confirm dimensions, waste and supplier rates before ordering.';
 result.append(metrics(rows.slice(-2)),table(['Breakdown','Estimate'],rows),note(warning));

 preview(1,()=>{
  const s=sheet(),g=s.g;
  s.head($('h1').textContent.trim(),(S||'Estimate')+'   /   Schematic only · Use measured dimensions, not for structural design');
  const labels=dims.map(([id,name])=>[name,val(id)+' '+val(id+'Unit')]);
  const inputs=[...labels,...[...options.querySelectorAll('input,select')].filter(el=>!dims.some(([id])=>el.id===id||el.id===id+'Unit')).map(el=>[el.parentNode.firstChild.textContent,el.type==='checkbox'?(el.checked?'Yes':'No'):el.value])];
  const H=z||y||x||1,W=x||1,k=Math.min(75/W,49/H),w=Math.max(3,W*k),height=Math.max(3,H*k);
  const left=60-w/2,right=60+w/2,top=64-height/2,bottom=64+height/2;
  g.strokeStyle='#14665d';g.fillStyle='#d7efeb';g.lineWidth=.5;
  function polygon(points){
   g.beginPath();for(const [X,Y] of points)g.lineTo(X,Y);g.closePath();g.fill();g.stroke();
  }
  function ellipse(Y,r){g.beginPath();g.ellipse(60,Y,w/2,r,0,0,2*Math.PI);g.fill();g.stroke()}
  if(!x){
   s.box(25,45,70,38,'#d7efeb');s.text(q+' × '+n('size')+' '+val('basis'),60,64,66,5,'center',true);
  }else if(['Circle','Sphere'].includes(S))ellipse(64,w/2);
  else if(S==='Triangle'||S==='Cone'){
   polygon([[60,top],[right,bottom],[left,bottom]]);
   if(S==='Cone')ellipse(bottom,3);
  }else if(S==='Trapezium'){
   const scale=75/Math.max(a,x);
   polygon([[60-a*scale/2,top],[60+a*scale/2,top],[60+x*scale/2,bottom],[60-x*scale/2,bottom]]);
  }else if(z&&!y&&S){
   ellipse(bottom,3);s.box(left,top,w,height,'#d7efeb','#14665d');ellipse(top,3);
  }else{
   if((y&&z)||S==='Cube'){
    const depth=Math.min(10,(y||x)*k);
    polygon([[left,top],[left+depth,top-depth/2],[right+depth,top-depth/2],[right+depth,bottom-depth/2],[right,bottom],[right,top]]);
   }
   s.box(left,top,w,height,'#d7efeb','#14665d');
  }
  labels.forEach(([name,v],i)=>s.text(name+'   '+v,117,40+i*10,80,4));
  if(x)s.text(labels[0].join('  '),60,97,91,4,'center',true);
  let pos=106;
  for(const [title,list] of [['Measurements and rates',inputs],['Estimate',rows]]){
   s.cell(title,12,pos,186,8,true);pos+=8;
   for(const [name,value] of list){
    s.cell(name,12,pos,100,8);s.cell(value,112,pos,86,8);pos+=8;
   }
  }
  s.text(warning,12,282,186,3.4);
  return s;
 });
});
