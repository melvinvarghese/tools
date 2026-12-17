import { $, controls, tool, area, select, live, val, check, button, bar, note } from './kit.js';
import { show } from './utility-output.js';

function utf8(bytes) {
  try { return new TextDecoder('utf-8',{fatal:true,ignoreBOM:true}).decode(Uint8Array.from(bytes)); }
  catch { throw Error('These bytes are not valid UTF-8 text. Check the input or use a hex viewer for binary data.'); }
}
function hexBytes(raw) {
  const rows = raw.trim().split(/\r?\n/).filter(s=>s.trim());
  const bytes = [];
  for (const row of rows) {
    const data = row.split('|')[0].trim().replace(/^[\da-f]+:\s*/i,'');
    const groups = data.replace(/(?:0x|\\x)(?=[\da-f]{2})/gi,' ').trim().split(/[\s,]+/);
    for(const hex of groups){
      check(/^[\da-f]+$/i.test(hex) && hex.length%2===0,'Use complete hexadecimal pairs. Separate ASCII columns with |.');
      for(let i=0;i<hex.length;i+=2) bytes.push(parseInt(hex.slice(i,i+2),16));
    }
  }
  return bytes;
}
const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
function base32(input, encode) {
  const text = encode ? new TextEncoder().encode(input) : input.toUpperCase().replace(/\s/g,'');
  const from = encode ? 8 : 5, to = encode ? 5 : 8;
  if (!encode) check(/^[A-Z2-7]+=*$/.test(text),'Use letters A–Z and digits 2–7 with optional trailing padding.');
  const source = encode ? text : text.replace(/=+$/,'');
  if (!encode) check([0,2,4,5,7].includes(source.length%8) && (source===text || text.length===Math.ceil(source.length/8)*8),'Check Base32 length and padding.');
  let buffer=0, bits=0;
  const out=[];
  for(const symbol of source) {
    buffer=(buffer<<from) | (encode ? symbol : alphabet.indexOf(symbol));
    bits+=from;
    while(bits>=to) {
      bits-=to;
      const n=(buffer>>>bits)&((1<<to)-1);
      out.push(encode ? alphabet[n] : n);
    }
  }
  const tail=buffer&((1<<bits)-1);
  if(!encode) {
    check(!tail,'Non-zero padding bits. Check the final character.');
    return utf8(out);
  }
  if(bits) out.push(alphabet[tail<<(5-bits)]);
  return out.join('').padEnd(Math.ceil(out.length/8)*8,'=');
}
function unicode(input, encode) {
  if(encode) return input.split('').map(c=>'\\u'+c.charCodeAt(0).toString(16).padStart(4,'0')).join('');
  const out=input.replace(/\\\\|\\u(?:\{([\da-f]{1,6})\}|([\da-f]{4}))|\\u/gi,(token,wide,short)=>{
    if(token==='\\\\') return '\\';
    const n=parseInt(wide||short,16);
    check(n<=0x10ffff,'Use four hex digits or a code point in braces up to U+10FFFF.');
    return String.fromCodePoint(n);
  });
  check(!/[\ud800-\udfff]/u.test(out),'Check the paired Unicode surrogate escapes.');
  return out;
}
if(tool==='hex-dump-to-text'){
  controls.append(area('source','Hex bytes or offset dump','00000000: 48 65 6c 6c 6f 21 |Hello!|'),note('Use a colon after each offset and | before an optional ASCII column.'));
  live(()=>{
    if(!val('source')) return;
    const bytes=hexBytes(val('source'));
    show('Decoded UTF-8 · '+bytes.length+' bytes',utf8(bytes));
  });
} else {
  const is32=tool==='base32-converter';
  const mode=select('mode','Direction',['Encode','Decode']);
  controls.append(mode,area('source','Input','Hello!'));
  let output;
  const update=live(()=>{
    output=undefined;
    const raw=$('#source').value;
    if(!raw) return;
    const encode=val('mode')==='Encode';
    output=(is32?base32:unicode)(raw,encode);
    show(encode ? (is32?'Base32':'Unicode escapes') : 'Decoded text',output);
  });
  controls.append(bar(button('Swap input and result',()=>{
    if(output===undefined) return update();
    $('#source').value=output;
    $('#mode').selectedIndex=1-$('#mode').selectedIndex;
    update();
  })));
}
