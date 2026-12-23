import { $,h,result } from './kit.js';

export const status=h('p',{class:'puzzle-status',role:'status'});
export const area=h('div',{class:'puzzle-game stack'});
result.append(area);

export const board=(cols,cls='')=>h('div',{class:'puzzle-board '+cls,style:'--cols:'+cols});
export const cell=(label,action)=>h('button',{class:'puzzle-cell',type:'button','aria-label':label,onclick:action});
export const actionBar=(...items)=>h('div',{class:'puzzle-actions'},...items);
export const read=id=>$('#'+id).value;
export const announce=message=>{status.textContent=message;};

export function moveFocus(event,layout,columns,move){
  const arrows={ArrowLeft:[0,-1],ArrowRight:[0,1],ArrowUp:[-1,0],ArrowDown:[1,0]};
  if(!arrows[event.key])return;
  const i=[...layout.children].indexOf(event.target);
  if(i<0)return;
  event.preventDefault();
  const [dy,dx]=arrows[event.key],row=Math.floor(i/columns)+dy,col=i%columns+dx;
  if(col<0||col>=columns||row<0||row*columns+col>=layout.children.length)return;
  const next=row*columns+col;
  if(move)move(i,next);
  else layout.children[next].focus();
}

