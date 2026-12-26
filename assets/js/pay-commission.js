// 8th Pay Commission estimate. Nothing here is official yet, so every assumption can be changed.
import { $, h, controls, result, fields, number, select, button, metrics, table, note, num, val, live } from './kit.js';

const FACTORS = [1.83, 1.92, 2.28, 2.57, 2.86, 3, 3.833];
const rupees = (n) => `₹${Math.round(n).toLocaleString('en-IN')}`;
controls.append(
  fields(select('who', 'I am', [['staff', 'A working employee'], ['pensioner', 'A pensioner']]), number('basic', 'Present basic pay or pension (₹ a month)', 35400, 1, 1000000), number('factor', 'Fitment factor', 2.28, 1, 5)),
  h('div', { class: 'btn-group' }, FACTORS.map((f) => button(String(f), () => { $('#factor').value = f; $('#factor').dispatchEvent(new Event('input', { bubbles: true })); }))),
  fields(number('da', 'Present DA or DR (%)', 63, 0, 200), number('newda', 'DA or DR under the new pay (%)', 0, 0, 200), select('city', 'City for HRA', [['x', 'X, largest cities'], ['y', 'Y, other cities'], ['z', 'Z, everywhere else'], ['none', 'No HRA']])),
  fields(number('hra', 'Present HRA (%)', 30, 0, 100), number('newhra', 'HRA under the new pay (%)', 24, 0, 100), number('travel', 'Present transport allowance, without DA (₹)', 0, 0, 100000)));
const HRA = { x: [30, 24], y: [20, 16], z: [10, 8], none: [0, 0] };
$('#city').addEventListener('input', () => { [$('#hra').value, $('#newhra').value] = HRA[val('city')]; });
$('#who').addEventListener('input', () => { for (const id of ['city', 'hra', 'newhra', 'travel']) { $(`#${id}`).disabled = val('who') === 'pensioner'; $(`#${id}`).parentElement.hidden = val('who') === 'pensioner'; } });

function estimate(factor) {
  const staff = val('who') === 'staff', basic = num('basic'), da = num('da') / 100, newDa = num('newda') / 100, travel = staff ? num('travel') : 0;
  const now = { basic, da: basic * da, hra: staff ? (basic * num('hra')) / 100 : 0, travel: travel * (1 + da) };
  const b = Math.round(basic * factor), then = { basic: b, da: b * newDa, hra: staff ? (b * num('newhra')) / 100 : 0, travel: travel * (1 + da) };
  const sum = (o) => o.basic + o.da + o.hra + o.travel;
  return { now, then, before: sum(now), after: sum(then), rise: sum(then) - sum(now) };
}
const share = (e) => `${e.rise < 0 ? '−' : '+'}${Math.abs((e.rise / e.before) * 100).toFixed(1)}%`;
const money = (n) => (n < 0 ? `−${rupees(-n)}` : rupees(n));
live(() => {
  const e = estimate(num('factor')), staff = val('who') === 'staff';
  const rows = [[staff ? 'Basic pay' : 'Basic pension', 'basic'], [staff ? 'DA' : 'DR', 'da'], ...(staff ? [['HRA', 'hra'], ['Transport allowance with DA', 'travel']] : [])];
  result.append(
    metrics([[staff ? 'New basic pay' : 'New basic pension', rupees(e.then.basic)], ['New monthly total', rupees(e.after)], ['Real change each month', `${money(e.rise)} (${share(e)})`]]),
    table(['', 'Now', 'Estimate'], [...rows.map(([name, k]) => [name, rupees(e.now[k]), rupees(e.then[k])]), ['Total before deductions', rupees(e.before), rupees(e.after)]]),
    h('h2', {}, 'With other fitment factors'),
    table(['Factor', staff ? 'New basic pay' : 'New basic pension', 'New total', 'Real change'], FACTORS.map((f) => { const x = estimate(f); return [String(f), rupees(x.then.basic), rupees(x.after), `${money(x.rise)} (${share(x)})`]; })),
    note('This is an estimate. The government has not announced a fitment factor. The new HRA rates, and DA starting again from 0%, are assumptions you can change. Transport allowance is kept as it is now.'));
});