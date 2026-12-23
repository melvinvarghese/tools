import {$,h,controls,tool,select,field,button} from './kit.js';
import {shuffle} from './melon-puzzles.js';
import {status,area,board,cell,actionBar,read,announce} from './puzzle-game-ui.js';
import {wordsByTheme} from './word-game-vocabulary.js';

const directions=[
  {name:'Up',symbol:'↑',key:'ArrowUp',dx:0,dy:-1},
  {name:'Right',symbol:'→',key:'ArrowRight',dx:1,dy:0},
  {name:'Down',symbol:'↓',key:'ArrowDown',dx:0,dy:1},
  {name:'Left',symbol:'←',key:'ArrowLeft',dx:-1,dy:0}
];

function mazeGame(){
  controls.append(select('size','Maze size',[['9','Small · 9 × 9'],['13','Medium · 13 × 13'],['17','Large · 17 × 17']]));
  function start(){
    const size=Number(read('size')), total=size*size, finish=total-1;
    const passages=Array.from({length:total},()=>new Set());
    const visited=new Set([0]), stack=[0];
    function neighbor(index,direction){
      const {dx,dy}=directions[direction], col=index%size+dx,row=Math.floor(index/size)+dy;
      return row<0||col<0||row>=size||col>=size?-1:row*size+col;
    }
    while(stack.length){
      const index=stack.at(-1);
      const choices=directions.map((_,direction)=>direction).filter(direction=>{
        const next=neighbor(index,direction);
        return next>=0&&!visited.has(next);
      });
      if(!choices.length){stack.pop();continue;}
      const direction=shuffle(choices)[0], next=neighbor(index,direction);
      passages[index].add(direction);passages[next].add((direction+2)%4);
      visited.add(next);stack.push(next);
    }
    const layout=board(size,'maze-grid'), progress=new Set([0]);
    layout.setAttribute('aria-hidden','true');
    let position=0,moves=0;
    const squares=passages.map((open,i)=>{
      const closed=['top','right','bottom','left'].map((side,d)=>open.has(d)?'':' wall-'+side).join('');
      return h('span',{class:'maze-square'+closed+(i===0?' maze-start':i===finish?' maze-finish':'')});
    });
    layout.append(...squares);
    function paint(message){
      for(const [i,square] of squares.entries()){
        square.classList.toggle('maze-player',i===position);
        square.classList.toggle('maze-visited',progress.has(i));
        square.textContent=i===position?'●':i===finish?'⚑':i===0?'S':'';
      }
      const row=Math.floor(position/size)+1,col=position%size+1;
      const openings=[...passages[position]].map(d=>directions[d].name.toLowerCase()).join(', ');
      announce(position===finish?'Maze completed in '+moves+' moves!':
        (message?message+' ':'')+'Row '+row+', column '+col+' · open '+openings+' · '+moves+' moves');
    }
    function move(direction){
      if(position===finish)return;
      if(!passages[position].has(direction)){paint('Wall ahead.');return;}
      position=neighbor(position,direction);progress.add(position);moves++;
      paint('');
    }
    const pad=actionBar(...directions.map(({name,symbol},i)=>{
      const key=button(symbol,()=>move(i));
      key.setAttribute('aria-label','Move '+name.toLowerCase());
      return key;
    }));
    pad.classList.add('maze-pad');
    const stage=h('div',{class:'stack',tabindex:0,'aria-label':'Maze game'},layout,pad,status);
    stage.onkeydown=event=>{
      const direction=directions.findIndex(d=>d.key===event.key);
      if(direction>=0){event.preventDefault();move(direction);}
    };
    area.replaceChildren(stage);
    paint('Start at the top left.');
  }
  controls.append(button('New maze',start,true));
  $('#size').onchange=start;
  start();
}

function wordScramble(){
  controls.append(select('theme','Theme',Object.keys(wordsByTheme)));
  let deck=[], solved=0, previous='';
  function start(reset=false){
    if(reset){deck=[];solved=0;previous='';}
    if(!deck.length){
      deck=shuffle(wordsByTheme[read('theme')]);
      if(deck[0]===previous)deck.push(deck.shift());
    }
    const answer=deck.shift();
    previous=answer;
    let mix=shuffle([...answer]).join('');
    if(mix===answer){
      const offset=[...answer].findIndex(letter=>letter!==answer[0]);
      mix=answer.slice(offset)+answer.slice(0,offset);
    }
    const letters=h('div',{class:'scramble-letters','aria-label':'Scrambled letters: '+[...mix].join(' ')},
      [...mix].map(letter=>h('span',{'aria-hidden':'true'},letter)));
    const guess=field('scramble-guess','Unscrambled word','',{type:'text',maxlength:answer.length,
      autocomplete:'off',autocapitalize:'characters',spellcheck:'false'});
    const input=guess.querySelector('input');
    let finished=false,hinted=false;
    const checkButton=button('Check word',()=>{
      if(finished)return;
      const value=read('scramble-guess').trim().toUpperCase();
      if(!/^[A-Z]+$/.test(value)||value.length!==answer.length){
        announce('Enter a word with '+answer.length+' letters.');return;
      }
      if(value!==answer){announce('That is not the themed answer. Try again or use a hint.');return;}
      solved++;
      finish('Correct! '+answer+' · '+solved+' solved.');
    },true);
    const hint=button('Show hint',()=>{
      hinted=true;hint.disabled=true;
      announce('Hint: the word starts with '+answer[0]+' and has '+answer.length+' letters.');
    });
    const reveal=button('Reveal answer',()=>finish('Answer: '+answer+'.'));
    const next=button('Next word',()=>start());
    function finish(message){
      finished=true;input.readOnly=true;
      checkButton.disabled=hint.disabled=reveal.disabled=true;
      announce(message);
    }
    input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();checkButton.click();}};
    input.oninput=()=>{if(hinted&&!finished)announce('Hint: the word starts with '+answer[0]+'.');};
    area.replaceChildren(letters,guess,actionBar(checkButton,hint,reveal,next),status);
    announce(answer.length+' letters · '+solved+' solved.');
  }
  controls.append(button('New scramble session',()=>start(true)));
  $('#theme').onchange=()=>start(true);
  start(true);
}

function towerOfHanoi(){
  controls.append(select('discs','Discs',['3','4','5','6']));
  function start(){
    const size=Number(read('discs')), minimum=2**size-1;
    const towers=[Array.from({length:size},(_,i)=>size-i),[],[]], history=[];
    const labels=['Left','Middle','Right'];
    let selected=-1,finished=false;
    const undo=button('Undo move',()=>{
      const move=history.pop();
      if(!move)return;
      const [from,to]=move;
      towers[from].push(towers[to].pop());selected=-1;finished=false;
      paint('Move undone.');
    });
    const layout=board(3,'hanoi-board');
    function choose(index){
      if(finished)return;
      if(selected===index){selected=-1;paint('Selection cleared.');return;}
      if(selected<0){
        if(!towers[index].length){paint('Choose a tower with a disc.');return;}
        selected=index;paint(labels[index]+' tower selected.');return;
      }
      const top=towers[selected].at(-1), destination=towers[index].at(-1);
      if(destination&&top>destination){paint('A larger disc cannot sit on a smaller one.');return;}
      towers[index].push(towers[selected].pop());history.push([selected,index]);
      selected=-1;finished=towers[2].length===size;
      paint('');
    }
    const pegs=labels.map((label,i)=>cell(label+' tower',()=>choose(i)));
    layout.append(...pegs);
    function paint(message){
      for(const [i,peg] of pegs.entries()){
        const tower=towers[i];
        peg.setAttribute('aria-label',labels[i]+' tower, '+(tower.length?'discs bottom to top '+tower.join(', '):'empty'));
        peg.setAttribute('aria-pressed',String(i===selected));
        peg.replaceChildren(h('span',{class:'hanoi-stack','aria-hidden':'true'},
          [...tower].reverse().map(d=>h('span',{class:'hanoi-disc',style:'--disc:'+d},d))),
          h('span',{class:'hanoi-base'},labels[i]));
      }
      undo.disabled=history.length===0;
      announce(finished?'Solved in '+history.length+' moves! Minimum: '+minimum+'.':
        (message?message+' ':'')+history.length+' moves · minimum '+minimum);
    }
    area.replaceChildren(layout,actionBar(undo),status);
    paint('Move the stack to the right tower.');
  }
  controls.append(button('Reset towers',start,true));
  $('#discs').onchange=start;
  start();
}

function dotsAndBoxes(){
  controls.append(select('size','Boxes per side',[['2','2 × 2'],['3','3 × 3'],['4','4 × 4']]));
  $('#size').value='3';
  function start(){
    const size=Number(read('size')), width=2*size+1, edges=new Map(), boxes=new Map(), scores=[0,0];
    const layout=h('div',{class:'dots-grid',style:'--dots-size:'+size,'aria-label':'Dots and Boxes board'});
    let turn=0,owned=0;
    const id=(row,col)=>row*width+col;
    const summary=()=>owned===size*size?(scores[0]===scores[1]?'Draw!':'Player '+(scores[0]>scores[1]?1:2)+' wins!')+
      ' Player 1: '+scores[0]+' · Player 2: '+scores[1]:
      'Player '+(turn+1)+' to move · Player 1: '+scores[0]+' · Player 2: '+scores[1];
    function drawEdge(row,col,tile){
      if(owned===size*size||edges.has(id(row,col)))return;
      edges.set(id(row,col),turn);
      tile.classList.add('edge-player-'+(turn+1));
      tile.setAttribute('aria-disabled','true');
      tile.setAttribute('aria-label',tile.getAttribute('aria-label')+', Player '+(turn+1));
      const adjacent=row%2===0?[[row-1,col],[row+1,col]]:[[row,col-1],[row,col+1]];
      let earned=0;
      for(const [r,c] of adjacent){
        const box=boxes.get(id(r,c));
        if(r<0||r>=width||c<0||c>=width||!box||box.textContent)continue;
        if([[r-1,c],[r+1,c],[r,c-1],[r,c+1]].every(([y,x])=>edges.has(id(y,x)))){
          box.textContent='P'+(turn+1);
          box.classList.add('box-player-'+(turn+1));
          earned++;
        }
      }
      scores[turn]+=earned;owned+=earned;
      if(!earned)turn=1-turn;
      announce(summary());
    }
    for(let row=0;row<width;row++)for(let col=0;col<width;col++){
      const r=row%2,c=col%2;
      if(!r&&!c){layout.append(h('span',{class:'dots-point','aria-hidden':'true'}));continue;}
      if(r&&c){
        const box=h('span',{class:'dots-box'});
        boxes.set(id(row,col),box);layout.append(box);continue;
      }
      const title=(r?'Vertical':'Horizontal')+' edge, row '+(Math.floor(row/2)+1)+', column '+(Math.floor(col/2)+1);
      const tile=h('button',{type:'button',class:'dots-edge '+(r?'edge-vertical':'edge-horizontal'),'aria-label':title,
        onclick:()=>drawEdge(row,col,tile)});
      layout.append(tile);
    }
    area.replaceChildren(layout,status);
    announce(summary());
  }
  controls.append(button('New dots and boxes game',start,true));
  $('#size').onchange=start;
  start();
}
({'maze-game':mazeGame,'word-scramble':wordScramble,'tower-of-hanoi':towerOfHanoi,'dots-and-boxes':dotsAndBoxes})[tool]();

