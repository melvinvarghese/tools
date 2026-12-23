import {$,h,controls,tool,select,field,button} from './kit.js';
import {status,area,board,cell,actionBar,read,announce,moveFocus} from './puzzle-game-ui.js';
import {ladderChallenges,ladderWords,nonogramPictures,waterLevels,colors,cluesFor,pegMoves,findLadder,pourSize,waterSolved} from './logic-puzzle-data.js';

function pegSolitaire(){
  const {positions,moves}=pegMoves(), valid=new Set(positions);
  function start(){
    const pegs=new Set(positions.filter(i=>i!==24)), history=[];
    let selected=-1;
    const layout=board(7,'peg-board');
    layout.setAttribute('aria-label','English peg solitaire board');
    const undo=button('Undo jump',()=>{
      const move=history.pop();
      if(!move)return;
      pegs.delete(move.to);pegs.add(move.from);pegs.add(move.over);selected=-1;
      paint('Jump undone.');
    });
    const legal=from=>moves.get(from).filter(({over,to})=>pegs.has(over)&&!pegs.has(to));
    function choose(i){
      if(pegs.has(i)){
        selected=selected===i?-1:i;
        paint(selected<0?'Selection cleared.':legal(i).length?'Choose a highlighted hole.':'This peg has no legal jump.');
        return;
      }
      const jump=selected<0?null:legal(selected).find(({to})=>to===i);
      if(!jump){paint('Jump over a neighboring peg into an empty hole.');return;}
      history.push({...jump,from:selected});
      pegs.delete(selected);pegs.delete(jump.over);pegs.add(i);selected=-1;
      paint('');
    }
    const tiles=Array.from({length:49},(_,i)=>valid.has(i)?cell('',()=>choose(i)):h('span',{'aria-hidden':'true'}));
    layout.append(...tiles);
    layout.onkeydown=e=>moveFocus(e,layout,7,(_,i)=>{if(valid.has(i))tiles[i].focus();});
    function paint(message){
      const targets=selected<0?[]:legal(selected).map(m=>m.to);
      for(const i of positions){
        const tile=tiles[i], occupied=pegs.has(i), available=targets.includes(i);
        tile.classList.toggle('peg-filled',occupied);
        tile.classList.toggle('peg-target',available);
        tile.setAttribute('aria-pressed',String(i===selected));
        tile.setAttribute('aria-label','Row '+(Math.floor(i/7)+1)+', column '+(i%7+1)+
          (occupied?', peg':available?', legal landing hole':', empty hole'));
      }
      undo.disabled=!history.length;
      if(pegs.size===1){
        announce(pegs.has(24)?'Solved! One peg remains in the centre.':'One peg remains. For the centre finish, undo or try again.');
      }else if(![...pegs].some(from=>legal(from).length))announce('No jumps left. '+pegs.size+' pegs remain. Undo or reset to try again.');
      else announce((message?message+' ':'')+pegs.size+' pegs remaining · '+history.length+' jumps');
    }
    area.replaceChildren(layout,actionBar(undo),status);
    paint('Select a peg to start.');
  }
  controls.append(button('Reset peg board',start,true));
  start();
}

function wordLadder(){
  controls.append(select('challenge','Challenge',ladderChallenges.map(({name},i)=>[String(i),name])));
  function start(){
    const {start:from,finish}=ladderChallenges[Number(read('challenge'))], words=[from];
    const minimum=findLadder(from,finish).length-1;
    const progress=h('ol',{class:'ladder-list','aria-label':'Your word ladder'});
    const nextField=field('ladder-next','Next word','',{type:'text',maxlength:from.length,autocomplete:'off',autocapitalize:'characters',spellcheck:'false'});
    const input=nextField.querySelector('input'), endpoint=h('p',{},h('strong',{},from),' → ',h('strong',{},finish));
    const submit=button('Add word',()=>{
      const current=words.at(-1), next=input.value.trim().toUpperCase();
      if(next.length!==from.length||!ladderWords.has(next)){announce('Enter a listed '+from.length+'-letter English word.');return;}
      if(words.includes(next)){announce('That word is already in your ladder.');return;}
      if([...next].filter((letter,i)=>letter!==current[i]).length!==1){announce('Change exactly one letter in '+current+'.');return;}
      words.push(next);input.value='';paint();
    },true);
    const hint=button('Show next-word hint',()=>{
      const path=findLadder(words.at(-1),finish,new Set(words.slice(0,-1)));
      announce(path.length>1?'Try '+path[1]+' next.':'This route is blocked by earlier words. Undo a step to try another route.');
    });
    const undo=button('Undo word',()=>{
      if(words.length<=1)return;
      words.pop();input.value='';paint();
    });
    input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();submit.click();}};
    function paint(){
      const steps=words.length-1, won=words.at(-1)===finish;
      progress.replaceChildren(...words.map(word=>h('li',{},word)));
      input.readOnly=submit.disabled=hint.disabled=won;
      undo.disabled=steps===0;
      announce(won?'Ladder complete in '+steps+' steps! Shortest route: '+minimum+'.':
        steps+' '+(steps===1?'step':'steps')+' · shortest route '+minimum);
    }
    area.replaceChildren(endpoint,progress,nextField,actionBar(submit,hint,undo),status);
    paint();
  }
  controls.append(button('Restart ladder',start));
  $('#challenge').onchange=start;
  start();
}

function nonogram(){
  controls.append(select('picture','Picture puzzle',nonogramPictures.map((_,i)=>[String(i),'Puzzle '+(i+1)])));
  function start(){
    const picture=nonogramPictures[Number(read('picture'))], solution=picture.rows.join('');
    const size=5, state=Array(size*size).fill(''), layout=board(size+1,'nonogram-grid');
    layout.setAttribute('aria-label','5 by 5 nonogram grid with row and column clues');
    let markMode=false,checked=false,done=false;
    const mode=button('Mode: Fill squares',()=>{
      markMode=!markMode;
      mode.textContent=markMode?'Mode: Mark empty':'Mode: Fill squares';
      mode.setAttribute('aria-pressed',String(markMode));
    });
    mode.setAttribute('aria-pressed','false');
    function mark(i,value){
      if(done)return;
      state[i]=state[i]===value?'':value;
      checked=false;
      done=state.every((value,index)=>(value==='#')===(solution[index]==='#'));
      paint(done?'Puzzle solved! The picture is '+picture.name+'.':'');
    }
    const check=button('Check nonogram',()=>{
      checked=true;
      const errors=state.filter((value,i)=>value&&(value==='#')!==(solution[i]==='#')).length;
      paint(done?'Puzzle solved! The picture is '+picture.name+'.':errors?
        errors+' '+(errors===1?'square needs':'squares need')+' another look.':'All marked squares are correct so far.');
    });
    function hint(values,type,n){
      const clues=cluesFor(values);
      return h('div',{class:'nonogram-clue '+(type==='Column'?'nonogram-column':''),
        'aria-label':type+' '+n+' clue: '+(clues.join(', ')||'zero')},(clues.length?clues:[0]).map(value=>h('span',{},value)));
    }
    layout.append(h('div',{'aria-hidden':'true'}),...Array.from({length:size},(_,col)=>hint(picture.rows.map(row=>row[col]),'Column',col+1)));
    const cells=[];
    for(let row=0;row<size;row++){
      layout.append(hint([...picture.rows[row]],'Row',row+1));
      for(let col=0;col<size;col++){
        const i=row*size+col, tile=cell('',()=>mark(i,markMode?'x':'#'));
        tile.oncontextmenu=e=>{e.preventDefault();mark(i,'x');};
        tile.onkeydown=e=>{
          if(e.key.toLowerCase()==='x'){e.preventDefault();mark(i,'x');return;}
          const delta={ArrowUp:-size,ArrowDown:size,ArrowLeft:-1,ArrowRight:1}[e.key];
          if(delta===undefined)return;
          e.preventDefault();
          if((delta===-1&&col===0)||(delta===1&&col===size-1))return;
          cells[i+delta]?.focus();
        };
        cells.push(tile);layout.append(tile);
      }
    }
    function paint(message){
      cells.forEach((tile,i)=>{
        const value=state[i];
        tile.classList.toggle('nonogram-filled',value==='#');
        tile.classList.toggle('is-error',checked&&Boolean(value)&&(value==='#')!==(solution[i]==='#'));
        tile.textContent=value==='x'?'×':'';
        tile.setAttribute('aria-label','Row '+(Math.floor(i/size)+1)+', column '+(i%size+1)+
          (value==='#'?', filled':value==='x'?', marked empty':', unmarked'));
      });
      announce(message||state.filter(value=>value==='#').length+' squares filled');
    }
    area.replaceChildren(actionBar(mode,check),layout,status);
    paint('Use the row and column clues to reveal the picture.');
  }
  controls.append(button('Reset nonogram',start));
  $('#picture').onchange=start;
  start();
}

function waterSort(){
  controls.append(select('level','Level',waterLevels.map(({name},i)=>[String(i),name])));
  function start(){
    const level=waterLevels[Number(read('level'))], capacity=level.capacity||4;
    const tubes=level.tubes.map(tube=>[...tube]), history=[];
    const layout=h('div',{class:'water-board','aria-label':'Water sort tubes'});
    let selected=-1,won=false;
    const undo=button('Undo pour',()=>{
      if(!history.length)return;
      const {from,to,count}=history.pop();
      tubes[from].push(...tubes[to].splice(-count));
      selected=-1;won=false;paint('Pour undone.');
    });
    function choose(i){
      if(won)return;
      if(selected===i){selected=-1;paint('Selection cleared.');return;}
      if(selected<0){
        if(tubes[i].length){selected=i;paint('Tube '+(i+1)+' selected.');}
        else paint('Choose a tube containing water first.');
        return;
      }
      const count=pourSize(tubes[selected],tubes[i],capacity);
      if(!count){paint('Choose an empty tube or one with matching top water and free space.');return;}
      tubes[i].push(...tubes[selected].splice(-count));
      history.push({from:selected,to:i,count});selected=-1;
      won=waterSolved(tubes,capacity);
      paint('');
    }
    const tiles=tubes.map((_,i)=>cell('',()=>choose(i)));
    layout.append(...tiles);
    function paint(message){
      tiles.forEach((tile,i)=>{
        const layers=tubes[i];
        tile.setAttribute('aria-pressed',String(selected===i));
        tile.setAttribute('aria-label','Tube '+(i+1)+', '+(layers.length?'bottom to top: '+layers.map(key=>colors[key]).join(', '):'empty'));
        const levels=Array.from({length:capacity},(_,n)=>{
          const key=layers[n];
          return h('span',{class:'water-layer'+(key?' water-'+key.toLowerCase():''),'aria-hidden':'true'},key||'');
        });
        tile.replaceChildren(h('span',{class:'water-tube'},[...levels].reverse()),h('span',{class:'water-number'},i+1));
      });
      undo.disabled=!history.length;
      announce(won?'Level solved in '+history.length+' pours!':
        (message?message+' ':'')+history.length+' '+(history.length===1?'pour':'pours'));
    }
    area.replaceChildren(layout,actionBar(undo),status);
    paint('Choose a source tube, then a destination.');
  }
  controls.append(button('Reset water sort level',start));
  $('#level').onchange=start;
  start();
}
({'peg-solitaire':pegSolitaire,'word-ladder':wordLadder,nonogram,'water-sort-puzzle':waterSort})[tool]();

