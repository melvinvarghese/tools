import { $, $$ } from '../../assets/js/site.js';
import { action, number, value, check, problem, imageFile, canvas, fit, saveImage } from '../../assets/js/workspace.js';

const images = {};
for(const id of ['photo','sign']) {
  const picker=$('#'+id);
  picker.onchange=async()=>{
    const f=picker.files[0];
    if(!f) return;
    delete images[id]; render();
    try {
      const img=await imageFile(f);
      if(picker.files[0]===f) { images[id]=img; render(); }
    } catch(e) { problem(e); }
  };
}
function render(){
  const w=number('w'), height=number('height'), sh=Math.round(height*number('portion')/100);
  $('#jpg').disabled=$('#png').disabled=$('#preview').hidden=true; problem();
  if(!images.photo || !images.sign) { $('#status').textContent='Choose both images'; return; }
  try {
    check($$('.fields input').every(el=>el.validity.valid),'Use whole pixel dimensions within the field limits and 10–60% for the signature.');
    const c=canvas(w,height), ctx=c.getContext('2d');
    fit(ctx,images.photo,0,0,w,height-sh,value('fit')==='fill');
    fit(ctx,images.sign,0,height-sh,w,sh);
    c.style.maxHeight='430px'; c.style.objectFit='contain';
    $('#preview').replaceChildren(c);
    $('#status').textContent=w+' × '+height+' pixels';
    $('#jpg').disabled=$('#png').disabled=$('#preview').hidden=false;
  } catch(e){problem(e);}
}
$('.fields').oninput=render;
for(const type of ['png','jpg']) action('#'+type,()=>saveImage($('#preview canvas'),'photo-signature',type==='jpg'));
