import {$,tool,controls,result,h,bar,button,note,fields,field,number,area,select,toggle,metrics,table,check,live,val,num,saveImage} from './kit.js';

const fmt=v=>{check(Number.isFinite(v),'Use smaller values.');return String(+v.toPrecision(12))};
if(tool==='height-comparison'){
 controls.append(select('unit','Units',['cm','Feet and inches']),area('people','One per line · Name, cm','Alex, 175\nSam, 162'));
 $('#unit').oninput=()=>{
  const feet=val('unit')!=='cm';
  $('#people').parentNode.firstChild.textContent=feet?'One per line · Name, feet, inches':'One per line · Name, cm';
  $('#people').value=val('people').split('\n').map(row=>{
   const [name,a,b]=row.split(',');
   if(feet&&+a>0){const inches=+a/2.54;return [name,Math.floor(inches/12),fmt(inches%12)].join(', ')}
   if(!feet&&+a>=0&&+b>=0)return [name,fmt((+a*12+ +b)*2.54)].join(', ');
   return row;
  }).join('\n');
 };
 live(()=>{
  const feet=val('unit')!=='cm';
  const list=val('people').split('\n').filter(r=>r.trim()).map(row=>{
   const parts=row.split(',').map(s=>s.trim()),[name,a,b]=parts;
   check(parts.length===(feet?3:2)&&parts.every(Boolean)&&name.length<=30&&(!feet||(Number.isInteger(+a)&&+a>=0&&+b>=0&&+b<12)),'Check names and units. Use 0 to under 12 inches.');
   const cm=feet?(+a*12+ +b)*2.54:+a;
   check(cm>0&&cm<=400,'Enter heights up to 400 cm.');return [name,cm];
  });
  check(list.length>=2&&list.length<=6,'Compare two to six people.');
  const max=Math.max(...list.map(r=>r[1]));
  const c=h('canvas',{width:900,height:640,role:'img','aria-label':'Relative heights on a shared baseline'}),g=c.getContext('2d');
  c.style.cssText='width:100%;height:auto;background:#fff';
  g.textAlign='center';g.font='24px Arial';g.fillStyle='#aac4c3';g.fillRect(0,540,900,3);
  list.forEach(([name,v],i)=>{
   const x=(i+.5)*900/list.length,H=500*v/max;
   g.save();g.translate(x,540);g.scale(H/500,H/500);
   g.fillStyle=g.strokeStyle=i%2?'#315591':'#116759';g.beginPath();g.arc(0,-466,34,0,Math.PI*2);g.fill();
   g.lineCap='round';g.lineWidth=28;g.beginPath();
   g.moveTo(-33,-14);g.lineTo(0,-220);g.lineTo(33,-14);
   g.moveTo(-55,-225);g.lineTo(-40,-390);g.lineTo(40,-390);g.lineTo(55,-225);g.stroke();g.fillRect(-32,-407,64,205);g.restore();
   g.fillStyle='#153949';g.fillText(name,x,575,850/list.length);g.fillText(fmt(v)+' cm',x,612,850/list.length);
  });
  result.append(c,table(['Name','Height','Below tallest'],list.map(([name,v])=>[name,fmt(v)+' cm',fmt(max-v)+' cm'])));
 });
}else if(tool==='matrix-calculator'){
 controls.append(select('op','Operation',['Add','Multiply','Transpose','Determinant']),area('a','Matrix A · one row per line','1 2\n3 4'),area('b','Matrix B','5 6\n7 8'));
 function read(id){
  const rows=val(id).split('\n').map(line=>line.trim().split(/\s*,\s*|\s+/).map(s=>{
   check(s&&Number.isFinite(+s),'Use numbers separated by spaces or commas.');return +s;
  }));
  check(rows.length<=6&&rows[0].length<=6&&rows.every(r=>r.length===rows[0].length),'Use equally long rows up to 6 × 6.');return rows;
 }
 function det(a){
  if(a.length===1)return a[0][0];
  return a[0].reduce((sum,v,j)=>sum+(-1)**j*v*det(a.slice(1).map(r=>r.filter((_,k)=>k!==j))),0);
 }
 live(()=>{
  const op=val('op'),single=['Transpose','Determinant'].includes(op);
  $('#b').parentNode.hidden=single;
  const A=read('a'),B=single?null:read('b');
  let out;
  if(op==='Determinant'){
   check(A.length===A[0].length,'Use a square matrix.');result.append(metrics([['Determinant',fmt(det(A))]]));return;
  }else if(op==='Transpose')out=A[0].map((_,i)=>A.map(r=>r[i]));
  else if(op==='Add'){
   check(A.length===B.length&&A[0].length===B[0].length,'Use equal dimensions.');
   out=A.map((r,i)=>r.map((v,j)=>v+B[i][j]));
  }else{
   check(A[0].length===B.length,'A columns must equal B rows.');
   out=A.map(r=>B[0].map((_,j)=>r.reduce((sum,v,k)=>sum+v*B[k][j],0)));
  }
  result.append(table(out[0].map((_,i)=>'Column '+(i+1)),out.map(r=>r.map(fmt))));
 });
}else if(tool==='square-root-calculator'){
 controls.append(number('v','Number',72,-1e12,1e12));
 live(()=>{
  const v=num('v'),i=v<0?'i':'',items=[['Square root',fmt(Math.sqrt(Math.abs(v)))+i],['Cube root',fmt(Math.cbrt(v))]];
  if(Number.isInteger(v)){
   let left=Math.abs(v),outside=1;
   for(let k=2;k*k<=left;k++)while(left%(k*k)===0){left/=k*k;outside*=k}
   items.push(['Exact square root',(left===0?'0':left===1?String(outside):(outside===1?'':outside)+'√'+left)+i]);
  }
  result.append(metrics(items),note('Decimal results use up to 12 significant digits. i is the imaginary unit.'));
 });
}else{
 const chart={
  Small:[15,24,28,32,36,40,44,48,52,56,60,64,68,72,76,80],
  Medium:[15,24,28,32,36,42,47,51,56,60,65,69,74,78,83,87],
  Large:[15,24,28,32,36,45,50,55,61,66,72,77,82,88,93,99],
  Giant:[12,22,31,38,45,49,56,64,71,79,86,93,100,107,114,121]
 };
 controls.append(number('years','Completed years',5,1,16,1),select('size','Adult weight',[['Small','Small · up to 20 lb'],['Medium','Medium · over 20 to 50 lb'],['Large','Large · over 50 to 100 lb'],['Giant','Giant · over 100 lb']]));
 live(()=>{
  const i=num('years')-1;
  result.append(metrics([['Approximate human years',chart[val('size')][i]]]),table(['Size','Human years'],Object.entries(chart).map(([k,r])=>[k,r[i]])),note('Individual dogs age differently.'),h('a',{href:'https://dogcalculator.org/dog-age-chart'},'Size chart source'));
 });
}
