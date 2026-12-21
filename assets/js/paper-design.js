
export const sizes = { A4:[210,297], Letter:[215.9,279.4], A3:[297,420], Tabloid:[279.4,431.8] };

export function drawPaper(o) {
  const dimensions = o.size === 'Custom' ? [o.width, o.height] : sizes[o.size];
  const [w,h] = o.orientation === 'landscape' ? [...dimensions].reverse() : dimensions;
  const m=o.margin, W=w-2*m, H=h-2*m, d=o.spacing, shapes=[];
  if(W<10||H<10) throw Error('Reduce the margins to leave at least 10 mm of usable paper in each direction.');
  const line=(x1,y1,x2,y2,t=o.weight)=>shapes.push(['line',{x1,y1,x2,y2,'stroke-width':t}]);
  const rect=(x,y,width,height)=>shapes.push(['rect',{x,y,width,height}]);
  const dot=(cx,cy)=>shapes.push(['circle',{cx,cy,r:Math.max(.16,o.weight),fill:o.color,stroke:'none'}]);
  const polygon=(x,y,r,n,angle=0)=>shapes.push(['polygon',{points:Array.from({length:n},(_,i)=>[x+r*Math.cos(angle+i*2*Math.PI/n),y+r*Math.sin(angle+i*2*Math.PI/n)].join(',')).join(' ')}]);
  const rows=(x,y,width,height,gap=d)=>{for(let j=gap;j<height;j+=gap)line(x,y+j,x+width,y+j);};
  const p=o.pattern;
  if(p==='storyboard'){
    const count=o.columns, rowCount=o.rows, gutter=5;
    const cellW=(W-(count-1)*gutter)/count, cellH=(H-(rowCount-1)*gutter)/rowCount;
    const ratios={'16:9':16/9,'4:3':4/3,'9:16':9/16,'1:1':1}, ratio=ratios[o.ratio];
    const frameH=Math.min(cellH-o.notes*5-2,cellW/ratio), frameW=frameH*ratio;
    if(frameH<6||frameW<6)throw Error('Use fewer storyboard panels or note lines for this paper size.');
    for(let j=0;j<rowCount;j++)for(let i=0;i<count;i++){
      const x=i*(cellW+gutter), y=j*(cellH+gutter);
      rect(x+(cellW-frameW)/2,y,frameW,frameH);
      for(let k=1;k<=o.notes;k++)line(x,y+frameH+5*k,x+cellW,y+frameH+5*k);
    }
  }else if(p==='calligraphy'){
    const xHeight=o.nib*o.units, block=2*xHeight;
    if(block>H)throw Error('Reduce the nib width or x-height so the guides fit.');
    for(let y=0;y+block<=H;y+=block+o.gap){
      [0,xHeight/2,1.5*xHeight,block].forEach((dy,i)=>line(0,y+dy,W,y+dy,i===2?o.weight:o.weight*.55));
      if(o.slant){
        const shift=block/Math.tan(o.slant*Math.PI/180);
        for(let x=0;x+shift<=W;x+=Math.max(10,d))line(x,y+block,x+shift,y,o.weight*.45);
      }
    }
  }else if(p==='cornell-ruled'||p==='cornell-dots'||p==='cornell-grid'){
    if(W<55||H<60)throw Error('Choose a larger sheet or smaller margins for Cornell notes.');
    const split=W*.28, top=13, bottom=H*.78;
    rect(0,0,W,H);line(0,top,W,top);line(split,top,split,bottom);line(0,bottom,W,bottom);
    rows(0,bottom,W,H-bottom);
    if(p==='cornell-ruled')rows(split,top,W-split,bottom-top);
    for(let x=split+d;x<W;x+=d){
      if(p==='cornell-grid')line(x,top,x,bottom);
      if(p==='cornell-dots')for(let y=top+d;y<bottom;y+=d)dot(x,y);
    }
    if(p==='cornell-grid')rows(split,top,W-split,bottom-top);
  }else if(p==='square'||p==='major'||p==='accented'||p==='inverted'||p==='cross'){
    for(let i=0;i*d<=W;i++)for(let j=0;p==='cross'&&j*d<=H;j++){
      line(i*d-.7,j*d,i*d+.7,j*d);line(i*d,j*d-.7,i*d,j*d+.7);
    }
    if(p!=='cross'){
      for(let i=0;i*d<=W;i++)line(i*d,0,i*d,H,p==='major'&&i%o.major===0?o.weight*2.2:o.weight);
      for(let j=0;j*d<=H;j++)line(0,j*d,W,j*d,(p==='major'&&j%o.major===0)||p==='accented'?o.weight*2.2:o.weight);
    }
  }else if(['dots','staggered','hex-dots','lined-dots','detached'].includes(p)){
    const dy=p==='staggered'?d*Math.sqrt(3)/2:d;
    if(p==='hex-dots'){
      for(let i=0;i*d*1.5<=W+d;i++)for(let j=0;j*d*Math.sqrt(3)<=H+d;j++)
        for(let n=0;n<6;n++)dot(i*1.5*d+d*Math.cos(n*Math.PI/3),(j+i%2/2)*d*Math.sqrt(3)+d*Math.sin(n*Math.PI/3));
    }else for(let j=0;j*dy<=H;j++){
      const y=j*dy;
      if(p==='lined-dots')line(0,y,W,y,o.weight*.55);
      for(let x=p==='staggered'&&j%2?d/2:0;x<=W;x+=d){
        if(p==='detached')rect(x+d*.2,y+d*.2,d*.6,d*.6);else dot(x,y);
      }
    }
  }else if(p==='triangle'||p==='diamond'){
    const dy=d*Math.sqrt(3)/2, run=H/Math.sqrt(3);
    for(let x=-run;x<=W+run;x+=d){line(x,0,x+run,H);line(x,0,x-run,H);}
    if(p==='triangle')for(let y=0;y<=H;y+=dy)line(0,y,W,y);
  }else if(p==='hex'||p==='blocks'||p==='octagonal'){
    const dy=p==='octagonal'?d:d*Math.sqrt(3);
    const dx=p==='octagonal'?d:1.5*d;
    for(let i=0;i*dx<=W+d;i++)for(let j=-1;j*dy<=H+d;j++){
      const x=i*dx,y=(j+(p!=='octagonal'?i%2/2:0))*dy;
      if(p==='octagonal')polygon(x,y,d/(2*Math.cos(Math.PI/8)),8,Math.PI/8);
      else{
        if(shapes.length>=20000)throw Error('Increase spacing or use a smaller sheet.');
        for(const k of [0,1,2]){
          const a=k*Math.PI/3,b=a+Math.PI/3;
          line(x+d*Math.cos(a),y+d*Math.sin(a),x+d*Math.cos(b),y+d*Math.sin(b));
        }
        if(p==='blocks')for(const k of [0,2,4])line(x,y,x+d*Math.cos(k*Math.PI/3),y+d*Math.sin(k*Math.PI/3));
      }
    }
  }else if(p==='brick'){
    for(let j=0;j*d<=H;j++){
      const y=j*d;line(0,y,W,y);
      for(let x=j%2?d:0;x<=W;x+=2*d)line(x,y,x,y+d);
    }
  }else if(p==='polar'){
    const x=W/2,y=H/2,r=Math.min(x,y);
    for(let i=d;i<=r;i+=d)shapes.push(['circle',{cx:x,cy:y,r:i}]);
    for(let i=0;i<360;i+=15)line(x,y,x+r*Math.cos(i*Math.PI/180),y+r*Math.sin(i*Math.PI/180));
  }else if(p==='music-grid'){
    for(let x=0;x<=W;x+=d)line(x,0,x,H,o.weight*.4);
    for(let y=0;y<=H;y+=d)line(0,y,W,y,Math.round(y/d)%8<5?o.weight:o.weight*.35);
  }
  if(shapes.length>22000)throw Error('Increase spacing or use a smaller sheet.');
  const attrs=Object.entries({xmlns:'http://www.w3.org/2000/svg',width:w+'mm',height:h+'mm',viewBox:'0 0 '+w+' '+h}).map(([k,v])=>k+'="'+v+'"').join(' ');
  const elements=shapes.map(([tag,values])=>'<'+tag+' '+Object.entries(values).map(([k,v])=>k+'="'+(typeof v==='number'?Number(v.toFixed(3)):v)+'"').join(' ')+'/>').join('');
  return {w,h,svg:'<svg '+attrs+'><rect width="100%" height="100%" fill="'+o.background+'"/><defs><clipPath id="usable"><rect width="'+W+'" height="'+H+'"/></clipPath></defs><g transform="translate('+m+' '+m+')" clip-path="url(#usable)" stroke="'+o.color+'" stroke-width="'+o.weight+'" fill="none">'+elements+'</g></svg>'};
}
