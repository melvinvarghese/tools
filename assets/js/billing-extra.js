import { $,tool,controls } from './kit.js';
import { bill } from './bill.js';
const host=$('#workspace');
host.className='stack';
host.id='bill';
host.replaceChildren();
bill(tool==='proforma-invoice-generator'?'proforma':'credit',host);
