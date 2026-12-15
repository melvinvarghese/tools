import {$,h,controls,result,tool,field,fields,area,button,bar,number,select,toggle,metrics,table,note,check,problem,live,val,num,copy,download,saveImage,fullscreen,loadLib} from './kit.js';

const show=(...pairs)=>result.append(metrics(pairs));
const fmt=x=>String(+x.toFixed(6));
const input=(id,label,v,max=1000000,min=0,step='any')=>number(id,label,v,min,max,step);
const whole=(id,label,v)=>input(id,label,v,1000000,0,1);
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a};
if(tool==='cgpa-calculator'){
 controls.append(area('grades','SGPA, credits — one semester per line','8,20\n9,10'),toggle('equal','Weight semesters equally'),note('Use grades on the same scale. Enter only SGPA when using equal weights.'));
 live(()=>{
  let credits=0,points=0;
  const rows=val('grades').split('\n').filter(s=>s.trim()).map((s,i)=>{
   const [g,w,...rest]=s.trim().split(/[,\s]+/),c=$('#equal').checked?1:+w;
   check(!rest.length&&g&&+g>=0&&+g<=100&&c>0&&c<=10000,'Check semester '+(i+1));
   credits+=c;points+=g*c;return [i+1,g,c,fmt(g*c)];
  });
  check(credits,'Add a semester.');
  show(['CGPA',(points/credits).toFixed(2)],['Weighted points',fmt(points)],['Total weight',fmt(credits)]);
  result.append(table(['Semester','SGPA','Weight','Points'],rows),h('a',{href:'../cgpa-to-percentage/'},'Convert CGPA to percentage'));
 });
}
if(tool==='attendance-calculator'){
 controls.append(fields(whole('held','Classes held',60),whole('att','Attended',42),input('target','Target (%)',75,100,.01,.01),field('left','Remaining classes (optional)','',{type:'number',min:0,max:1e6,step:1})));
 live(()=>{
  const a=num('att'),n=num('held'),p=Math.round(num('target')*100),d=n*p-a*10000;
  check(a<=n,'Attendance cannot exceed classes held.');
  const need=d<=0?0:p===10000?Infinity:Math.ceil(d/(10000-p));
  show(['Current',n?(a*100/n).toFixed(2)+'%':'—'],['Attend in a row',Number.isFinite(need)?need:'Unreachable'],['Can miss now',Math.max(0,Math.floor(-d/p))]);
  if(val('left')){
   const l=num('left'),required=Math.max(0,Math.ceil((n+l)*p/10000)-a);
   result.append(note(required>l?'Target unreachable with these classes left.':'To finish at target, attend at least '+required+' of the remaining '+l+'.'));
  }
 });
}
if(['prime-number-checker','lcm-hcf-calculator'].includes(tool)){
 const prime=tool.startsWith('prime');
 controls.append(area('values','Whole numbers from 0 to 1,000,000,000',prime?'1 2 49 97':'12, 18'));
 live(()=>{
  const parts=val('values').split(/[\s,]+/);
  check(parts.length<101&&parts.every(v=>/^\d+$/.test(v)&&+v<=1e9),'Enter up to 100 valid whole numbers.');
  if(prime)return result.append(table(['Number','Result'],parts.map(v=>{
   const n=+v;if(n<2)return [v,'Neither prime nor composite'];
   for(let i=2;i*i<=n;i++)if(n%i===0)return [v,'Composite · '+i+' × '+n/i];
   return [v,'Prime'];
  })));
  let g=0n,l=1n;const steps=parts.map(v=>{
   const n=BigInt(v);g=gcd(g,n);l=l&&n?l/gcd(l,n)*n:0n;return [v,String(g),String(l)];
  });
  check(g,'Use at least one nonzero integer.');
  show(['LCM',String(l)],['HCF / GCD',String(g)]);result.append(table(['Next value','HCF so far','LCM so far'],steps));
 });
}
if(tool==='ratio-calculator'){
 controls.append(fields(whole('a','A',2),whole('b','B',3),input('total','Total to split',600),input('c','C in A : B = C : X',4)));
 live(()=>{
  const a=num('a'),b=num('b'),t=num('total'),g=gcd(a,b);check(a&&b,'Both ratio terms must be positive.');
  show(['Simplified',a/g+' : '+b/g],['Split',fmt(t*a/(a+b))+' + '+fmt(t*b/(a+b))],['X',fmt(b*num('c')/a)]);
 });
}
if(tool==='quadratic-equation-solver'){
 controls.append(note('ax² + bx + c = 0'),fields(...['a','b','c'].map((k,i)=>input(k,k,[1,-5,6][i],1e7,-1e7))));
 live(()=>{
  const a=num('a'),b=num('b'),c=num('c'),d=b*b-4*a*c;
  if(!a)return show(['Linear case',b?'x = '+fmt(-c/b):c?'No solution':'All real numbers']);
  const m=-b/(2*a),r=Math.sqrt(Math.abs(d))/Math.abs(2*a);
  show(['Discriminant',fmt(d)],['Roots',d<0?fmt(m)+' ± '+fmt(r)+'i':d===0?fmt(m):fmt(m+r)+', '+fmt(m-r)]);
  result.append(note('D = ('+b+')² − 4 × ('+a+') × ('+c+') = '+fmt(d)),note('x = ('+(-b)+' ± √('+fmt(d)+')) / ('+2*a+')'));
 });
}
if(tool==='final-grade-calculator'){
 controls.append(fields(input('score','Coursework (%)',80,100),input('weight','Exam weight (%)',40,100,.01),input('target','Target (%)',85,100)));
 live(()=>{
  const w=num('weight'),x=(100*num('target')-num('score')*(100-w))/w;
  show(['Exam score needed',x>100?'Unreachable':fmt(Math.max(0,x))+'%'],['Maximum overall',fmt(num('score')*(1-w/100)+w)+'%']);
 });
}
