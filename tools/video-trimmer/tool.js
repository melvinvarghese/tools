import { $, dropZone, download, loadLib, baseName } from '../../assets/js/site.js';
import { action, check, value, number, problem } from '../../assets/js/workspace.js';
let file, url, stopAt, exporting=false;
const video=$('#video'), status=$('#status');
dropZone($('#drop'),{accept:'video/*', label:'Choose a video', onFiles([f]){
  if(exporting) return;
  if(!f.size) return problem('This file is empty. Choose a recording that contains video.');
  video.pause(); stopAt=null; $('#work').hidden=true;problem();
  if(url) URL.revokeObjectURL(url);
  file=f; url=URL.createObjectURL(f); video.src=url;
}});
video.onerror=()=>problem('This browser cannot play the selected video. Try an MP4 or WebM file.');
video.onloadedmetadata=async()=>{
  const current=file;
  try {
    let duration=video.duration;
    if(!Number.isFinite(duration)){
      const mb=await loadLib('mediabunny');
      const input=new mb.Input({source:new mb.BlobSource(file),formats:mb.ALL_FORMATS});
      try {duration=await input.computeDuration();} finally{input.dispose();}
    }
    if(file!==current) return;
    check(duration>0 && Number.isFinite(duration),'Could not determine the video duration.');
    $('#start').value=0; $('#end').value=duration;
    $('#start').max=$('#end').max=duration;
    $('#format').value=/webm/i.test(file.type)?'webm':'mp4';
    $('#work').hidden=false; update();
  }catch(e){problem(e);}
};
function range(){
  const start=number('start'),end=number('end');
  check($('#start').validity.valid && $('#end').validity.valid && end>start,'Choose an end after the start and within the video.');
  return {start,end};
}
function update(){
  stopAt=null;problem();
  try{const {start,end}=range();status.textContent='Clip length · '+(end-start).toFixed(2)+' seconds';}
  catch(e){status.textContent='';problem(e);}
}
$('#in').onclick=()=>{$('#start').value=video.currentTime;update();};
$('#out').onclick=()=>{$('#end').value=video.currentTime;update();};
$('#work').oninput=update;
action('#preview',async()=>{
  const {start,end}=range();video.currentTime=start;stopAt=end;await video.play();
});
video.ontimeupdate=()=>{if(stopAt && video.currentTime>=stopAt){video.pause();video.currentTime=stopAt;stopAt=null;}};
action('#save',async()=>{
  const trim=range(),format=value('format'),mp4=format==='mp4';
  let input;
  video.pause();exporting=true;
  const controls=$('#work').querySelectorAll('input,select,button:not(#save)');
  controls.forEach(el=>el.disabled=true); status.textContent='Preparing clip…';
  try{
    const mb=await loadLib('mediabunny');
    input=new mb.Input({source:new mb.BlobSource(file),formats:mb.ALL_FORMATS});
    const output=new mb.Output({format:mp4?new mb.Mp4OutputFormat():new mb.WebMOutputFormat(),target:new mb.BufferTarget()});
    const job=await mb.Conversion.init({input,output,trim});
    check(job.isValid && job.discardedTracks.every(t=>!['video','audio'].includes(t.track.type)),'Cannot preserve the video or audio with these codecs. Try another output format.');
    job.onProgress=p=>{status.textContent='Exporting '+Math.round(p*100)+'%';};
    await job.execute();
    download(new Blob([output.target.buffer],{type:'video/'+format}),baseName(file.name)+'-clip.'+format);
    status.textContent='Clip exported.';
  }catch(e){status.textContent='';throw e;}
  finally{input?.dispose(); exporting=false;controls.forEach(el=>el.disabled=false);}
});
