
import { $, h, controls, result, tool, area, file, fields, select, button, bar, table, val, check, note, csv, problem } from './kit.js';
import { parseCsv } from './csv.js';

const mapper=tool==='csv-column-mapper';
const sample='Product,Region,Sales,Returns\nPen,East,12,1\nPen,West,8,0\nPaper,East,15,2';
const setup=h('div',{class:'stack'});
controls.append(file('csv-file','Choose a CSV or TSV file','.csv,.tsv,.txt',async f=>{
  check(f.size<=5*1024*1024,'Choose a file up to 5 MiB.');
  $('#source').value=await f.text();
  prepare();
}),area('source','Delimited data with headers',sample,6),
select('delimiter','Input delimiter',[['comma','Comma'],['tab','Tab'],['semi','Semicolon']]),
button('Load columns',prepare),setup);
for(const id of ['source','delimiter'])$('#'+id).addEventListener('input',()=>{
  setup.replaceChildren();result.replaceChildren();problem();
});

function preview(headers, rows){
  result.replaceChildren(note(rows.length+' rows · '+headers.length+' columns. Showing up to 12 columns and 20 rows.'),
    table(headers.slice(0,12),rows.slice(0,20).map(r=>r.slice(0,12))),
    button('Download CSV',()=>csv([headers,...rows],tool),true));
}
const label=(text,control)=>h('label',{},text,control);
const pick=(title,columns,multiple=false)=>label(title,h('select',multiple?{multiple:true,size:Math.min(8,columns.length)}:{},
  columns.map((name,index)=>h('option',{value:index},name))));
function prepare(){
  setup.replaceChildren();result.replaceChildren();problem();
  try{
    const data=$('#source').value.replace(/^\ufeff/,'');
    check(data.length<=5*1024*1024,'Use at most 5 MiB of pasted data.');
    const [headers,...rows]=parseCsv(data,{comma:',',tab:'\t',semi:';'}[val('delimiter')],{strict:true});
    check(headers?.length&&rows.length&&rows.length<=25000&&headers.length<=120,'Use a header and up to 25,000 rows and 120 columns.');
    check(headers.every(c=>c.trim())&&new Set(headers.map(c=>c.trim())).size===headers.length,'Give every column a distinct, nonblank header.');
    check(rows.every(r=>r.length===headers.length),'Every row must have the same number of fields as the header.');
    if(mapper)configureMapper(headers,rows);else configurePivot(headers,rows);
  }catch(error){problem(error);}
}
function configureMapper(headers,rows){
  const list=h('div',{class:'stack'}), columns=headers.map((name,index)=>({name,index,keep:true}));
  function draw(){
    list.replaceChildren();
    columns.forEach((col,i)=>{
      const up=button('Up',()=>move(i,-1)),down=button('Down',()=>move(i,1));
      up.disabled=i===0;down.disabled=i===columns.length-1;
      up.setAttribute('aria-label','Move '+headers[col.index]+' up');
      down.setAttribute('aria-label','Move '+headers[col.index]+' down');
      const keep=h('input',{type:'checkbox',checked:col.keep,onchange:e=>{col.keep=e.target.checked;result.replaceChildren();}});
      const name=h('input',{type:'text',value:col.name,oninput:e=>{col.name=e.target.value;result.replaceChildren();}});
      list.append(fields(h('label',{class:'check'},keep,' Keep '+headers[col.index]),label('Rename '+headers[col.index],name),bar(up,down)));
    });
  }
  function move(i,delta){
    [columns[i],columns[i+delta]]=[columns[i+delta],columns[i]];
    result.replaceChildren();draw();
  }
  setup.append(list,button('Preview mapped data',()=>{
    result.replaceChildren();
    const kept=columns.filter(c=>c.keep),names=kept.map(c=>c.name.trim());
    check(names.length&&names.every(Boolean)&&new Set(names).size===names.length,'Keep at least one column and give kept columns distinct names.');
    preview(names,rows.map(row=>kept.map(c=>row[c.index])));
  },true));
  draw();
}
function configurePivot(headers,rows){
  const mode=select('mode','Operation',['Pivot','Unpivot']);
  const group=pick('Row group',headers),column=pick('Column group',headers),value=pick('Value column',headers);
  column.lastChild.selectedIndex=Math.min(1,headers.length-1);value.lastChild.selectedIndex=Math.min(2,headers.length-1);
  const metric=select('aggregate','Aggregate',['Sum','Count rows','Average']);
  const keep=pick('Keep columns',headers,true), change=pick('Columns to unpivot',headers,true);
  keep.lastChild.options[0].selected=true;
  for(const option of [...change.lastChild.options].slice(1))option.selected=true;
  const pivot=fields(group,column,value,metric),unpivot=fields(keep,change);
  unpivot.hidden=true;
  mode.onchange=()=>{pivot.hidden=val('mode')!=='Pivot';unpivot.hidden=!pivot.hidden;result.replaceChildren();};
  setup.append(mode,pivot,unpivot,note('For unpivot, hold Ctrl or Command to select multiple columns.'),
    button('Preview result',()=>{
      result.replaceChildren();
      if(val('mode')==='Unpivot'){
        const chosen=el=>[...el.lastChild.selectedOptions].map(o=>Number(o.value));
        const ids=chosen(keep),values=chosen(change);
        check(values.length&&ids.every(i=>!values.includes(i))&&values.length*rows.length<=100000,'Separate kept and measured columns and limit output to 100,000 rows.');
        const names=ids.map(i=>headers[i]);
        const fresh=base=>{let n=base;while(names.includes(n))n+=' (field)';names.push(n);};
        fresh('Attribute');fresh('Value');
        return preview(names,rows.flatMap(row=>values.map(i=>[...ids.map(j=>row[j]),headers[i],row[i]])));
      }
      const rowIdx=+group.lastChild.value,colIdx=+column.lastChild.value,valIdx=+value.lastChild.value;
      check(rowIdx!==colIdx,'Select different row and column groups.');
      const colNames=new Set(),groups=new Map(),aggregate=val('aggregate');
      for(const row of rows){
        const left=row[rowIdx],top=row[colIdx],raw=row[valIdx].trim();
        colNames.add(top);
        if(!groups.has(left))groups.set(left,new Map());
        const cells=groups.get(left);
        if(!cells.has(top))cells.set(top,[0,0]);
        const cell=cells.get(top);
        if(aggregate==='Count rows'){cell[1]++;continue;}
        if(!raw)continue;
        check(/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(raw)&&Number.isFinite(Number(raw)),'Use a numeric value column for Sum or Average.');
        cell[0]+=Number(raw);cell[1]++;
        check(Number.isFinite(cell[0]),'A group total is outside the numeric range.');
      }
      check(colNames.size<=120&&colNames.size*groups.size<=150000,'Use up to 120 column groups and 150,000 output cells.');
      const format=cell=>!cell?'':aggregate==='Count rows'?cell[1]:cell[1]?Number((aggregate==='Average'?cell[0]/cell[1]:cell[0]).toPrecision(14)):'';
      const names=[headers[rowIdx]], used=new Set(names);
      for(const col of colNames){
        const label=col||'(blank)';
        let unique=label;
        for(let n=2;used.has(unique);n++)unique=label+' ('+n+')';
        names.push(unique);used.add(unique);
      }
      preview(names,
        [...groups].map(([key,cells])=>[key,...[...colNames].map(col=>format(cells.get(col)))]));
    },true));
  setup.oninput=()=>result.replaceChildren();
}
prepare();
