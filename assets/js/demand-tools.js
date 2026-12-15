// Browser-only calculators and reference converters. No data leaves this page.
const slug = document.body.dataset.tool;
const root = document.querySelector('#new-tool');
if (root) {
  const fields = document.createElement('div'); fields.className = 'row';
  const result = document.createElement('div'); result.className = 'stack'; result.setAttribute('aria-live', 'polite');
  root.append(fields, result);
  const specs = {
    'net-worth-calculator': [['cash','Cash and savings',1000],['investments','Investments',0],['property','Property value',0],['vehicles','Vehicle value',0],['otherAssets','Other assets',0],['mortgages','Mortgages and secured debt',0],['loans','Loans and credit balances',0],['otherDebts','Other debts',0]],
    'emergency-fund-calculator': [['expenses','Essential monthly expenses',30000],['months','Months to cover',6],['saved','Current emergency savings',0]],
    'simple-interest-calculator': [['principal','Principal',10000],['rate','Annual interest rate (%)',5],['time','Time period',2],['unit','Time unit','Year', ['Year','Month','Day']]],
    'tv-size-calculator': [['diagonal','Screen diagonal',55],['unit','Measurement unit','inches',['inches','cm']],['distance','Viewing distance (optional)',0]],
    'shoe-size-converter': [['system','Input sizing system','EU',['EU','US men','US women','UK']],['size','Shoe size',42]],
    'dividend-calculator': [['shares','Number of shares',100],['dividend','Annual dividend per share',2],['frequency','Payments per year',4]],
    'body-fat-calculator': [['category','Formula category','Men',['Men','Women']],['height','Height (cm)',175],['waist','Waist circumference (cm)',85],['neck','Neck circumference (cm)',38],['hip','Hip circumference (cm; women only)',95]],
    'solar-panel-calculator': [['usage','Monthly electricity use (kWh)',300],['sun','Peak sun hours per day',4],['panel','Panel rating (W)',400],['loss','System loss allowance (%)',20]],
    'roofing-material-calculator': [['length','Building length (m)',10],['width','Building width (m)',8],['rise','Roof rise per 12 units of run',4],['waste','Extra material allowance (%)',10],['coverage','Coverage per pack (m²; optional)',3]],
    'sod-calculator': [['length','Lawn length (m)',10],['width','Lawn width (m)',8],['pieceL','Sod piece length (cm)',60],['pieceW','Sod piece width (cm)',40],['waste','Extra allowance (%)',5]],
  };
  const controls = {};
  for (const [id,label,initial,choices] of specs[slug] || []) {
    const wrap=document.createElement('label');wrap.className='field';wrap.append(document.createTextNode(label));
    const input=choices ? document.createElement('select') : document.createElement('input');
    input.id=id;
    if(choices){for(const choice of choices){const option=document.createElement('option');option.value=choice;option.textContent=choice;input.append(option);}input.value=initial;}
    else {input.type='number';input.min='0';input.step='any';input.inputMode='decimal';input.value=initial;}
    wrap.append(input);fields.append(wrap);controls[id]=input;
  }
  const n=(id)=>Number(controls[id]?.value);
  const fmt=(x,d=2)=>Number(x).toLocaleString('en-US',{maximumFractionDigits:d});
  function show(rows){result.replaceChildren();for(const [label,value] of rows){const p=document.createElement('p');p.className='result-row';const strong=document.createElement('strong');strong.textContent=`${label}: `;p.append(strong,document.createTextNode(String(value)));result.append(p);}}
  function calculate(){
    try {
      const ids=Object.keys(controls).filter(id=>controls[id].type==='number');
      if(ids.some(id=>!Number.isFinite(n(id))||n(id)<0))throw Error('Enter valid values of zero or more.');
      const add=(label,value)=>rows.push([label,value]); let rows=[];
      switch(slug){
        case 'net-worth-calculator': {const assets=['cash','investments','property','vehicles','otherAssets'].reduce((s,id)=>s+n(id),0),debts=['mortgages','loans','otherDebts'].reduce((s,id)=>s+n(id),0);add('Total assets',fmt(assets));add('Total debts',fmt(debts));add('Estimated net worth',fmt(assets-debts));break;}
        case 'emergency-fund-calculator': {if(!n('months'))throw Error('Months to cover must be greater than zero.');const target=n('expenses')*n('months'),gap=Math.max(0,target-n('saved'));add('Chosen target',fmt(target));add('Savings still needed',fmt(gap));add('Current savings exceed target by',fmt(Math.max(0,n('saved')-target)));break;}
        case 'simple-interest-calculator': {const years=controls.unit.value==='Year'?n('time'):controls.unit.value==='Month'?n('time')/12:n('time')/365,interest=n('principal')*n('rate')/100*years;add('Simple interest',fmt(interest));add('Principal plus interest',fmt(n('principal')+interest));add('Time converted to years',fmt(years,4));break;}
        case 'tv-size-calculator': {const factor=controls.unit.value==='inches'?1:1/2.54,diag=n('diagonal')*factor;if(!diag)throw Error('Screen diagonal must be greater than zero.');const width=diag*16/Math.sqrt(337),height=diag*9/Math.sqrt(337),unit=controls.unit.value==='inches'?'in':'cm',dist=n('distance')*factor;add('Approx. 16:9 screen width',`${fmt(width)} ${unit}`);add('Approx. 16:9 screen height',`${fmt(height)} ${unit}`);if(dist>0)add('Screen diagonal range for entered distance',`${fmt(dist/1.6)}–${fmt(dist/1.2)} ${unit} (approx. 30°–40° field of view)`);add('Note','Viewing-distance ranges are preference-based estimates, not fixed rules.');break;}
        case 'shoe-size-converter': {const chart=[{EU:35,'US men':3,'US women':5,UK:2.5},{EU:36,'US men':4,'US women':6,UK:3.5},{EU:37,'US men':5,'US women':6.5,UK:4},{EU:38,'US men':5.5,'US women':7.5,UK:5},{EU:39,'US men':6.5,'US women':8.5,UK:6},{EU:40,'US men':7.5,'US women':9,UK:6.5},{EU:41,'US men':8,'US women':10,UK:7.5},{EU:42,'US men':9,'US women':11,UK:8},{EU:43,'US men':10,'US women':11.5,UK:9},{EU:44,'US men':10.5,'US women':12.5,UK:9.5},{EU:45,'US men':11.5,'US women':13.5,UK:10.5},{EU:46,'US men':12,'US women':14,UK:11},{EU:47,'US men':13,'US women':15,UK:12},{EU:48,'US men':14,'US women':16,UK:13}];const system=controls.system.value,size=n('size');if(!Number.isFinite(size))throw Error('Enter a valid shoe size.');const match=chart.reduce((best,row)=>Math.abs(row[system]-size)<Math.abs(best[system]-size)?row:best,chart[0]);add('Approximate EU size',match.EU);add('Approximate US men size',match['US men']);add('Approximate US women size',match['US women']);add('Approximate UK size',match.UK);add('Chart match',`${system} ${match[system]} (nearest listed size)`);break;}
        case 'dividend-calculator': {if(!n('frequency')||!Number.isInteger(n('frequency')))throw Error('Payments per year must be a positive whole number.');const annual=n('shares')*n('dividend');add('Estimated annual dividends',fmt(annual));add('Average monthly amount',fmt(annual/12));add('Estimated amount per payment',fmt(annual/n('frequency')));add('Note','Uses your inputs only; dividends can change and are not guaranteed.');break;}
        case 'body-fat-calculator': {const h=n('height')/2.54,waist=n('waist')/2.54,neck=n('neck')/2.54;if(!h||!neck||!waist)throw Error('Height, waist and neck must be greater than zero.');let denominator;if(controls.category.value==='Men'){if(waist<=neck)throw Error('For this formula, waist circumference must exceed neck circumference.');denominator=1.0324-0.19077*Math.log10(waist-neck)+0.15456*Math.log10(h);}else{const hip=n('hip')/2.54;if(!hip||waist+hip<=neck)throw Error('Enter a valid hip measurement; waist plus hip must exceed neck.');denominator=1.29579-0.35004*Math.log10(waist+hip-neck)+0.221*Math.log10(h);}const bf=495/denominator-450;if(!Number.isFinite(bf)||bf<0||bf>75)throw Error('These measurements produce an implausible result. Check units and measurements.');add('Estimated body fat',`${fmt(bf)}%`);add('Method','Classic US Navy circumference equation; estimate only.');break;}
        case 'solar-panel-calculator': {if(!n('sun')||!n('panel')||n('loss')>=100)throw Error('Sun hours and panel wattage must be positive; system loss must be under 100%.');const daily=n('usage')/30,kw=daily/(n('sun')*(1-n('loss')/100)),count=Math.ceil(kw*1000/n('panel'));add('Estimated daily energy use',`${fmt(daily)} kWh`);add('Estimated panel capacity needed',`${fmt(kw,2)} kW`);add('Panels at entered wattage',count);add('Note','Simplified estimate. Seasonal sun, shading, roof direction and local conditions change production.');break;}
        case 'roofing-material-calculator': {if(!n('length')||!n('width')||!n('coverage'))throw Error('Length, width and pack coverage must be greater than zero.');const pitchFactor=Math.sqrt(1+(n('rise')/12)**2),area=n('length')*n('width')*pitchFactor*(1+n('waste')/100),packs=Math.ceil(area/n('coverage'));add('Estimated sloped roof area with allowance',`${fmt(area)} m²`);add('Roofing squares (100 sq ft each)',fmt(area/9.290304));add('Packs at entered coverage',packs);add('Note','Assumes a simple two-sided roof with no overhang measurement; complex shapes need extra planning.');break;}
        case 'sod-calculator': {if(!n('pieceL')||!n('pieceW'))throw Error('Sod piece dimensions must be greater than zero.');const area=n('length')*n('width'),pieceArea=n('pieceL')*n('pieceW')/10000,pieces=Math.ceil(area*(1+n('waste')/100)/pieceArea);add('Lawn area',`${fmt(area)} m²`);add('Sod pieces including allowance',pieces);add('Area ordered',`${fmt(pieces*pieceArea)} m²`);break;}
      }
      show(rows);
    } catch(error){show([['Check your inputs',error.message]]);}
  }
  fields.addEventListener('input',calculate);fields.addEventListener('change',calculate);calculate();
}
