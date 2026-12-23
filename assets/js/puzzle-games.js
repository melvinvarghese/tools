import { $,h,controls,tool,select,fields,button } from './kit.js';
import { sudoku, wordSearch, shuffle } from './melon-puzzles.js';
import { status,area,board,cell,actionBar,read,announce,moveFocus } from './puzzle-game-ui.js';

function setupSudoku(){
  const storageKey='puzzle-sudoku-v1';
  controls.append(fields(select('size','Board',['4','6','9']),select('difficulty','Clues',['More clues','Fewer clues'])));
  $('#size').value='9';
  let data,values,notes,selected,pencil,checked,finished,layout,buttons;
  function restore(){
    try{
      const saved=JSON.parse(localStorage.getItem(storageKey));
      const size=Number(saved?.size), count=size*size;
      if(![4,6,9].includes(size)||!['More clues','Fewer clues'].includes(saved.difficulty))return;
      if(![saved.puzzle,saved.solved,saved.values,saved.notes].every(a=>Array.isArray(a)&&a.length===count))return;
      if(![saved.puzzle,saved.solved,saved.values].every(a=>a.every(n=>Number.isInteger(n)&&n>=0&&n<=size)))return;
      if(saved.solved.includes(0)||saved.puzzle.some((n,i)=>n&&n!==saved.solved[i])||saved.values.some((n,i)=>saved.puzzle[i]&&n!==saved.puzzle[i]))return;
      if(!saved.notes.every(a=>Array.isArray(a)&&a.every(n=>Number.isInteger(n)&&n>0&&n<=size)))return;
      return saved;
    }catch{return;}
  }
  function save(){
    try{
      localStorage.setItem(storageKey,JSON.stringify({size:read('size'),difficulty:read('difficulty'),
        puzzle:data.puzzle,solved:data.solved,values,notes}));
    }catch{}
  }
  const won=()=>values.every((n,i)=>n===data.solved[i]);
  function paint(){
    const size=Number(read('size'));
    buttons.forEach((el,i)=>{
      const col=i%size,row=Math.floor(i/size), fixed=Boolean(data.puzzle[i]);
      el.setAttribute('aria-label','Row '+(row+1)+', column '+(col+1)+', '+(fixed?'given ':'')+
        (values[i]|| (notes[i].length?'notes '+notes[i].join(', '):'empty')));
      el.setAttribute('aria-pressed',String(i===selected));
      el.classList.toggle('is-fixed',fixed);
      el.classList.toggle('is-error',checked&&Boolean(values[i])&&values[i]!==data.solved[i]);
      el.replaceChildren(values[i]?String(values[i]):notes[i].length?h('span',{class:'pencil'},notes[i].join(' ')):'');
    });
  }
  function enter(n){
    if(finished||data.puzzle[selected])return;
    if(n&&pencil){
      values[selected]=0;
      notes[selected]=notes[selected].includes(n)?notes[selected].filter(d=>d!==n):[...notes[selected],n].sort((a,b)=>a-b);
    }else{values[selected]=n;notes[selected]=[];}
    checked=false;
    finished=won();
    announce(finished?'Puzzle solved!':'');
    paint();save();
  }
  function start(saved){
    const size=Number(read('size')), height=size===9?3:2,width=size/height;
    data=saved?{puzzle:saved.puzzle,solved:saved.solved,height,width}:sudoku(size,read('difficulty')==='Fewer clues');
    values=saved?[...saved.values]:[...data.puzzle];
    notes=saved?saved.notes:Array.from({length:size*size},()=>[]);
    selected=data.puzzle.indexOf(0);if(selected<0)selected=0;
    pencil=false;checked=false;finished=won();
    layout=board(size,'puzzle-sudoku');
    layout.setAttribute('aria-label','Sudoku board');
    buttons=values.map((_,i)=>{
      const item=cell('',()=>{selected=i;paint();});
      item.dataset.index=i;
      const col=i%size,row=Math.floor(i/size);
      item.classList.toggle('is-block-right',(col+1)%data.width===0&&col<size-1);
      item.classList.toggle('is-block-bottom',(row+1)%data.height===0&&row<size-1);
      return item;
    });
    layout.append(...buttons);
    layout.onkeydown=e=>{
      moveFocus(e,layout,size,(_,next)=>{selected=next;paint();buttons[next].focus();});
      if(/^[1-9]$/.test(e.key)&&Number(e.key)<=size){e.preventDefault();selected=Number(e.target.dataset.index);enter(Number(e.key));}
      if(['Backspace','Delete','0'].includes(e.key)){e.preventDefault();selected=Number(e.target.dataset.index);enter(0);}
    };
    const pencilButton=button('Pencil marks',()=>{
      pencil=!pencil;pencilButton.setAttribute('aria-pressed',String(pencil));
      pencilButton.textContent=pencil?'Pencil marks on':'Pencil marks';
    });
    pencilButton.setAttribute('aria-pressed','false');
    const keypad=actionBar(...Array.from({length:size},(_,i)=>button(String(i+1),()=>enter(i+1))),button('Erase',()=>enter(0)));
    keypad.classList.add('puzzle-keypad');
    area.replaceChildren(layout,keypad,actionBar(pencilButton,button('Check board',()=>{
      checked=true;
      const wrong=values.filter((n,i)=>n&&n!==data.solved[i]).length;
      announce(won()?'Puzzle solved!':wrong?wrong+' incorrect '+(wrong===1?'entry.':'entries.'):'All entered numbers are correct.');
      paint();
    })),status);
    announce(finished?'Puzzle solved!':saved?'Saved puzzle restored.':'Select a cell, then enter a number.');
    paint();save();
  }
  const saved=restore();
  if(saved){$('#size').value=saved.size;$('#difficulty').value=saved.difficulty;}
  controls.append(button('New Sudoku',()=>start(),true));
  for(const id of ['size','difficulty'])$('#'+id).onchange=()=>start();
  start(saved);
}

const themes={
  Animals:['TIGER','PANDA','ZEBRA','OTTER','RABBIT','WHALE','FALCON','MONKEY'],
  Food:['APPLE','PASTA','BREAD','MANGO','CHEESE','TOMATO','LEMON','CARROT'],
  Space:['ORBIT','COMET','SATURN','PLANET','NEBULA','MOON','ROCKET','GALAXY']
};
function setupWordSearch(){
  controls.append(fields(select('theme','Theme',Object.keys(themes)),select('difficulty','Directions',['Forward only','Forward and backward'])));
  const size=10;
  function start(){
    const words=themes[read('theme')], {board:letters}=wordSearch(words,size,read('difficulty')==='Forward and backward');
    const layout=board(size,'puzzle-word-board'), found=new Map();
    layout.setAttribute('aria-label','Word search board');
    let first=-1;
    const keys=new Map(words.map(word=>[word,h('li',{},word)]));
    const list=h('ul',{class:'puzzle-word-list','aria-label':'Words to find'},[...keys.values()]);
    function pick(index){
      if(found.size===words.length)return;
      if(first<0){
        first=index;tiles[first].setAttribute('aria-pressed','true');
        announce('Start selected. Tap the last letter.');return;
      }
      tiles[first].setAttribute('aria-pressed','false');
      const x=first%size,y=Math.floor(first/size),dx=index%size-x,dy=Math.floor(index/size)-y;
      first=-1;
      if(!dx&&!dy){announce('Selection cleared.');return;}
      if(dx&&dy&&Math.abs(dx)!==Math.abs(dy)){announce('Choose two letters on one straight line.');return;}
      const path=Array.from({length:Math.max(Math.abs(dx),Math.abs(dy))+1},(_,i)=>
        (y+Math.sign(dy)*i)*size+x+Math.sign(dx)*i);
      const word=path.map(i=>letters[Math.floor(i/size)][i%size]).join('');
      const reverse=[...word].reverse().join('');
      const match=keys.has(word)?word:keys.has(reverse)?reverse:'';
      if(!match){announce('That selection is not on the word list.');return;}
      if(found.has(match)){announce(match+' was already found.');return;}
      found.set(match,path);
      path.forEach(i=>tiles[i].classList.add('is-found'));
      keys.get(match).classList.add('is-found');
      keys.get(match).append(h('span',{class:'visually-hidden'},' found'));
      announce(found.size===words.length?'All '+words.length+' words found!':match+' found. '+found.size+' of '+words.length+'.');
    }
    const tiles=letters.flat().map((letter,i)=>{
      const tile=cell(letter+', row '+(Math.floor(i/size)+1)+', column '+(i%size+1),()=>pick(i));
      tile.textContent=letter;tile.setAttribute('aria-pressed','false');return tile;
    });
    layout.append(...tiles);
    layout.onkeydown=e=>{
      moveFocus(e,layout,size);
      if(e.key==='Escape'&&first>=0){tiles[first].setAttribute('aria-pressed','false');first=-1;announce('Selection cleared.');}
    };
    area.replaceChildren(list,layout,status);
    announce('Tap the first and last letters of a word.');
  }
  controls.append(button('New word search',start,true));
  for(const id of ['theme','difficulty'])$('#'+id).onchange=start;
  start();
}

const cards=['★','◆','☀','☂','♣','♥','▲','●','✿','☾','⚑','✦'];
function setupMemory(){
  controls.append(select('pairs','Pairs',['6','8','12']));
  let flipTimer;
  function start(){
    clearTimeout(flipTimer);
    const count=Number(read('pairs')), cols=count===12?6:4, deck=shuffle([...cards.slice(0,count),...cards.slice(0,count)]);
    const matched=new Set(), layout=board(cols,'puzzle-memory');
    let open=[],turns=0;
    layout.setAttribute('aria-label','Memory match board');
    const tiles=deck.map((symbol,i)=>cell('Card '+(i+1)+', face down',()=>{
      if(open.length===2||matched.has(i)||open.includes(i))return;
      open.push(i);
      paint(i);
      if(open.length<2)return;
      turns++;
      const [a,b]=open;
      if(deck[a]===deck[b]){
        matched.add(a);matched.add(b);open=[];
        paint(a);paint(b);
        announce(matched.size===deck.length?'All pairs matched in '+turns+' moves!':matched.size/2+' of '+count+' pairs · '+turns+' moves');
      }else{
        announce('No match · '+turns+' moves');
        flipTimer=setTimeout(()=>{open=[];paint(a);paint(b);},800);
      }
    }));
    function paint(i){
      const tile=tiles[i], shown=open.includes(i)||matched.has(i);
      tile.textContent=shown?deck[i]:'?';
      tile.setAttribute('aria-pressed',String(shown));
      tile.setAttribute('aria-label','Card '+(i+1)+', '+(shown?deck[i]:'face down')+(matched.has(i)?', matched':''));
      tile.classList.toggle('is-found',matched.has(i));
    }
    tiles.forEach((_,i)=>paint(i));
    layout.append(...tiles);
    layout.onkeydown=e=>moveFocus(e,layout,cols);
    area.replaceChildren(layout,status);
    announce('Flip two cards to find a pair.');
  }
  controls.append(button('New memory game',start,true));
  $('#pairs').onchange=start;
  start();
}

function setupSliding(){
  controls.append(select('size','Grid',['3','4']));
  $('#size').value='4';
  function start(){
    const size=Number(read('size')), length=size*size, layout=board(size,'puzzle-sliding');
    const goal=Array.from({length},(_,i)=>(i+1)%length), values=[...goal];
    const solved=()=>values.every((value,i)=>value===goal[i]);
    const neighbors=i=>[i-size,i+size,i%size?i-1:-1,(i+1)%size?i+1:-1].filter(j=>j>=0&&j<length);
    let blank=length-1, previous=-1, turns=0;
    do{
      for(let i=0;i<(size===3?42:85);i++){
        const candidates=neighbors(blank).filter(j=>j!==previous), next=shuffle(candidates)[0];
        [values[next],values[blank]]=[values[blank],values[next]];
        previous=blank;blank=next;
      }
    }while(solved());
    function move(index){
      if(solved()||!neighbors(blank).includes(index))return;
      [values[index],values[blank]]=[values[blank],values[index]];
      blank=index;turns++;paint();
      announce(solved()?'Puzzle solved in '+turns+' moves!':turns+' '+(turns===1?'move':'moves'));
    }
    const tiles=values.map((_,i)=>cell('',()=>move(i)));
    function paint(){
      tiles.forEach((tile,i)=>{
        tile.textContent=values[i]||'';
        tile.setAttribute('aria-label',values[i]?'Tile '+values[i]:'Empty space');
        tile.classList.toggle('is-empty',!values[i]);
      });
    }
    layout.append(...tiles);
    layout.setAttribute('aria-label','Sliding puzzle board');
    layout.onkeydown=e=>{
      const delta={ArrowUp:-size,ArrowDown:size,ArrowLeft:-1,ArrowRight:1}[e.key];
      if(delta===undefined)return;
      e.preventDefault();move(blank+delta);
    };
    area.replaceChildren(layout,status);
    paint();announce('Slide tiles into the empty space. Moves: 0');
  }
  controls.append(button('Shuffle tiles',start,true));
  $('#size').onchange=start;
  start();
}
({'online-sudoku':setupSudoku,'online-word-search':setupWordSearch,'memory-match':setupMemory,'sliding-number-puzzle':setupSliding})[tool]();

