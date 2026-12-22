
import { $, controls, result, tool, field, fields, h, number, select, area, file, button, bar, note, validate, check, val, num, download } from './kit.js';
import { downloadZip } from './site.js';
import { show } from './utility-output.js';

if(tool==='file-splitter-joiner'){
  let files=[];
  const picker=file('files','Choose a file or its parts','',list=>{files=list;renderList();},true);
  const order=h('ol',{class:'stack'});
  function renderList(){
    order.replaceChildren();
    result.replaceChildren();
    files.forEach((f,i)=>{
      const move=delta=>{
        [files[i],files[i+delta]]=[files[i+delta],files[i]];
        renderList();
      };
      const up=button('Up',()=>move(-1)),down=button('Down',()=>move(1));
      up.disabled=i===0;down.disabled=i===files.length-1;
      up.setAttribute('aria-label','Move '+f.name+' up');
      down.setAttribute('aria-label','Move '+f.name+' down');
      order.append(h('li',{},note(f.name+' · '+f.size.toLocaleString()+' bytes'),bar(up,down)));
    });
  }
  controls.append(picker,order,fields(number('size','Part size',5,.001,2000),select('unit','Size unit',[['1048576','MiB'],['1024','KiB'],['1','bytes']]),field('name','Joined filename','joined.bin',{required:true,maxlength:180})),
    note('Use one input for splitting. For joining, order the pieces exactly as they should appear in the result.'));
  controls.append(bar(
    button('Split into ZIP',async()=>{
      validate();check(files.length===1,'Choose exactly one file for splitting.');
      const original=files[0], bytes=Math.floor(num('size')*num('unit'));
      check(bytes>=1,'Choose a part size of at least one byte.');
      const count=Math.max(1,Math.ceil(original.size/bytes));
      check(count<=500 && original.size<=200*1048576,'Use at most 500 parts and an input up to 200 MiB when exporting ZIP.');
      const clean=original.name.replace(/[<>:"/\\|?*\u0000-\u001f]/g,'_').slice(0,150);
      const entries=Array.from({length:count},(_,i)=>({
        name:clean+'.part'+String(i+1).padStart(3,'0')+'-of-'+String(count).padStart(3,'0'),
        blob:original.slice(i*bytes,(i+1)*bytes,{type:'application/octet-stream'})
      }));
      await downloadZip(entries,'file-parts.zip');
      if(files.length===1&&files[0]===original)result.replaceChildren(note(count+' parts prepared.'));
    },true),
    button('Sort part names',()=>{files.sort((a,b)=>a.name.localeCompare(b.name,undefined,{numeric:true}));renderList();}),
    button('Join files',()=>{
      validate();check(files.length>=1,'Choose your file parts first.');
      const metadata=files.map(f=>f.name.match(/^(.*?)\.part(\d+)-of-(\d+)$/));
      if(metadata.some(Boolean)){
        const first=metadata[0];
        check(first&&metadata.every((part,i)=>part&&part[1]===first[1]&&Number(part[2])===i+1&&Number(part[3])===files.length),'Select every part of one file and sort the parts by name.');
      }
      const name=val('name').replace(/[<>:"/\\|?*\u0000-\u001f]/g,'_');
      check(name&&name!=='.'&&name!=='..','Enter a filename.');
      const output=new Blob(files,{type:'application/octet-stream'});
      download(output,name);result.replaceChildren(note(output.size.toLocaleString()+' bytes joined.'));
    })
  ));
}
if(tool==='random-test-file-generator'){
  controls.append(fields(number('size','File size',1,0,100000000,1),select('unit','Unit',[['1024','KiB'],['1048576','MiB'],['1','bytes']]),select('mode','Contents',['Random bytes','Zero bytes'])));
  controls.append(button('Download test file',()=>{
    validate();
    const length=num('size')*num('unit');
    check(length<=50*1048576,'Use 50 MiB or less.');
    const bytes=new Uint8Array(length);
    if(val('mode')==='Random bytes')for(let i=0;i<length;i+=65536)crypto.getRandomValues(bytes.subarray(i,i+65536));
    download(new Blob([bytes],{type:'application/octet-stream'}),'test-'+length+'-bytes.bin');
    result.replaceChildren(note(length.toLocaleString()+' bytes written.'));
  },true));
}
if(tool==='file-base64-converter'){
  let source;
  controls.append(file('source','File to encode','',f=>{source=f;result.replaceChildren(note(f.name));}),
    area('encoded','Base64 to decode','',6),field('outname','Decoded filename','decoded.bin',{required:true,maxlength:180}));
  controls.append(bar(button('Encode file',async()=>{
    check(source&&source.size<=5*1048576,'Choose a file up to 5 MiB.');
    const before=source, bytes=new Uint8Array(await before.arrayBuffer()),parts=[];
    for(let i=0;i<bytes.length;i+=12288)parts.push(btoa(String.fromCharCode(...bytes.subarray(i,i+12288))));
    if(source!==before)return;
    const value=parts.join('');
    $('#encoded').value=value;
    result.replaceChildren(note(value.length.toLocaleString()+' Base64 characters generated.'),
      button('Download Base64 TXT',()=>download(new Blob([value],{type:'text/plain'}),'encoded.txt')));
  },true),button('Decode and download',()=>{
    validate();
    const raw=val('encoded').replace(/^data:[^,]*;base64,/i,'').replace(/\s/g,'');
    check(raw.length<=7000000&&/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(raw),'Paste standard padded Base64 up to 7 million characters.');
    const decoded=atob(raw);
    check(btoa(decoded)===raw,'Check the final Base64 padding bits.');
    const bytes=Uint8Array.from(decoded,c=>c.charCodeAt(0));
    const name=val('outname').replace(/[<>:"/\\|?*\u0000-\u001f]/g,'_');
    check(name&&name!=='.'&&name!=='..','Enter a filename.');
    download(new Blob([bytes],{type:'application/octet-stream'}),name);
    result.replaceChildren(note(bytes.length.toLocaleString()+' bytes decoded.'));
  })));
}
