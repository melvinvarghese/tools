import {$,h,controls,result,tool,field,fields,area,button,bar,number,select,toggle,metrics,table,note,check,problem,live,val,num,copy,download,saveImage,fullscreen,loadLib} from './kit.js';

import {output} from './easy-output.js';
import {WORDS,variants} from './malayalam-words.js';
if(tool==='couple-name-hashtag-generator'){
 controls.append(fields(field('first','First name','Anu'),field('second','Second name','Ravi'),field('year','Year (optional)','',{maxlength:4}),field('event','Event','Wedding')));
 live(()=>{
  const clean=k=>val(k).replace(/[^\p{L}\p{M}\p{N}]/gu,'');
  const a=clean('first'),b=clean('second'),y=clean('year'),e=clean('event');
  check(a&&b,'Enter both names.');
  const tags=new Set();
  for(const [x,z] of [[a,b],[b,a]])for(const word of [x+z,x+'And'+z,x+'Weds'+z,x+z+e,e+'Of'+x+'And'+z])tags.add('#'+word+y);
  for(const t of tags)result.append(bar(h('strong',{},t),button('Copy',ev=>copy(t,ev.currentTarget))));
  result.append(output([...tags].join('\n')));
 });
}
if(['english-to-malayalam-typing','online-notepad'].includes(tool)){
 const ml=tool.startsWith('english'),key='tools-notepad-v1';
 controls.append(area('source',ml?'Manglish · try njaan malayaaLi aaN':'Notes','',ml?5:12));
 const src=$('#source'),stats=note('');
 if(ml){
  src.maxLength=10000;src.spellcheck=false;src.setAttribute('autocapitalize','off');
  controls.append(toggle('english','Keep English'),note('Changing the source refreshes the result and replaces manual corrections. Powered by SMC Swanalekha.'));
  const others=h('div',{class:'bar'});
  result.append(others,area('translated','Malayalam · editable result','',7));
  const dest=$('#translated');dest.readOnly=true;dest.placeholder='Loading keyboard…';
  const script=h('script',{src:'https://cdn.jsdelivr.net/npm/swanalekha@1.0.0/dist/swanalekha.js'});
  script.onerror=()=>problem('Could not load the Malayalam keyboard. Check your connection and reload.');
  script.onload=()=>{
   dest.readOnly=false;dest.placeholder='മലയാളം';
   const entry=new window.Swanalekha(h('textarea'),{enabled:true});
   const endings={'ന്':'ൻ','ര്':'ർ','ല്':'ൽ','ള്':'ൾ','മ്':'ം'};
   const word=/[a-zA-Z]+~?/g,picked=Object.create(null),known=Object.create(null);
   // One word by the keyboard's letter rules; a ~ at the end keeps the ് mark
   function spell(text){
    if(known[text])return known[text];
    let s='';
    entry.pattern='';entry.tabCount=1;entry.patternStart=0;
    entry.getCaretPosition=()=>[s.length,s.length];
    for(const ch of text){
     if(ch==='~')return known[text]=s;
     let replacement=entry.transliterate(ch.charCodeAt(0));
     if(!replacement&&ch==='A'){entry.pattern='';replacement=entry.transliterate(97)}
     if(replacement)s=s.slice(0,entry.patternStart)+replacement;
     else s+=ch;
    }
    return known[text]=s.replace(/(?<=[\u0d05-\u0d4c])[നരലളമ]്$/,end=>endings[end]);
   }
   const listed=w=>WORDS[/^[A-Z][a-z]*$/.test(w)?w.toLowerCase():w];
   const best=w=>picked[w]?.text||listed(w)||spell(w);
   function convert(){
    dest.value=$('#english').checked?src.value:src.value.replace(word,best);
    suggest();
   }
   // Other spellings of the word at the cursor. Picking one also changes what is offered next, so two sounds can be fixed in two clicks
   function suggest(){
    const at=src.selectionStart,all=$('#english').checked?[]:[...src.value.matchAll(word)].filter(m=>m.index<=at),w=all.at(-1)?.[0];
    const list=new Map();
    if(w){
     list.set(best(w),picked[w]?.from||w);
     if(listed(w)&&!list.has(listed(w)))list.set(listed(w),w);
     for(const v of [w,...variants(picked[w]?.from||w)])if(!list.has(spell(v)))list.set(spell(v),v);
    }
    others.replaceChildren(...(list.size>1?[h('span',{class:'small muted'},'Spellings for “'+w+'”:'),...[...list].slice(0,10).map(([text,from],i)=>h('button',{type:'button',class:'btn btn-sm',lang:'ml','aria-pressed':String(!i),onclick:()=>{picked[w]={text,from};convert();src.focus()}},text))]:[]));
   }
   src.onkeyup=src.onclick=suggest;
   controls.oninput=convert;convert();
  };
  document.head.append(script);
 }else{
  controls.append(bar(field('query','Find text'),button('Find next',()=>{
   const q=val('query');check(q,'Enter a phrase.');
   let i=src.value.indexOf(q,src.selectionEnd);if(i<0)i=src.value.indexOf(q);check(i>=0,'No match.');
   src.focus();src.setSelectionRange(i,i+q.length);
  })),toggle('keep','Autosave in this browser'),stats);
  try{const s=localStorage.getItem(key);if(s!==null){src.value=s;$('#keep').checked=true}}catch{}
  function refresh(){
   stats.textContent=(src.value.match(/\S+/gu)||[]).length+' words · '+[...src.value].length+' characters';
   try{if($('#keep').checked&&src.value)localStorage.setItem(key,src.value);else localStorage.removeItem(key)}catch{stats.textContent+=' · Local storage unavailable'}
  }
  controls.oninput=refresh;refresh();
 }
 const content=()=>ml?$('#translated').value:src.value;
 result.append(bar(button('Copy text',e=>copy(content(),e.currentTarget)),button('Download TXT',()=>download(new Blob([content()],{type:'text/plain;charset=utf-8'}),tool+'.txt'),true),button('Clear',()=>{
  if((!src.value&&!content())||confirm('Clear this text and its saved copy?')){src.value='';src.dispatchEvent(new Event('input',{bubbles:true}))}
 })));
 if(ml)result.append(h('h2',{},'Letter guide'),note('Capital letters give different sounds, so L and l are not the same.'),table(['Type','To get','Example'],[
  ['aa or A','ആ','naaL → നാൾ'],['ee or I','ഈ','meen → മീൻ'],['E','ഏ','kEraLam → കേരളം'],['O','ഓ','pOyi → പോയി'],
  ['L','ള','malayaaLam → മലയാളം'],['N','ണ','aaN → ആണ്'],['zh','ഴ','mazha → മഴ'],['nj','ഞ','njaan → ഞാൻ'],['nte','ന്റെ','ente → എന്റെ'],
  ['t','ട','kutti → കുട്ടി'],['th','ത','thala → തല'],['~ after a word','്','athin~ → അതിന്']
 ]));
}
if(tool==='online-whiteboard'){
 const c=h('canvas',{width:1600,height:1000,style:'display:block;width:100%;height:auto;touch-action:none;border:1px solid #aaa;cursor:crosshair'});
 const g=c.getContext('2d'),stack=[];
 const clear=()=>{g.fillStyle='white';g.fillRect(0,0,c.width,c.height)};
 clear();
 function remember(){if(stack.length>=8)stack.shift();stack.push(g.getImageData(0,0,c.width,c.height))}
 controls.append(fields(field('ink','Colour','#125948',{type:'color'}),field('size','Brush size',7,{type:'range',min:2,max:80})),toggle('erase','Eraser'));
 result.append(c,bar(button('Undo',()=>{if(stack.length)g.putImageData(stack.pop(),0,0)}),button('Clear',()=>{remember();clear()}),button('Save PNG',()=>saveImage(c,tool),true)));
 let last;
 function draw(e){
  const rect=c.getBoundingClientRect(),x=(e.clientX-rect.left)*c.width/rect.width,y=(e.clientY-rect.top)*c.height/rect.height;
  g.strokeStyle=$('#erase').checked?'white':val('ink');g.lineCap='round';g.lineWidth=num('size');
  g.beginPath();g.moveTo(...(last||[x-.01,y]));g.lineTo(x,y);g.stroke();last=[x,y];
 }
 c.onpointerdown=e=>{if(e.isPrimary){remember();last=null;c.setPointerCapture(e.pointerId);draw(e)}};
 c.onpointermove=e=>{if(e.isPrimary&&c.hasPointerCapture(e.pointerId))draw(e)};
}
