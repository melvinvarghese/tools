
import { $, controls,result,tool,fields,number,select,area,live,num,val,table,note,csv,button,check } from './kit.js';
import { show } from './utility-output.js';

if(tool==='bulk-isbn-converter'){
  controls.append(area('source','One ISBN per line','0-306-40615-2\n9780306406157\n9791090636071\n0306406153',7));
  const check13=body=>String((10-[...body].reduce((s,n,i)=>s+Number(n)*(i%2?3:1),0)%10)%10);
  const check10=body=>{const n=(11-[...body].reduce((s,n,i)=>s+Number(n)*(10-i),0)%11)%11;return n===10?'X':String(n);};
  live(()=>{
    const lines=$('#source').value.split(/\r?\n/).map(s=>s.trim()).filter(Boolean);
    check(lines.length<=5000,'Enter up to 5,000 ISBNs.');
    const out=lines.map(raw=>{
      const s=raw.replace(/[\s-\u2010-\u2013]/g,'').toUpperCase();
      if(/^\d{9}[\dX]$/.test(s)&&check10(s.slice(0,9))===s[9]){
        const body='978'+s.slice(0,9);
        return [raw,'Valid checksum',s,body+check13(body)];
      }
      if(/^97[89]\d{10}$/.test(s)&&check13(s.slice(0,12))===s[12]){
        const body=s.slice(3,12);
        return [raw,'Valid checksum',s.startsWith('978')?body+check10(body):'—',s];
      }
      return [raw,'Invalid ISBN','—','—'];
    });
    const headers=['Input','Status','ISBN-10','ISBN-13'];
    result.append(note(out.filter(r=>r[1]==='Valid checksum').length+' valid checksums of '+out.length+' · Showing up to 100 rows.'),
      table(headers,out.slice(0,100)),button('Download CSV',()=>csv([headers,...out],tool)));
  });
}
if(tool==='guitar-capo-transposer'){
  const sharp=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'];
  const flat=['C','Db','D','Eb','E','F','Gb','G','Ab','A','Bb','B'];
  const roots={Cb:11,'B#':0,Eb:3,Fb:4,'E#':5,...Object.fromEntries(sharp.map((x,i)=>[x,i])),...Object.fromEntries(flat.map((x,i)=>[x,i]))};
  controls.append(fields(select('mode','Direction',['Sounding chords to capo shapes','Capo shapes to sounding chords','Transpose by semitones']),
    number('capo','Capo fret',2,0,12,1),number('shift','Semitone shift',0,-24,24,1),select('spelling','Accidentals',['Sharps','Flats'])),
    area('source','Paste chord symbols with spaces or bar lines','D  A  Bm  G\nD/F# | Em7 | A7'));
  live(()=>{
    const mode=val('mode'), shift=mode.startsWith('Sounding')?-num('capo'):mode.startsWith('Capo')?num('capo'):num('shift');
    const names=val('spelling')==='Flats'?flat:sharp;
    const root=s=>s.replace('♯','#').replace('♭','b');
    const move=s=>names[(roots[root(s)]+shift+24)%12];
    const source=$('#source').value;
    check(source.length<=50000,'Use up to 50,000 characters.');
    const chord=/^([A-G][#b♯♭]?)((?:(?:m(?:aj|in)?|M|sus|dim|aug|add|no|alt|omit|[0-9#b+°ø()-])+)?)(?:\/([A-G][#b♯♭]?))?$/;
    let count=0;
    const output=source.split(/([\s|,\[\]:]+)/).map(part=>{
      const m=part.match(chord);
      if(!m)return part;
      count++;
      return move(m[1])+m[2]+(m[3]?'/'+move(m[3]):'');
    }).join('');
    show('Transposed chords',output);
    result.append(note(count+' chord symbols changed or checked. Use chord-only lines for reliable results.'));
  });
}
