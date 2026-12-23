import {$,h,tool,controls,result,area,number,fields,select,button,note,bar,table,check,validate,val,num} from './kit.js';
import {shuffle,grid} from './melon-puzzles.js';
import {page,showPrint} from './melon-print.js';

const seating=tool==='classroom-seating-chart-generator';
if(seating){
  controls.append(area('names','Student names, one per line','Alex\nJordan\nPriya\nJoseph\nSam\nMaya'),
    fields(number('columns','Seats per row',3,2,8,1),select('layout','Layout',['Rows','Groups'])),
    area('front','Front row names, one per line','',2),area('apart','Keep apart pairs, separated with |','',2));
}else{
  controls.append(area('questions','Category | points | question | answer','Science | 100 | Which planet is closest to the Sun? | Mercury\nScience | 200 | What gas do plants absorb? | Carbon dioxide\nGeography | 100 | What is the capital of France? | Paris\nGeography | 200 | The Andes are on which continent? | South America',7),
    area('teams','Teams, one per line','Team A\nTeam B',3),number('seconds','Seconds per question',30,5,180,1));
}
const lines=id=>val(id).split(/\r?\n/).map(s=>s.trim()).filter(Boolean);
const distinct=names=>new Set(names).size===names.length;
let dispose=()=>{};
function makeSeating(){
  const names=lines('names'), columns=num('columns'), front=lines('front'), groups=val('layout')==='Groups';
  check(names.length>=2&&names.length<=48&&distinct(names)&&names.every(n=>n.length<=60),'Enter 2 to 48 distinct names.');
  check(distinct(front)&&front.length<=columns&&front.every(n=>names.includes(n)),'Check the front row names and number of seats.');
  const pairs=lines('apart').map(line=>line.split('|').map(s=>s.trim()));
  check(pairs.length<=30&&pairs.every(p=>p.length===2&&distinct(p)&&p.every(n=>names.includes(n))),'Enter up to 30 pairs using two different names from the list.');
  const size=Math.ceil(names.length/columns)*columns;
  const rest=[...names.filter(n=>!front.includes(n)),...Array(size-names.length).fill('')];
  const allowed=seats=>pairs.every(([a,b])=>{
    const first=seats.indexOf(a),second=seats.indexOf(b);
    return Math.floor(first/columns)!==Math.floor(second/columns) || (!groups&&Math.abs(first-second)>1);
  });
  let seats;
  for(let i=0;i<1600;i++){
    seats=shuffle(rest);
    seats.splice(0,0,...shuffle(front));
    if(allowed(seats))break;
  }
  check(allowed(seats),'No seating arrangement was found. Try fewer rules or another row size.');
  function draw(){
    let dragged=-1;
    const options=['',...names];
    const board=h('div',{class:'fields'},seats.map((name,i)=>{
      const cell=select('seat-'+i,(groups?'Group ':'Row ')+(Math.floor(i/columns)+1)+' · seat '+(i%columns+1),options.map(n=>[n,n||'Empty']));
      const input=cell.querySelector('select');input.value=name;
      function swap(index){
        const changed=[...seats];
        [changed[i],changed[index]]=[changed[index],changed[i]];
        if(!allowed(changed)||front.some(n=>changed.indexOf(n)>=columns)){input.value=name;return;}
        seats=changed;draw();
      }
      input.onchange=()=>{
        const target=seats.findIndex((n,j)=>n===input.value&&j!==i);
        swap(target<0?i:target);
      };
      cell.draggable=true;
      cell.ondragstart=e=>{dragged=i;e.dataTransfer.setData('text/plain',String(i));};
      cell.ondragover=e=>e.preventDefault();
      cell.ondrop=e=>{e.preventDefault();if(dragged>=0)swap(dragged);};
      return cell;
    }));
    const frameHost=h('div',{class:'stack'});
    result.replaceChildren(note('Swap seats using the menus or drag seat labels. Swaps that break a seating rule are rejected.'),board,
      button('Open print preview',()=>{
        const existing=[...result.childNodes];
        showPrint('Seating chart',[page('Classroom seating chart',h('p',{},'Front of classroom'),
          grid(Array.from({length:size/columns},(_,row)=>seats.slice(row*columns,(row+1)*columns)),n=>({text:n||'—'})))]);
        frameHost.replaceChildren(...result.childNodes);
        result.replaceChildren(...existing);
      }),frameHost);
  }
  draw();
}
function makeQuiz(){
  const teams=lines('teams'), entries=lines('questions').map(line=>line.split('|').map(s=>s.trim()));
  check(teams.length>=1&&teams.length<=10&&distinct(teams)&&teams.every(t=>t.length<=60),'Enter 1 to 10 distinct team names.');
  check(entries.length&&entries.length<=48&&entries.every(([cat,p,q,a,...rest])=>cat&&cat.length<=50&&p&&/^\d{1,4}$/.test(p)&&+p>0&&q&&a&&!rest.length&&q.length<=240&&a.length<=240),
    'Enter up to 48 rows using category | points | question | answer.');
  const cats=[...new Set(entries.map(e=>e[0]))], scores=teams.map(()=>0), used=new Set(), seconds=num('seconds');
  check(cats.length<=8&&distinct(entries.map(([c,p])=>JSON.stringify([c,+p]))),'Use up to 8 categories with distinct point values in each.');
  const stage=h('div',{class:'panel stack',style:'overflow:auto;background:var(--paper,#fff)'}), card=h('div',{class:'stack'}), board=h('div',{class:'fields'}), score=h('div');
  let interval, active=false;
  dispose=()=>clearInterval(interval);
  const update=()=>score.replaceChildren(table(['Team','Score'],teams.map((t,i)=>[t,scores[i]])));
  for(const cat of cats){
    const column=h('div',{class:'stack'},h('strong',{},cat));
    entries.filter(e=>e[0]===cat).sort((a,b)=>+a[1]-+b[1]).forEach(entry=>{
      const [,points,question,answer]=entry;
      const item=button(points,()=>{
        if(active||used.has(entry))return;
        active=true;
        const timer=h('p'), revealed=h('p',{hidden:true},answer);
        const end=team=>{
          clearInterval(interval);active=false;used.add(entry);item.disabled=true;
          if(team>=0)scores[team]+=Number(points);
          card.replaceChildren();update();board.hidden=false;board.style.display='';
        };
        board.hidden=true;board.style.display='none';
        card.replaceChildren(h('h2',{},question),timer,revealed,
          bar(button('Reveal answer',()=>{revealed.hidden=false;}),button('Skip',()=>end(-1))),
          h('p',{},'Award points to'),bar(...teams.map((name,i)=>button(name,()=>end(i)))));
        const deadline=Date.now()+seconds*1000;
        const tick=()=>{const left=Math.max(0,Math.ceil((deadline-Date.now())/1000));timer.textContent=left?left+' seconds':'Time is up';if(!left)clearInterval(interval);};
        tick();interval=setInterval(tick,250);
      });
      item.setAttribute('aria-label',cat+' for '+points);
      column.append(item);
    });
    board.append(column);
  }
  update();
  stage.append(bar(button('Full screen',()=>document.fullscreenElement?document.exitFullscreen():stage.requestFullscreen())),score,board,card);
  result.replaceChildren(stage);
}
controls.append(button(seating?'Generate seating chart':'Start quiz show',()=>{validate();dispose();if(seating)makeSeating();else makeQuiz();},true));
controls.addEventListener('input',()=>{dispose();result.replaceChildren();});

