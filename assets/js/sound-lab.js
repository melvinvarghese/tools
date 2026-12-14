import { $, h, controls,result,tool,field,fields,number,select,bar,button,note,metrics,check,problem,validate,val,num,download } from './kit.js';
import { decodeAudio } from './media.js';

function metronome(){
  controls.append(fields(number('tempo','Beats per minute',100,30,260,1),number('beats','Beats per bar',4,1,12,1)));
  let ctx,timer,when,beat=0,active=false,tempo,beats;
  const status=h('strong',{},'Stopped');
  function stop(){
    clearInterval(timer);ctx?.close();ctx=null;active=false;beat=0;
    status.textContent='Stopped';start.textContent='Start';
  }
  function tick(){
    while(when<ctx.currentTime+.1){
      const accent=beat===0,osc=ctx.createOscillator(),gain=ctx.createGain();
      osc.frequency.value=accent?1050:690;
      gain.gain.setValueAtTime(.065,when);gain.gain.exponentialRampToValueAtTime(.0001,when+.055);
      osc.connect(gain).connect(ctx.destination);osc.start(when);osc.stop(when+.06);
      const index=beat+1,ref=ctx;
      setTimeout(()=>{if(ref===ctx)status.textContent='Beat '+index+' / '+beats;},Math.max(0,(when-ctx.currentTime)*1000));
      beat=index%beats;when+=60/tempo;
    }
  }
  function play(){
    if(active)return stop();
    validate();tempo=num('tempo');beats=num('beats');ctx=new AudioContext();active=true;start.textContent='Stop';when=ctx.currentTime+.02;tick();timer=setInterval(tick,25);
  }
  const start=button('Start',play,true);
  controls.append(bar(start,status),note('The first beat has a higher tone. Switching tabs stops the metronome.'));
  controls.onchange=()=>{if(active){stop();start.click();}};
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
  window.addEventListener('pagehide',stop);
}

// Write interleaved 16-bit PCM. The WAV header uses the actual output channel count.
function processAudio(buf){
  const mono=tool==='stereo-to-mono',speed=tool==='audio-speed-changer'?num('speed'):1;
  const gain=tool==='audio-volume-booster'?10**(num('gain')/20):1,reverse=tool==='reverse-audio';
  const channels=mono?1:buf.numberOfChannels,frames=Math.floor(buf.length/speed),bytes=frames*channels*2;
  check(bytes>0&&bytes<=256*1024**2,'Use a shorter recording or faster speed to keep the output under 256 MB.');
  const buffer=new ArrayBuffer(bytes+44),v=new DataView(buffer);
  const tag=(i,s)=>[...s].forEach((c,j)=>v.setUint8(i+j,c.charCodeAt(0)));
  tag(0,'RIFF');v.setUint32(4,bytes+36,true);tag(8,'WAVEfmt ');v.setUint32(16,16,true);
  v.setUint16(20,1,true);v.setUint16(22,channels,true);v.setUint32(24,buf.sampleRate,true);
  v.setUint32(28,buf.sampleRate*channels*2,true);v.setUint16(32,channels*2,true);v.setUint16(34,16,true);
  tag(36,'data');v.setUint32(40,bytes,true);
  const input=Array.from({length:buf.numberOfChannels},(_,i)=>buf.getChannelData(i));
  const source=mono?val('mode'):'';
  let clipped=0,peak=0,offset=44;
  for(let n=0;n<frames;n++){
    const x=reverse?buf.length-1-n:n*speed,i=Math.floor(x),j=Math.min(buf.length-1,i+1);
    for(let ch=0;ch<channels;ch++){
      const a=input[mono&&source==='Right'&&input.length>1?1:ch];
      let sample=(a[i]+(a[j]-a[i])*(x-i))*gain;
      if(mono&&source==='Mix'&&input.length===2)sample=(sample+input[1][i])/2;
      if(Math.abs(sample)>1)clipped++;
      peak=Math.max(peak,Math.abs(sample));
      v.setInt16(offset,Math.round(Math.min(1,Math.max(-1,sample))*32767),true);offset+=2;
    }
  }
  return {blob:new Blob([buffer],{type:'audio/wav'}),channels,seconds:frames/buf.sampleRate,peak,clipped};
}
function editor(){
  let url,revision=0;
  controls.append(field('audio','Recording','',{type:'file',accept:'audio/*'}));
  if(tool==='audio-volume-booster')controls.append(number('gain','Gain (dB)',3,-48,24,.1));
  if(tool==='audio-speed-changer')controls.append(number('speed','Speed multiplier',1.25,.25,4,.05));
  if(tool==='stereo-to-mono')controls.append(select('mode','Source',['Mix','Left','Right']));
  function clear(){revision++;if(url)URL.revokeObjectURL(url);result.replaceChildren();problem();}
  controls.oninput=clear;
  controls.append(bar(button('Process audio',async()=>{
    clear();validate();const f=$('#audio').files[0],mine=revision;check(f,'Choose an audio file first.');
    const buf=await decodeAudio(f);if(mine!==revision)return;
    const out=processAudio(buf);url=URL.createObjectURL(out.blob);
    result.append(metrics([['Length',out.seconds.toFixed(2)+' s'],['Channels',out.channels],['Peak',(out.peak*100).toFixed(1)+'%'],['Clipped samples',out.clipped]]),
      h('audio',{controls:true,src:url}),bar(button('Save WAV',()=>download(out.blob,tool+'.wav'),true)));
  },true)),note('Use a short recording that your browser can play. Output is 48 kHz WAV.'));
}
if(tool==='online-metronome')metronome();else editor();
