import { $, h, controls, result, tool, fields, field, number, area, live, val, num, check, button, bar, download, file, note, toggle, problem } from './kit.js';
import { show } from './utility-output.js';

const words=s=>(s.match(/\S+/gu)||[]).length;
if(tool==='words-to-speech-time'){
  controls.append(area('script','Speech text (optional)',''),fields(number('words','Word count',600,0,10000000,1),number('pace','Words per minute',150,1,2000),number('pause','Total pauses (seconds)',30,0,86400,1)));
  $('#script').oninput=()=>$('#words').disabled=!!val('script');
  live(()=>{
    const count=val('script')?words(val('script')):num('words');
    const total=Math.round(count*60/num('pace')+num('pause'));
    show('Estimated duration',Math.floor(total/60)+' min '+total%60+' sec');
    result.append(note(count+' words at '+num('pace')+' words per minute plus '+num('pause')+' seconds of pauses.'));
  });
}
if(tool==='reading-speed-test'){
  const sample='Every morning, before the first train arrived, Mina walked to the station with a notebook. She drew a small map of the platform and marked where people stood. On sunny days they gathered beneath a narrow strip of shade. When it rained, they crowded around the ticket office, even after the station installed a long new shelter at the far end. One afternoon she asked a passenger why he waited in the rain. He pointed to the clock above the ticket window. From the new shelter, a sign blocked the view. The next week the station moved the sign. Mina opened her notebook and drew the platform again. This time the crowd had moved.';
  const source=area('passage','Reading passage',sample,8);
  const passage=h('p',{class:'paper',style:'white-space:pre-wrap;overflow-wrap:anywhere',hidden:true});
  let start,count;
  const begin=button('Start reading',()=>{
    const s=val('passage');check(s,'Enter a passage first.');
    result.replaceChildren();count=words(s);
    passage.textContent=s;
    source.hidden=begin.hidden=true;passage.hidden=finish.hidden=false;
    start=performance.now();
    passage.scrollIntoView({block:'start'});
  },true);
  const finish=button('Finished reading',()=>{
    const elapsed=(performance.now()-start)/1000;
    check(elapsed>=1,'Read for at least one second.');
    show('Words per minute',Math.round(count*60/elapsed));
    result.append(note(count+' words in '+elapsed.toFixed(2)+' seconds.'));
    finish.hidden=passage.hidden=true;source.hidden=begin.hidden=false;
  },true);
  finish.hidden=true;
  controls.append(source,begin,passage,finish);
  controls.oninput=()=>result.replaceChildren();
}
if(tool==='srt-to-text'){
  const text=area('source','Subtitle text','1\n00:00:01,000 --> 00:00:03,500\nWelcome back.\n\n2\n00:00:04,000 --> 00:00:06,000\nLet’s begin.',7);
  controls.append(file('srt','Open UTF-8 subtitles','.srt,.vtt',async f=>{
    $('#source').value=await f.text();update();
  }),text,toggle('join','Join cues into one paragraph'),toggle('tags','Remove formatting tags',true));
  const update=live(()=>{
    if(!val('source'))return;
    const cues=[];
    for(const block of val('source').split(/\n[ \t]*\n+/)){
      const lines=block.split('\n');
      const index=lines.findIndex(s=>/^\s*(?:\d+:)?\d{2}:\d{2}[.,]\d{3}\s*-->\s*(?:\d+:)?\d{2}:\d{2}[.,]\d{3}/.test(s));
      if(index<0)continue;
      const body=lines.slice(index+1).join(' ').trim();
      check(!body.includes('-->'),'Separate subtitle cues with a blank line.');
      if(body)cues.push(body);
    }
    check(cues.length,'No timestamped subtitle cues found.');
    let output=cues.join($('#join').checked?' ':'\n');
    if($('#tags').checked)output=output.replace(/<\/?(?:i|b|u|font|c|v|ruby|rt|lang)\b[^>]*>/gi,'');
    show('Transcript',output);
    result.append(button('Download TXT',()=>download(new Blob([output],{type:'text/plain'}),'transcript.txt')));
  });
}
