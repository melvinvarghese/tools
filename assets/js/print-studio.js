import { $, h, tool, controls, result, fields, field, number, select, area, toggle, file, bar, block, button, note, val, num, check, problem, validate, loadLib, imageFile, fit, canvas, newPdf, savePdf, saveImage, canvasToBlob, debounce, date } from './kit.js';
import { parseCsv } from './csv.js';

const product=tool==='product-price-label-maker', shelf=tool==='shelf-label-generator', sticker=tool==='discount-sticker-generator';
const shipping=tool==='shipping-label-generator', address=tool==='bulk-address-label-generator', certificate=tool==='certificate-generator';
const signatures=tool==='signature-sheet-maker', badge=tool==='id-card-generator', photos=tool==='a4-photo-sheet-maker';
const dimensions={
  'product-price-label-maker':[64,36], 'shelf-label-generator':[90,48], 'discount-sticker-generator':[50,32],
  'shipping-label-generator':[100,150], 'bulk-address-label-generator':[90,46],
  'certificate-generator':[297,210], 'signature-sheet-maker':[210,297], 'id-card-generator':[86,54]
};
let image, barcode, generation=0, pending=0;
const copies=()=>number('copies','Copies',1,1,200,1);
const nameField=(title='Product name')=>field('name',title,'',{maxlength:70,placeholder:title});
const photoInput=title=>file('image',title,'image/*',async f=>{
  const ticket=++pending; generation++;
  image=null; result.replaceChildren();
  const next=await imageFile(f);
  if(ticket===pending){image=next;refresh();}
});
if(product||shelf||sticker){
  controls.append(fields(nameField(),number('price',sticker?'Original price':'Selling price',100,0,1e8,.01),field('currency','Currency','₹',{maxlength:5})));
  if(product)controls.append(fields(field('code','Code 128 value','ITEM-00001',{maxlength:35}),field('mrp','MRP (optional)','',{type:'number',min:0,step:.01})));
  if(shelf)controls.append(fields(field('unit','Selling unit','per pack'),field('ref','Shelf reference','A-01')));
  if(sticker)controls.append(fields(number('off','Discount (%)',20,0,100,.1),field('colour','Background','#ffd400',{type:'color'})));
}
if(shipping)controls.append(fields(area('sender','Sender','',4),area('recipient','Recipient','',6)),fields(field('ref','Parcel reference'),field('phone','Contact number')));
if(certificate)controls.append(fields(field('org','Organisation'),field('title','Award','Certificate of appreciation'),field('date','Award date',date(),{type:'date'})),field('reason','Reason for award','For outstanding contributions'),field('signed','Signed by'));
if(certificate||address){
  controls.append(area('data',certificate?'Recipient names, one per line or first CSV column':'CSV rows — name, address, city, postcode'),
    bar(file('csv','Import CSV','.csv,text/csv',async f=>{
      check(f.size<1048576,'Choose a CSV smaller than 1 MB.');
      $('#data').value=await f.text(); refresh();
    }),toggle('header','Skip first row')));
}
if(badge)controls.append(fields(field('org','Organisation'),nameField('Name'),field('role','Role'),field('code','Badge number')),photoInput('Portrait (optional)'));
if(signatures)controls.append(fields(field('title','Sheet heading','Signatures'),number('lines','Lines',10,2,20,1)),photoInput('Your signature (optional)'));
if(photos)controls.append(photoInput('Choose a photo'),fields(number('width','Width (mm)',35,10,190,.1),number('height','Height (mm)',45,10,277,.1)));
if(!address && !certificate)controls.append(fields(copies(),...(!photos && !signatures?[select('paper','Paper',[['sheet','A4 sheet'],['single','One label per page']])]:[])));
if(badge||signatures)controls.append(button('Remove image',()=>{pending++;image=null;$('#image').value='';refresh();}));
controls.append(note('The preview is scaled to fit. Print the downloaded PDF at actual size with no extra margins.'));

const mm=72/25.4;
const price=n=>val('currency')+' '+n.toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2});
function lines(s,n){
  const entries=s.split(/\r?\n/);
  check(entries.length<=n,'Use at most '+n+' lines in each address.');
  return entries;
}
function makeItem(record,w,height){
  const c=canvas(w*10,height*10),g=c.getContext('2d');
  g.scale(10,10);
  const rect=(x,y,a,b,colour)=>{g.fillStyle=colour;g.fillRect(x,y,a,b);};
  function text(value,x,y,width,size,bold=false,left=false,color='#111'){
    if(!value)return;
    const font=n=>(bold?'bold ':'')+n+'px Arial, sans-serif';
    // Measure at full resolution to avoid tiny-font rounding errors.
    g.save();g.scale(.1,.1);g.font=font(size*10);
    const k=Math.min(1,width*10/Math.max(1,g.measureText(value).width));
    check(k*size>=1.75,'Shorten the text so it fits legibly: '+String(value).slice(0,42));
    g.font=font(k*size*10);g.fillStyle=color;g.textAlign=left?'left':'center';g.textBaseline='middle';
    g.fillText(value,x*10,y*10,width*10);g.restore();
  }
  function outline(x,y,a,b,col,width=.2){
    g.strokeStyle=col;g.lineWidth=width;g.strokeRect(x,y,a,b);
  }
  if(product){
    text(val('name')||'Product',32,4,60,4,true);
    const mrp=val('mrp')?'    MRP '+price(num('mrp')):'';
    text(price(num('price'))+mrp,32,10,60,4.4,true);
    const code=val('code'),encoded={};
    check(/^[ -~]+$/.test(code),'Enter a printable Code 128 value.');
    barcode(encoded,code,{format:'CODE128'});
    const bits=encoded.encodings.map(e=>e.data).join('');
    const unit=Math.floor(c.width/(bits.length+24));
    check(unit>=2,'Shorten the barcode to make it readable at this width.');
    const x=Math.floor((c.width-bits.length*unit)/2);
    for(let i=0;i<bits.length;i++)if(bits[i]==='1')rect((x+i*unit)/10,14,unit/10,14,'black');
    text(code,32,32,60,3.2);
  }
  if(shelf){
    rect(0,0,w,13,'#ffd400');text(val('name')||'Product',45,6.5,82,6,true);
    text(price(num('price')),45,26,82,14,true);
    text([val('unit'),val('ref')].filter(Boolean).join('   /   '),45,41,82,4);
  }
  if(sticker){
    const col=val('colour'), rgb=col.slice(1).match(/../g).map(s=>parseInt(s,16));
    rect(0,0,50,32,col);
    const ink=rgb[0]*.299+rgb[1]*.587+rgb[2]*.114>138?'#111':'#fff';
    text(val('name')||'SALE',25,4,46,3.5,true,false,ink);
    text(num('off')+'% OFF',25,12,46,7,true,false,ink);
    text('Was '+price(num('price')),25,19,46,3,false,false,ink);
    text(price(Math.round(num('price')*100)*(100-num('off'))/10000),25,26,46,6,true,false,ink);
  }
  if(shipping){
    text('FROM',7,10,80,4,true,true);
    lines(val('sender'),4).forEach((line,i)=>text(line,7,19+i*7,86,4,false,true));
    rect(7,49,86,.4,'#111');text('DELIVER TO',7,60,86,5,true,true);
    lines(val('recipient'),6).forEach((line,i)=>text(line,7,72+i*8,86,5,i===0,true));
    text(val('phone'),7,124,86,4,true,true);text(val('ref'),7,139,86,4,false,true);
  }
  if(address){
    const addr=record.flatMap(s=>s.split(/\r?\n/)).filter(Boolean);
    check(addr.length<=6,'Use up to six address lines per label.');
    addr.forEach((line,i)=>text(line,5,6+i*6.6,80,i?4:4.6,!i,true));
  }
  if(certificate){
    outline(9,9,279,192,'#1b1e23',1);outline(12,12,273,186,'#c39323',.5);
    text(val('org'),148.5,34,246,8,true);
    text(val('title'),148.5,64,244,15,true);
    text('Presented to',148.5,88,220,6);
    text(record[0],148.5,110,244,15,true);
    text(val('reason'),148.5,136,240,7);
    rect(38,172,76,.3,'#444');rect(183,172,76,.3,'#444');
    text(val('date'),76,180,76,5);text(val('signed')||'Authorised signature',221,180,76,5);
  }
  if(signatures){
    text(val('title'),105,16,180,7,true);
    const n=num('lines'),step=260/n;
    for(let i=0;i<n;i++){
      const y=24+(i+1)*step;
      text(String(i+1),18,y-3,10,3);
      if(image)fit(g,image,28,y-step+1,150,step-3);
      rect(26,y,160,.2,'#666');
    }
  }
  if(badge){
    rect(0,0,86,12,'#ffd400');text(val('org')||'EVENT PASS',43,6,78,5,true);
    if(image)fit(g,image,4,16,23,31,true);
    const x=image?56:43,max=image?51:78;
    text(val('name'),x,23,max,5.5,true); text(val('role'),x,32,max,3.8); text(val('code'),x,43,max,3.6,true);
  }
  if(photos)fit(g,image,0,0,w,height,true);
  return c;
}
async function refresh(){
  const mine=++generation;
  result.replaceChildren();problem();
  try{
    validate();
    if(product && !barcode)barcode=(await loadLib('jsbarcode')).default;
    if(mine!==generation)return;
    const list=address||certificate?parseCsv($('#data').value,',').slice($('#header').checked?1:0).filter(r=>r.some(x=>x.trim())):[[]];
    if(!list.length || (photos&&!image)){result.append(note(photos?'Choose a photo to preview the crop.':'Add rows to preview the first page.'));return;}
    check(list.length<=200,'Use up to 200 records per batch.');
    if(certificate)check(list.every(r=>r[0].trim()),'A recipient name is missing in the first column.');
    const [w,height]=photos?[num('width'),num('height')]:dimensions[tool];
    const full=certificate||signatures||$('#paper')?.value==='single';
    const W=full?w:210,H=full?height:297,pad=full?0:8,gap=full?0:2;
    const cols=Math.floor((W-2*pad+gap)/(w+gap)+1e-6),rows=Math.floor((H-2*pad+gap)/(height+gap)+1e-6);
    const count=address||certificate?list.length:num('copies'),per=cols*rows,pages=Math.ceil(count/per);
    const item=index=>makeItem(list[index%list.length],w,height);
    const first=item(0);
    const stage=block('paper',first),summary=h('strong',{},count+' × '+w+' × '+height+' mm · '+pages+' PDF page'+(pages===1?'':'s'));
    const position=i=>[pad+(i%cols)*(w+gap),pad+Math.floor(i%per/cols)*(height+gap)];
    const actions=bar(button('Download PDF',async()=>{
      if(product||shelf||sticker||badge)check(val('name'),'Enter a name before downloading.');
      if(shipping)check(val('sender') && val('recipient'),'Complete both addresses.');
      const pdf=await newPdf(),{rgb}=await loadLib('pdf-lib');
      let page,img;
      for(let i=0;i<count;i++){
        check(mine===generation,'Settings changed. Please export again.');
        if(i%per===0)page=pdf.addPage([W*mm,H*mm]);
        if(!img||list.length>1)img=await pdf.embedPng(await (await canvasToBlob(i?item(i):first)).arrayBuffer());
        const [x,y]=position(i);
        const box={x:x*mm,y:(H-y-height)*mm,width:w*mm,height:height*mm};
        // Draw the crop lines first. An unspecified rectangle colour defaults to solid black.
        if(!full)page.drawRectangle({...box,borderColor:rgb(.6,.6,.6),borderWidth:.5});
        page.drawImage(img,box);
      }
      if(mine===generation)await savePdf(pdf,tool);
    },true),button('Save preview PNG',()=>saveImage(stage.firstChild,tool)));
    if(list.length>1){
      const selector=select('record','Preview record',list.map((r,i)=>[String(i),(i+1)+' · '+r[0].slice(0,35)]));
      selector.lastChild.onchange=e=>{
        problem();
        try{stage.replaceChildren(item(+e.target.value));}catch(err){problem(err);}
      };
      result.append(selector);
    }
    result.append(summary,note(full?'One item per page · '+W+' × '+H+' mm':'A4 · '+cols+' columns × '+rows+' rows per sheet. Preview shows one item.'),stage,actions);
  }catch(e){if(mine===generation)problem(e);}
}
const schedule=debounce(refresh,120);
controls.oninput=e=>{if(e.target.type!=='file'){generation++;result.replaceChildren();schedule();}};
refresh();
