import { $, h, tool, controls, result, bar, block, number, fields, select, button, note, metrics, table, fullscreen, problem, check, num, val } from './kit.js';

const pad=(label)=>h('div',{class:'test-pad',tabindex:0},label);
const message=text=>h('strong',{role:'status'},text);

if(tool==='keyboard-tester'){
  const target=pad('Click here, then press a key'),keys=block('keys'),seen=new Map(),down=new Set();
  function update(){
    target.textContent=[...down].join(' + ') || 'Ready for a key';
    for(const [code,el] of seen)el.classList.toggle('down',down.has(code));
    result.replaceChildren(metrics([['Held now',down.size],['Different keys tested',seen.size]]),keys);
  }
  target.onkeydown=e=>{
    if(e.code==='Tab')return;
    if(!e.ctrlKey&&!e.metaKey&&!e.altKey)e.preventDefault();
    const code=e.code||e.key;
    if(!seen.has(code)){const el=h('kbd',{},code);seen.set(code,el);keys.append(el);}
    down.add(code);update();
  };
  target.onkeyup=e=>{down.delete(e.code||e.key);update();};
  target.onblur=()=>{down.clear();update();};
  controls.append(target,bar(button('Reset',()=>{seen.clear();keys.replaceChildren();down.clear();update();target.focus();}),note('Only the focused test area receives keys. Tab moves focus out.')));
}
if(tool==='mouse-tester'){
  const target=pad('Move, click or scroll here'),names=['Left','Middle','Right','Back','Forward'];
  const counts=names.map(()=>0);
  const update=()=>result.replaceChildren(metrics(counts.map((v,i)=>[names[i],v])));
  target.onpointermove=e=>{if(!e.buttons)target.textContent='X '+Math.round(e.offsetX)+' · Y '+Math.round(e.offsetY);};
  target.onpointerdown=e=>{
    e.preventDefault();
    if(e.button<0||e.button>=5)return;
    counts[e.button]++;target.textContent=names[e.button]+' pressed';update();
  };
  target.onpointerup=e=>{target.textContent=(names[e.button]||'Button')+' released';};
  target.oncontextmenu=target.onauxclick=e=>e.preventDefault();
  target.addEventListener('wheel',e=>{
    e.preventDefault();target.textContent='Wheel '+(Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX>0?'right':'left':e.deltaY>0?'down':'up');
  },{passive:false});
  controls.append(target,button('Reset counts',()=>{counts.fill(0);update();}));update();
}
if(tool==='double-click-tester'){
  const target=pad('Click here to test'),times=[];
  function show(){
    const gaps=times.slice(1).map((v,i)=>v-times[i]);
    result.replaceChildren(metrics([['Presses',times.length],['Fast intervals',gaps.filter(v=>v<=num('ms')).length],['Last gap',gaps.length?Math.round(gaps.at(-1))+' ms':'—']]));
  }
  target.onpointerdown=e=>{if(e.button===0){times.push(performance.now());show();}};
  controls.append(bar(number('ms','Threshold (ms)',300,1,2000,1),button('Reset',()=>{times.length=0;show();})),target);
  $('#ms').oninput=show;show();
}
if(tool==='dead-pixel-tester'){
  const colours=['White','Black','Red','Lime','Blue','Gray'],target=pad('');
  const status=message('');
  let i=0;
  function set(index){
    i=index%colours.length;target.style.background=colours[i];target.style.cursor='none';status.textContent=colours[i]==='Lime'?'Green':colours[i];
  }
  target.setAttribute('aria-label','Colour test. Tap to cycle colours.');
  target.onclick=()=>set(i+1);
  target.onkeydown=e=>{if([' ','Enter','ArrowRight'].includes(e.key)){e.preventDefault();set(i+1);}};
  controls.append(bar(...colours.map((c,k)=>button(c==='Lime'?'Green':c,()=>set(k)))),target,bar(status,button('Full screen',()=>fullscreen(target),true)),note('Tap the solid area to change colour. Escape leaves full screen.'));set(0);
}
if(tool==='screen-resolution-checker'){
  const update=()=>{
    const d=window.devicePixelRatio||1;
    result.replaceChildren(metrics([['Screen · CSS px',screen.width+' × '+screen.height],['Window · CSS px',innerWidth+' × '+innerHeight],['Pixel ratio',Number(d.toFixed(3))],['Estimated screen pixels',Math.round(screen.width*d)+' × '+Math.round(screen.height*d)]]),
      note('Available screen area: '+screen.availWidth+' × '+screen.availHeight+' CSS pixels. Colour depth: '+screen.colorDepth+' bits.'));
  };
  window.addEventListener('resize',update);update();
}
if(tool==='browser-information'){
  const features={'Camera and microphone':navigator.mediaDevices?.getUserMedia,'Web Audio':window.AudioContext,'Touch points':navigator.maxTouchPoints,'WebGL 2':h('canvas').getContext('webgl2'),'WebCodecs':window.VideoEncoder,'Gamepads':navigator.getGamepads,'Full screen':document.fullscreenEnabled};
  result.append(table(['Property','Reported value'],[['Language',navigator.language],['Time zone',Intl.DateTimeFormat().resolvedOptions().timeZone],['Platform',navigator.userAgentData?.platform||navigator.platform],['Logical processors',navigator.hardwareConcurrency||'Unknown'],['User agent',navigator.userAgent]]),
    table(['Feature','Availability'],Object.entries(features).map(([name,v])=>[name,v?'Available':'Unavailable'])));
}
if(tool==='webcam-tester'||tool==='microphone-tester'){
  const camera=tool==='webcam-tester';
  let stream,context,frame,recorder,url,timer,version=0;
  const status=message('Device off'),preview=h('video',{playsinline:true,muted:true,autoplay:true,hidden:true,style:'max-height:420px'}),
    meter=h('meter',{min:0,max:1,value:0,'aria-label':'Input level'}),audio=h('audio',{controls:true,hidden:true});
  const start=button(camera?'Start camera':'Start microphone',()=>{void launch();},true);
  const stopButton=button('Stop device',stop);
  const record=button('Record 10 seconds',()=>{
    if(recorder?.state==='recording'){recorder.stop();return;}
    check(window.MediaRecorder,'Recording is unavailable in this browser.');
    clear();
    const parts=[],r=new MediaRecorder(stream);recorder=r;
    r.ondataavailable=e=>{if(e.data.size)parts.push(e.data);};
    r.onstop=()=>{
      if(recorder!==r)return;
      clearTimeout(timer);record.textContent='Record 10 seconds';
      if(!parts.length){problem('No audio was recorded.');return;}
      url=URL.createObjectURL(new Blob(parts,{type:r.mimeType}));
      audio.src=url;audio.hidden=discard.hidden=false;
      if(stream)stop();
      status.textContent='Microphone off. Play the recording below.';
    };
    r.start();record.textContent='Finish recording';timer=setTimeout(()=>{if(r.state==='recording')r.stop();},10000);
  });
  const discard=button('Clear recording',clear);
  function clear(){
    audio.pause();audio.removeAttribute('src');audio.hidden=discard.hidden=true;
    if(url)URL.revokeObjectURL(url);url=null;
  }
  function stop(){
    version++;clearTimeout(timer);cancelAnimationFrame(frame);
    if(recorder?.state==='recording')recorder.stop();
    stream?.getTracks().forEach(t=>t.stop());stream=null;
    context?.close();context=null;meter.value=0;
    preview.srcObject=null;preview.hidden=true;
    record.hidden=stopButton.hidden=true;start.hidden=false;
    status.textContent='Device off';
    if(camera)$('#quality').disabled=false;
  }
  async function launch(){
    const mine=++version;
    try{
      check(navigator.mediaDevices?.getUserMedia,'Use HTTPS or localhost in a browser with device access.');
      status.textContent='Waiting for permission…';start.hidden=true;stopButton.hidden=false;
      if(camera)$('#quality').disabled=true;
      if(!camera){clear();context=new AudioContext();await context.resume();}
      if(mine!==version)return;
      const feed=await navigator.mediaDevices.getUserMedia(camera?{video:{width:{ideal:num('quality')},height:{ideal:num('quality')*9/16}},audio:false}:{audio:true,video:false});
      if(mine!==version)return feed.getTracks().forEach(t=>t.stop());
      stream=feed;
      feed.getTracks()[0].onended=()=>{if(version===mine)stop();};
      if(camera){
        preview.srcObject=feed;preview.hidden=false;await preview.play();
        if(mine!==version)return;
        const fps=feed.getVideoTracks()[0].getSettings().frameRate;
        status.textContent=preview.videoWidth+' × '+preview.videoHeight+(fps?' · '+fps.toFixed(1)+' fps':'');
      }else{
        status.textContent='Microphone on · live level'; record.hidden=false;
        const analyser=context.createAnalyser();context.createMediaStreamSource(feed).connect(analyser);
        const samples=new Float32Array(analyser.fftSize);
        function loop(){
          analyser.getFloatTimeDomainData(samples);let sum=0;for(const x of samples)sum+=x*x;
          meter.value=Math.min(1,Math.sqrt(sum/samples.length)*5);frame=requestAnimationFrame(loop);
        }
        loop();
      }
    }catch(e){if(mine===version){stop();problem('Could not start the device. '+e.message);}}
  }
  if(camera)controls.append(select('quality','Preferred resolution',[['1280','1280 × 720'],['1920','1920 × 1080'],['640','640 × 360']]));
  controls.append(bar(start,stopButton,status),camera?preview:meter);
  if(!camera)controls.append(bar(record,discard),audio);
  discard.hidden=true;stop();
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
  window.addEventListener('pagehide',()=>{stop();clear();});
}
if(tool==='speaker-tester'){
  let ctx, tone;
  const status=message('Ready · Start with your volume low.');
  function stop(){if(tone){tone.stop();tone=null;}status.textContent='Stopped';}
  async function play(side){
    ctx ||= new AudioContext();await ctx.resume();stop();
    const osc=ctx.createOscillator(),gain=ctx.createGain(),pan=ctx.createStereoPanner(),t=ctx.currentTime;
    tone=osc;osc.frequency.value=440;pan.pan.value=side;
    gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(.045,t+.05);gain.gain.setValueAtTime(.045,t+.9);gain.gain.linearRampToValueAtTime(0,t+1);
    osc.connect(gain).connect(pan).connect(ctx.destination);
    status.textContent=side===0?'Both channels':side<0?'Left channel':'Right channel';
    osc.onended=()=>{if(osc===tone){tone=null;status.textContent='Finished';}};
    osc.start();osc.stop(t+1);
  }
  controls.append(status,bar(button('Left',()=>play(-1)),button('Both',()=>play(0)),button('Right',()=>play(1)),button('Stop',stop)));
  window.addEventListener('pagehide',()=>{stop();ctx?.close();});
}
if(tool==='gamepad-tester'){
  let timer;
  function poll(){
    try{
      check(navigator.getGamepads,'Gamepad access unavailable.');
      const devices=[...navigator.getGamepads()].filter(Boolean);
      if(!devices.length){result.replaceChildren(note('Waiting for a controller. Press a button to connect.'));return;}
      result.replaceChildren(...devices.map(p=>block('stack',h('strong',{},p.id),
        block('keys',p.buttons.map((b,i)=>h('kbd',{class:b.pressed?'down':''},'B'+i+' · '+b.value.toFixed(2)))),
        metrics(p.axes.map((v,i)=>['Axis '+i,v.toFixed(3)])))));
    }catch(e){clearInterval(timer);problem(e);}
  }
  timer=setInterval(poll,100);poll();
  window.addEventListener('pagehide',()=>clearInterval(timer));
}
if(tool==='touchscreen-tester'){
  const grid=h('canvas',{width:800,height:800,style:'width:min(100%,560px);touch-action:none;background:var(--field)'});
  const g=grid.getContext('2d'),touches=new Set(),cells=new Set(),status=message('');
  let peak=0;
  function show(){status.textContent=touches.size+' active · Peak '+peak+' · '+cells.size+' of 400 cells';}
  function reset(){
    peak=0;touches.clear();cells.clear();g.clearRect(0,0,800,800);g.strokeStyle='#999';
    for(let i=0;i<400;i++)g.strokeRect(i%20*40,Math.floor(i/20)*40,40,40);
    show();
  }
  function paint(e){
    if(!touches.has(e.pointerId))return;
    const r=grid.getBoundingClientRect(),x=Math.floor((e.clientX-r.left)*20/r.width),y=Math.floor((e.clientY-r.top)*20/r.height);
    if(x<0||x>=20||y<0||y>=20)return;
    cells.add(y*20+x);g.fillStyle='#ffd400';g.fillRect(40*x+1,40*y+1,38,38);show();
  }
  grid.onpointerdown=e=>{grid.setPointerCapture(e.pointerId);touches.add(e.pointerId);peak=Math.max(peak,touches.size);paint(e);};
  grid.onpointermove=paint;
  grid.onpointerup=grid.onpointercancel=e=>{touches.delete(e.pointerId);show();};
  controls.append(bar(status,button('Clear',reset)),grid,note('Mouse and stylus input also count as pointers.'));reset();
}
if(tool==='screen-refresh-rate-tester'){
  const status=message('Ready'),progress=h('progress',{max:1,value:0});
  let frame;
  function cancel(){cancelAnimationFrame(frame);run.disabled=false;status.textContent='Sample cancelled';}
  const run=button('Measure for 3 seconds',()=>{
    run.disabled=true;status.textContent='Measuring…';progress.value=0;result.replaceChildren();
    let start,last,count=0;const intervals=[];
    function tick(now){
      if(start===undefined)start=now;
      else{count++;intervals.push(now-last);}
      progress.value=(now-start)/3000;last=now;
      if(now-start<3000){frame=requestAnimationFrame(tick);return;}
      const median=intervals.sort((a,b)=>a-b)[Math.floor(count/2)];
      result.append(metrics([['Delivered frame rate',(count*1000/(now-start)).toFixed(1)+' Hz'],['Median interval',median.toFixed(2)+' ms']]));
      run.disabled=false;status.textContent='Sample complete';
    }
    frame=requestAnimationFrame(tick);
  },true);
  document.addEventListener('visibilitychange',()=>{if(document.hidden && run.disabled)cancel();});
  controls.append(bar(run,status),progress);
}
if(tool==='reaction-time-test'){
  const target=h('button',{class:'test-pad',type:'button'}),scores=[];
  let waiting,ready,timer;
  function reset(text='Start a round'){
    clearTimeout(timer);target.textContent=text;target.classList.remove('ready');waiting=false;ready=0;
  }
  function press(){
    if(waiting)return reset('Too early. Tap to try again.');
    if(ready){
      scores.push(Math.round(performance.now()-ready));reset('Next round');
      result.replaceChildren(metrics([['Last',scores.at(-1)+' ms'],['Best',Math.min(...scores)+' ms'],['Average',Math.round(scores.reduce((a,b)=>a+b,0)/scores.length)+' ms'],['Rounds',scores.length]]));return;
    }
    waiting=true;target.textContent='Wait for GO…';
    timer=setTimeout(()=>{target.classList.add('ready');target.textContent='GO!';waiting=false;ready=performance.now();},1500+Math.random()*3200);
  }
  target.onpointerdown=e=>{if(e.isPrimary&&!e.button)press();};
  target.onclick=e=>{if(!e.detail)press();};
  document.addEventListener('visibilitychange',()=>{if(document.hidden)reset();});
  controls.append(target,button('Reset results',()=>{scores.length=0;reset();result.replaceChildren();}));reset();
}
