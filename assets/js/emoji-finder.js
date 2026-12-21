
import { $, h, copy } from './site.js';

const query=$('#emoji-query'), group=$('#emoji-group'), list=$('#emoji-results');
const info=$('#emoji-status'), more=$('#emoji-more'), pageSize=96;
const recentKey='tools.emoji-finder.recent';
let entries=[], recent=[], filtered=[], shown=0;

function addPage(){
  const fragment=document.createDocumentFragment();
  for(const [char,name] of filtered.slice(shown,shown+pageSize)){
    const button=h('button',{type:'button',class:'btn emoji-tile','aria-label':'Copy '+name,title:name},
      h('span',{class:'emoji-glyph','aria-hidden':'true'},char),h('span',{},name));
    button.onclick=async()=>{
      await copy(char);
      recent=[char,...recent.filter(c=>c!==char)].slice(0,24);
      try{localStorage.setItem(recentKey,JSON.stringify(recent));}catch{}
      $('#emoji-copy').textContent='Copied '+char+' · '+name;
    };
    fragment.append(button);
  }
  list.append(fragment);
  shown=Math.min(shown+pageSize,filtered.length);
  more.hidden=shown>=filtered.length;
  info.textContent=filtered.length ? shown+' of '+filtered.length+' results' : group.value==='Recent'&&!query.value?'Copy a character to add it here.':'No matches. Try a shorter search or another category.';
}
function refresh(){
  const raw=query.value.trim().toLowerCase(), words=raw.split(/[\s_-]+/).filter(Boolean);
  const category=group.value;
  const source=category==='Recent'?recent.map(c=>entries.find(e=>e[0]===c)).filter(Boolean):entries;
  filtered=source.filter(([char,name,cat,keys])=>{
    if(category!=='All'&&category!=='Recent'&&cat!==category)return false;
    if(!raw||char===raw)return true;
    const searchable=(name+' '+keys+' '+Array.from(char,c=>'u+'+c.codePointAt(0).toString(16)).join(' ')).toLowerCase();
    return words.every(word=>searchable.includes(word));
  });
  shown=0;list.replaceChildren();addPage();
}
try{
  const saved=JSON.parse(localStorage.getItem(recentKey)||'[]');
  if(Array.isArray(saved))recent=saved.filter(c=>typeof c==='string').slice(0,24);
}catch{}
query.oninput=refresh;group.onchange=refresh;more.onclick=()=>{
  const previous=shown;addPage();list.children[previous]?.focus();
};
try{
  const response=await fetch('/assets/data/emoji-symbols.json');
  if(!response.ok)throw Error('Emoji data unavailable');
  entries=await response.json();
  for(const name of new Set(entries.map(e=>e[2])))group.add(new Option(name,name));
  query.disabled=group.disabled=false;
  refresh();
}catch{
  info.textContent='Could not load the emoji list. Reload the page to try again.';
}
