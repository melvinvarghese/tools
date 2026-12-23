import {h,controls,result,file,button,note,check,loadLib,download,table} from './kit.js';
import {baseName} from './site.js';

let source,revision=0;
controls.append(file('source','Choose an unlocked PDF','.pdf,application/pdf',input=>{
  source=null;revision++;result.replaceChildren();
  check(input.size<=100*1024**2,'Choose a PDF up to 100 MiB.');
  source=input;
}),note('Visible URLs stay on the page. Some PDF viewers may recognise them and open them as links.'));
controls.append(button('Remove clickable links',async()=>{
  check(source,'Choose a PDF first.');
  const input=source,token=++revision;
  result.replaceChildren(note('Reading PDF annotations…'));
  try{
    const {PDFDocument,PDFArray,PDFDict,PDFName}=await loadLib('pdf-lib');
    const doc=await PDFDocument.load(await input.arrayBuffer(),{updateMetadata:false});
    if(token!==revision)return;
    const annotsName=PDFName.of('Annots'),subtype=PDFName.of('Subtype'),rows=[];
    let total=0;
    for(const [i,page] of doc.getPages().entries()){
      const annotations=page.node.lookupMaybe(annotsName,PDFArray);
      if(!annotations)continue;
      const keep=[];
      for(const ref of annotations.asArray()){
        const annotation=doc.context.lookup(ref);
        if(annotation instanceof PDFDict&&doc.context.lookup(annotation.get(subtype))?.toString()==='/Link')continue;
        keep.push(ref);
      }
      const removed=annotations.size()-keep.length;
      if(!removed)continue;
      total+=removed;rows.push([i+1,removed]);
      // Make a new array on this page in case another page points at the same one.
      if(keep.length)page.node.set(annotsName,doc.context.obj(keep));
      else page.node.delete(annotsName);
    }
    if(!total){result.replaceChildren(note('No clickable link annotations were found. The PDF does not need to be rewritten.'));return;}
    const bytes=await doc.save({updateFieldAppearances:false});
    if(token!==revision)return;
    const summary=total+' '+(total===1?'link':'links')+' removed from '+rows.length+' '+(rows.length===1?'page.':'pages.');
    result.replaceChildren(h('p',{role:'status'},summary),table(['Page','Links removed'],rows),
      button('Download PDF without clickable links',()=>download(new Blob([bytes],{type:'application/pdf'}),baseName(input.name)+'-without-links.pdf'),true));
  }catch(error){
    if(token!==revision)return;
    result.replaceChildren();
    if(/encrypted|password/i.test(error.message))throw Error('Choose an unlocked PDF. This file is password-protected or encrypted.');
    throw error;
  }
},true));

