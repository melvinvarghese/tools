import { h, result, bar, button, copy } from './kit.js';

export function show(label, value) {
  const text = String(value);
  result.append(h('div', {class:'stack'},
    bar(h('strong',{},label), button('Copy',()=>copy(text))),
    h('pre',{class:'out',style:'max-height:24rem'},text)));
}
