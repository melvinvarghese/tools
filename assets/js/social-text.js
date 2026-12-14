import {$,controls,result,tool,area,number,live,num,metrics,check,note} from './kit.js';
import {output} from './easy-output.js';
const key=tool.split('-')[0];
controls.append(area('src',key==='hashtag'?'Keywords':'Text',({social:'Hello 🌍',thread:'First thought. Another longer thought to split across several short posts.',hashtag:'Web tools, design, Design',phone:'Call +91 98765 43210',number:'From -3.5 to 1,200'})[key],7));
if(['social','thread'].includes(key))controls.append(number('limit','Character limit',280,key==='thread'?16:1,100000,1),note('Counted by Unicode code point, including spaces and punctuation.'));
function split(text,limit){
  const chars=Array.from(text.trim());
  if(chars.length<=limit)return [chars.join('')];
  let digits=1;
  while(true){
    const chunk=limit-2*digits-2;
    check(chunk>0,'Increase the limit.');
    const parts=[];
    for(let i=0;i<chars.length;){
      let j=Math.min(i+chunk,chars.length);
      if(j<chars.length&&!/\s/.test(chars[j])){
        let k=j;
        while(k>i&&!/\s/.test(chars[k]))k--;
        if(k>i)j=k;
      }
      parts.push(chars.slice(i,j).join('').trim());
      i=j;while(i<chars.length&&/\s/.test(chars[i]))i++;
    }
    if(String(parts.length).length<=digits)return parts.map((s,i)=>s+' '+(i+1)+'/'+parts.length);
    digits=String(parts.length).length;
  }
}
live(()=>{
  const s=$('#src').value;
  if(key==='social'){
    const length=Array.from(s).length;
    result.append(metrics([['Characters',length],['Remaining',num('limit')-length],['Words',s.match(/\S+/g)?.length||0]]));return;
  }
  let list;
  if(key==='thread')list=split(s,num('limit'));
  if(key==='hashtag'){
    const tags=s.split(/[,\n#]+/).map(w=>w.replace(/[^\p{L}\p{N}\p{M}_]/gu,'')).filter(Boolean);
    const seen=new Set();
    list=tags.filter(t=>{const k=t.toLowerCase();if(seen.has(k))return false;seen.add(k);return true;}).map(t=>'#'+t);
  }
  if(key==='phone')list=(s.match(/\+?\(?\d(?:[\d ().-]{5,27}\d)/g)||[]).filter(x=>{const n=x.replace(/\D/g,'').length;return n>=7&&n<=15;});
  if(key==='number')list=s.match(/[+-]?(?:(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?/gi)||[];
  result.append(note(list.length+(key==='thread'?' posts':' results')),output(list.join(key==='hashtag'?' ':key==='thread'?'\n\n':'\n')));
});
