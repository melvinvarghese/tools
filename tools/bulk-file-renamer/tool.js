import { $, dropZone, downloadZip, fmtBytes } from '../../assets/js/site.js';
import { action, value, number, check, problem, row } from '../../assets/js/workspace.js';

let files = [], entries = [];
dropZone($('#drop'),{multiple:true,label:'Choose files to rename',onFiles(list){ files=list; render(); }});
function render() {
  const mode = value('mode');
  $('#number').hidden = mode !== 'number';
  $('#replace').hidden = mode !== 'replace';
  $('#save').disabled = true;
  $('#preview').hidden = !files.length;
  $('tbody').replaceChildren(); problem();
  if (!files.length) return;
  const size = files.reduce((sum,f)=>sum+f.size,0);
  $('#count').textContent = files.length+' files · '+fmtBytes(size);
  try {
    check(files.length<=5000 && size<=512*1024**2,'Split the selection into batches of up to 5,000 files and 512 MB.');
    if (mode==='number') check($('#start').validity.valid && $('#digits').validity.valid,'Check the starting number and number of digits.');
    if (mode==='replace') check($('#find').value,'Enter text to find.');
    const sorted = [...files], used = new Set();
    if (value('order')==='name') sorted.sort((a,b)=>a.name.localeCompare(b.name,undefined,{numeric:true}));
    let invalid = false;
    entries = sorted.map((blob,i)=>{
      const dot = blob.name.lastIndexOf('.'), ext = dot>0 ? blob.name.slice(dot) : '';
      let stem = blob.name.slice(0,blob.name.length-ext.length);
      if (mode==='number') stem = $('#base').value+String(number('start')+i).padStart(number('digits'),'0');
      if (mode==='replace') stem = stem.replaceAll($('#find').value,()=>$('#with').value);
      const name = $('#prefix').value+stem+$('#suffix').value+ext;
      const key = name.normalize().toLowerCase(), tr = row([blob.name,name]);
      if (!name || /[\\/:*?"<>|\x00-\x1F]|[. ]$/.test(name) || /^(con|prn|aux|nul|com\d|lpt\d)(\.|$)/i.test(name) || used.has(key) || new TextEncoder().encode(name).length>255) {
        invalid = true; tr.lastChild.className='msg bad'; tr.lastChild.append(' (invalid or repeated)');
      }
      used.add(key); $('tbody').append(tr);
      return {name,blob};
    });
    check(!invalid,'Correct the marked names before downloading.');
    $('#save').disabled = false;
  } catch(e) { problem(e); }
}
$('#workspace').oninput = render;
action('#save',()=>downloadZip(entries,'renamed-files.zip'));
