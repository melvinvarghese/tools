
import { $, controls, result, tool, field, fields, button, bar, note, h, number, select, live, check, validate, num, val, table, csv, download, loadLib } from './kit.js';

const money = n => n.toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2});
if(tool==='expense-report-generator'){
  const sample=['Travel','Client visit','2026-01-10','125.50'];
  const headings=['Category','Description','Date','Amount'];
  const rows=h('div',{class:'stack'});
  function addExpense(item=[]){
    const [category='',description='',date='',amount='']=item;
    const index=String(++rowNumber);
    const row=h('div',{class:'stack'},fields(
      field('category-'+index,'Category',category,{maxlength:80}),
      field('description-'+index,'Description',description,{required:true,maxlength:160}),
      field('date-'+index,'Date',date,{type:'date',required:true}),
      number('amount-'+index,'Amount',amount,0,1000000000,.01)
    ),button('Remove expense',()=>{row.remove();update();}));
    rows.append(row);
  }
  let rowNumber=0;
  controls.append(fields(field('employee','Employee or claimant','Alex Lee',{required:true,maxlength:120}),
    field('period','Reporting period','January 2026',{maxlength:120}),
    select('currency','Currency',['INR','USD','EUR','GBP','AED']),
    number('advance','Advance already paid',0,0,1000000000,.01)),rows,
    bar(button('Add expense',()=>{check(rows.children.length<200,'Use up to 200 expenses in one report.');addExpense();update();}),
      button('Download blank CSV template',()=>csv([headings],'expense-report-template'))));
  addExpense(sample);
  const update=live(()=>{
    check(rows.children.length,'Add at least one expense.');
    const items=[...rows.children].map(row=>[...row.querySelectorAll('input')].map(el=>el.value.trim()));
    check(items.every(r=>r[1]),'Enter a description for every expense.');
    const amounts=items.map(r=>Math.round(Number(r[3])*100));
    const total=amounts.reduce((a,b)=>a+b,0), balance=total-Math.round(num('advance')*100);
    const currency=val('currency');
    const balanceLabel=balance<0?'Advance to return':'Reimbursement due';
    const lines=[...items.map((row,i)=>[...row.slice(0,3),(amounts[i]/100).toFixed(2)])];
    const report=h('section',{id:'expense-print'},h('h2',{},'Expense report'),
      h('p',{},val('employee')+' · '+val('period')+' · '+currency),
      table(headings,lines),
      h('p',{},'Total expenses: '+money(total/100)+' '+currency),
      h('p',{},'Advance: '+money(num('advance'))+' '+currency),
      h('p',{},balanceLabel+': '+money(Math.abs(balance)/100)+' '+currency));
    result.append(report,bar(button('Print or save PDF',()=>window.print(),true),
      button('Download expense CSV',()=>csv([['Employee',val('employee')],['Period',val('period')],['Currency',currency],
        headings,...lines,['Total','','',(total/100).toFixed(2)],['Advance','','',num('advance').toFixed(2)],[balanceLabel,'','',(Math.abs(balance)/100).toFixed(2)]],tool))));
  });
}

if(tool==='financial-report-templates'){
  const templates={
    'Profit and loss':[
      ['Income and expenses','Amount'],['Net revenue',10000],['Cost of goods sold',4000],['Gross profit',{formula:'B2-B3',result:6000}],
      ['Operating expenses',2000],['Operating profit',{formula:'B4-B5',result:4000}],
      ['Interest and taxes',500],['Net profit',{formula:'B6-B7',result:3500}]
    ],
    'Balance sheet':[
      ['Account','Amount'],['Current assets',8000],['Noncurrent assets',12000],['Total assets',{formula:'SUM(B2:B3)',result:20000}],
      ['Current liabilities',5000],['Noncurrent liabilities',6000],['Equity',9000],['Liabilities plus equity',{formula:'SUM(B5:B7)',result:20000}],
      ['Balance check (expected zero)',{formula:'B4-B8',result:0}]
    ],
    'Cash flow':[
      ['Cash activity','Amount'],['Opening cash balance',3000],['Net cash from operations',2400],
      ['Net cash from investing',-1200],['Net cash from financing',500],['Net change in cash',{formula:'SUM(B3:B5)',result:1700}],
      ['Closing cash balance',{formula:'B2+B6',result:4700}]
    ]
  };
  controls.append(select('template','Preview a statement',Object.keys(templates)),
    note('Replace the sample inputs in Excel. Leave the formulas in place to recalculate totals.'));
  live(()=>{
    const rows=templates[val('template')];
    result.append(table(rows[0],rows.slice(1).map(([label,value])=>[label,money(typeof value==='number'?value:value.result)])));
  });
  controls.append(button('Download all three XLSX templates',async()=>{
    const Excel=await loadLib('exceljs'),book=new Excel.Workbook();
    for(const [name,rows] of Object.entries(templates)){
      const sheet=book.addWorksheet(name);
      sheet.addRows(rows);
      sheet.getRow(1).font={bold:true};
      sheet.getColumn(1).width=38;
      sheet.getColumn(2).width=20;
      sheet.getColumn(2).numFmt='#,##0.00;[Red](#,##0.00)';
      sheet.views=[{state:'frozen',ySplit:1}];
    }
    const type='application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
    download(new Blob([await book.xlsx.writeBuffer()],{type}),'financial-report-templates.xlsx');
  },true));
}
