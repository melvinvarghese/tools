import { $, loadLib } from '../../assets/js/site.js';
import { action, problem, saveImage } from '../../assets/js/workspace.js';
const card=$('#card'), g=card.getContext('2d');
const escape=s=>s.replace(/[\\;,":]/g,'\\$&');
let run=0;
async function draw(){
  const mine=++run, sec=$('#security').value, open=sec==='nopass', ssid=$('#ssid').value, pass=$('#password').value;
  $('#passField').hidden=$('#visible').hidden=open;
  $('#empty').hidden=false; $('#save').disabled=$('#print').disabled=card.hidden=true; problem();
  g.clearRect(0,0,card.width,card.height);
  if(!ssid || (!open && !pass))return;
  try{
    const payload='WIFI:T:'+sec+';S:'+escape(ssid)+';'+(open?'':'P:'+escape(pass)+';')+($('#hidden').checked?'H:true;':'')+';';
    const qr=(await loadLib('qrcode')).default;
    const code=await qr.toCanvas(payload,{margin:4,width:780,errorCorrectionLevel:'M'});
    if(mine!==run)return;
    g.fillStyle='white';g.fillRect(0,0,1000,1350);
    g.fillStyle='#ffd400';g.fillRect(0,0,1000,185);
    g.fillStyle='#1b1e23';g.textAlign='center';g.font='bold 76px Arial';g.fillText($('#title').value || 'Wi-Fi',500,120,900);
    g.drawImage(code,110,210);
    g.font='42px Arial';g.fillText('Scan to connect',500,1035);
    g.font='bold 56px Arial';g.fillText(ssid,500,1150,900);
    g.font='38px monospace';
    if(!open && $('#show').checked)g.fillText('Password: '+pass,500,1250,910);
    $('#empty').hidden=true; $('#save').disabled=$('#print').disabled=card.hidden=false;
  }catch(e){if(mine===run)problem(e);}
}
$('#details').oninput=draw;
$('#print').onclick=()=>window.print();
$('#clear').onclick=()=>{$('#ssid').value=$('#password').value='';$('#hidden').checked=$('#show').checked=false;draw();};
action('#save',()=>saveImage(card,'guest-wifi'));
draw();
