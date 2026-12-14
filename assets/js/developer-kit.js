import {$,controls,result,tool,field,fields,select,area,toggle,live,button,bar,table,note,val,check,loadLib,download,metrics} from './kit.js';
import {output} from './easy-output.js';
const show=(s,...args)=>result.append(output(s,...args));
const example='https://example.org/shop?q=blue+sky&utm_source=mail&q=green#items';
const query=s=>new URLSearchParams(s.split('#')[0].replace(/^[^?]*\?/,''));
const raw=()=>$('#src').value;
if(tool.endsWith('reference')){
  const git=tool.startsWith('git');
  const rows=(git?
    'git init|Create a repository;git clone <url>|Copy a repository;git status|Show current changes;git diff|Review unstaged edits;git diff --staged|Review staged edits;git add <file>|Stage a file;git commit -m "message"|Record staged changes;git log --oneline|Browse history;git show HEAD|Show latest commit;git branch|List branches;git switch <name>|Switch branches;git fetch origin|Refresh remote references;git pull --ff-only|Update by fast-forward only;git push origin <branch>|Publish commits;git remote -v|List remotes;git stash list|List saved changes;git tag|List tags;git blame <file>|Show line history':
    '100 Continue;101 Switching Protocols;103 Early Hints;200 OK;201 Created;202 Accepted;203 Non-Authoritative Information;204 No Content;205 Reset Content;206 Partial Content;207 Multi-Status;208 Already Reported;226 IM Used;300 Multiple Choices;301 Moved Permanently;302 Found;303 See Other;304 Not Modified;307 Temporary Redirect;308 Permanent Redirect;400 Bad Request;401 Unauthorized;402 Payment Required;403 Forbidden;404 Not Found;405 Method Not Allowed;406 Not Acceptable;407 Proxy Authentication Required;408 Request Timeout;409 Conflict;410 Gone;411 Length Required;412 Precondition Failed;413 Content Too Large;414 URI Too Long;415 Unsupported Media Type;416 Range Not Satisfiable;417 Expectation Failed;421 Misdirected Request;422 Unprocessable Content;423 Locked;424 Failed Dependency;425 Too Early;426 Upgrade Required;428 Precondition Required;429 Too Many Requests;431 Request Header Fields Too Large;451 Unavailable For Legal Reasons;500 Internal Server Error;501 Not Implemented;502 Bad Gateway;503 Service Unavailable;504 Gateway Timeout;505 HTTP Version Not Supported;506 Variant Also Negotiates;507 Insufficient Storage;508 Loop Detected;510 Not Extended;511 Network Authentication Required'
  ).split(';').map(s=>git?s.split('|'):[s.slice(0,3),s.slice(4)]);
  controls.append(field('src','Search'));
  live(()=>{const matches=rows.filter(r=>r.join(' ').toLowerCase().includes(val('src').toLowerCase()));result.append(matches.length?table(git?['Command','Task']:['Code','Meaning'],matches):note('No matches.'));});
}else if(tool.startsWith('url-')||tool.startsWith('query-')){
  const build=tool.endsWith('builder'),clean=tool.endsWith('remover');
  controls.append(area('src',build?'Pairs, one per line':'Address or query',build?'q=blue sky\nq=green':example));
  live(()=>{
    if(build){
      const params=new URLSearchParams();
      for(const line of raw().split('\n').filter(s=>s.trim())){
        const i=line.indexOf('=');check(i>0&&line.slice(0,i).trim(),'Use key=value on each line.');
        params.append(line.slice(0,i).trim(),line.slice(i+1));
      }
      return show(params.size?'?'+params:'');
    }
    if(tool.startsWith('url-')){
      const u=new URL(val('src'));check(/^https?:$/.test(u.protocol),'Enter an HTTP or HTTPS URL.');
      if(clean){
        const kept=u.search.slice(1).split('&').filter(pair=>! /^(utm_.*|gclid|fbclid|msclkid|dclid|gbraid|wbraid|mc_cid|mc_eid|ttclid|twclid|igshid)$/i.test(new URLSearchParams(pair).keys().next().value));
        u.search=kept.join('&');return show(u.href);
      }
      result.append(table(['Part','Value'],[['Protocol',u.protocol],['Hostname',u.hostname],['Port',u.port||'Default'],['Path',u.pathname],['Fragment',u.hash]]));
    }
    const rows=[...query(val('src'))];result.append(rows.length?table(['Parameter','Value'],rows):note('No query parameters.'));
  });
}else if(tool.startsWith('gitignore')){
  const rules={Node:'node_modules/\ndist/\ncoverage/\n*.log',Python:'__pycache__/\n*.py[cod]\n.venv/\n.pytest_cache/',Java:'*.class\ntarget/\n.gradle/\nbuild/',macOS:'.DS_Store',Windows:'Thumbs.db\nDesktop.ini',Editors:'.idea/\n.vscode/',Environment:'.env\n.env.*\n!.env.example'};
  controls.append(fields(...Object.keys(rules).map(k=>toggle(k,k,['Node','Environment'].includes(k)))),area('src','Extra patterns'));
  live(()=>{
    const text=Object.keys(rules).filter(k=>$('#'+k).checked).map(k=>'# '+k+'\n'+rules[k]).concat(val('src')).join('\n\n').trim()+'\n';
    result.append(output(text,'.gitignore'),note('Save the file in your project root.'));
  });
}else if(tool.startsWith('conventional')){
  controls.append(fields(select('type','Type',['feat','fix','docs','style','refactor','perf','test','build','ci','chore','revert']),field('scope','Scope','ui',{pattern:'[a-zA-Z0-9_./\\-]+'})),field('src','Summary','add preview',{required:true}),toggle('breaking','Breaking change'),area('body','Body'));
  live(()=>show(val('type')+(val('scope')?'('+val('scope')+')':'')+($('#breaking').checked?'!':'')+': '+val('src')+(val('body')?'\n\n'+val('body'):'')));
}else if(tool.startsWith('semantic')){
  controls.append(field('src','Stable version','1.2.3',{maxlength:60}));
  live(()=>{
    check(/^v?(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/.test(val('src')),'Use a stable version like 1.2.3.');
    const [a,b,c]=val('src').replace(/^v/,'').split('.').map(BigInt);
    result.append(metrics([['Major',(a+1n)+'.0.0'],['Minor',[a,b+1n,0].join('.')],['Patch',[a,b,c+1n].join('.')]]));
  });
}else{
  const css=tool.startsWith('css');
  controls.append(area('src',css?'CSS':'HTML',css?'p { color: red; }':'<main>\n  <!-- sample -->\n  <p>Hello</p>\n</main>',9),bar(button('Minify',async()=>{
    result.replaceChildren();
    const s=raw();check(s.trim(),'Enter source code.');
    const min=css?(await loadLib('csso')).minify(s,{restructure:false}).css:
      s.replace(/<(script|style|textarea|pre|title|code)\b(?:[^>"']|"[^"]*"|'[^']*')*>[\s\S]*?<\/\1\s*>|<!--[\s\S]*?-->|<(?:[^>"']|"[^"]*"|'[^']*')*>|[ \t\n\r\f]+/gi,m=>m.startsWith('<!--')&&!/^<!--(?:\[|!|#)/.test(m)?'':m.startsWith('<')?m:' ').trim();
    if(s!==raw())return;
    const bytes=t=>new Blob([t]).size;
    result.append(metrics([['Original bytes',bytes(s)],['Minified bytes',bytes(min)]]));
    show(min,css?'style.min.css':'page.min.html');
  },true)));
  controls.oninput=()=>result.replaceChildren();
}
