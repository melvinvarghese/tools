
const sum = values => values.reduce((total, value) => total + value, 0);
function requireValue(ok, message) {
  if (!ok) throw Error(message);
}
function nonnegative(value, label) {
  requireValue(value >= 0, 'The inputs produce a negative ' + label.toLowerCase() + '. Check the period and amounts.');
  return {[label]: value};
}
function flow([opening, additions, outgoing], label) {
  return nonnegative(opening + additions - outgoing, label);
}
const opening = ([ending, purchases, cogs]) => nonnegative(ending + cogs - purchases, 'Beginning inventory');
const cogs = v => flow(v, 'Cost of goods sold');
function forecast([units, price, growth, months]) {
  const monthly = Array.from({length: months}, (_, i) => {
    const quantity = units * (1 + growth / 100) ** i;
    return [i + 1, quantity, quantity * price];
  });
  return { values: {'Total projected revenue': sum(monthly.map(row => row[2])), 'Projected units': sum(monthly.map(row => row[1]))},
    columns: ['Month', 'Projected units', 'Projected revenue'], rows: monthly };
}
function project([hours, rate, materials, other, overhead, contingency, markup]) {
  const direct = hours * rate + materials + other;
  const cost = direct * (1 + overhead/100) * (1 + contingency/100);
  return {'Direct cost':direct, 'Estimated cost':cost, 'Quote before tax':cost * (1+markup/100)};
}
function eoq([demand, ordering, carrying]) {
  const quantity = Math.sqrt(2 * demand * ordering / carrying);
  return {'Economic order quantity (units)':quantity, 'Orders per year at EOQ':quantity ? demand / quantity : 'Undefined at zero EOQ'};
}
function turnover([cost, start, end, days]) {
  const average = (start + end) / 2;
  requireValue(average>0,'Enter a positive average inventory value.');
  const turns = cost / average;
  return {'Average inventory':average,'Inventory turns':turns,'Days inventory outstanding': turns ? days / turns : 'Undefined with zero COGS'};
}
function moving([onHand, oldRate, receipt, newRate]) {
  const total = onHand + receipt;
  requireValue(total>0,'Enter at least one unit.');
  const cost = onHand * oldRate + receipt * newRate;
  return {'Units after receipt':total,'Inventory value':cost,'Weighted unit cost':cost/total};
}
function sellThrough([opening, received, sold]) {
  const available = opening + received;
  requireValue(available>0 && sold<=available,'Enter positive available stock and sales no greater than that stock.');
  return {'Available units':available,'Sell-through (%)':sold/available*100};
}
function fill([requested, fulfilled]) {
  requireValue(fulfilled<=requested,'First-shipment units cannot exceed requested units.');
  return {'Fill rate (%)':fulfilled/requested*100,'Units unfilled':requested-fulfilled};
}
function handling([minutes, rate, packing, other, markup]) {
  const cost = minutes/60*rate+packing+other;
  return {'Handling cost':cost,'Handling fee':cost*(1+markup/100)};
}
function prices([cost, wholesaleMarkup, retailMarkup, knownPrice, knownMargin]) {
  const wholesale=cost*(1+wholesaleMarkup/100);
  return {'Wholesale price':wholesale,'Retail price':wholesale*(1+retailMarkup/100),
    'Wholesale margin (%)':wholesale?(wholesale-cost)/wholesale*100:'Undefined at zero price',
    'Cost from known price and margin':knownPrice*(1-knownMargin/100)};
}
function bonus([wage, eligibility, ceiling, minimum, days, months, rate]) {
  requireValue(eligibility>0 && ceiling>0 && minimum>0,'Enter the applicable wage limits and minimum wage before calculating.');
  if(wage>eligibility || days<30) return {'Wage and workday check':'Outside the entered eligibility conditions'};
  requireValue(months>0 && wage>0,'Enter positive wages and paid months.');
  const base=Math.min(wage,Math.max(ceiling,minimum));
  return {'Monthly bonus base (₹)':base,'Rate-based estimate (₹)':base*months*rate/100,'Estimate with ₹100 floor before applicable adjustments (₹)':Math.max(100,base*months*rate/100)};
}
function eps([salary, credited, eligible, age]) {
  requireValue(eligible>=10 && credited>0,'This member pension estimate requires at least 10 years of eligible service and positive credited service.');
  const base=salary*credited/70;
  return {'Base monthly estimate (₹)':base,'After early pension reduction (₹)':base*(1-.04*(58-age))};
}
function nps([balance, contribution, years, annualRate, share, payout]) {
  const months=years*12, monthly=Math.expm1(Math.log1p(annualRate/100)/12);
  let corpus=balance;
  for(let i=0;i<months;i++)corpus=corpus*(1+monthly)+contribution;
  const annuity=corpus*share/100;
  return {'Principal contributed including opening balance (₹)':balance+contribution*months,
    'Projected corpus (₹)':corpus,'Allocated to annuity (₹)':annuity,'Remaining corpus (₹)':corpus-annuity,
    'Estimated monthly annuity (₹)':annuity*payout/1200};
}

export const businessCalculations = {
  'sales-revenue-forecast': {
    inputs: [
      ["Monthly units",100,0,1000000000000,"any"],
      ["Price per unit",25,0,1000000000000,"any"],
      ["Monthly unit growth (%)",5,-100,500,"any"],
      ["Months",12,1,60,1],
    ],
    calculate: v => (forecast(v)),
  },
  'project-cost-estimator': {
    inputs: [
      ["Labour hours",40,0,1000000000000,"any"],
      ["Hourly labour cost",30,0,1000000000000,"any"],
      ["Materials",500,0,1000000000000,"any"],
      ["Other direct costs",100,0,1000000000000,"any"],
      ["Overhead (%)",10,0,1000000000000,"any"],
      ["Contingency (%)",5,0,1000000000000,"any"],
      ["Markup (%)",20,0,1000000000000,"any"],
    ],
    calculate: v => (project(v)),
  },
  'economic-order-quantity-calculator': {
    inputs: [
      ["Annual demand (units)",10000,0,1000000000000,"any"],
      ["Cost per order",50,0,1000000000000,"any"],
      ["Annual holding cost per unit",2,0.000001,1000000000000,"any"],
    ],
    calculate: v => (eoq(v)),
  },
  'inventory-turnover-calculator': {
    inputs: [
      ["Cost of goods sold",120000,0,1000000000000,"any"],
      ["Opening inventory value",25000,0,1000000000000,"any"],
      ["Closing inventory value",35000,0,1000000000000,"any"],
      ["Days in period",365,1,366,1],
    ],
    calculate: v => (turnover(v)),
  },
  'days-inventory-outstanding-calculator': {
    inputs: [
      ["Inventory turns in period",4,0.000001,1000000000000,"any"],
      ["Days in period",365,1,366,1],
    ],
    calculate: v => ({'Days inventory outstanding':v[1]/v[0]}),
  },
  'average-inventory-calculator': {
    inputs: [
      ["Opening inventory",10000,0,1000000000000,"any"],
      ["Closing inventory",14000,0,1000000000000,"any"],
    ],
    calculate: v => ({'Average inventory':(v[0]+v[1])/2}),
  },
  'beginning-inventory-calculator': {
    inputs: [
      ["Ending inventory",14000,0,1000000000000,"any"],
      ["Net inventory purchases",6000,0,1000000000000,"any"],
      ["Cost of goods sold",10000,0,1000000000000,"any"],
    ],
    calculate: v => (opening(v)),
  },
  'cost-of-goods-sold-calculator': {
    inputs: [
      ["Opening inventory",10000,0,1000000000000,"any"],
      ["Net inventory purchases",25000,0,1000000000000,"any"],
      ["Ending inventory",8000,0,1000000000000,"any"],
    ],
    calculate: v => (cogs(v)),
  },
  'lead-time-calculator': {
    inputs: [
      ["Order preparation days",1,0,1000000000000,"any"],
      ["Production days",7,0,1000000000000,"any"],
      ["Transit days",4,0,1000000000000,"any"],
      ["Receiving days",1,0,1000000000000,"any"],
    ],
    calculate: v => ({'Total lead time (days)':sum(v)}),
  },
  'inventory-cost-calculator': {
    inputs: [
      ["Received units",100,1,1000000000000,"any"],
      ["Purchase total",2000,0,1000000000000,"any"],
      ["Freight",150,0,1000000000000,"any"],
      ["Duty",100,0,1000000000000,"any"],
      ["Other landed costs",50,0,1000000000000,"any"],
    ],
    calculate: v => ({'Total landed cost':sum(v.slice(1)),'Cost per received unit':sum(v.slice(1))/v[0]}),
  },
  'finished-goods-inventory-calculator': {
    inputs: [
      ["Opening finished goods",10000,0,1000000000000,"any"],
      ["Cost of goods manufactured",20000,0,1000000000000,"any"],
      ["Cost of goods sold",24000,0,1000000000000,"any"],
    ],
    calculate: v => (flow(v,'Closing finished goods')),
  },
  'raw-materials-inventory-calculator': {
    inputs: [
      ["Opening raw materials",6000,0,1000000000000,"any"],
      ["Net materials purchases",12000,0,1000000000000,"any"],
      ["Ending raw materials",4000,0,1000000000000,"any"],
    ],
    calculate: v => (flow(v,'Raw materials used')),
  },
  'work-in-progress-calculator': {
    inputs: [
      ["Opening WIP",4000,0,1000000000000,"any"],
      ["Materials used",6500,0,1000000000000,"any"],
      ["Direct labour",4500,0,1000000000000,"any"],
      ["Manufacturing overhead",2500,0,1000000000000,"any"],
      ["Cost of completed production",12000,0,1000000000000,"any"],
    ],
    calculate: v => (flow([v[0],sum(v.slice(1,4)),v[4]],'Closing work in progress')),
  },
  'moving-average-cost-calculator': {
    inputs: [
      ["Existing units",100,0,1000000000000,"any"],
      ["Existing cost per unit",5,0,1000000000000,"any"],
      ["Received units",50,0,1000000000000,"any"],
      ["Receipt cost per unit",8,0,1000000000000,"any"],
    ],
    calculate: v => (moving(v)),
  },
  'gmroi-calculator': {
    inputs: [
      ["Net sales",90000,0,1000000000000,"any"],
      ["Cost of goods sold",60000,0,1000000000000,"any"],
      ["Average inventory at cost",20000,0.000001,1000000000000,"any"],
    ],
    calculate: v => ({'Gross profit':v[0]-v[1],'GMROI':(v[0]-v[1])/v[2]}),
  },
  'weeks-on-hand-calculator': {
    inputs: [
      ["Units on hand",240,0,1000000000000,"any"],
      ["Average weekly units sold",60,0.000001,1000000000000,"any"],
    ],
    calculate: v => ({'Weeks on hand':v[0]/v[1]}),
  },
  'sell-through-rate-calculator': {
    inputs: [
      ["Opening units",100,0,1000000000000,"any"],
      ["Units received",50,0,1000000000000,"any"],
      ["Units sold",120,0,1000000000000,"any"],
    ],
    calculate: v => (sellThrough(v)),
  },
  'fill-rate-calculator': {
    inputs: [
      ["Units requested",500,1,1000000000000,"any"],
      ["Units filled on first shipment",470,0,1000000000000,"any"],
    ],
    calculate: v => (fill(v)),
  },
  'inventory-carrying-cost-calculator': {
    inputs: [
      ["Average inventory value",50000,0.000001,1000000000000,"any"],
      ["Storage",3500,0,1000000000000,"any"],
      ["Capital cost",2000,0,1000000000000,"any"],
      ["Insurance and services",1000,0,1000000000000,"any"],
      ["Shrinkage and obsolescence",1500,0,1000000000000,"any"],
    ],
    calculate: v => ({'Total carrying cost':sum(v.slice(1)),'Carrying cost (%)':sum(v.slice(1))/v[0]*100}),
  },
  'handling-fee-calculator': {
    inputs: [
      ["Handling minutes",10,0,1000000000000,"any"],
      ["Hourly labour cost",24,0,1000000000000,"any"],
      ["Packing materials",2,0,1000000000000,"any"],
      ["Other handling cost",1,0,1000000000000,"any"],
      ["Markup (%)",20,0,1000000000000,"any"],
    ],
    calculate: v => (handling(v)),
  },
  'wholesale-retail-price-calculator': {
    inputs: [
      ["Unit cost",20,0,1000000000000,"any"],
      ["Wholesale markup (%)",50,0,1000000000000,"any"],
      ["Retail markup on wholesale (%)",40,0,1000000000000,"any"],
      ["Known selling price",30,0,1000000000000,"any"],
      ["Known margin (%)",33.333333,-1000,100,"any"],
    ],
    calculate: v => (prices(v)),
  },
  'statutory-bonus-calculator': {
    inputs: [
      ["Monthly eligible wages (₹)",15000,0,1000000000000,"any"],
      ["Applicable eligibility ceiling (₹)",0,0,1000000000000,"any"],
      ["Notified monthly calculation ceiling (₹)",0,0,1000000000000,"any"],
      ["Applicable monthly minimum wage (₹)",0,0,1000000000000,"any"],
      ["Qualifying days worked",300,0,366,1],
      ["Paid months at this wage",12,0,12,"any"],
      ["Bonus rate (%)",8.333333333333,8.333333333333,20,"any"],
    ],
    calculate: v => (bonus(v)),
  },
  'eps-pension-calculator': {
    inputs: [
      ["Pensionable monthly salary (₹)",15000,0,1000000000000,"any"],
      ["Credited pensionable service (years)",20,0,60,"any"],
      ["Eligible service (years)",20,0,60,"any"],
      ["Age at pension start",58,50,58,1],
    ],
    calculate: v => (eps(v)),
  },
  'nps-calculator': {
    inputs: [
      ["Existing corpus (₹)",0,0,1000000000000,"any"],
      ["Monthly contribution (₹)",5000,0,1000000000000,"any"],
      ["Years contributing",25,0,70,1],
      ["Assumed annual investment return (%)",8,-99,100,"any"],
      ["Corpus used for annuity (%)",40,0,100,"any"],
      ["Assumed annual annuity payout (%)",6,0,100,"any"],
    ],
    calculate: v => (nps(v)),
  },
};
