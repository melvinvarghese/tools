import {$,tool,controls,result,field,fields,number,area,select,note,button,bar,live,val,num,table,check,loadLib,validate} from './kit.js';
import {output} from './easy-output.js';
const source=()=>$('#src').value;
if(tool.startsWith('ascii')){
  const names='NUL SOH STX ETX EOT ENQ ACK BEL BS HT LF VT FF CR SO SI DLE DC1 DC2 DC3 DC4 NAK SYN ETB CAN EM SUB ESC FS GS RS US SPACE'.split(' ');
  const rows=Array.from({length:128},(_,i)=>[names[i]||(i===127?'DEL':String.fromCharCode(i)),i,i.toString(16).toUpperCase().padStart(2,'0'),i.toString(2).padStart(8,'0')]);
  controls.append(field('src','Search character or code'));
  live(()=>result.append(table(['Character','Decimal','Hex','Binary'],rows.filter(r=>r.join(' ').toLowerCase().includes(val('src').toLowerCase())))));
}else if(tool.startsWith('yaml')){
  controls.append(area('src','YAML','items: [one, two]',8),select('indent','Spaces',['2','4']),bar(button('Format YAML',async()=>{
    result.replaceChildren();
    const yaml=await loadLib('js-yaml');
    check(source().trim()&&source().length<=200000,'Enter up to 200,000 characters.');
    const doc=yaml.load(source(),{schema:yaml.JSON_SCHEMA});
    result.append(output(yaml.dump(doc,{indent:num('indent'),lineWidth:-1}),'formatted.yaml'));
  },true)));
  controls.oninput=()=>result.replaceChildren();
}else if(tool.startsWith('regex')){
  controls.append(fields(field('pattern','Pattern','[0-9]+',{required:true}),field('flags','Flags (global included)','i'),number('group','Capture group (0 for full match)',0,0,100,1)),area('src','Text','Order 123 and order 456'),bar(button('Extract matches',async()=>{
    result.replaceChildren();validate();
    const work=new Worker(new URL('./matches-worker.js',import.meta.url));
    let timer;
    try{
      const matches=await new Promise((resolve,reject)=>{
        timer=setTimeout(()=>reject(Error('Matching timed out. Simplify the pattern.')),2000);
        work.onerror=()=>reject(Error('Unable to run the expression.'));
        work.onmessage=({data})=>data.error?reject(Error(data.error)):resolve(data.matches);
        work.postMessage([val('pattern'),val('flags'),num('group'),source()]);
      });
      result.append(note(matches.length+' matches'),output(matches.join('\n')));
    }finally{clearTimeout(timer);work.terminate();}
  },true)));
  controls.oninput=()=>result.replaceChildren();
}else if(tool.startsWith('unicode')){
  controls.append(area('src','Characters','Aé🌏'));
  const encoder=new TextEncoder(),hex=(n,size=2)=>n.toString(16).toUpperCase().padStart(size,'0');
  live(()=>{
    const chars=Array.from(source());
    result.append(note(chars.length+' code points. Showing up to 500.'),table(['Character','Code point','UTF-8 (hex)'],chars.slice(0,500).map(c=>[JSON.stringify(c).slice(1,-1),'U+'+hex(c.codePointAt(0),4),[...encoder.encode(c)].map(n=>hex(n)).join(' ')])));
  });
}else if(tool.startsWith('sql')){
  controls.append(area('src','One value per line',"Alice\nO'Brien"),select('mode','Values',['Text','Numbers']),note('For standard SQL literals. Use parameterized queries for application data.'));
  live(()=>{
    const list=source().split('\n').map(s=>s.trim()).filter(Boolean);
    check(list.length,'Enter at least one value.');
    const sql=list.map(s=>{
      if(val('mode')==='Text')return "'"+s.replaceAll("'","''")+"'";
      check(/^[+-]?\d+(?:\.\d+)?$/.test(s),'Use only decimal numbers.');return s;
    });
    result.append(output('IN ('+sql.join(', ')+')','values.sql'));
  });
}else{
  controls.append(area('src','Text','one two\tthree\nfour'),note('· space   → tab   ↵ new line   ⍽ nonbreaking space'));
  live(()=>result.append(output(source().replaceAll(' ','·').replaceAll('\t','→').replaceAll('\n','↵\n').replaceAll('\u00a0','⍽'))));
}
