import {h, tool, controls, result, area, fields, number, select, button, check, validate, val, num} from './kit.js';
import {shuffle, grid, wordSearch, crossword, sudoku} from './melon-puzzles.js';
import {page, showPrint} from './melon-print.js';

const chunks=(items,size)=>Array.from({length:Math.ceil(items.length/size)},(_,i)=>items.slice(i*size,(i+1)*size));
const titles={'bingo-card-generator':'Bingo cards','word-search-generator':'Word search','crossword-maker':'Crossword','printable-sudoku-generator':'Sudoku'};
const lines=()=>val('entries').split(/\r?\n/).map(s=>s.trim()).filter(Boolean);
const list=items=>h('ul',{},items.map(item=>h('li',{},item)));
const text=cell=>({text:cell});
const bingo=tool==='bingo-card-generator', words=tool==='word-search-generator', cross=tool==='crossword-maker';

if(bingo) controls.append(fields(number('size','Grid width',5,3,5,1),number('count','Number of cards',4,1,50,1)),
  area('entries','Custom words, one per line (leave empty for numbers)','',5));
else if(words)controls.append(fields(number('size','Grid width',12,8,22,1),select('direction','Word directions',['Forward and backward','Forward only'])),area('entries','Words, one per line','PLANET\nORBIT\nCOMET\nMOON\nSTAR\nSATURN'));
else if(cross)controls.append(area('entries','One answer | clue per line','PLANET | A world that orbits a star\nORBIT | The path around a star\nCOMET | An icy object with a tail\nMOON | A natural satellite\nSTAR | A glowing ball of plasma',7));
else controls.append(fields(select('size','Grid size',['4','6','9']),select('difficulty','Clue density',['More clues','Fewer clues']),number('count','Puzzles',1,1,10,1)));

controls.append(button('Generate '+titles[tool].toLowerCase(),()=>{
  validate();
  const pages=[];
  if(bingo){
    const size=num('size'), hasFree=size%2===1, needed=size*size-Number(hasFree);
    const custom=[...new Set(lines())];
    const pool=custom.length?custom:Array.from({length:75},(_,i)=>String(i+1));
    check(pool.length>=needed&&pool.length<=150&&pool.every(w=>w.length<=28),'Enter '+needed+' to 150 distinct entries of up to 28 characters.');
    const used=new Set();
    for(let i=1;i<=num('count');i++){
      let chosen,key;
      do{chosen=shuffle(pool).slice(0,needed);key=JSON.stringify(chosen);}while(used.has(key));
      used.add(key);
      if(hasFree)chosen.splice(Math.floor(size*size/2),0,'FREE');
      pages.push(page('Bingo card '+i,grid(chunks(chosen,size),text)));
    }
    pages.push(page('Caller sheet',h('p',{},shuffle(pool).join(' • '))));
  }else if(words){
    const size=num('size'), entries=[...new Set(lines().map(w=>w.toUpperCase()))];
    check(entries.length>=2&&entries.length<=24&&entries.every(w=>/^[A-Z]{2,22}$/.test(w)&&w.length<=size),
      'Enter 2 to 24 distinct A–Z words that fit the grid.');
    const {board,marked}=wordSearch(entries,size,val('direction')==='Forward and backward');
    pages.push(page('Word search',h('p',{},entries.join(' • ')),grid(board,text)),
      page('Answer key',grid(board,(cell,x,y)=>({text:cell,cls:marked.has(x+','+y)?'marked':''}))));
  }else if(cross){
    const entries=lines().map(line=>{
      const split=line.indexOf('|');
      return {word:split<0?'':line.slice(0,split).trim().toUpperCase(),clue:line.slice(split+1).trim()};
    });
    check(entries.length>=2&&entries.length<=24&&new Set(entries.map(e=>e.word)).size===entries.length&&
      entries.every(e=>/^[A-Z]{2,16}$/.test(e.word)&&e.clue&&e.clue.length<=160),'Enter 2 to 24 distinct A–Z answers and clues using the shown format.');
    const {board,placed,skipped}=crossword(entries);
    check(placed.length>1,'These answers could not form an intersecting crossword.');
    const draw=answer=>grid(board,cell=>({
      text:cell?h('span',{},cell.number?h('sup',{},cell.number):null,answer?cell.letter:''):'',
      cls:cell?'cross-cell':'blank'
    }));
    const clues=(dx,title)=>h('div',{},h('h3',{},title),list(placed.filter(e=>e.dx===dx).sort((a,b)=>a.number-b.number).map(e=>e.number+'. '+e.clue)));
    pages.push(page('Crossword',draw(false),clues(1,'Across'),clues(0,'Down')),
      page('Answer key',draw(true),...(skipped.length?[h('p',{},'Answers omitted: '+skipped.join(', '))]:[])));
  }else{
    const size=num('size'), answers=[];
    for(let i=1;i<=num('count');i++){
      const {puzzle,solved,width,height}=sudoku(size,val('difficulty')==='Fewer clues');
      const draw=cells=>grid(chunks(cells,size),(n,x,y)=>({text:n||'',cls:
        [(x+1)%width===0&&x+1<size?'heavy-r':'',(y+1)%height===0&&y+1<size?'heavy-b':''].join(' ')}));
      pages.push(page('Sudoku '+i,draw(puzzle)));answers.push(page('Sudoku '+i+' answer key',draw(solved)));
    }
    pages.push(...answers);
  }
  showPrint(titles[tool],pages);
},true));
controls.addEventListener('input',()=>result.replaceChildren());

