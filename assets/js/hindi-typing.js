// Turns Hindi typed in English letters into Devanagari. Common words come from a list; the rest follow the letter rules.
import { $, h, controls, result, area, button, bar, note, table, toggle, copy, download } from './kit.js';

const V = '\u094d'; // the mark that joins two consonants
const VOWELS = { RRi: ['ऋ', 'ृ'], aa: ['आ', 'ा'], ai: ['ऐ', 'ै'], au: ['औ', 'ौ'], ee: ['ई', 'ी'], ii: ['ई', 'ी'], oo: ['ऊ', 'ू'], uu: ['ऊ', 'ू'], A: ['आ', 'ा'], I: ['ई', 'ी'], U: ['ऊ', 'ू'], a: ['अ', ''], i: ['इ', 'ि'], u: ['उ', 'ु'], e: ['ए', 'े'], E: ['ए', 'े'], o: ['ओ', 'ो'], O: ['ओ', 'ो'] };
const LETTERS = { ksh: 'क्ष', chh: 'छ', cch: 'च्छ', kh: 'ख', gh: 'घ', gy: 'ज्ञ', ch: 'च', jh: 'झ', Th: 'ठ', Dh: 'ढ', Rh: 'ढ़', th: 'थ', dh: 'ध', ph: 'फ', bh: 'भ', sh: 'श', Sh: 'ष', k: 'क', c: 'क', g: 'ग', j: 'ज', T: 'ट', D: 'ड', N: 'ण', t: 'त', d: 'द', n: 'न', p: 'प', b: 'ब', m: 'म', y: 'य', r: 'र', R: 'ड़', l: 'ल', L: 'ळ', v: 'व', w: 'व', s: 'स', S: 'ष', h: 'ह', z: 'ज़', f: 'फ़', q: 'क़', x: 'क्स', K: 'ख', G: 'घ', J: 'झ', P: 'फ', B: 'भ', C: 'छ', F: 'फ़', Z: 'ज़', Y: 'य', V: 'व', W: 'व', Q: 'क़', H: 'ह' };
const SOUNDS = Object.keys(LETTERS).sort((a, b) => b.length - a.length), SINGS = Object.keys(VOWELS).sort((a, b) => b.length - a.length);

// Everyday words whose usual English spelling does not follow the letter rules
const WORDS = Object.assign(Object.create(null), Object.fromEntries(`main मैं|mai मैं|mein में|me में|hain हैं|hai है|hoon हूँ|hun हूँ|hu हूँ|nahi नहीं|nahin नहीं|haan हाँ|han हाँ|kahan कहाँ|yahan यहाँ|wahan वहाँ|jahan जहाँ|kyun क्यों|kyon क्यों|kyunki क्योंकि|kyonki क्योंकि|aur और|ya या|ki की|ke के|ka का|ko को|se से|ne ने|par पर|pe पे|tak तक|bhi भी|hi ही|to तो|toh तो|jo जो|yeh यह|ye ये|yah यह|woh वह|wo वो|vah वह|ve वे|hum हम|ham हम|tum तुम|tu तू|aap आप|mera मेरा|meri मेरी|mere मेरे|tera तेरा|teri तेरी|tere तेरे|hamara हमारा|hamari हमारी|hamare हमारे|tumhara तुम्हारा|tumhari तुम्हारी|tumhare तुम्हारे|aapka आपका|aapki आपकी|aapke आपके|apna अपना|apni अपनी|apne अपने|uska उसका|uski उसकी|uske उसके|iska इसका|iski इसकी|iske इसके|unka उनका|unki उनकी|unke उनके|unhone उन्होंने|usne उसने|usse उससे|usko उसको|isko इसको|mujhe मुझे|mujhko मुझको|mujhse मुझसे|tujhe तुझे|humein हमें|hamein हमें|tumhe तुम्हें|tumhein तुम्हें|unhe उन्हें|unhein उन्हें|inhe इन्हें|use उसे|ise इसे|kya क्या|kaise कैसे|kaisa कैसा|kaisi कैसी|kaun कौन|kab कब|kitna कितना|kitni कितनी|kitne कितने|kis किस|kisi किसी|kuch कुछ|kuchh कुछ|koi कोई|sab सब|sabhi सभी|bahut बहुत|bohot बहुत|thoda थोड़ा|thodi थोड़ी|accha अच्छा|acha अच्छा|achha अच्छा|achi अच्छी|achhi अच्छी|acche अच्छे|achhe अच्छे|bada बड़ा|badi बड़ी|bade बड़े|chhota छोटा|chota छोटा|choti छोटी|chhoti छोटी|naya नया|nayi नई|nai नई|gaya गया|gayi गई|gaye गए|aaya आया|aayi आई|aaye आए|aao आओ|aaiye आइए|jao जाओ|jaao जाओ|jaiye जाइए|karo करो|karna करना|karne करने|karni करनी|karta करता|karti करती|karte करते|kiya किया|kiye किए|kijiye कीजिए|dijiye दीजिए|lijiye लीजिए|hona होना|hota होता|hoti होती|hote होते|hua हुआ|hui हुई|hue हुए|raha रहा|rahi रही|rahe रहे|rahna रहना|tha था|thi थी|the थे|jana जाना|jaana जाना|jata जाता|jati जाती|jate जाते|aana आना|aata आता|aati आती|aate आते|dena देना|lena लेना|khana खाना|peena पीना|dekho देखो|dekhna देखना|sunna सुनना|suno सुनो|bolo बोलो|bolna बोलना|likhna लिखना|padhna पढ़ना|padho पढ़ो|sona सोना|milna मिलना|milte मिलते|chahiye चाहिए|chahta चाहता|chahti चाहती|sakta सकता|sakti सकती|sakte सकते|samajh समझ|pata पता|malum मालूम|ghar घर|kaam काम|naam नाम|din दिन|raat रात|aaj आज|kal कल|abhi अभी|phir फिर|fir फिर|pehle पहले|pahle पहले|baad बाद|saath साथ|sath साथ|liye लिए|lekin लेकिन|magar मगर|agar अगर|namaste नमस्ते|namaskar नमस्कार|dhanyavaad धन्यवाद|dhanyavad धन्यवाद|dhanyawad धन्यवाद|shukriya शुक्रिया|swagat स्वागत|kripya कृपया|maaf माफ़|bhai भाई|behen बहन|bahan बहन|maa माँ|pita पिता|papa पापा|beta बेटा|beti बेटी|dost दोस्त|ladka लड़का|ladki लड़की|log लोग|aadmi आदमी|aurat औरत|bachcha बच्चा|bacche बच्चे|bachche बच्चे|pyar प्यार|pyaar प्यार|dil दिल|zindagi ज़िंदगी|jindagi ज़िंदगी|duniya दुनिया|bharat भारत|hindi हिंदी|hindustan हिंदुस्तान|india इंडिया|dilli दिल्ली|mumbai मुंबई|paani पानी|pani पानी|doodh दूध|chai चाय|roti रोटी|paisa पैसा|paise पैसे|school स्कूल|kitab किताब|samay समय|jaldi जल्दी|theek ठीक|thik ठीक|sahi सही|galat गलत|khush खुश|khushi खुशी|zaroor ज़रूर|jarur ज़रूर|zyada ज़्यादा|jyada ज़्यादा|kam कम|ek एक|do दो|teen तीन|char चार|chaar चार|paanch पाँच|panch पाँच|chhah छह|saat सात|aath आठ|nau नौ|das दस|sau सौ|hazaar हज़ार|lakh लाख|janm जन्म|janmdin जन्मदिन|shubh शुभ|shubhkamnaye शुभकामनाएँ|badhai बधाई|diwali दिवाली|holi होली|shri श्री|ji जी|ho हो|hoga होगा|hogi होगी|honge होंगे|wala वाला|wali वाली|wale वाले|yahi यही|wahi वही|itna इतना|utna उतना|aisa ऐसा|aise ऐसे|jaisa जैसा|jaise जैसे|waisa वैसा|sirf सिर्फ़|bilkul बिल्कुल|janta जनता|chalo चलो|chalna चलना|ruko रुको|batao बताओ|batana बताना|sukh सुख|dukh दुख|kisan किसान|sarkar सरकार|ravi रवि|ram राम|raam राम|shyam श्याम|sita सीता|krishna कृष्ण|shiv शिव|ganesh गणेश|mahan महान|bhagwan भगवान|bhagvan भगवान|delhi दिल्ली|suraj सूरज|chand चाँद|chaand चाँद|satya सत्य|umeed उम्मीद|ummeed उम्मीद|tamatar टमाटर|aloo आलू|aalu आलू|pyaz प्याज़|vigyan विज्ञान|vigyaan विज्ञान|gyan ज्ञान|hath हाथ|haath हाथ|pair पैर|aankh आँख|ankh आँख|kaan कान|munh मुँह|gaon गाँव|gaanv गाँव|gaav गाँव|shahar शहर|shehar शहर|sadak सड़क|gadi गाड़ी|gaadi गाड़ी|bacha बच्चा|mata माता|pati पति|patni पत्नी|parivar परिवार|rajya राज्य|mantri मंत्री|bazar बाज़ार|bazaar बाज़ार|dukan दुकान|dukaan दुकान|kapda कपड़ा|kapde कपड़े|mausam मौसम|barish बारिश|baarish बारिश|garmi गर्मी|sardi सर्दी|subah सुबह|shaam शाम|sham शाम|dopahar दोपहर|saal साल|mahina महीना|hafta हफ़्ता|somvar सोमवार|mangalvar मंगलवार|budhvar बुधवार|guruvar गुरुवार|shukravar शुक्रवार|shanivar शनिवार|ravivar रविवार|lal लाल|kala काला|safed सफ़ेद|hara हरा|nila नीला|pila पीला|pyara प्यारा|pyari प्यारी|sundar सुंदर|achanak अचानक|zarurat ज़रूरत|jarurat ज़रूरत|madad मदद|sawal सवाल|jawab जवाब|baat बात|bat बात|baatein बातें|kahani कहानी|gana गाना|gaana गाना|nam नाम|kaam काम|pyas प्यास|bhookh भूख|bhukh भूख|doctor डॉक्टर|mobile मोबाइल|phone फ़ोन|number नंबर|train ट्रेन|bus बस`.split('|').map((pair) => pair.split(' '))));

// options: split (say an "a" between joined consonants), short (keep the last vowel short), nose (end with ँ or ं)
function spell(word, { split, short, nose } = {}) {
  if (/^[^TD][a-z]/.test(word)) word = word[0].toLowerCase() + word.slice(1); // a capital that only starts a name or sentence
  let out = '', open = false; // open: the last letter is a consonant still waiting for its vowel
  for (let i = 0; i < word.length;) {
    const rest = word.slice(i);
    if (rest.startsWith('MM')) { out += 'ँ'; i += 2; open = false; continue; }
    if (rest[0] === 'M') { out += 'ं'; i++; open = false; continue; }
    const vowel = SINGS.find((s) => rest.startsWith(s));
    if (vowel) {
      let sound = vowel;
      const last = i + vowel.length === word.length;
      if (last && !short && word.length > 1) sound = { a: open ? 'aa' : 'a', i: 'ii', u: 'uu' }[vowel] || vowel;
      if (vowel === 'a' && /^a[oe]/.test(rest)) sound = 'aa'; // jao, gae
      out += VOWELS[sound][open ? 1 : 0];
      open = false; i += vowel.length; continue;
    }
    const key = SOUNDS.find((s) => rest.startsWith(s));
    if (!key) { out += rest[0]; i++; open = false; continue; }
    const after = word.slice(i + key.length);
    // n or m before a letter made in the same part of the mouth is written as a dot
    if (i && !open && ((key === 'n' && /^(k(?!sh)|g|ch|j|T|D|t|d)/.test(after)) || (/^[mn]$/.test(key) && /^(p|b)/.test(after)))) { out += 'ं'; i++; continue; }
    if (open && !split) out += V;
    out += LETTERS[key]; open = true; i += key.length;
  }
  return nose ? out + (/ा$/.test(out) ? 'ँ' : 'ं') : out;
}

const chosen = Object.create(null); // English spelling -> the Hindi spelling the person picked
const convert = (word) => chosen[word] || WORDS[word] || WORDS[/^[A-Z][a-z]*$/.test(word) ? word.toLowerCase() : ''] || spell(word);
// The same word with one vowel made long, since many people type "a" for both अ and आ
const longer = (word) => [...word.matchAll(/(?<![aeiouAEIOU])[aiu](?![aeiouAEIOU]|$)/g)].reverse().map(({ index: i }) => spell(word.slice(0, i) + { a: 'aa', i: 'ee', u: 'oo' }[word[i]] + word.slice(i + 1)));
const choices = (word) => [...new Set([convert(word), WORDS[word.toLowerCase()], spell(word), spell(word, { split: true }), spell(word, { short: true }), spell(word, { split: true, short: true }), spell(word.replace(/(?<![aeiouAEIOU])a(?![aeiouAEIOU]|$)/g, 'aa')), ...longer(word), ...(/[aeiou]$/.test(word) ? [spell(word, { nose: true })] : [])].filter(Boolean))].slice(0, 9);

controls.append(area('source', 'Hindi in English letters', '', 5), toggle('english', 'Keep English'));
const source = $('#source'), others = h('div', { class: 'bar' });
source.maxLength = 10000; source.spellcheck = false;
for (const [k, v] of [['autocapitalize', 'off'], ['autocorrect', 'off'], ['placeholder', 'mera naam Ravi hai']]) source.setAttribute(k, v);
result.append(others, area('hindi', 'Hindi. You can correct it here', '', 7));
const target = $('#hindi'); target.lang = 'hi';

function update() {
  target.value = $('#english').checked ? source.value : source.value.replace(/[A-Za-z]+/g, convert).replace(/\|/g, '।');
  suggest();
}
// Other spellings for the word the cursor is on
function suggest() {
  const at = source.selectionStart ?? source.value.length, before = source.value.slice(0, at).match(/[A-Za-z]+(?=[^A-Za-z]*$)/), word = before && (before[0] + (/[A-Za-z]$/.test(source.value.slice(0, at)) ? source.value.slice(at).match(/^[A-Za-z]*/)[0] : ''));
  const list = word && !$('#english').checked ? choices(word) : [];
  others.replaceChildren(...(list.length > 1 ? [h('span', { class: 'small muted' }, `Spellings for “${word}”:`), ...list.map((s) => h('button', { type: 'button', class: 'btn btn-sm', lang: 'hi', 'aria-pressed': String(s === list[0]), onclick: () => { chosen[word] = s; update(); source.focus(); } }, s))] : []));
}
source.oninput = $('#english').onchange = update;
source.onkeyup = source.onclick = suggest;

result.append(bar(button('Copy text', (e) => copy(target.value, e.currentTarget), true), button('Download TXT', () => download(new Blob([target.value], { type: 'text/plain;charset=utf-8' }), 'hindi.txt')), button('Clear', () => { source.value = ''; update(); })),
  h('h2', {}, 'Letter guide'), note('Small and capital letters give different sounds.'), table(['Type', 'To get', 'Example'], [
    ['aa or A', 'आ', 'aam'], ['i, ee', 'इ, ई', 'imlee'], ['u, oo', 'उ, ऊ', 'phool'], ['e, ai', 'ए, ऐ', 'paisaa'], ['o, au', 'ओ, औ', 'mausam'],
    ['t, th', 'त, थ', 'tum'], ['T, Th', 'ट, ठ', 'ToTaa'], ['d, dh', 'द, ध', 'dhan'], ['D, Dh', 'ड, ढ', 'Dar'], ['R, Rh', 'ड़, ढ़', 'peR'], ['N', 'ण', 'baaN'],
    ['ch, chh', 'च, छ', 'chaand'], ['sh, Sh', 'श, ष', 'shaam'], ['ksh, gy', 'क्ष, ज्ञ', 'gyaan'], ['z, f', 'ज़, फ़', 'safar'], ['M, MM', 'ं, ँ', 'chaaMMd'], ['|', '।', 'full stop'],
  ].map(([a, b, c]) => [a, b, c === 'full stop' ? 'full stop' : `${c} → ${spell(c)}`])));
