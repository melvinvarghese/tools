import { $, h, tool, controls,result,field,fields,number,button,bar,check,problem,val,num,canvas,fit,saveImage,loadLib,table } from './kit.js';
import { fmtBytes } from './site.js';
const metadata=tool==='video-metadata-viewer',thumb=tool==='video-thumbnail-generator';
const video=h('video',{controls:true,playsinline:true,preload:'metadata',style:'max-height:360px',hidden:true});
let url,seq=0;
controls.append(field('file','Local video','',{type:'file',accept:'video/*'}),video);
const time=number('seconds','Time in seconds',0,0,1e7,.001);
const options=fields(time,...(thumb?[field('caption','Caption','',{maxlength:88})]:[]));options.hidden=true;
const capture=button('Capture frame',async()=>{
  const t=num('seconds'),mine=seq;
  check(val('seconds') && t>=0 && t<video.duration,'Choose a time before the end of the video.');
  video.pause();
  if(Math.abs(video.currentTime-t)>.0001||video.seeking||video.readyState<2){
    await new Promise((resolve,reject)=>{
      const finish=()=>{clearTimeout(timer);video.removeEventListener('seeked',finish);resolve();};
      const timer=setTimeout(()=>{video.removeEventListener('seeked',finish);reject(Error('Frame unavailable. Try another time.'));},6000);
      video.addEventListener('seeked',finish);video.currentTime=t;
    });
  }
  if(mine!==seq)return;
  const c=canvas(thumb?1280:video.videoWidth,thumb?720:video.videoHeight),g=c.getContext('2d');
  const frame=canvas(video.videoWidth,video.videoHeight);frame.getContext('2d').drawImage(video,0,0);
  fit(g,frame,0,0,c.width,c.height,true);
  if(thumb&&val('caption')){
    g.fillStyle='rgba(0,0,0,.72)';g.fillRect(0,515,1280,205);g.font='bold 80px Arial';g.fillStyle='white';g.fillText(val('caption'),55,645,1170);
  }
  c.style.maxHeight='420px';
  result.replaceChildren(c,bar(button('Download PNG',()=>saveImage(c,tool),true)));
},true);
if(!metadata)controls.append(options,bar(capture));capture.disabled=true;
video.onloadeddata=()=>{
  capture.disabled=false;
  if(!metadata)options.hidden=false;
};
video.ontimeupdate=()=>{if(document.activeElement!==time.lastChild)time.lastChild.value=video.currentTime.toFixed(3);};
video.onerror=()=>{if(!metadata)problem('The video cannot be played in this browser. Try another format.');};
$('#file').onchange=async e=>{
  const f=e.target.files[0];if(!f)return;
  const mine=++seq;problem();result.replaceChildren();options.hidden=true;capture.disabled=true;
  if(url)URL.revokeObjectURL(url);url=video.src=URL.createObjectURL(f);video.hidden=false;
  if(!metadata)return;
  let input;
  try{
    const mb=await loadLib('mediabunny');
    input=new mb.Input({source:new mb.BlobSource(f),formats:mb.ALL_FORMATS});
    const track=await input.getPrimaryVideoTrack(),audio=await input.getPrimaryAudioTrack(),d=await input.computeDuration();
    if(mine!==seq)return;check(track,'No video track found.');
    result.append(table(['Property','Value'],[['Filename',f.name],['File size',fmtBytes(f.size)],['Media type',f.type||'Unknown'],['Duration',d.toFixed(3)+' s'],['Video',track.codec||'Unknown'],['Dimensions',track.displayWidth+' × '+track.displayHeight],['Audio',audio?.codec||'None reported']]));
  }catch(e){if(mine===seq)problem(e);}finally{input?.dispose();}
};
