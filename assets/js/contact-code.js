import {controls,result,h,fields,field,bar,button,check,validate,loadLib,val,download,note} from './kit.js';
const contact=[['name','Full name','text'],['phone','Phone','tel'],['email','Email','email'],['org','Organisation','text'],['url','Website','url']];
controls.append(fields(...contact.map(([id,label,type])=>field(id,label,'',{type,maxlength:100,required:id==='name'}))),bar(button('Generate QR',make,true)));
let rev=0;
controls.oninput=()=>{rev++;result.replaceChildren();};
async function make(){
  validate();
  const mine=++rev;
  const escape=id=>val(id).replace(/[\\;,]/g,'\\$&');
  check(val('name'),'Enter a name.');
  const lines=['BEGIN:VCARD','VERSION:3.0','N:'+escape('name')+';;;;','FN:'+escape('name')];
  for(const [id,key] of Object.entries({phone:'TEL',email:'EMAIL',org:'ORG',url:'URL'}))if(val(id))lines.push(key+':'+escape(id));
  const data=lines.concat('END:VCARD','').join('\r\n');
  const qr=await loadLib('qrcode');
  const c=h('canvas');
  await (qr.default||qr).toCanvas(c,data,{width:1024,margin:4});
  if(mine!==rev)return;
  const img=h('img',{src:c.toDataURL(),alt:'Contact QR code',style:'width:260px;max-width:100%;height:auto;margin:auto;display:block'});
  result.replaceChildren(img,note('Scan to verify the contact before sharing.'),bar(
    button('Download PNG',()=>c.toBlob(b=>download(b,'contact.png')),true),
    button('Download VCF',()=>download(new Blob([data],{type:'text/vcard'}),'contact.vcf'))));
}
