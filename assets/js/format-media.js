
import { $, h, controls, result, tool, fields, file, number, select, button, note, check, validate, num, val, loadLib, download, table } from './kit.js';
import { decodeAudio } from './media.js';

const audio=tool==='audio-silence-remover',mute=tool==='remove-audio-from-video';
let source, revision=0, previewUrl;
function clear(){
  if(previewUrl){URL.revokeObjectURL(previewUrl);previewUrl=null;}
  result.replaceChildren();
}
controls.append(file('source',audio?'Choose an audio file':'Choose a video',audio?'audio/*':'video/*,.mkv,.mov',f=>{
  revision++;source=undefined;clear();
  check(f.size<=(audio?50:150)*1048576,audio?'Choose an audio file up to 50 MiB.':'Choose a video up to 150 MiB.');
  source=f;result.append(note(f.name));
}));
function playable(blob,tag,name){
  clear();previewUrl=URL.createObjectURL(blob);
  result.append(h(tag,{controls:true,src:previewUrl,style:'width:100%;max-height:420px'}),note((blob.size/1048576).toFixed(2)+' MiB'),
    button('Download '+name,()=>download(blob,name),true));
}

if(audio){
  controls.append(fields(number('threshold','Silence threshold (dBFS)',-45,-85,-5),
    number('silence','Minimum silence (seconds)',.5,.05,20),number('pad','Keep at each cut edge (seconds)',.05,0,.5)));
  controls.append(button('Find silence and preview',async()=>{
    validate();check(source,'Choose audio first.');
    const selected=source,id=++revision, threshold=10**(num('threshold')/20), seconds=num('silence'),edge=num('pad');
    clear();result.append(note('Decoding audio…'));
    try{
      const data=await decodeAudio(selected);if(id!==revision)return;
      check(data.duration<=900,'Choose audio no longer than 15 minutes.');
      const rate=data.sampleRate,step=Math.max(1,Math.round(.02*rate)),channels=Array.from({length:data.numberOfChannels},(_,i)=>data.getChannelData(i));
      const edits=[];
      let quiet=-1;
      const minimum=seconds*rate, padding=Math.round(edge*rate);
      function finish(end){
        if(quiet>=0&&end-quiet>=minimum){
          const a=quiet+padding,b=end-padding;
          if(b>a)edits.push([a,b]);
        }
        quiet=-1;
      }
      for(let start=0;start<data.length;start+=step){
        const end=Math.min(start+step,data.length);
        const max=Math.max(...channels.map(samples=>{
          let total=0;
          for(let i=start;i<end;i++)total+=samples[i]**2;
          return Math.sqrt(total/(end-start));
        }));
        if(max<threshold){if(quiet<0)quiet=start;}else finish(start);
      }
      finish(data.length);
      const length=data.length-edits.reduce((sum,[a,b])=>sum+b-a,0);
      check(length>0,'The settings would remove all audio. Lower the threshold or keep more padding.');
      const bytes=new ArrayBuffer(44+length*channels.length*2),out=new DataView(bytes);
      const str=(offset,value)=>[...value].forEach((c,i)=>out.setUint8(offset+i,c.charCodeAt(0)));
      str(0,'RIFF');out.setUint32(4,bytes.byteLength-8,true);str(8,'WAVE');str(12,'fmt ');out.setUint32(16,16,true);
      out.setUint16(20,1,true);out.setUint16(22,channels.length,true);out.setUint32(24,rate,true);
      out.setUint32(28,rate*channels.length*2,true);out.setUint16(32,channels.length*2,true);out.setUint16(34,16,true);
      str(36,'data');out.setUint32(40,bytes.byteLength-44,true);
      let start=0,index=44;
      for(const [a,b] of [...edits,[data.length,data.length]]){
        for(let i=start;i<a;i++)for(const buffer of channels){
          const n=Math.max(-1,Math.min(1,buffer[i]));out.setInt16(index,Math.round(n*(n<0?32768:32767)),true);index+=2;
        }
        start=b;
      }
      playable(new Blob([bytes],{type:'audio/wav'}),'audio','trimmed-silence.wav');
      result.append(note(edits.length+' cuts · '+((data.length-length)/rate).toFixed(2)+' seconds removed.'));
      if(edits.length)result.append(table(['Cut start (s)','Cut end (s)'],edits.slice(0,100).map(([a,b])=>[(a/rate).toFixed(2),(b/rate).toFixed(2)])));
    }catch(error){if(id===revision)clear();throw error;}
  },true));
}else{
  controls.append(fields(select('format','Output format',['MP4','WebM']),...(mute?[]:[
    select('resolution','Output height',[['0','Original'],['1080','1080 px'],['720','720 px'],['480','480 px'],['360','360 px']]),
    number('bitrate','Video bitrate (Mbps)',2,.25,30)])));
  controls.append(button(mute?'Remove audio':'Convert video',async()=>{
    validate();check(source,'Choose a video first.');
    const selected=source,id=++revision,mp4=val('format')==='MP4';
    const height=mute?0:num('resolution'),bitrate=mute?0:Math.round(num('bitrate')*1000000);
    clear();const status=note('Loading video engine…');result.append(status);
    let input;
    try{
      const mb=await loadLib('mediabunny');
      input=new mb.Input({source:new mb.BlobSource(selected),formats:mb.ALL_FORMATS});
      const video=await input.getPrimaryVideoTrack();check(video,'No video track found.');
      const duration=await input.computeDuration();check(duration<=600,'Choose a video up to 10 minutes long.');
      const target=new mb.BufferTarget(),output=new mb.Output({format:mp4?new mb.Mp4OutputFormat():new mb.WebMOutputFormat(),target});
      const job=await mb.Conversion.init({input,output,tracks:'primary',
        video:mute?{}:{codec:mp4?'avc':'vp9',...(height?{height}:{}),bitrate,forceTranscode:true},
        audio:mute?{discard:true}:{codec:mp4?'aac':'opus',bitrate:128000}});
      check(job.isValid,'The selected format cannot be encoded with this browser and input. Try WebM or another browser.');
      check(!job.discardedTracks.some(item=>item.track.type==='video'),'The browser could not keep or encode the video track.');
      if(!mute&&await input.getPrimaryAudioTrack())check(!job.discardedTracks.some(item=>item.track.type==='audio'),'The browser could not preserve the soundtrack in that format. Try WebM.');
      job.onProgress=v=>{status.textContent='Converting · '+Math.round(v*100)+'%';if(id!==revision)job.cancel().catch(()=>{});};
      await job.execute();
      if(id!==revision)return;
      const blob=new Blob([target.buffer],{type:mp4?'video/mp4':'video/webm'});
      playable(blob,'video',(mute?'silent-video.':'converted-video.')+(mp4?'mp4':'webm'));
      result.append(note('Source size: '+(selected.size/1048576).toFixed(2)+' MiB. Actual output size depends on the codec and settings.'));
    }catch(error){if(id===revision){clear();throw error;}}
    finally{input?.dispose();}
  },true));
}
