import {$,tool,controls,result,h,bar,button,note,fields,field,number,area,select,toggle,metrics,table,check,live,val,num,saveImage} from './kit.js';
import {sheet,preview,integer,colour,lines,range,ink,teal} from './worksheet.js';

const title=s=>field('title','Heading',s,{maxlength:65});
const data=(label,v)=>area('data',label,v,6);
const date=new Date(),days=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const iso=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
const month=d=>d.toLocaleDateString('en-GB',{month:'long',year:'numeric'});
const calendar=tool==='printable-calendar';
if(calendar||tool==='habit-tracker-generator'){
 controls.append(field('month','Month',iso(date).slice(0,7),{type:'month',min:'1900-01',max:'9999-12',required:true}));
 if(calendar)controls.append(fields(select('week','Week starts',['Sunday','Monday']),toggle('year','Entire selected year')),data('Optional events · YYYY-MM-DD followed by a space and title',''));
 else controls.append(data('One habit per line','Read\nExercise\nPractise music'));
 live(()=>{
  const [y,m]=val('month').split('-').map(Number),annual=calendar&&$('#year').checked,events=new Map();
  if(calendar&&val('data'))for(const row of lines(300)){
   const item=row.match(/^(\d{4}-\d\d-\d\d)\s+(.+)$/);
   check(item&&iso(new Date(item[1]+'T12:00'))===item[1]&&item[1].startsWith(annual?y+'-':val('month')+'-'),'Check event date and selected period: '+row);
   const list=events.get(item[1])||[];list.push(item[2]);check(list.length<=2,'Use at most two events per date.');events.set(item[1],list);
  }
  const habits=calendar?[]:lines(16);
  preview(annual?12:1,p=>{
   const first=new Date(y,annual?p:m-1,1),length=new Date(y,first.getMonth()+1,0).getDate(),s=sheet(true);
   s.head(month(first),calendar?'Monthly calendar':'Daily habit tracker');
   if(calendar){
    const off=val('week')==='Monday'?1:0,start=(first.getDay()+7-off)%7;
    for(const i of range(7))s.cell(days[(i+off)%7],12+i*39,32,39,10,true,4);
    for(const i of range(42)){
     const x=12+i%7*39,Y=42+Math.floor(i/7)*26,n=i-start+1;
     s.box(x,Y,39,26);if(n<1||n>length)continue;
     s.text(n,x+2,Y+5,34,4,'left',true,teal);
     const list=events.get(iso(new Date(y,first.getMonth(),n)))||[];
     list.forEach((v,j)=>s.text(v,x+2,Y+13+j*7,35,3.4));
    }
   }else{
    const w=225/length,h=Math.min(16,164/(habits.length+1));
    ['Habit',...habits].forEach((v,j)=>{
     s.cell(v,12,33+j*h,48,h,!j);
     for(const i of range(length))s.cell(j?'':i+1,60+i*w,33+j*h,w,h,!j,3);
    });
   }
   return s;
  });
 });
}
if(tool==='printable-to-do-list'){
 controls.append(title('My checklist'),data('Tasks, one per line','Review priorities\nPlan tomorrow'),integer('blank','Additional blank rows',5,0,100));
 live(()=>{
  const tasks=[...(val('data')?lines(200):[]),...Array(num('blank')).fill('')];check(tasks.length,'Add tasks or blank rows.');
  preview(Math.ceil(tasks.length/20),p=>{
   const s=sheet();s.head(val('title'),'Date ____________________                       Page '+(p+1));
   tasks.slice(20*p,20*p+20).forEach((v,i)=>{
    const y=38+i*10;s.box(13,y,5,5);s.text(v,23,y+2,174);s.line(23,y+6,197,y+6);
   });
   s.text('Notes',13,247,80,4,'left',true);for(const i of range(4))s.line(13,255+i*9,197,255+i*9);return s;
  });
 });
}
if(tool==='cricket-score-sheet'){
 controls.append(title('Match scorecard'),fields(field('a','First batting team','Team A'),field('b','Second batting team','Team B'),field('venue','Venue'),field('date','Match date',iso(date),{type:'date'}),select('innings','Innings',[2,1])));
 live(()=>preview(num('innings'),p=>{
  const s=sheet(),a=val(p?'b':'a'),b=val(p?'a':'b');s.head(val('title'),[val('date'),val('venue'),'Innings '+(p+1)].filter(Boolean).join('   /   '));
  function group(name,y,heads,widths,count){
   s.text(name,12,y,186,4.5,'left',true,teal);
   let x=12;heads.forEach((v,i)=>{
    for(const j of range(count+1))s.cell(j?'':v,x,y+5+j*8,widths[i],8,!j,3);
    x+=widths[i];
   });
  }
  group('Batting · '+a,35,['Batter','Dismissal','Runs','Balls','4s','6s'],[53,59,21,21,16,16],11);
  s.text('Extras ________     Total ________     Wickets ________     Overs ________',12,144,186);
  group('Bowling · '+b,156,['Bowler','Overs','Maidens','Runs','Wickets','Wide','NB'],[55,22,25,21,25,20,18],11);
  s.text('Result ____________________________________________________________',12,271,186);return s;
 }));
}
if(tool==='tournament-bracket-generator'){
 controls.append(title('Tournament'),select('format','Tournament format',['Knockout','Round robin']),data('Teams in seed order, one per line','Falcons\nOwls\nTigers\nBears\nLions'));
 const winners=h('div',{class:'fields'});controls.append(winners);
 let selected={};
 controls.addEventListener('input',e=>{
  if(e.target.id==='data')selected={};
  if(winners.contains(e.target))selected[e.target.id]=e.target.value;
 });
 live(()=>{
  winners.replaceChildren();
  const teams=lines(16);check(teams.length>=2&&new Set(teams).size===teams.length,'Enter 2 to 16 distinct teams.');
  if(val('format')==='Round robin'){
   const rotation=[...teams];if(rotation.length%2)rotation.push(null);
   const rounds=Array.from({length:rotation.length-1},()=>{
    const matches=rotation.slice(0,rotation.length/2).map((a,i)=>[a,rotation[rotation.length-1-i]]);
    rotation.splice(1,0,rotation.pop());
    return matches;
   });
   preview(Math.ceil(rounds.length/3),page=>{
    const s=sheet(true);
    s.head(val('title'),teams.length+' teams · round robin');
    rounds.slice(page*3,page*3+3).forEach((matches,round)=>{
     const x=12+round*91;
     s.text('Round '+(page*3+round+1),x,36,83,5,'left',true,teal);
     matches.forEach(([a,b],i)=>s.cell(a&&b?a+' vs '+b:(a||b)+' · Bye',x,45+i*16,83,14,false,3.8));
    });
    return s;
   });
   return;
  }
  let seeds=[1,2];while(seeds.length<teams.length)seeds=seeds.flatMap(k=>[k,2*seeds.length+1-k]);
  let round=seeds.map(i=>teams[i-1]||null);const rounds=[round];
  while(round.length>1){
   const next=[];
   for(let i=0;i<round.length;i+=2){
    const a=round[i],b=round[i+1],key='r'+rounds.length+'m'+i;
    if(a===null||b===null){next.push(a||b);continue}
    if(!a||!b){delete selected[key];next.push('');continue}
    if(![a,b].includes(selected[key]))delete selected[key];
    winners.append(select(key,'Round '+rounds.length+' · match '+(i/2+1),[['','Choose winner'],a,b]));
    $('#'+key).value=selected[key]||'';next.push(selected[key]||'');
   }
   round=next;rounds.push(round);
  }
  preview(1,()=>{
   const s=sheet(true),step=273/rounds.length;
   s.head(val('title'),teams.length+' teams · single elimination');
   rounds.forEach((r,j)=>{
    const x=12+j*step,w=step-10,dy=155/r.length;
    s.text(r.length===1?'Champion':r.length===2?'Final':'Round '+(j+1),x,34,w,4,'left',true,teal);
    r.forEach((v,i)=>{
     const y=41+dy*(i+.5);s.cell(v??'Bye',x,y-4,w,8,r.length===1,3.4);
     if(r.length>1){
      s.line(x+w,y,x+w+5,y);
      if(i%2===0){s.line(x+w+5,y,x+w+5,y+dy);s.line(x+w+5,y+dy/2,x+step,y+dy/2)}
     }
    });
   });return s;
  });
 });
}
