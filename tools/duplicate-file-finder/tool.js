import { $, h, dropZone, download, fmtBytes } from '../../assets/js/site.js';
import { problem, check } from '../../assets/js/workspace.js';

const name = f => f.webkitRelativePath || f.name;
let run = 0, groups = [];
async function equal(a,b) {
  for(let i=0;i<a.size;i+=65536) {
    const [x,y] = await Promise.all([a,b].map(async f=>new Uint8Array(await f.slice(i,i+65536).arrayBuffer())));
    if (!x.every((v,j)=>y[j]===v)) return false;
  }
  return true;
}
async function scan(files) {
  const token = ++run, sizes = new Map(), matches = new Map();
  groups = []; problem(); $('#matches').replaceChildren(); $('#save').disabled = true;
  $('#summary').textContent='Select at least two files to compare.';
  if(files.length<2) return;
  try {
    check(crypto.subtle,'Use HTTPS or localhost to compare files.');
    for (const f of files) {
      if(!sizes.has(f.size)) sizes.set(f.size,[]);
      sizes.get(f.size).push(f);
    }
    let checked=0, skipped=0;
    for(const [size,list] of sizes) {
      if(list.length<2) continue;
      if(size>128*1024**2) { skipped+=list.length; continue; }
      for(const file of list) {
        if(token!==run) return;
        $('#summary').textContent='Comparing file '+(++checked)+'…';
        const hash = new Uint8Array(await crypto.subtle.digest('SHA-256',await file.arrayBuffer())).join('-');
        if(!matches.has(hash)) matches.set(hash,[]);
        const group=matches.get(hash);
        if(!group.length || await equal(group[0],file)) group.push(file);
      }
    }
    if(token!==run) return;
    groups = [...matches.values()].filter(g=>g.length>1);
    const extra=groups.reduce((s,g)=>s+(g.length-1)*g[0].size,0);
    $('#summary').textContent = groups.length+' matching groups · '+fmtBytes(extra)+' in extra copies · '+(files.length-skipped)+' files checked'+(skipped?' · '+skipped+' too large, skipped':'');
    groups.forEach((g,i)=>$('#matches').append(h('div',{},h('strong',{},'Group '+(i+1)+' · '+g.length+' × '+fmtBytes(g[0].size)),...g.map(f=>h('div',{class:'small'},name(f))))));
    $('#save').disabled=!groups.length;
  } catch(e) { if(token===run){problem(e);$('#summary').textContent='Comparison stopped.';} }
}
dropZone($('#drop'),{multiple:true,label:'Choose files to compare',onFiles:scan});
$('#folder').onclick=()=>$('#tree').click();
$('#tree').onchange=e=>{ scan([...e.target.files]); e.target.value=''; };
$('#clear').onclick=()=>scan([]);
$('#save').onclick=()=>{
  const lines=groups.flatMap((g,i)=>g.map(f=>{
    const path=name(f).replace(/^\s*[=+@-]/,"'$&").replaceAll('"','""');
    return (i+1)+',"'+path+'",'+f.size;
  }));
  download(new Blob([['Group,Path,Bytes',...lines].join('\r\n')],{type:'text/csv'}),'duplicates.csv');
};
