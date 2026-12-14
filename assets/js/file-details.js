import { $,controls,result,tool,fields,field,bar,button,note,metrics,table,check,problem,loadLib,download,csv,val } from './kit.js';
import { fmtBytes } from './site.js';

if(tool==='mime-type-lookup'){
  const registry={
    'txt log':'text/plain','html htm':'text/html',css:'text/css',csv:'text/csv',tsv:'text/tab-separated-values',md:'text/markdown',
    'js mjs':'text/javascript',json:'application/json',xml:'application/xml',pdf:'application/pdf',zip:'application/zip',gz:'application/gzip',
    '7z':'application/x-7z-compressed',tar:'application/x-tar',rar:'application/vnd.rar',wasm:'application/wasm',rtf:'application/rtf',
    'jpg jpeg':'image/jpeg',png:'image/png',gif:'image/gif',webp:'image/webp',avif:'image/avif',svg:'image/svg+xml',ico:'image/vnd.microsoft.icon',
    heic:'image/heic','tif tiff':'image/tiff',bmp:'image/bmp',mp4:'video/mp4',webm:'video/webm',mov:'video/quicktime',mkv:'video/x-matroska',
    mp3:'audio/mpeg',wav:'audio/wav',m4a:'audio/mp4',ogg:'audio/ogg',flac:'audio/flac',aac:'audio/aac',woff:'font/woff',woff2:'font/woff2',ttf:'font/ttf',otf:'font/otf',
    doc:'application/msword',xls:'application/vnd.ms-excel',ppt:'application/vnd.ms-powerpoint',docx:'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    xlsx:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',pptx:'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    odt:'application/vnd.oasis.opendocument.text',ods:'application/vnd.oasis.opendocument.spreadsheet'
  };
  controls.append(field('query','Filename, extension or MIME type','',{placeholder:'photo.jpg'}));
  const show=()=>{
    const s=val('query').toLowerCase(),ext=s.split('.').at(-1);
    const rows=Object.entries(registry).filter(([key,v])=>!s||key.split(' ').includes(ext)||v.includes(s));
    result.replaceChildren(rows.length?table(['Extension','MIME type'],rows):note('No matching type in the local list.'));
  };
  $('#query').oninput=show;show();
}else{
  const inspect=tool==='file-inspector',excel=tool==='file-list-to-excel';
  controls.append(fields(field('files',inspect?'File':'Choose files','',{type:'file',multiple:!inspect}),...(!inspect?[field('folder','Or select a folder','',{type:'file',multiple:true,webkitdirectory:true})]:[])));
  let version=0;
  controls.onchange=async e=>{
    const list=[...e.target.files],mine=++version;result.replaceChildren();problem();
    try{
      check(list.length,'Select at least one file.');
      if(inspect){
        const f=list[0],bytes=new Uint8Array(await f.slice(0,64).arrayBuffer());
        if(mine!==version)return;
        result.append(table(['Property','Value'],[['Name',f.name],['Reported type',f.type||'Unknown'],['Bytes',f.size],['Modified',new Date(f.lastModified).toLocaleString()]]),
          note('First 64 bytes in hexadecimal'),bar([...bytes].map(v=>v.toString(16).padStart(2,'0')).join(' ')||'Empty file'));return;
      }
      list.sort((a,b)=>b.size-a.size);
      const total=list.reduce((s,f)=>s+f.size,0),head=['Name','Relative path','Bytes','Type','Modified (UTC)'];
      const data=list.map(f=>[f.name,f.webkitRelativePath||f.name,f.size,f.type,new Date(f.lastModified).toISOString()]);
      const preview=list.slice(0,200).map((f,i)=>[data[i][1],fmtBytes(f.size),total?(100*f.size/total).toFixed(2)+'%':'0%']);
      result.append(metrics([['Files',list.length],['Total',fmtBytes(total)],['Largest',fmtBytes(list[0].size)]]),
        table(['First 200 files','Size','Share'],preview),bar(button('Download CSV',()=>csv([head,...data]))));
      if(excel)result.append(button('Download XLSX',async()=>{
        const Excel=await loadLib('exceljs'),book=new Excel.Workbook(),sheet=book.addWorksheet('Files');
        sheet.addRows([head,...data]);[36,55,18,36,26].forEach((n,i)=>sheet.getColumn(i+1).width=n);
        sheet.views=[{state:'frozen',ySplit:1}];
        download(new Blob([await book.xlsx.writeBuffer()],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}),'files.xlsx');
      },true));
    }catch(err){problem(err);}
  };
}
