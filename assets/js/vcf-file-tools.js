import {$,h,controls,result,tool,file,number,button,bar,note,check,validate,download,loadLib,problem} from './kit.js';

const merging=tool==='merge-vcf', MIME='text/vcard;charset=utf-8';
let source=[],revision=0;
controls.append(file('source',merging?'Choose VCF files':'Choose a VCF file','.vcf,.vcard,text/vcard,text/x-vcard',files=>{
  source=merging?files:[files];revision++;result.replaceChildren();
},merging));
if(!merging)controls.append(number('batch','Contacts per file',1,1,10000,1));

function parseCards(text,name){
  const cards=[];
  let card;
  for(const line of text.split(/\r\n|\r|\n/)){
    if(/^BEGIN:VCARD\s*$/i.test(line)){
      check(!card,name+' contains nested vCard records.');
      card=[line];
    }else if(/^END:VCARD\s*$/i.test(line)){
      check(card,name+' has an END:VCARD without a matching BEGIN:VCARD.');
      card.push(line);cards.push(card.join('\r\n'));card=undefined;
    }else if(card)card.push(line);
    else check(!line.trim(),name+' contains text outside a vCard record.');
  }
  check(!card,name+' ends before the final END:VCARD line.');
  check(cards.length,name+' contains no vCard records.');
  return cards;
}
function fieldsFor(card){
  let name='',structured='';
  const phones=[],emails=[];
  for(const line of card.replace(/\r\n[ \t]/g,'').split('\r\n')){
    const match=line.match(/^(?:[\w-]+\.)?(FN|N|TEL|EMAIL)(?:;[^:]*)?:(.*)$/i);
    if(!match)continue;
    const key=match[1].toUpperCase(), value=match[2].trim();
    if(key==='FN'&&!name)name=value;
    if(key==='N'&&!structured)structured=value.replace(/;+/g,' ').trim();
    if(key==='TEL'&&value)phones.push(value.replace(/^tel:/i,''));
    if(key==='EMAIL'&&value)emails.push(value.replace(/^mailto:/i,''));
  }
  return {name:(name||structured||'Unnamed contact').replace(/\\([,;\\])/g,'$1'),phones,emails};
}
function duplicateKeys({card,phones,emails}){
  const numbers=phones.map(value=>{
    // Local and international numbers are kept separate. Keep extension text in the comparison.
    const [number,...params]=value.split(';'), normalized=number.replace(/[().\s-]/g,'');
    return /^\+?\d{7,}$/.test(normalized)?'tel:'+normalized+params.map(p=>';'+p.toLowerCase()).join(''):'';
  });
  return new Set(['card:'+card,...numbers.filter(Boolean),...emails.map(s=>'email:'+s.toLowerCase())]);
}
function serialize(cards){
  return new Blob([cards.join('\r\n')+'\r\n'],{type:MIME});
}
async function zipParts(cards,perFile,token){
  const {default:JSZip}=await loadLib('jszip');
  if(token!==revision)return;
  const zip=new JSZip(), parts=Math.ceil(cards.length/perFile), digits=Math.max(3,String(parts).length);
  for(let i=0;i<parts;i++){
    const name='contacts-'+String(i+1).padStart(digits,'0')+'.vcf';
    zip.file(name,cards.slice(i*perFile,(i+1)*perFile).join('\r\n')+'\r\n');
  }
  const data=await zip.generateAsync({type:'blob',compression:'DEFLATE'});
  if(token===revision)download(data,'split-contacts.zip');
}
function mergedPreview(contacts){
  const counts=new Map(), exactSeen=new Set(), exactLater=new Set();
  for(const [i,item] of contacts.entries()){
    item.keys=duplicateKeys(item);
    for(const key of item.keys)counts.set(key,(counts.get(key)||0)+1);
    if(exactSeen.has(item.card))exactLater.add(i);
    else exactSeen.add(item.card);
  }
  const candidates=contacts.map((contact,i)=>({contact,i})).filter(({contact})=>
    [...contact.keys].some(key=>counts.get(key)>1));
  const omitted=new Set(), heading=h('p',{role:'status'}), table=h('div',{class:'stack'}), pageInfo=h('span');
  const pageSize=20, pages=Math.ceil(candidates.length/pageSize);
  let page=0;
  const prev=button('Previous contacts',()=>{page--;paint();}), next=button('Next contacts',()=>{page++;paint();});
  function count(){heading.textContent=(contacts.length-omitted.size)+' of '+contacts.length+' contacts selected · '+candidates.length+' possible duplicates.';}
  const save=button('Download merged VCF',()=>{
    check(omitted.size<contacts.length,'Keep at least one contact.');
    download(serialize(contacts.filter((_,i)=>!omitted.has(i)).map(c=>c.card)),'merged-contacts.vcf');
  },true);
  function paint(){
    count();
    pageInfo.textContent='Page '+(page+1)+' of '+pages;
    prev.disabled=page===0;next.disabled=page+1>=pages;
    table.replaceChildren(...candidates.slice(page*pageSize,(page+1)*pageSize).map(({contact,i})=>{
      const box=h('input',{type:'checkbox',checked:!omitted.has(i)});
      box.onchange=()=>{if(box.checked)omitted.delete(i);else omitted.add(i);count();};
      const details=[...contact.phones,...contact.emails].join(' · ');
      return h('div',{class:'panel stack'},h('label',{class:'check'},box,'Keep '+contact.name+' · '+contact.file+' · contact '+contact.index),
        note(details||'No phone number or email shown.'),h('details',{},h('summary',{},'Review all original fields'),
          h('pre',{class:'vcf-card-fields'},contact.card)));
    }));
  }
  if(candidates.length){
    const exact=button('Exclude later exact copies',()=>{for(const i of exactLater)omitted.add(i);paint();});
    exact.disabled=exactLater.size===0;
    result.replaceChildren(heading,note('Review matches by identical record, phone, or email. Every contact is kept until you exclude it.'),
      bar(save,exact),...(pages>1?[bar(prev,pageInfo,next)]:[]),table);
    paint();
  }else{count();result.replaceChildren(heading,save);}
}
controls.oninput=()=>{revision++;result.replaceChildren();problem();};
controls.append(button(merging?'Review contacts':'Preview split',async()=>{
  validate();
  const inputs=[...source], group=merging?0:Number($('#batch').value), token=++revision;
  check(inputs.length,'Choose '+(merging?'one or more VCF files.':'a VCF file.'));
  check(inputs.reduce((sum,f)=>sum+f.size,0)<=20*1024**2,'Choose up to 20 MiB of VCF files in total.');
  result.replaceChildren(note('Reading contacts…'));
  try{
    const contacts=[];
    for(const input of inputs){
      const data=await input.arrayBuffer();
      if(token!==revision)return;
      let text;
      try{text=new TextDecoder('utf-8',{fatal:true}).decode(data);}
      catch{throw Error(input.name+' is not UTF-8. Re-export it as UTF-8 before importing.');}
      const cards=parseCards(text,input.name);
      for(const [i,card] of cards.entries()){
        contacts.push(merging?{card,file:input.name,index:i+1,...fieldsFor(card)}:card);
      }
      check(contacts.length<=10000,'Choose up to 10,000 contacts per batch.');
    }
    if(merging){mergedPreview(contacts);return;}
    const parts=Math.ceil(contacts.length/group);
    result.replaceChildren(note(contacts.length+' '+(contacts.length===1?'contact':'contacts')+' → '+parts+' VCF '+(parts===1?'file':'files')+
      ' · up to '+group+' per file. Contact order and fields are preserved.'),
      parts===1?button('Download VCF',()=>download(serialize(contacts),'contacts-001.vcf'),true):
      button('Download VCF ZIP',()=>zipParts(contacts,group,token),true));
  }catch(error){
    if(token===revision){result.replaceChildren();throw error;}
  }
},true));

