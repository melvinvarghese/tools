
import { $, h, controls, result, tool, fields, area, select, toggle, button, check, download, note } from './kit.js';
import { show } from './utility-output.js';

if(tool==='css-inliner'){
  controls.append(area('markup','HTML','<style>.notice { color: #124f89; }</style>\n<p class="notice">Hello</p>',8),
    area('css','Additional CSS (optional)','',5),toggle('preserve','Keep media queries and pseudo-class rules',true));
  controls.append(button('Inline CSS',async()=>{
    result.replaceChildren();
    const html=$('#markup').value,css=$('#css').value;
    check(html.trim()&&html.length+css.length<=500000,'Enter HTML and keep the combined inputs below 500,000 characters.');
    const {default:juice}=await import('../vendor/juice-client.js');
    const preserve=$('#preserve').checked;
    const merged=juice(html,{extraCss:css,applyStyleTags:true,removeStyleTags:true,
      preserveMediaQueries:preserve,preservePseudos:preserve,preserveFontFaces:preserve,
      preserveKeyFrames:preserve,preserveImportant:true,inlinePseudoElements:false});
    show('Inlined HTML',merged);
    result.append(button('Download HTML',()=>download(new Blob([merged],{type:'text/html'}),'inlined.html')));
  },true),note('Paste stylesheet contents into the additional CSS box. Linked stylesheets are not downloaded. Review the output before opening or sending it.'));
}
if(tool==='syntax-highlighter'){
  controls.append(fields(select('language','Language',['javascript','typescript','python','json','xml','css','sql','bash'])),
    area('source','Source code','const message = "Hello";\nconsole.log(message);',10));
  controls.append(button('Highlight code',async()=>{
    result.replaceChildren();
    const source=$('#source').value;
    check(source.trim()&&source.length<=100000,'Enter code up to 100,000 characters.');
    const {default:hljs}=await import('../vendor/highlight-languages.js');
    const {value}=hljs.highlight(source,{language:$('#language').value,ignoreIllegals:true});
    const style='pre.pine-code{white-space:pre-wrap;color:#1b2636;background:#f1f5f9;padding:1rem;border-radius:.4rem;overflow-wrap:anywhere}.pine-code .hljs-keyword,.pine-code .hljs-selector-tag,.pine-code .hljs-tag{color:#752399}.pine-code .hljs-string,.pine-code .hljs-attribute{color:#0d6b43}.pine-code .hljs-number,.pine-code .hljs-literal{color:#9a3c00}.pine-code .hljs-comment{color:#475569}.pine-code .hljs-title,.pine-code .hljs-built_in,.pine-code .hljs-name{color:#174a92}';
    const snippet='<style>'+style+'</style>\n<pre class="pine-code"><code>'+value+'</code></pre>';
    const pre=h('pre',{class:'pine-code'},h('code',{}));
    // highlight.js escapes source text and emits only styled spans.
    pre.firstElementChild.innerHTML=value;
    result.append(h('style',{},style),pre);
    show('Highlighted HTML snippet',snippet);
    result.append(button('Download HTML',()=>download(new Blob(['<!doctype html><meta charset="utf-8"><title>Highlighted code</title>'+snippet],{type:'text/html'}),'highlighted-code.html')));
  },true));
}
