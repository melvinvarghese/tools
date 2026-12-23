import { h, check } from './kit.js';

export function shuffle(values) {
  const items = [...values];
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}

export function grid(rows, format) {
  return h('table', {class:'puzzle-grid'}, h('tbody', {}, rows.map((row, y) =>
    h('tr', {}, row.map((cell, x) => {
      const {text, cls = ''} = format(cell, x, y);
      return h('td', {class:cls}, text);
    })))));
}

export function wordSearch(words, size, reverse) {
  const board = Array.from({length:size}, () => Array(size).fill(''));
  const marked = new Set();
  const directions = reverse?[-1,0,1].flatMap(dx => [-1,0,1].filter(dy => dx || dy).map(dy => [dx,dy])):[[1,0],[0,1],[1,1]];
  for (const word of [...words].sort((a,b) => b.length-a.length)) {
    const candidates = [];
    for (let y=0;y<size;y++) for (let x=0;x<size;x++) for (const [dx,dy] of directions) {
      const positions = [...word].map((_,i) => [x+dx*i,y+dy*i]);
      if (positions.every(([x,y],i) => board[y]?.[x] === '' || board[y]?.[x] === word[i])) candidates.push(positions);
    }
    check(candidates.length, 'Could not fit '+word+'. Increase the grid size or generate again.');
    const chosen = candidates[Math.floor(Math.random()*candidates.length)];
    chosen.forEach(([x,y],i) => { board[y][x]=word[i]; marked.add(x+','+y); });
  }
  for (const row of board) for (let i=0;i<row.length;i++) row[i] ||= String.fromCharCode(65+Math.floor(Math.random()*26));
  return {board,marked};
}

export function crossword(entries) {
  const cells = new Map(), placed = [], skipped = [];
  const key = (x,y) => x+','+y;
  const at = (x,y) => cells.get(key(x,y));
  function fits(word,x,y,dx,dy) {
    if(at(x-dx,y-dy)||at(x+dx*word.length,y+dy*word.length)) return false;
    return [...word].every((letter,i) => {
      const col=x+dx*i,row=y+dy*i,cell=at(col,row);
      return cell ? cell.letter===letter && !(dx?cell.across:cell.down) :
        !at(col+dy,row+dx)&&!at(col-dy,row-dx);
    });
  }
  for (const entry of [...entries].sort((a,b)=>b.word.length-a.word.length)) {
    const {word}=entry;
    const options=[];
    if (!placed.length) options.push([0,0,1,0]);
    else for (const cell of cells.values()) for (let i=0;i<word.length;i++) {
      if(word[i]!==cell.letter) continue;
      const dx=cell.across?0:1, dy=1-dx, x=cell.x-dx*i, y=cell.y-dy*i;
      if(fits(word,x,y,dx,dy)) options.push([x,y,dx,dy]);
    }
    if(!options.length){skipped.push(word);continue;}
    options.sort((a,b)=>Math.abs(a[0])+Math.abs(a[1])-Math.abs(b[0])-Math.abs(b[1]));
    const [x,y,dx,dy]=options[0];
    placed.push({...entry,x,y,dx});
    [...word].forEach((letter,i)=>{
      const col=x+dx*i,row=y+dy*i;
      const cell=at(col,row)||{letter,x:col,y:row};
      cell[dx?'across':'down']=true;
      cells.set(key(col,row),cell);
    });
  }
  const values=[...cells.values()], xs=values.map(c=>c.x), ys=values.map(c=>c.y);
  const minX=Math.min(...xs),minY=Math.min(...ys);
  let number=0;
  const board=Array.from({length:Math.max(...ys)-minY+1},(_,row)=>
    Array.from({length:Math.max(...xs)-minX+1},(_,col)=>{
      const x=col+minX,y=row+minY,cell=at(x,y);
      const starts=placed.filter(e=>e.x===x&&e.y===y);
      if(starts.length){number++;starts.forEach(e=>{e.number=number;});cell.number=number;}
      return cell;
    }));
  return {board,placed,skipped};
}

export function sudoku(size, hard) {
  const height=size===9?3:2,width=size/height;
  const axis=step=>shuffle(Array.from({length:size/step},(_,i)=>i)).flatMap(group=>
    shuffle(Array.from({length:step},(_,i)=>group*step+i)));
  const digits=shuffle(Array.from({length:size},(_,i)=>i+1));
  const rows=axis(height), columns=axis(width);
  const solved=rows.flatMap(r=>columns.map(c=>digits[(width*(r%height)+Math.floor(r/height)+c)%size]));
  const puzzle=[...solved], target=Math.round(size*size*(hard?.47:.32));
  const box=index=>Math.floor(Math.floor(index/size)/height)*height+Math.floor(index%size/width);
  const indexes=puzzle.map((_,i)=>i);
  const peers=indexes.map(i=>indexes.filter(j=>i!==j&&(Math.floor(i/size)===Math.floor(j/size)||i%size===j%size||box(i)===box(j))));
  function count() {
    let index=-1, best;
    for(const i of indexes) if(!puzzle[i]) {
      const taken=new Set(peers[i].map(j=>puzzle[j]));
      const candidates=digits.filter(n=>!taken.has(n));
      if(!candidates.length)return 0;
      if(!best||candidates.length<best.length){index=i;best=candidates;}
    }
    if(index===-1)return 1;
    let total=0;
    for(const n of best){
      puzzle[index]=n;total+=count();puzzle[index]=0;
      if(total>1)break;
    }
    return total;
  }
  let removed=0;
  for(const i of shuffle(indexes)){
    puzzle[i]=0;
    if(count()===1){if(++removed===target)break;}
    else puzzle[i]=solved[i];
  }
  return {puzzle,solved,height,width};
}
