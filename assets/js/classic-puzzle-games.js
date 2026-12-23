import {wordsByTheme} from './word-game-vocabulary.js';
import {$,h,controls,tool,select,field,button,note,check} from './kit.js';
import {shuffle} from './melon-puzzles.js';
import {status,area,board,cell,actionBar,read,announce,moveFocus} from './puzzle-game-ui.js';

function minesweeper(){
  controls.append(select('difficulty','Board',[['beginner','Beginner · 8 × 8'],['standard','Standard · 10 × 10']]));
  function start(){
    const beginner=read('difficulty')==='beginner', size=beginner?8:10, total=size*size, mineCount=beginner?8:15;
    const indexes=Array.from({length:total},(_,i)=>i), mines=new Set(), revealed=new Set(), flagged=new Set();
    const near=index=>{
      const x=index%size,y=Math.floor(index/size);
      return [-1,0,1].flatMap(dy=>[-1,0,1].filter(dx=>dx||dy).flatMap(dx=>{
        const col=x+dx,row=y+dy;
        return col>=0&&col<size&&row>=0&&row<size?[row*size+col]:[];
      }));
    };
    const neighbors=indexes.map(near), layout=board(size,'puzzle-mines');
    let started=false,lost=false,finished=false,flagMode=false;
    const flagButton=button('Flag mode off',()=>{
      flagMode=!flagMode;
      flagButton.textContent=flagMode?'Flag mode on':'Flag mode off';
      flagButton.setAttribute('aria-pressed',String(flagMode));
    });
    flagButton.setAttribute('aria-pressed','false');
    layout.setAttribute('aria-label','Minesweeper board');
    function paint(){
      tiles.forEach((tile,i)=>{
        const shown=revealed.has(i), flag=flagged.has(i), mine=lost&&mines.has(i);
        const adjacent=shown?neighbors[i].filter(j=>mines.has(j)).length:0;
        tile.textContent=mine?'✹':flag?'⚑':shown&&adjacent?String(adjacent):'';
        tile.classList.toggle('is-revealed',shown);
        tile.classList.toggle('is-error',mine);
        tile.classList.toggle('is-flagged',flag&&!mine);
        const description=mine?'mine':flag?'flagged':shown?(adjacent?adjacent+' neighboring mines':'empty'):'covered';
        tile.setAttribute('aria-label','Row '+(Math.floor(i/size)+1)+', column '+(i%size+1)+', '+description);
      });
      announce(lost?'You hit a mine. Start a new board to try again.':finished?'Board cleared!':
        (total-mineCount-revealed.size)+' safe cells left · '+flagged.size+' flags · '+mineCount+' mines');
    }
    function toggle(i){
      if(finished||revealed.has(i))return;
      if(flagged.has(i))flagged.delete(i);else flagged.add(i);
      paint();
    }
    function reveal(i){
      if(finished||flagged.has(i)||revealed.has(i))return;
      if(!started){
        const safe=new Set([i,...neighbors[i]]);
        shuffle(indexes.filter(j=>!safe.has(j))).slice(0,mineCount).forEach(j=>mines.add(j));
        started=true;
      }
      if(mines.has(i)){lost=true;finished=true;paint();return;}
      const pending=[i];
      while(pending.length){
        const next=pending.pop();
        if(revealed.has(next)||flagged.has(next)||mines.has(next))continue;
        revealed.add(next);
        if(!neighbors[next].some(j=>mines.has(j)))pending.push(...neighbors[next]);
      }
      finished=revealed.size===total-mineCount;
      if(finished)mines.forEach(j=>flagged.add(j));
      paint();
    }
    const tiles=indexes.map(i=>{
      const tile=cell('',()=>flagMode?toggle(i):reveal(i));
      tile.oncontextmenu=e=>{e.preventDefault();toggle(i);};
      tile.onkeydown=e=>{if(e.key.toLowerCase()==='f'){e.preventDefault();toggle(i);}};
      return tile;
    });
    layout.append(...tiles);
    layout.onkeydown=e=>moveFocus(e,layout,size);
    area.replaceChildren(actionBar(flagButton),layout,status);
    paint();
  }
  controls.append(button('New Minesweeper board',start,true));
  $('#difficulty').onchange=start;
  start();
}

function hangman(){
  controls.append(select('theme','Word source',[...Object.keys(wordsByTheme),'Two players · same device']));
  const alphabet=[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'];
  let previous='';
  function start(secret){
    const source=read('theme');
    if(source.startsWith('Two')&&!secret){
      const input=field('secret-word','Player 1 secret word or phrase','',{type:'password',maxlength:28,autocomplete:'off'});
      const begin=button('Start guessing',()=>{
        const phrase=read('secret-word').toUpperCase();
        check(/^[A-Z]+(?: +[A-Z]+)*$/.test(phrase)&&phrase.replaceAll(' ','').length>=2&&phrase.length<=28,
          'Use 2 to 28 English letters and spaces.');
        $('#secret-word').value='';
        start(phrase.replace(/ +/g,' '));
      },true);
      input.querySelector('input').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();begin.click();}};
      area.replaceChildren(note('Player 1 enters the phrase, then passes the device to Player 2.'),input,begin);
      return;
    }
    const pool=wordsByTheme[source], answer=secret||shuffle(pool.filter(word=>word!==previous))[0];
    if(!secret)previous=answer;
    const guessed=new Set();
    let misses=0,finished=false;
    const pattern=h('div',{class:'hangman-word'}), keyboard=h('div',{class:'hangman-keys','aria-label':'Letter keyboard'});
    const keys=alphabet.map(letter=>button(letter,()=>guess(letter)));
    function guess(letter){
      if(finished||guessed.has(letter))return;
      guessed.add(letter);
      if(!answer.includes(letter))misses++;
      paint();
    }
    function paint(){
      const won=[...answer].every(letter=>letter===' '||guessed.has(letter));
      finished=won||misses===6;
      pattern.replaceChildren(...answer.split(' ').map(word=>h('span',{class:'hangman-segment'},
        [...word].map(letter=>h('span',{class:'hangman-letter'},finished||guessed.has(letter)?letter:'_')))));
      keys.forEach((key,i)=>{
        const letter=alphabet[i], tried=guessed.has(letter);
        key.disabled=finished||tried;
        key.classList.toggle('correct-key',tried&&answer.includes(letter));
        key.classList.toggle('wrong-key',tried&&!answer.includes(letter));
      });
      announce(won?'You guessed it: '+answer+'!':finished?'Out of guesses. The answer was '+answer+'.':
        (6-misses)+' wrong guesses left'+(misses?' · Misses: '+[...guessed].filter(letter=>!answer.includes(letter)).join(', '):''));
    }
    keyboard.append(...keys);
    const stage=h('div',{class:'stack',tabindex:0,'aria-label':'Hangman game'},pattern,keyboard,status);
    stage.onkeydown=e=>{
      if(/^[a-z]$/i.test(e.key)&&!e.ctrlKey&&!e.metaKey&&!e.altKey){e.preventDefault();guess(e.key.toUpperCase());}
    };
    area.replaceChildren(stage);
    paint();
  }
  controls.append(button('New Hangman game',()=>start(),true));
  $('#theme').onchange=()=>start();
  start();
}

const miniPack=[
  {name:'Wildlife',grid:['###OTTER#','K###I####','O###GECKO','A###E####','LEMUR####','A########'],
    clues:{OTTER:'River animal that floats on its back to eat',TIGER:'Striped big cat',GECKO:'Lizard that can cling to walls',LEMUR:'Primate native to Madagascar',KOALA:'Australian marsupial that eats eucalyptus'}},
  {name:'Market basket',grid:['####M','#LIME','####L','O###O','LEMON','I#A##','V#N##','E#G##','##O##'],
    clues:{LEMON:'Yellow citrus often sliced into tea',MANGO:'Tropical fruit used in aam panna',OLIVE:'Fruit pressed to make a Mediterranean cooking oil',MELON:'Fruit such as a cantaloupe',LIME:'Green citrus often squeezed over tacos'}},
  {name:'Night sky',grid:['C####','ORBIT','M####','EARTH','T####'],
    clues:{ORBIT:'Path a satellite follows around a planet',COMET:'Icy space object that may grow a tail',EARTH:'Planet between Venus and Mars'}},
  {name:'Music room',grid:['####T','#C##E','#H##M','#O##P','PIANO','#R#O#','###T#','TUNE#'],
    clues:{PIANO:'Keyboard instrument with hammers and strings',CHOIR:'Group that sings together',TEMPO:'Speed of a piece of music',NOTE:'Single written pitch',TUNE:'Melody you might hum'}},
  {name:'Waterways',grid:['####FOAM','###T#C##','##RIVER#','###D#A##','LAKE#N##'],
    clues:{RIVER:'Natural flowing waterway',OCEAN:'Vast body of salt water',TIDE:'Regular rise and fall of sea level',LAKE:'Large inland body of water',FOAM:'Bubbles that collect on a breaking wave'}},
  {name:'Bakery',grid:['###T#','#C#O#','BREAD','#U#S#','#M#T#','#B###'],
    clues:{BREAD:'Baked staple often sold as a loaf',TOAST:'Slice browned by heat',CRUMB:'Tiny bit that falls from a biscuit'}}
];
function crossword(){
  controls.append(select('puzzle','Puzzle',miniPack.map(({name},i)=>[String(i),name])));
  function start(){
    const puzzle=miniPack[Number(read('puzzle'))], width=puzzle.grid[0].length;
    const letters=[...puzzle.grid.join('')], entries=[], numbering=new Map();
    const open=i=>letters[i]&&letters[i]!=='#';
    let number=0;
    letters.forEach((letter,i)=>{
      if(letter==='#')return;
      const x=i%width;
      const across=(x===0||!open(i-1))&&x<width-1&&open(i+1);
      const down=!open(i-width)&&open(i+width);
      if(!across&&!down)return;
      numbering.set(i,++number);
      for(const [has,dir,step] of [[across,'Across',1],[down,'Down',width]]){
        if(!has)continue;
        const path=[];
        for(let j=i;open(j)&&(dir==='Down'||Math.floor(j/width)===Math.floor(i/width));j+=step)path.push(j);
        const word=path.map(j=>letters[j]).join('');
        entries.push({number,dir,path,clue:puzzle.clues[word]});
      }
    });
    let active=entries[0], checked=false, finished=false;
    const layout=board(width,'puzzle-crossword'), values=letters.map(()=>'');
    layout.setAttribute('aria-label',puzzle.name+' crossword grid');
    const clue=h('p',{class:'puzzle-status'});
    const banks=entries.map(entry=>button(entry.number+' · '+entry.clue,()=>choose(entry,entry.path.find(i=>!values[i])??entry.path[0])));
    const inputs=letters.map((letter,i)=>{
      if(letter==='#')return null;
      const input=h('input',{type:'text',maxlength:1,inputmode:'text',autocomplete:'off',autocapitalize:'characters',spellcheck:'false',
        'aria-label':'Row '+(Math.floor(i/width)+1)+', column '+(i%width+1)+(numbering.has(i)?', clue '+numbering.get(i):'')});
      input.onfocus=()=>{
        if(!active.path.includes(i))active=entries.find(entry=>entry.dir===active.dir&&entry.path.includes(i))||entries.find(entry=>entry.path.includes(i));
        paint();
      };
      input.oninput=()=>{
        if(finished){input.value=values[i];return;}
        values[i]=input.value.toUpperCase().replace(/[^A-Z]/g,'').slice(-1);
        input.value=values[i];checked=false;
        const next=active.path[active.path.indexOf(i)+1];
        if(values[i]&&next!==undefined)inputs[next].focus();
        if(values.every((value,j)=>!open(j)||value===letters[j])){
          finished=true;announce('Crossword solved!');
        }else announce('');
        paint();
      };
      input.onkeydown=e=>{
        if(e.key==='Backspace'&&!values[i]){
          const previous=active.path[active.path.indexOf(i)-1];
          if(previous!==undefined){e.preventDefault();inputs[previous].focus();}
        }
        const movement={ArrowLeft:['Across',-1],ArrowRight:['Across',1],ArrowUp:['Down',-width],ArrowDown:['Down',width]}[e.key];
        if(!movement)return;
        e.preventDefault();
        const [dir,delta]=movement, entry=entries.find(entry=>entry.dir===dir&&entry.path.includes(i));
        if(entry)choose(entry,entry.path.includes(i+delta)?i+delta:i);
      };
      return input;
    });
    function choose(entry,index){active=entry;inputs[index].focus();paint();}
    function paint(){
      clue.textContent=active.number+' '+active.dir+' · '+active.clue+' ('+active.path.length+')';
      inputs.forEach((input,i)=>{
        if(!input)return;
        input.parentElement.classList.toggle('is-active',active.path.includes(i));
        input.parentElement.classList.toggle('is-error',checked&&Boolean(values[i])&&values[i]!==letters[i]);
        input.readOnly=finished;
      });
      banks.forEach((button,i)=>button.setAttribute('aria-pressed',String(entries[i]===active)));
    }
    layout.append(...inputs.map((input,i)=>input?h('div',{class:'crossword-square'},input,
      numbering.has(i)?h('span',{'aria-hidden':'true'},numbering.get(i)):null):h('div',{class:'crossword-block','aria-hidden':'true'})));
    const groups=h('div',{class:'crossword-clues'},['Across','Down'].map(dir=>h('section',{class:'stack'},
      h('h2',{},dir),banks.filter((_,i)=>entries[i].dir===dir))));
    area.replaceChildren(clue,layout,actionBar(button('Check crossword',()=>{
      const filled=values.filter(Boolean).length, wrong=values.filter((n,i)=>n&&n!==letters[i]).length;
      checked=true;
      announce(finished?'Crossword solved!':wrong?wrong+' incorrect '+(wrong===1?'letter.':'letters.'):
        filled?'All entered letters are correct.':'Enter a letter before checking.');
      paint();
    })),status,groups);
    announce('');paint();
  }
  controls.append(button('Restart crossword',start,true));
  $('#puzzle').onchange=start;
  start();
}
({minesweeper,hangman,'mini-crossword':crossword})[tool]();

