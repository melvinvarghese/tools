// Stamp duty and registration fee for the common property deeds in Kerala. The rates can be edited.
import { $, controls, result, fields, number, select, metrics, table, note, check, num, val, live } from './kit.js';

// duty %, smallest duty in rupees, registration %, and the step the value is rounded up to for the duty
const DEEDS = {
  sale: ['Sale deed (land, house or resale flat)', 8, 0, 2, 100],
  flat: ['New flat, within 6 months of getting its house number', 7, 0, 2, 100],
  family: ['Gift or settlement to a family member', 0.2, 1000, 1, 1000],
  gift: ['Gift to someone outside the family', 8, 0, 2, 100],
};
const rupees = (n) => `₹${Math.round(n).toLocaleString('en-IN')}`;
controls.append(
  select('deed', 'Type of deed', Object.entries(DEEDS).map(([id, [name]]) => [id, name])),
  fields(number('price', 'Price in the deed (₹)', 5000000, 0, 1e11), number('fair', 'Government fair value (₹)', 0, 0, 1e11)),
  fields(number('duty', 'Stamp duty (%)', 8, 0, 100), number('least', 'Lowest stamp duty (₹)', 0, 0, 1e7), number('fee', 'Registration fee (%)', 2, 0, 100), number('other', 'Document writer and other costs (₹)', 0, 0, 1e8)));
$('#deed').addEventListener('input', () => { [, $('#duty').value, $('#least').value, $('#fee').value] = DEEDS[val('deed')]; });

live(() => {
  const value = Math.max(num('price'), num('fair')), step = DEEDS[val('deed')][4];
  check(value > 0, 'Enter the price or the fair value.');
  const duty = Math.ceil(Math.max(num('least'), (Math.ceil(value / step) * step * num('duty')) / 100) - 1e-6), fee = Math.ceil((value * num('fee')) / 100 - 1e-6), total = duty + fee + num('other');
  result.append(
    metrics([['Stamp duty', rupees(duty)], ['Registration fee', rupees(fee)], ['Total to keep ready', rupees(total)]]),
    table(['', 'Amount'], [['Value used', `${rupees(value)} (${num('fair') > num('price') ? 'the fair value, because it is higher' : 'the price in the deed'})`], [`Stamp duty at ${num('duty')}%`, rupees(duty)], [`Registration fee at ${num('fee')}%`, rupees(fee)], ...(num('other') ? [['Other costs', rupees(num('other'))]] : []), ['Total', rupees(total)]]),
    note('The rates were collected in December 2026 from published property guides, not from the Registration Department itself. Check them with your Sub-Registrar Office before you pay, and change them above if they differ.'));
});