import { $, canvasToBlob, loadLib } from '../../assets/js/site.js';
import { action, imageFile, value, fit, saveImage, newPdf, savePdf, problem } from '../../assets/js/workspace.js';

const card=$('#card'),g=card.getContext('2d');
let logo;
function draw(){
  const stripe=value('style')==='Side stripe',x=stripe?111:62;
  g.fillStyle='white';g.fillRect(0,0,1080,600);
  g.fillStyle=value('accent');g.fillRect(0,0,stripe?50:1080,stripe?600:49);
  function line(s,y,size,max,bold=false){
    g.fillStyle=bold?'#191c21':'#414952';
    g.font=(bold?'bold ':'')+size+'px Arial, sans-serif';
    g.fillText(s,x,y,max);
  }
  const available=(logo?735:1025)-x;
  if(logo)fit(g,logo,756,75,260,260);
  line(value('company'),130,38,available,true);
  line(value('name')||'Your name',236,74,available,true);
  line(value('role'),299,38,available);
  g.fillStyle=value('accent');g.fillRect(x,356,140,9);
  ['phone','email','address'].forEach((id,i)=>line(value(id),423+i*56,36,1020-x));
  $('#pdf').disabled=$('#png').disabled=!value('name');
}
$('#workspace').oninput=draw;
$('#logo').onchange=async e=>{
  const f=e.target.files[0]; if(!f)return;
  try{const img=await imageFile(f);if($('#logo').files[0]===f){logo=img;$('#remove').hidden=false;draw();problem();}}
  catch(e){problem(e);}
};
$('#remove').onclick=()=>{logo=null;$('#logo').value='';$('#remove').hidden=true;draw();};
action('#png',()=>saveImage(card,'business-card'));
action('#pdf',async()=>{
  const data=await canvasToBlob(card), doc=await newPdf(),mm=72/25.4;
  const {rgb}=await loadLib('pdf-lib');
  const page=doc.addPage([210*mm,297*mm]),img=await doc.embedPng(await data.arrayBuffer());
  for(let i=0;i<10;i++){
    const box={x:(15+(i%2)*90)*mm,y:(23.5+Math.floor(i/2)*50)*mm,width:90*mm,height:50*mm};
    page.drawImage(img,box);
    page.drawRectangle({...box,borderColor:rgb(.65,.65,.65),borderWidth:.35});
  }
  await savePdf(doc,'business-cards');
});
draw();
