// Small browser-only utilities selected from the market research review.
const slug = document.body.dataset.tool;
const root = document.querySelector('#new-tool');

if (root) {
  const form = document.createElement('div'); form.className = 'stack';
  const output = document.createElement('div'); output.className = 'panel stack'; output.setAttribute('aria-live', 'polite');
  root.append(form, output);
  const el = (tag, attrs = {}, text = '') => {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs)) {
      if (key === 'class') node.className = value;
      else if (key === 'checked' || key === 'disabled') node[key] = value;
      else node.setAttribute(key, value);
    }
    if (text) node.textContent = text;
    return node;
  };
  const label = (text, control) => { const node = el('label', { class: 'field' }, text); node.append(control); return node; };
  const input = (type = 'text', value = '') => { const node = el('input', { type }); node.value = value; return node; };
  const area = (value = '', rows = 9) => { const node = el('textarea', { rows, spellcheck: 'false', class: 'code' }); node.value = value; return node; };
  const select = (options) => { const node = el('select'); for (const [value, text] of options) node.append(el('option', { value }, text)); return node; };
  const button = (text, fn) => { const node = el('button', { type: 'button', class: 'btn btn-primary' }, text); node.addEventListener('click', fn); return node; };
  const result = (text, isError = false) => { output.replaceChildren(el('p', { class: isError ? 'msg bad' : 'result-row' }, text)); };
  const table = (headings, data) => {
    const t = el('table', { class: 'data' }), thead = el('thead'), hr = el('tr'), tbody = el('tbody');
    for (const h of headings) hr.append(el('th', {}, h)); thead.append(hr);
    for (const row of data) { const tr = el('tr'); for (const value of row) tr.append(el('td', {}, String(value))); tbody.append(tr); }
    t.append(thead, tbody); return t;
  };

  if (slug === 'character-frequency-counter') {
    const text = area('', 12), ignoreCase = el('input', { type: 'checkbox', checked: true }), ignoreSpaces = el('input', { type: 'checkbox' });
    form.append(label('Text to analyze', text), label('Treat uppercase and lowercase as the same', ignoreCase), label('Ignore whitespace characters', ignoreSpaces));
    const draw = () => {
      const source = ignoreCase.checked ? text.value.toLocaleLowerCase() : text.value;
      const chars = typeof Intl.Segmenter === 'function'
        ? [...new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(source)].map(x => x.segment)
        : Array.from(source);
      const counts = new Map();
      for (const ch of chars) { if (ignoreSpaces.checked && /\s/u.test(ch)) continue; counts.set(ch, (counts.get(ch) || 0) + 1); }
      const sorted = [...counts].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 200);
      const name = ch => ch === ' ' ? 'Space' : ch === '\n' ? 'Line break' : ch === '\r' ? 'Carriage return' : ch === '\t' ? 'Tab' : ch;
      const counted = [...counts.values()].reduce((sum, n) => sum + n, 0);
      output.replaceChildren(el('p', { class: 'result-row' }, `${chars.length.toLocaleString()} characters · ${counted.toLocaleString()} counted · ${counts.size.toLocaleString()} unique types`), table(['Character', 'Count', 'Share'], sorted.map(([ch, n]) => [name(ch), n, `${(n * 100 / Math.max(counted, 1)).toFixed(2)}%`])));
    };
    text.addEventListener('input', draw); ignoreCase.addEventListener('change', draw); ignoreSpaces.addEventListener('change', draw); draw();
  }

  if (slug === 'line-counter') {
    const text = area('', 12); form.append(label('Text to count', text));
    const draw = () => {
      const lines = text.value ? text.value.split(/\r\n|\n|\r/) : [];
      const nonEmpty = lines.filter(line => line.trim().length > 0).length;
      const blank = lines.length - nonEmpty;
      output.replaceChildren(...[
        ['Total lines', lines.length], ['Non-empty lines', nonEmpty], ['Blank lines', blank],
      ].map(([name, value]) => { const p = el('p', { class: 'result-row' }); p.append(el('strong', {}, `${name}: `), document.createTextNode(value.toLocaleString())); return p; }));
    };
    text.addEventListener('input', draw); draw();
  }

  if (slug === 'random-letter-picker') {
    const alphabet = select([['upper', 'A–Z uppercase'], ['lower', 'a–z lowercase'], ['both', 'A–Z and a–z'], ['custom', 'Custom list']]);
    const custom = area('A\nB\nC', 5), pick = button('Pick a letter', draw);
    form.append(label('Letter set', alphabet), label('Custom list (one choice per line)', custom), pick);
    const sync = () => { custom.disabled = alphabet.value !== 'custom'; };
    function draw() {
      let choices = alphabet.value === 'upper' ? Array.from('ABCDEFGHIJKLMNOPQRSTUVWXYZ')
        : alphabet.value === 'lower' ? Array.from('abcdefghijklmnopqrstuvwxyz')
          : alphabet.value === 'both' ? Array.from('ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz')
            : custom.value.split(/\r?\n/).map(x => x.trim()).filter(Boolean);
      choices = [...new Set(choices)];
      if (!choices.length) return result('Enter at least one choice in the custom list.', true);
      if (!globalThis.crypto?.getRandomValues) return result('Secure random number generation is unavailable in this browser.', true);
      const limit = 0x100000000 - (0x100000000 % choices.length), sample = new Uint32Array(1);
      do { crypto.getRandomValues(sample); } while (sample[0] >= limit);
      output.replaceChildren(el('p', { class: 'result-row' }, `Picked: ${choices[sample[0] % choices.length]}`));
    }
    alphabet.addEventListener('change', sync); sync(); pick.addEventListener('click', draw);
  }

  if (slug === 'birthday-countdown') {
    const type = select([['birthday', 'Birthday'], ['event', 'Custom event date']]), dob = input('date'), leapRule = select([['mar1', 'March 1'], ['feb28', 'February 28']]);
    const dobField = label('Date of birth', dob), leapLabel = label('For a February 29 birthday in a non-leap year, use', leapRule), status = el('p', { class: 'muted' }, 'Choose a date to see the countdown.');
    form.append(label('Count down to', type), dobField, leapLabel, status); leapRule.disabled = true; leapLabel.hidden = true;
    const isLeap = year => year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
    const utcDay = (year, month, day) => Date.UTC(year, month - 1, day) / 86400000;
    const draw = () => {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(dob.value)) { leapLabel.hidden = true; status.textContent = type.value === 'event' ? 'Choose a future event date.' : 'Choose your date of birth to see the next birthday.'; return; }
      const [birthYear, month, birthDay] = dob.value.split('-').map(Number), now = new Date();
      const parsed = new Date(birthYear, month - 1, birthDay), eventMode = type.value === 'event';
      if (parsed.getFullYear() !== birthYear || parsed.getMonth() !== month - 1 || parsed.getDate() !== birthDay || (!eventMode && birthYear > now.getFullYear())) { status.textContent = 'Enter a valid date.'; return; }
      const leapDay = month === 2 && birthDay === 29; leapRule.disabled = eventMode || !leapDay; leapLabel.hidden = eventMode || !leapDay;
      const today = utcDay(now.getFullYear(), now.getMonth() + 1, now.getDate());
      if (eventMode) {
        const target = utcDay(birthYear, month, birthDay), days = target - today;
        if (days < 0) { status.textContent = 'That event date has passed. Choose a future date.'; return; }
        if (days === 0) { status.textContent = 'The event is today.'; return; }
        const targetText = new Intl.DateTimeFormat(undefined, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(target * 86400000));
        status.textContent = `${days} ${days === 1 ? 'day' : 'days'} until your event (${targetText}).`; return;
      }
      const dateFor = year => leapDay && !isLeap(year)
        ? (leapRule.value === 'feb28' ? utcDay(year, 2, 28) : utcDay(year, 3, 1))
        : utcDay(year, month, birthDay);
      let year = now.getFullYear(), target = dateFor(year); if (target < today) target = dateFor(++year);
      const days = target - today;
      const targetText = new Intl.DateTimeFormat(undefined, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(target * 86400000));
      status.textContent = days === 0 ? 'Happy birthday! It is your birthday today.' : `${days} ${days === 1 ? 'day' : 'days'} until your next birthday (${targetText}).`;
    };
    type.addEventListener('change', () => { dobField.firstChild.textContent = type.value === 'event' ? 'Event date' : 'Date of birth'; draw(); });
    dob.addEventListener('input', draw); leapRule.addEventListener('change', draw); draw();
  }

  if (slug === 'percentage-fraction-converter') {
    const direction = select([['percent-fraction', 'Percentage to fraction'], ['fraction-percent', 'Fraction to percentage']]);
    const value = input('text', '12.5'), labelNode = label('Percentage (%)', value), convert = button('Convert', run), answer = el('div', { class: 'stack', 'aria-live': 'polite' });
    form.append(label('Conversion', direction), labelNode, convert, answer,
      el('p', { class: 'muted' }, 'Fractions are reduced to lowest terms. Decimal percentages are converted exactly; recurring percentage decimals are rounded to 8 places.'));
    const gcd = (a, b) => { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) [a, b] = [b, a % b]; return a; };
    const fractionText = (n, d) => { if (d < 0n) { n = -n; d = -d; } const g = gcd(n, d); n /= g; d /= g; return d === 1n ? String(n) : `${n}/${d}`; };
    direction.addEventListener('change', () => { labelNode.firstChild.textContent = direction.value === 'percent-fraction' ? 'Percentage (%)' : 'Fraction (a/b)'; value.value = ''; answer.replaceChildren(); });
    function run() {
      try {
        const raw = value.value.trim(); if (!raw || raw.length > 80) throw Error('Enter a value up to 80 characters long.');
        if (direction.value === 'percent-fraction') {
          const s = raw.replace(/%\s*$/, '').trim(); if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(s)) throw Error('Enter a percentage such as 12.5 or 12.5%.');
          const [whole, decimal = ''] = s.replace(/^[+-]/, '').split('.'); if (decimal.length > 18) throw Error('Use at most 18 decimal places.');
          const sign = s.startsWith('-') ? -1n : 1n, numerator = sign * BigInt((whole || '0') + decimal), denominator = 100n * (10n ** BigInt(decimal.length));
          const simplified = fractionText(numerator, denominator), numeric = Number(s) / 100;
          answer.replaceChildren(el('p', { class: 'result-row' }, `${s}% = ${simplified}`), el('p', { class: 'result-row' }, `Decimal: ${numeric.toLocaleString(undefined, { maximumFractionDigits: 12 })}`));
        } else {
          const m = raw.match(/^\s*([+-]?\d+)\s*\/\s*([+-]?\d+)\s*$/); if (!m) throw Error('Enter a fraction such as 3/8.');
          const n = BigInt(m[1]), d = BigInt(m[2]); if (!d) throw Error('The denominator cannot be zero.');
          const exact = n * 100n * 100000000n, quotient = exact / d, remainder = exact % d;
          const resultScaled = (quotient < 0n ? -quotient : quotient) + ((remainder < 0n ? -remainder : remainder) * 2n >= (d < 0n ? -d : d) ? 1n : 0n);
          const sign = exact < 0n ? '-' : '', whole = resultScaled / 100000000n, frac = String(resultScaled % 100000000n).padStart(8, '0').replace(/0+$/, '');
          const percent = `${sign}${whole}${frac ? '.' + frac : ''}%`;
          answer.replaceChildren(el('p', { class: 'result-row' }, `${fractionText(n, d)} = ${percent}`));
        }
      } catch (e) { answer.replaceChildren(el('p', { class: 'msg bad' }, e.message)); }
    }
    value.addEventListener('keydown', e => { if (e.key === 'Enter') run(); });
  }

  if (slug === 'uptime-sla-calculator') {
    const mode = select([['budget', 'Find downtime allowed from an uptime target'], ['actual', 'Find uptime from an outage']]);
    const period = select([['24', 'Day (24 hours)'], ['168', 'Week (168 hours)'], ['720', '30-day month (720 hours)'], ['2160', '90-day quarter (2,160 hours)'], ['8760', '365-day year (8,760 hours)'], ['custom', 'Custom period']]);
    const customHours = input('number', '720'), target = input('number', '99.9'), downDays = input('number', '0'), downHours = input('number', '0'), downMinutes = input('number', '0');
    const targetField = label('Target uptime (%)', target), daysField = label('Downtime (days)', downDays), hoursField = label('Downtime (hours)', downHours), minutesField = label('Downtime (minutes)', downMinutes), customField = label('Period length (hours)', customHours), out = el('div', { class: 'stack', 'aria-live': 'polite' });
    for (const n of [customHours, target, downDays, downHours, downMinutes]) { n.min = '0'; n.step = 'any'; }
    customHours.max = '876000'; target.max = '100'; downDays.max = '36500'; downHours.max = '876000'; downMinutes.max = '52560000';
    form.append(label('Calculation', mode), label('SLA period', period), customField, targetField, daysField, hoursField, minutesField, button('Calculate', calculate), out,
      el('p', { class: 'muted' }, 'The period is the exact interval you choose. This calculator does not monitor a service or interpret a contract.'));
    function sync() { customField.hidden = period.value !== 'custom'; targetField.hidden = mode.value !== 'budget'; for (const f of [daysField, hoursField, minutesField]) f.hidden = mode.value !== 'actual'; calculate(); }
    function formatDuration(totalSeconds) {
      let seconds = Math.round(totalSeconds), days = Math.floor(seconds / 86400); seconds %= 86400;
      const hours = Math.floor(seconds / 3600); seconds %= 3600; const mins = Math.floor(seconds / 60); seconds %= 60;
      return [days && `${days} d`, hours && `${hours} h`, mins && `${mins} min`, seconds && `${seconds} sec`].filter(Boolean).join(' ') || '0 sec';
    }
    function calculate() {
      const hours = period.value === 'custom' ? Number(customHours.value) : Number(period.value), total = hours * 3600;
      if (!Number.isFinite(total) || total <= 0) { out.replaceChildren(el('p', { class: 'msg bad' }, 'Enter a positive period length.')); return; }
      if (mode.value === 'budget') {
        const pct = Number(target.value); if (!Number.isFinite(pct) || pct < 0 || pct > 100) { out.replaceChildren(el('p', { class: 'msg bad' }, 'Enter an uptime target from 0 to 100%.')); return; }
        out.replaceChildren(el('p', { class: 'result-row' }, `Allowed downtime: ${formatDuration(total * (1 - pct / 100))}`), el('p', { class: 'muted' }, `${pct}% uptime over ${hours.toLocaleString()} hours.`));
      } else {
        const downtime = Number(downDays.value) * 86400 + Number(downHours.value) * 3600 + Number(downMinutes.value) * 60;
        if (!Number.isFinite(downtime) || downtime < 0 || downtime > total) { out.replaceChildren(el('p', { class: 'msg bad' }, 'Downtime must be between zero and the selected period length.')); return; }
        const uptime = (1 - downtime / total) * 100;
        const formatted = uptime.toFixed(6).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');
        out.replaceChildren(el('p', { class: 'result-row' }, `Availability: ${formatted}%`), el('p', { class: 'muted' }, `${formatDuration(downtime)} downtime in ${hours.toLocaleString()} hours.`));
      }
    }
    mode.addEventListener('change', sync); period.addEventListener('change', sync);
    for (const n of [customHours, target, downDays, downHours, downMinutes]) n.addEventListener('input', calculate);
    sync();
  }

  if (slug === 'google-serp-preview') {
    const title = input('text', 'Example page title | Free Online Tools'), url = input('url', 'https://example.com/sample-page/'), description = area('Describe what visitors can do on this page. Add a concise, useful summary.', 4);
    const preview = el('div', { class: 'panel stack' }), titlePreview = el('div'), urlPreview = el('div'), descPreview = el('div'), stats = el('p', { class: 'muted' }), mode = select([['desktop', 'Desktop preview'], ['mobile', 'Mobile preview']]);
    preview.style.cssText = 'max-width:600px;background:#fff';
    titlePreview.style.cssText = 'color:#1a0dab;font:20px Arial,sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis';
    urlPreview.style.cssText = 'color:#202124;font:14px Arial,sans-serif;overflow:hidden;text-overflow:ellipsis;white-space:nowrap';
    descPreview.style.cssText = 'color:#4d5156;font:14px Arial,sans-serif;line-height:1.45;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden';
    preview.append(titlePreview, urlPreview, descPreview); form.append(label('Page title', title), label('Page URL', url), label('Meta description', description), label('Preview size', mode), preview, stats);
    const canvas = document.createElement('canvas'), ctx = canvas.getContext('2d');
    const draw = () => {
      const pageUrl = url.value.trim();
      titlePreview.textContent = title.value || 'Your page title'; descPreview.textContent = description.value || 'Your page description will appear here.';
      try { const u = new URL(pageUrl); urlPreview.textContent = `${u.hostname}${u.pathname}`; } catch { urlPreview.textContent = pageUrl || 'example.com/page'; }
      const mobile = mode.value === 'mobile', titleLimit = mobile ? 340 : 580, descriptionLimit = mobile ? 600 : 920;
      preview.style.maxWidth = mobile ? '360px' : '600px';
      ctx.font = '20px Arial'; const titleWidth = ctx.measureText(title.value).width;
      ctx.font = '14px Arial'; const descriptionWidth = ctx.measureText(description.value).width;
      stats.textContent = `Approximate ${mobile ? 'mobile' : 'desktop'} pixel widths: title ${Math.round(titleWidth)} px (about ${titleLimit} px), description ${Math.round(descriptionWidth)} px (about ${descriptionLimit} px). Google may rewrite or truncate snippets differently.`;
    };
    for (const control of [title, url, description]) control.addEventListener('input', draw);
    mode.addEventListener('change', draw); draw();
  }

  if (slug === 'html-heading-outline-checker') {
    const html = area('<h1>Page title</h1>\n<h2>First section</h2>\n<h3>Subsection</h3>', 12), run = button('Check heading outline', inspect);
    form.append(label('Paste HTML to inspect', html), run);
    function inspect() {
      const doc = new DOMParser().parseFromString(html.value, 'text/html'), headings = [...doc.body.querySelectorAll('h1,h2,h3,h4,h5,h6')];
      const issues = [], rows = headings.map((node, index) => {
        const level = Number(node.tagName.slice(1)), text = node.textContent.trim().replace(/\s+/g, ' ');
        if (!text) issues.push(`Heading ${index + 1} (H${level}) is empty.`);
        if (index && level > Number(headings[index - 1].tagName.slice(1)) + 1) issues.push(`Heading level skips from H${headings[index - 1].tagName.slice(1)} to H${level}.`);
        return [`H${level}`, text || '(empty heading)'];
      });
      const h1Count = headings.filter(node => node.tagName === 'H1').length;
      if (!h1Count) issues.unshift('No H1 heading was found.');
      if (h1Count > 1) issues.unshift(`Found ${h1Count} H1 headings; review whether that structure is intentional.`);
      output.replaceChildren(el('p', { class: 'result-row' }, `${headings.length} headings found.`));
      if (issues.length) { const list = el('ul'); for (const issue of issues) list.append(el('li', {}, issue)); output.append(el('h3', {}, 'Review'), list); }
      else output.append(el('p', { class: 'result-row' }, 'No empty headings, missing H1, multiple H1s or skipped heading levels found.'));
      if (rows.length) output.append(table(['Level', 'Heading text'], rows));
    }
    run.addEventListener('click', inspect); inspect();
  }

  const calculatorTools = {
    'ctr-calculator': { title: 'Click-through rate', a: 'Clicks', b: 'Impressions', formula: (x, y) => `${(x / y * 100).toFixed(2)}%`, unit: 'clicks ÷ impressions × 100' },
    'cpc-calculator': { title: 'Average cost per click', a: 'Ad spend', b: 'Clicks', formula: (x, y) => (x / y).toLocaleString(undefined, { maximumFractionDigits: 4 }), unit: 'ad spend ÷ clicks' },
    'cpm-calculator': { title: 'Cost per thousand impressions', a: 'Ad spend', b: 'Impressions', formula: (x, y) => (x / y * 1000).toLocaleString(undefined, { maximumFractionDigits: 4 }), unit: 'ad spend ÷ impressions × 1,000' },
    'average-order-value-calculator': { title: 'Average order value', a: 'Total revenue', b: 'Completed orders', formula: (x, y) => (x / y).toLocaleString(undefined, { maximumFractionDigits: 2 }), unit: 'total revenue ÷ completed orders' },
  };
  if (calculatorTools[slug]) {
    const config = calculatorTools[slug], first = input('number', '0'), second = input('number', '0'), out = el('p', { class: 'result-row' });
    first.min = second.min = '0'; first.step = 'any';
    const integerInputs = slug === 'ctr-calculator' ? [first, second] : [second];
    second.step = '1'; if (slug === 'ctr-calculator') first.step = '1';
    form.append(label(config.a, first), label(config.b, second), button('Calculate', calculate), out,
      el('p', { class: 'muted' }, `Formula: ${config.unit}. Enter positive values for ${config.b.toLowerCase()}.`));
    function calculate() {
      const x = Number(first.value), y = Number(second.value);
      if (!Number.isFinite(x) || !Number.isFinite(y) || x < 0 || y <= 0 || integerInputs.some(field => !Number.isInteger(Number(field.value)))) { out.textContent = `Enter a non-negative ${config.a.toLowerCase()} and a positive ${config.b.toLowerCase()} value. Click and impression/order counts must be whole numbers.`; out.className = 'msg bad'; return; }
      out.textContent = `${config.title}: ${config.formula(x, y)}${slug === 'cpc-calculator' || slug === 'cpm-calculator' || slug === 'average-order-value-calculator' ? ' (in the same currency as the first input)' : ''}`;
      out.className = 'result-row';
    }
  }
}
