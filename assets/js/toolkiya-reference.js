
import { $, h, controls,result,tool, fields,field,select,button,bar,note,check,val,number,validate,num,canvasToBlob,download } from './kit.js';

if(tool==='country-info-lookup'){
  controls.append(fields(field('query','Country, capital or ISO code','India'),select('region','Region',['All','Africa','Americas','Antarctic','Asia','Europe','Oceania'])));
  let data=[];
  const names=new Intl.DisplayNames(['en'],{type:'region'});
  const filters=()=>[$('#query').value.trim().toLowerCase(),val('region')];
  const flag=code=>String.fromCodePoint(...[...code].map(c=>127397+c.charCodeAt(0)));
  function render(){
    const [query,region]=filters();
    let matches=data.filter(c=>(region==='All'||region===c.region)&&(!query||
      [c.name,c.official,names.of(c.code),...c.capitals,...c.currencies].some(s=>String(s).toLowerCase().includes(query))||c.code.toLowerCase()===query));
    matches.sort((a,b)=>Number(b.name.toLowerCase()===query)-Number(a.name.toLowerCase()===query)||a.name.localeCompare(b.name));
    const output=h('div',{class:'stack'});
    for(const c of matches.slice(0,20)){
      const dial=c.root==='+1'&&c.suffixes.length>10?['+1']:c.suffixes.filter(Boolean).map(s=>c.root+s);
      const fields=[['ISO code',c.code],['Capital',c.capitals.filter(Boolean).join(', ')],['Region',c.region],
        ['Currency',c.currencies.join(', ')],['Languages',c.languages.join(', ')],['Calling codes',dial.slice(0,12).join(', ')]];
      output.append(h('section',{class:'panel stack'},h('h2',{},flag(c.code)+' '+c.name),
        h('dl',{},fields.flatMap(([label,value])=>[h('dt',{},label),h('dd',{},value||'—')]))));
    }
    result.replaceChildren(note(matches.length+' matches'+(matches.length>20?' · Showing first 20':'')),output);
  }
  result.append(note('Loading country reference…'));
  try{
    const response=await fetch('/assets/data/country-reference.json');
    check(response.ok,'Country reference could not load.');
    data=await response.json();
    controls.oninput=render;render();
  }catch{result.replaceChildren(note('Country reference could not load. Reload and try again.'));}
}
if(tool==='system-design-diagram'){
  const c=h('canvas',{width:1000,height:620,role:'img','aria-label':'System architecture preview',style:'touch-action:none;background:#fff;border:1px solid var(--line)'});
  const ctx=c.getContext('2d'),W=144,H=52;
  const types=['Client','Service','Database','Queue','Cache','Storage','Gateway'];
  const color=['#dbebff','#def5ea','#f9e3fe','#fff0d1','#ffe0dd','#dff5f5','#e7e7fe'];
  let next=4, nodes=[{id:1,label:'Browser',type:'Client',x:210,y:180},{id:2,label:'API',type:'Service',x:500,y:180},{id:3,label:'Database',type:'Database',x:790,y:180}],
    links=[{from:1,to:2,label:'HTTPS'},{from:2,to:3,label:'Queries'}],selected=1,drag;
  const options=()=>nodes.map(n=>h('option',{value:n.id},n.label+' ('+n.id+')'));
  controls.append(fields(field('name','Component label','Worker',{required:true,maxlength:36}),select('type','Component type',types)),
    bar(button('Add component',()=>{
      validate();check(nodes.length<24,'Use up to 24 components.');
      let slot=nodes.length;
      nodes.push({id:next++,label:val('name'),type:val('type'),x:140+slot%4*240,y:65+Math.floor(slot/4)*93});
      selected=nodes.at(-1).id;renderOptions();
    }),button('Rename selected',()=>{
      validate();const node=nodes.find(n=>n.id===selected);check(node,'Select a component first.');
      node.label=val('name');node.type=val('type');renderOptions();
    }),button('Delete selected',()=>{
      nodes=nodes.filter(n=>n.id!==selected);links=links.filter(l=>l.from!==selected&&l.to!==selected);
      selected=nodes[0]?.id;renderOptions();
    })),fields(select('selected-node','Selected component',[]),select('from-node','From',[]),select('to-node','To',[]),field('edge','Arrow label','',{maxlength:32})),
    bar(button('Connect',()=>{
      const from=num('from-node'),to=num('to-node');check(from&&to&&from!==to,'Choose two different components.');
      const existing=links.find(l=>l.from===from&&l.to===to);
      if(existing)existing.label=val('edge');
      else{check(links.length<60,'Use up to 60 links.');links.push({from,to,label:val('edge')});}
      draw();
    }),button('Remove connection',()=>{
      links=links.filter(l=>l.from!==num('from-node')||l.to!==num('to-node'));draw();
    })),fields(number('move-x','Selected X',210,72,928,1),number('move-y','Selected Y',180,26,594,1)),
    button('Move selected',()=>{
      validate();const node=nodes.find(n=>n.id===selected);check(node,'Select a component.');
      node.x=num('move-x');node.y=num('move-y');draw();
    }));
  function renderOptions(){
    for(const id of ['selected-node','from-node','to-node']){
      const select=$('#'+id),prior=select.value;select.replaceChildren(...options());
      if(nodes.some(n=>String(n.id)===prior))select.value=prior;
    }
    $('#selected-node').value=String(selected||'');
    const node=nodes.find(n=>n.id===selected);
    if(node){$('#move-x').value=Math.round(node.x);$('#move-y').value=Math.round(node.y);}
    draw();
  }
  $('#selected-node').onchange=()=>{selected=num('selected-node');renderOptions();};
  function draw(showSelection=true){
    ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);
    ctx.font='15px Arial';ctx.textAlign='center';ctx.textBaseline='middle';
    for(const l of links){
      const a=nodes.find(n=>n.id===l.from),b=nodes.find(n=>n.id===l.to);
      const dx=b.x-a.x,dy=b.y-a.y;
      if(!dx&&!dy)continue;
      const t=Math.min(W/2/Math.abs(dx),H/2/Math.abs(dy));
      if(t>=.5)continue;
      const sx=a.x+t*dx,sy=a.y+t*dy,ex=b.x-t*dx,ey=b.y-t*dy,ang=Math.atan2(dy,dx);
      ctx.strokeStyle='#46566f';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(sx,sy);ctx.lineTo(ex,ey);
      for(const s of [-1,1]){ctx.moveTo(ex,ey);ctx.lineTo(ex-12*Math.cos(ang+s*.45),ey-12*Math.sin(ang+s*.45));}
      ctx.stroke();
      if(l.label){
        const x=(sx+ex)/2,y=(sy+ey)/2-8,w=ctx.measureText(l.label).width+12;
        ctx.fillStyle='#fff';ctx.fillRect(x-w/2,y-10,w,20);ctx.fillStyle='#233752';ctx.fillText(l.label,x,y);
      }
    }
    for(const n of nodes){
      ctx.beginPath();ctx.roundRect(n.x-W/2,n.y-H/2,W,H,10);
      ctx.fillStyle=color[types.indexOf(n.type)];ctx.fill();
      ctx.strokeStyle=showSelection&&selected===n.id?'#0061bc':'#69809d';ctx.lineWidth=showSelection&&selected===n.id?3:1;ctx.stroke();
      ctx.fillStyle='#142b46';ctx.fillText(n.label,n.x,n.y-7,130);
      ctx.fillStyle='#425a74';ctx.fillText(n.type,n.x,n.y+12,120);
    }
  }
  function coords(e){const r=c.getBoundingClientRect();return [(e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height];}
  c.onpointerdown=e=>{
    const [x,y]=coords(e),node=[...nodes].reverse().find(n=>Math.abs(x-n.x)<=W/2&&Math.abs(y-n.y)<=H/2);
    if(node){selected=node.id;drag={node,dx:node.x-x,dy:node.y-y};c.setPointerCapture(e.pointerId);renderOptions();}
  };
  c.onpointermove=e=>{
    if(!drag)return;
    const [x,y]=coords(e);
    drag.node.x=Math.max(W/2,Math.min(c.width-W/2,x+drag.dx));
    drag.node.y=Math.max(H/2,Math.min(c.height-H/2,y+drag.dy));
    draw();
  };
  c.onpointerup=c.onpointercancel=()=>{drag=null;renderOptions();};
  result.append(note('Drag components to position them, or set X and Y using the fields.'),c,
    button('Download PNG',async()=>{
      draw(false);const blob=await canvasToBlob(c);draw();check(blob,'Could not export diagram.');download(blob,'system-design.png');
    },true));
  renderOptions();
}
