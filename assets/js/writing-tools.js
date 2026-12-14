import {$,tool,controls,result,fields,area,field,number,select,toggle,bar,button,live,val,num,metrics,table,note,check,validate,loadLib,problem} from './kit.js';
import {output} from './easy-output.js';
const mode=tool.split('-')[0],toc=tool.includes('toc');
const samples={duplicate:'One word, two words. One more word.',markdown:toc?'# Introduction\n## First steps\n# Summary':'[Example](https://example.org)',html:'<p>Fish &amp; chips</p><p>Fresh today</p>',smart:'"Here\'s an example," she said.',fancy:'𝐇𝐞𝐥𝐥𝐨 𝕎𝕠𝕣𝕝𝕕',line:'First\nSecond\nThird',random:'Alex\nSam\nTaylor\nMaya\nJo\nLee'};
controls.append(area('src',mode==='random'?'Names, one per line':'Source',samples[mode],7));
const src=()=>$('#src').value;
function plain(s){
  // Template contents remain inert and are never inserted into the page.
  const t=document.createElement('template');
  t.innerHTML=s;
  for(const el of t.content.querySelectorAll('script,style,noscript,iframe,object,template,head,title,svg'))el.remove();
  for(const el of t.content.querySelectorAll('p,div,section,article,aside,header,footer,h1,h2,h3,h4,h5,h6,li,br,hr,tr,blockquote,pre')){
    if(el.tagName!=='BR')el.before('\n');
    el.after('\n');
  }
  for(const el of t.content.querySelectorAll('td,th'))el.after('\t');
  return t.content.textContent.replace(/[ \t]+\n/g,'\n').replace(/\n{2,}/g,'\n').trim();
}
function markdown(marked){
  const rows=[],used=new Set();
  marked.walkTokens(marked.lexer(src()),token=>{
    if(toc&&token.type==='heading'){
      const text=token.text.replace(/!?\[([^\]]*)\]\([^)]*\)/g,'$1').replace(/[*~\x60]/g,'');
      const base=text.toLowerCase().replace(/[^\p{L}\p{M}\p{N}_ -]/gu,'').replaceAll(' ','-');
      let id=base,n=1;while(used.has(id))id=base+'-'+n++;
      used.add(id);
      rows.push('  '.repeat(token.depth-1)+'- ['+text.replace(/[[\]]/g,'\\$&')+'](#'+id+')');
    }
    if(!toc&&(token.type==='link'||(token.type==='image'&&$('#images').checked)))rows.push(token.href);
  });
  result.append(note(rows.length+(toc?' headings. Check anchor conventions in your Markdown viewer.':' destinations.')),output(rows.join('\n'),toc?'contents.md':'links.txt'));
}
function shuffle(){
  result.replaceChildren();validate();
  const names=src().split('\n').map(s=>s.trim()).filter(Boolean),count=num('teams');
  check(names.length>=count,'Enter at least one name per team.');
  for(let i=names.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [names[i],names[j]]=[names[j],names[i]];
  }
  const teams=Array.from({length:count},(_,i)=>['Team '+(i+1)]);
  names.forEach((name,i)=>teams[i%count].push(name));
  result.append(output(teams.map(t=>t.join('\n')).join('\n\n'),'teams.txt'));
}
if(mode==='random'){
  controls.append(number('teams','Number of teams',2,2,1000,1),bar(button('Shuffle teams',shuffle,true)));
  controls.oninput=()=>result.replaceChildren();
}else if(mode==='markdown'){
  if(!toc)controls.append(toggle('images','Include images'));
  loadLib('marked').then(({marked})=>live(()=>markdown(marked))).catch(problem);
}else{
  if(mode==='duplicate')controls.append(toggle('exact','Case sensitive'));
  if(mode==='smart')controls.append(select('direction','Convert to',['Smart quotes','Straight quotes']));
  if(mode==='line')controls.append(fields(number('first','Starting number',1,0,1e9,1),number('width','Minimum digits',1,1,12,1),field('sep','Separator','. ')));
  live(()=>{
    const s=src();
    if(mode==='duplicate'){
      const words=s.normalize().match(/[\p{L}\p{N}][\p{L}\p{N}\p{M}]*(?:['’][\p{L}\p{M}\p{N}]+)*/gu)||[];
      const counts=new Map();
      for(let w of words){
        if(!$('#exact').checked)w=w.toLowerCase();
        counts.set(w,(counts.get(w)||0)+1);
      }
      const rows=[...counts].filter(([,n])=>n>1).sort((a,b)=>b[1]-a[1]);
      result.append(metrics([['Words',words.length],['Distinct',counts.size],['Repeated words',rows.length]]));
      if(rows.length)result.append(table(['Word','Count'],rows.slice(0,200)),output(rows.map(r=>r.join('\t')).join('\n')));
      return;
    }
    let text;
    if(mode==='html')text=plain(s);
    if(mode==='line')text=s.split('\n').map((line,i)=>String(i+num('first')).padStart(num('width'),'0')+$('#sep').value+line).join('\n');
    if(mode==='fancy')text=s.normalize('NFKC');
    if(mode==='smart'){
      text=s.replace(/[“”„]/g,'"').replace(/[‘’‚]/g,"'");
      if(val('direction')==='Smart quotes')text=text.replace(/(^|[\s([{—])"/g,'$1“').replace(/"/g,'”').replace(/(^|[\s([{—])'/g,'$1‘').replace(/'/g,'’');
    }
    result.append(output(text));
  });
}
