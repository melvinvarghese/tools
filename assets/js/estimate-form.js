import { $, h, copy } from './site.js';
import { calculators } from './duration-estimates.js';

const form = $('#estimate');
const tool = document.body.dataset.tool;
const output = $('#answers');
const error = $('#problem');
const retirement = form.querySelector('input[type=date]');
if (retirement) {
  const date = new Date();
  date.setFullYear(date.getFullYear()+10);
  retirement.defaultValue = [date.getFullYear(), String(date.getMonth()+1).padStart(2,'0'), String(date.getDate()).padStart(2,'0')].join('-');
}

function render() {
  output.replaceChildren();
  error.hidden = true;
  $('#copy').disabled = true;
  try {
    const values = {};
    for (const el of form.elements) {
      if (!el.name) continue;
      if (!el.validity.valid) throw new Error(el.labels[0].textContent + ' — ' + el.validationMessage);
      values[el.name] = el.type === 'number' ? el.valueAsNumber : el.value;
    }
    const results = calculators[tool](values, new Date());
    for (const [label,value] of Object.entries(results)) {
      output.append(h('div',{class:'stat'},h('span',{},label),h('b',{},value)));
    }
    $('#copy').disabled = false;
    $('#copy').onclick = () => copy(Object.entries(results).map(([k,v])=>k+' — '+v).join('\n'));
  } catch (e) {
    error.textContent = e.message;
    error.hidden = false;
  }
}
form.addEventListener('input', render);
form.addEventListener('submit', e => e.preventDefault());
form.addEventListener('reset', () => setTimeout(render,0));
render();
if (tool==='time-until-calculator' || tool==='hours-from-now') setInterval(render,1000);
if (retirement) setInterval(render,60000);
