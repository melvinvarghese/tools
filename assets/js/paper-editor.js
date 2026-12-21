
import { $, h, tool, controls, result, field, fields, number, select, button, bar, validate, problem, note, loadLib, imageFile, download, copy, canvasToBlob } from './kit.js';
import { drawPaper } from './paper-design.js';
import { setDpi } from './site.js';

const grid = [['major','Bold grid'],['square','Plain square'],['accented','Accented rows'],['inverted','Inverted grid'],['cross','Cross grid'],['dots','Square dots'],['staggered','Isometric dots'],['hex-dots','Hex dots'],['lined-dots','Lined dots'],['detached','Detached squares'],['triangle','Triangle grid'],['hex','Hexagonal grid'],['diamond','Diamond grid'],['octagonal','Octagonal grid'],['brick','Brick layout'],['blocks','Tumbling blocks'],['polar','Polar grid'],['music-grid','Music grid']];
const patterns = ({
  'storyboard-paper-generator':[['storyboard','Storyboard']],
  'calligraphy-paper-generator':[['calligraphy','Calligraphy']],
  'cornell-notes-generator':[['cornell-ruled','Ruled notes'],['cornell-grid','Graph notes'],['cornell-dots','Dot notes']]
})[tool] || grid;
const selectField=(id,label,items)=>select(id,label,items);
const n=(id,label,value,min,max,step='any')=>number(id,label,value,min,max,step);
const group=(label,...items)=>h('fieldset',{class:'paper-fields'},h('legend',{},label),fields(...items));
controls.append(
  group('Layout',selectField('pattern','Pattern',patterns),n('spacing','Spacing (mm)',5,2,40),n('major','Bold every N lines',5,1,20,1),
    n('columns','Panel columns',2,1,4,1),n('rows','Panel rows',3,1,8,1),n('notes','Lines below each panel',2,0,5,1),
    selectField('ratio','Frame ratio',['16:9','4:3','9:16','1:1']),n('nib','Nib width (mm)',1.5,.2,10),n('units','X-height in nib widths',5,1,12),
    n('gap','Gap between guide sets (mm)',10,1,40),selectField('slant','Slant angle',[['0','None'],'45','52','55','60'])),
  group('Paper',selectField('size','Page size',['A4','Letter','A3','Tabloid','Custom']),selectField('orientation','Orientation',[['portrait','Portrait'],['landscape','Landscape']]),
    n('width','Custom width (mm)',210,60,440),n('height','Custom height (mm)',297,60,440),n('margin','Margins (mm)',10,0,120)),
  group('Appearance',n('weight','Line thickness (mm)',.18,.05,2),
    field('color','Line colour','#447499',{type:'color'}),field('background','Background colour','#ffffff',{type:'color'})));
const inputs=[...controls.querySelectorAll('input,select')], query=new URLSearchParams(location.search);
for(const input of inputs){
  if(!query.has(input.id))continue;
  const requested=query.get(input.id);
  if(input.type==='color'&&!/^#[0-9a-f]{6}$/i.test(requested))continue;
  if(input.tagName==='SELECT'&&![...input.options].some(o=>o.value===requested))continue;
  const initial=input.value;
  input.value=requested;
  if(!input.validity.valid||!input.value)input.value=initial;
}
const preview=h('img',{alt:'Full paper preview'}), detail=h('div',{class:'paper-detail','aria-label':'Magnified centre of paper',role:'img'});
const caption=note('');
result.append(h('div',{class:'paper-sheet'},preview),caption,h('details',{},h('summary',{},'Magnified centre'),detail));
let current,oldUrl;
function values(){return Object.fromEntries(inputs.map(el=>[el.id,el.type==='number'?el.valueAsNumber:el.value]));}
function render(){
  problem();
  const p=$('#pattern').value, storyboard=p==='storyboard', calligraphy=p==='calligraphy';
  const set=(ids,vis)=>ids.forEach(id=>$('#'+id).parentElement.hidden=!vis);
  set(['columns','rows','notes','ratio'],storyboard);
  set(['nib','units','gap','slant'],calligraphy);
  set(['spacing'],!storyboard);
  set(['major'],p==='major');
  set(['width','height'],$('#size').value==='Custom');
  try{
    validate();
    current=drawPaper(values());
    const url=URL.createObjectURL(new Blob([current.svg],{type:'image/svg+xml'}));
    preview.src=url;
    detail.style.backgroundImage='url("'+url+'")';
    if(oldUrl)URL.revokeObjectURL(oldUrl);
    oldUrl=url;
    caption.textContent=current.w+' × '+current.h+' mm';
    result.hidden=false;
  }catch(e){current=null;result.hidden=true;problem(e);}
}

async function raster(design){
  const dpi=300, width=Math.round(design.w*dpi/25.4),height=Math.round(design.h*dpi/25.4);
  const image=await imageFile(new Blob([design.svg],{type:'image/svg+xml'}));
  const canvas=h('canvas',{width,height});
  canvas.getContext('2d').drawImage(image,0,0,width,height);
  const blob=await canvasToBlob(canvas);
  if(!blob)throw Error('The image could not be exported.');
  return blob;
}
const active=()=>{if(!current)throw Error('Choose valid paper settings first.');return current;};
controls.append(bar(
  button('Download PDF',async()=>{
    const design=active(),{PDFDocument}=await loadLib('pdf-lib'),doc=await PDFDocument.create();
    const png=await doc.embedPng(await (await raster(design)).arrayBuffer());
    const w=design.w*72/25.4,h=design.h*72/25.4;
    doc.addPage([w,h]).drawImage(png,{x:0,y:0,width:w,height:h});
    download(new Blob([await doc.save()],{type:'application/pdf'}),tool+'.pdf');
  },true),
  button('Download PNG',async()=>download(await setDpi(await raster(active()),300),tool+'.png')),
  button('Download SVG',()=>download(new Blob([active().svg],{type:'image/svg+xml'}),tool+'.svg')),
  button('Copy settings link',()=>{
    active();
    const url=new URL(location.href);url.search=new URLSearchParams(values()).toString();
    return copy(url.href);
  })));
controls.oninput=e=>{
  if(e.target.id==='pattern'){
    if(e.target.value==='inverted'){ $('#color').value='#ffffff';$('#background').value='#65482e'; }
    else if($('#color').value==='#ffffff'&&$('#background').value==='#65482e'){ $('#color').value='#447499';$('#background').value='#ffffff'; }
  }
  render();
};
render();
