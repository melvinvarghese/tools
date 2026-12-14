import { $, h, download, busy } from './site.js';
import { check, problem } from './workspace.js';
export { $, $$, h, download, loadLib, copy, toast, dropZone, canvasToBlob, debounce } from './site.js';
export { check, problem, imageFile, canvas, fit, saveImage, newPdf, addPage, savePdf, value as val, number as num } from './workspace.js';
export const tool=document.body.dataset.tool, controls=$('#controls'), result=$('#result');
export const block=(cls,...items)=>h('div',{class:cls},...items);
export const fields=(...items)=>block('fields',...items);
export const bar=(...items)=>block('bar',...items);
export const note=text=>block('small muted',text);
export const label=(title,input)=>h('label',{},title,input);
export const field=(id,title,value='',props={})=>label(title,h('input',{type:'text',id,value,autocomplete:'off',...props}));
export const number=(id,title,value,min=0,max=1e10,step='any')=>field(id,title,value,{type:'number',required:true,min,max,step});
export const select=(id,title,options)=>label(title,h('select',{id},options.map(item=>Array.isArray(item)?h('option',{value:item[0]},item[1]):h('option',{},item))));
export const area=(id,title,content='',rows=4)=>label(title,h('textarea',{id,rows},content));
export const toggle=(id,title,checked=false)=>h('label',{class:'check'},h('input',{id,type:'checkbox',checked}),title);
export const date=()=>{const d=new Date();return new Date(+d-d.getTimezoneOffset()*60000).toISOString().slice(0,10);};
export const metrics=items=>block('metrics',items.map(([k,v])=>block('stat',h('b',{},v),h('span',{},k))));
export const table=(headers,rows)=>block('scroll',h('table',{class:'data'},h('thead',{},h('tr',{},headers.map(k=>h('th',{},k)))),h('tbody',{},rows.map(r=>h('tr',{},r.map(v=>h('td',{},v)))))));
export function validate(root=controls){
  const bad=[...root.querySelectorAll('input,textarea')].find(el=>!el.disabled && !el.closest('[hidden]') && !el.validity.valid);
  if(bad)throw Error(bad.parentElement.firstChild.textContent+' — '+bad.validationMessage);
}
export function button(text,fn,primary=false){
  const el=h('button',{type:'button',class:primary?'btn btn-primary':'btn'},text);
  el.onclick=async e=>{
    problem();
    let working=false;
    try {
      const task=fn(e);
      if(task?.then){working=true;busy(el,true);await task;}
    }catch(err){problem(err);}
    finally{if(working)busy(el,false);}
  };
  return el;
}
export function file(id,title,accept,fn,multiple=false){
  const input=h('input',{id,type:'file',accept,multiple});
  input.onchange=async()=>{
    const list=[...input.files]; if(!list.length)return;
    problem();
    try{await fn(multiple?list:list[0]);}catch(e){problem(e);}
  };
  return label(title,input);
}
export function csv(rows,name=tool){
  const escape=v=>{
    const s=String(v??'');
    const prefix=typeof v==='string' && /^\s*[=+@-]/.test(s)?"'":'';
    return '"'+prefix+s.replaceAll('"','""')+'"';
  };
  download(new Blob(['\ufeff'+rows.map(r=>r.map(escape).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}),name+'.csv');
}
export function live(draw){
  const update=()=>{
    result.replaceChildren();problem();
    try{validate();draw();}catch(e){problem(e);}
  };
  controls.addEventListener('input',e=>{if(e.target.type!=='file')update();});
  update();
  return update;
}
export async function fullscreen(el){
  if(document.fullscreenElement) return document.exitFullscreen();
  check(el.requestFullscreen,'Full screen is unavailable in this browser.');
  await el.requestFullscreen();
}
