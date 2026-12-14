import { $, h, tool, controls, result, fields, area, select, file, button, note, bar, block, metrics, val, num, check, problem, copy, download } from './kit.js';

const normalise=s=>s.replace(/ണ്‍/gu,'ൺ').replace(/ന്‍/gu,'ൻ').replace(/ര്‍/gu,'ർ').replace(/ല്‍/gu,'ൽ').replace(/ള്‍/gu,'ൾ').replace(/ക്‍/gu,'ൿ').normalize('NFC');
if(tool==='malayalam-unicode-converter'){
  const source='https://raw.githubusercontent.com/smc/payyans/80630332f79430023a41aa2f186d0587526711d7/maps/';
  const maps=new Map();
  controls.append(select('encoding','Input encoding',[['unicode','Unicode · normalise chillus'],['revathi','ML-TT Revathi'],['karthika','ML-TT Karthika'],['local','Custom Payyans .map']]),
    file('map','Local mapping file','.map,.txt',async f=>{
      check(f.size<=524288,'Use a font map under 512 KB.');
      maps.set('local',parse(await f.text()));result.replaceChildren();
    }),area('source','Source text','',6),
    note('Legacy modes fetch the selected mapping file from SMC Payyans on GitHub. Your text stays here. Try aebmfw in Revathi mode.'),
    h('a',{href:'https://github.com/smc/payyans/tree/80630332f79430023a41aa2f186d0587526711d7/maps',class:'small',target:'_blank',rel:'noopener'},'SMC Payyans font maps and licence'));
  function parse(data){
    const map=new Map();
    for(const line of data.split(/\r?\n/)){
      const i=line.indexOf('=');
      if(i>0&&!line.startsWith('#'))map.set(line.slice(0,i).trim(),line.slice(i+1).trim());
    }
    check(map.size,'No key=value entries found in the font map.');
    return map;
  }
  function decode(text,map){
    const max=Math.min(24,Math.max(...[...map.keys()].map(s=>s.length)));
    let out='',before='',conjunct='';
    for(let i=0;i<text.length;){
      let key=text[i];
      for(let width=Math.min(max,text.length-i);width>1;width--){
        const part=text.slice(i,i+width);
        if(map.has(part)){key=part;break;}
      }
      const token=map.get(key)??key;i+=key.length;
      if(['െ','േ','ൈ'].includes(token)){before=before==='െ'&&token==='െ'?'ൈ':token;continue;}
      if(token==='്ര'){conjunct=token;continue;}
      if(/^്[യവ]/u.test(token) && /[െേൈ]$/u.test(out)){
        out=out.slice(0,-1)+token+out.slice(-1);continue;
      }
      out+=token+conjunct+before;conjunct=before='';
    }
    return normalise(out+conjunct+before);
  }
  function changed(){
    $('#map').parentElement.hidden=val('encoding')!=='local';
    result.replaceChildren();problem();
  }
  controls.oninput=changed;changed();
  controls.append(bar(button('Convert to Unicode',async()=>{
    const enc=val('encoding'),text=$('#source').value;
    check(text.trim(),'Paste text to convert.');
    if(enc!=='unicode'&&!maps.has(enc)){
      check(enc!=='local','Choose a mapping file first.');
      const response=await fetch(source+enc+'.map',{referrerPolicy:'no-referrer'});
      check(response.ok,'Could not load this font map. Choose a local copy instead.');
      maps.set(enc,parse(await response.text()));
    }
    if(enc!==val('encoding')||text!==$('#source').value)return;
    const out=enc==='unicode'?normalise(text):decode(text,maps.get(enc));
    result.replaceChildren(h('pre',{class:'out large-text',lang:'ml'},out),bar(
      button('Copy',e=>copy(out,e.currentTarget)),
      button('Save TXT',()=>download(new Blob([out],{type:'text/plain;charset=utf-8'}),'malayalam.txt'))));
  },true)));
}else{
  const samples=[
    'ഇന്ന് രാവിലെ ഞാൻ വീടിന്റെ മുന്നിലെ പൂന്തോട്ടത്തിൽ ഒരു ചെറിയ പൂമ്പാറ്റയെ കണ്ടു. മഴ പെയ്തു കഴിഞ്ഞപ്പോൾ മുറ്റത്തെ മാവിൽ നിന്ന് വെള്ളത്തുള്ളികൾ ഇറ്റുവീണു.',
    'ഗ്രാമത്തിലെ വായനശാലയിൽ പുതിയ പുസ്തകങ്ങൾ എത്തിയിട്ടുണ്ട്. അവധിക്കാലത്ത് കുട്ടികൾ ഇവിടെ ഒത്തുകൂടി കഥകൾ വായിക്കുകയും ചിത്രങ്ങൾ വരയ്ക്കുകയും ചെയ്യുന്നു.',
    'കടൽത്തീരത്ത് നടക്കുമ്പോൾ തിരമാലകളുടെ ശബ്ദം കേൾക്കാം. സന്ധ്യയായാൽ പക്ഷികൾ കൂട്ടത്തോടെ ആകാശത്തിലൂടെ പറന്ന് കൂടുകളിലേക്ക് മടങ്ങും.'
  ];
  const input=area('typing','Type here using a Malayalam keyboard','',3);
  const box=input.lastChild;
  box.lang='ml';box.spellcheck=false;box.autocomplete='off';
  box.onpaste=box.ondrop=e=>e.preventDefault();
  const prompt=block('large-text');prompt.lang='ml';
  let target,segment,start,timer,duration,index=0,composing=false;
  const parts=s=>[...segment.segment(normalise(s))].map(p=>p.segment);
  const stats=block('stack');
  function reset(){
    clearInterval(timer);start=null;box.value='';box.disabled=false;duration=num('seconds');composing=false;result.replaceChildren();
    segment=new Intl.Segmenter('ml',{granularity:'grapheme'});
    target=parts((samples[index]+' ').repeat(50));paint();
  }
  function paint(){
    const elapsed=start===null?0:Math.min(duration,(performance.now()-start)/1000);
    const typed=parts(box.value);let correct=0;
    for(let j=0;j<typed.length;j++)if(typed[j]===target[j])correct++;
    const wpm=Math.round(correct*12/Math.max(1,elapsed)),accuracy=typed.length?100*correct/typed.length:100;
    stats.replaceChildren(metrics([['Seconds left',Math.ceil(duration-elapsed)],['WPM',wpm],['Accuracy',accuracy.toFixed(1)+'%']]));
    const from=Math.max(typed.length-24,0);
    prompt.replaceChildren(...target.slice(from,typed.length+85).map((s,i)=>{
      const j=from+i;
      return j===typed.length?h('mark',{},s):h('span',{style:j>=typed.length?'':'color:var(--'+(s===typed[j]?'ok':'bad')+')'},s);
    }));
    if(elapsed>=duration){
      clearInterval(timer);box.disabled=true;
      result.replaceChildren(h('strong',{role:'status'},'Complete · '+correct+' correct clusters · '+(typed.length-correct)+' errors'));
    }
  }
  box.oncompositionstart=()=>{composing=true;};
  box.oncompositionend=()=>{composing=false;type();};
  function type(){
    if(box.disabled||composing)return;
    if(start===null && box.value){start=performance.now();timer=setInterval(paint,200);}
    paint();
  }
  box.oninput=type;
  controls.append(fields(select('seconds','Duration in seconds',['60','15','30','120'])),stats,prompt,input,bar(button('Restart',()=>{reset();box.focus();}),button('Next passage',()=>{index=(index+1)%samples.length;reset();box.focus();})));
  $('#seconds').onchange=reset;
  if(Intl.Segmenter)reset();else{box.disabled=true;problem('Use a browser with Unicode text segmentation.');}
}
