import { h, bar, button, copy, download, block, note } from './kit.js';

export function output(text,filename='result.txt',mime='text/plain'){
  const preview=h('pre',{class:'out scroll',dir:'auto'},text.slice(0,30000));
  return block('stack',preview,text.length>30000?note('Preview shortened. Copy and download include the complete result.'):null,
    bar(button('Copy result',e=>copy(text,e.currentTarget)),button('Download '+filename.split('.').pop().toUpperCase(),()=>download(new Blob([text],{type:mime+';charset=utf-8'}),filename),true)));
}
export function simpleTable(rows,limit=100){
  const [header,...data]=rows;
  return block('scroll',h('table',{class:'data'},h('thead',{},h('tr',{},header.map(s=>h('th',{},s)))),
    h('tbody',{},data.slice(0,limit).map(r=>h('tr',{},r.map(s=>h('td',{},s)))))));
}
