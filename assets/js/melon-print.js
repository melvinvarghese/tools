import { h, bar, button, result } from './kit.js';

export const page = (title,...items) => h('section', {}, h('h2',{},title), ...items);

export function showPrint(title, pages) {
  const frame=h('iframe',{title:'Print preview: '+title,style:'width:100%;height:580px;border:1px solid var(--line)',sandbox:'allow-same-origin allow-modals'});
  const doc=document.implementation.createHTMLDocument(title);
  doc.documentElement.lang='en';
  doc.head.append(h('meta',{name:'viewport',content:'width=device-width,initial-scale=1'}),h('style',{}, 
    '@page{margin:12mm}body{margin:12px;font:16px system-ui;color:#111}section{break-after:page}section:last-child{break-after:auto}'+
    'h2{margin:0 0 .65em}table{border-collapse:collapse;width:100%;table-layout:fixed}td,th{border:1px solid #666;padding:.15em;text-align:center;overflow-wrap:anywhere}'+
    '.puzzle-grid{max-width:660px}.puzzle-grid td{height:1.5em}.cross-cell{position:relative}.cross-cell sup{position:absolute;left:.2em;top:0;font-size:.66em}.blank,.marked{background:#ddd}.blank{color:#ddd}.heavy-r{border-right:3px solid}.heavy-b{border-bottom:3px solid}'+
    '.calendar-photo{width:100%;max-height:104mm;object-fit:contain}.calendar td{height:2.3em;vertical-align:top}.sample{display:inline-block;width:1.1em;height:1.1em;border:1px solid #555;vertical-align:middle}'+
    '@media print{body{margin:0}*{print-color-adjust:exact;-webkit-print-color-adjust:exact}table{break-inside:avoid}}'));
  doc.body.append(...pages);
  frame.srcdoc='<!doctype html>'+doc.documentElement.outerHTML;
  const print=button('Print or save as PDF',()=>{frame.contentWindow.focus();frame.contentWindow.print();},true);
  print.disabled=true;
  frame.onload=()=>{print.disabled=false;};
  result.replaceChildren(bar(print),frame);
  return frame;
}

