import {$,h,controls,result,field,button,note,check,download,table,metrics,problem} from './kit.js';
import {fileList} from './site.js';

const sourceFiles=[], maxFiles=25, maxBytes=30*1024**2;
const list=h('ul',{class:'list','aria-label':'GPX file order'}), nsPrefix='http://www.topografix.com/GPX/1/';
const xmlns='http://www.w3.org/2000/xmlns/';
const kinds=['wpt','rte','trk'];
let revision=0;

function changed(){revision++;result.replaceChildren();problem();}
const renderList=fileList(list,sourceFiles,changed);
const filePicker=h('input',{id:'source',type:'file',accept:'.gpx,application/gpx+xml,application/xml,text/xml',multiple:true});
filePicker.onchange=()=>{
  const added=[...filePicker.files];
  filePicker.value='';
  changed();
  try{
    check(added.every(file=>/\.gpx$/i.test(file.name)),'Choose files with the .gpx extension.');
    check(sourceFiles.length+added.length<=maxFiles,'Choose up to '+maxFiles+' GPX files.');
    check([...sourceFiles,...added].reduce((sum,file)=>sum+file.size,0)<=maxBytes,'Choose up to 30 MiB of GPX files in total.');
    sourceFiles.push(...added);renderList();
  }catch(error){problem(error);}
};
controls.append(h('label',{},'Add GPX files',filePicker),list,field('name','Name for the combined GPX','Merged GPX',{maxlength:120}),
  note('Reorder the files to control the order of their tracks, routes, and waypoints. Track segments stay separate.'));
$('#name').oninput=changed;

const children=(element,name,namespace)=>[...element.children].filter(child=>child.namespaceURI===namespace&&child.localName===name);
function coordinates(point,file){
  const lat=point.getAttribute('lat')?.trim(),lon=point.getAttribute('lon')?.trim();
  const decimal=/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/;
  check(decimal.test(lat||'')&&decimal.test(lon||'')&&Math.abs(Number(lat))<=90&&Math.abs(Number(lon))<=180,
    file+' contains a point with an invalid latitude or longitude.');
  return [Number(lat),Number(lon)];
}
function distanceKm([latA,lonA],[latB,lonB]){
  const toRad=Math.PI/180;
  const a=Math.sin((latB-latA)*toRad/2)**2+
    Math.cos(latA*toRad)*Math.cos(latB*toRad)*Math.sin((lonB-lonA)*toRad/2)**2;
  return 6371*2*Math.asin(Math.sqrt(Math.min(1,a)));
}
async function readFile(file){
  const bytes=new Uint8Array(await file.arrayBuffer());
  const encoding=bytes[0]===0xff&&bytes[1]===0xfe?'utf-16le':bytes[0]===0xfe&&bytes[1]===0xff?'utf-16be':'utf-8';
  let text;
  try{text=new TextDecoder(encoding,{fatal:true}).decode(bytes);}
  catch{throw Error(file.name+' could not be read as UTF-8 or UTF-16 with a byte-order mark.');}
  check(!/<!DOCTYPE/i.test(text),file.name+' contains a document type declaration. Export a standard GPX file without a DTD.');
  const parsed=new DOMParser().parseFromString(text,'application/xml'), root=parsed.documentElement;
  check(root.localName==='gpx'&&!parsed.getElementsByTagName('parsererror').length,file.name+' is not well-formed GPX XML.');
  const ver=root.getAttribute('version'),namespace=root.namespaceURI;
  check((ver==='1.0'&&namespace===nsPrefix+'0')||(ver==='1.1'&&namespace===nsPrefix+'1'),
    file.name+' must use the GPX 1.0 or GPX 1.1 version and namespace.');
  const [waypoints,routes,tracks]=kinds.map(kind=>children(root,kind,namespace));
  check(waypoints.length+routes.length+tracks.length,file.name+' contains no waypoints, routes, or tracks.');
  let routePoints=0,trackPoints=0,distance=0;
  waypoints.forEach(point=>coordinates(point,file.name));
  for(const route of routes){
    const points=children(route,'rtept',namespace);
    routePoints+=points.length;points.forEach(point=>coordinates(point,file.name));
  }
  for(const track of tracks)for(const segment of children(track,'trkseg',namespace)){
    let previous;
    for(const point of children(segment,'trkpt',namespace)){
      const position=coordinates(point,file.name);
      if(previous)distance+=distanceKm(previous,position);
      previous=position;trackPoints++;
    }
  }
  return {file:file.name,version:ver,namespace,root,waypoints,routes,tracks,routePoints,trackPoints,distance};
}

function importWithNamespaces(doc,node){
  const imported=doc.importNode(node,true), seen=new Set();
  // Keep inherited prefix bindings even if they occur only inside an extension attribute value.
  for(let parent=node;parent;parent=parent.parentElement)for(const attr of parent.attributes){
    if(attr.namespaceURI!==xmlns||attr.name==='xmlns'||seen.has(attr.localName))continue;
    seen.add(attr.localName);
    imported.setAttributeNS(xmlns,attr.name,attr.value);
  }
  return imported;
}
function mergedXml(records,name){
  const {version,namespace}=records[0], doc=document.implementation.createDocument(namespace,'gpx'),root=doc.documentElement;
  root.setAttribute('version',version);
  root.setAttribute('creator','Free Online Tools');
  if(name){
    const title=doc.createElementNS(namespace,'name');
    title.textContent=name;
    if(version==='1.1'){
      const meta=doc.createElementNS(namespace,'metadata');
      meta.append(title);root.append(meta);
    }else root.append(title);
  }
  for(const key of ['waypoints','routes','tracks']){
    for(const record of records)for(const node of record[key])root.append(importWithNamespaces(doc,node));
  }
  if(version==='1.1'){
    const extensions=doc.createElementNS(namespace,'extensions');
    for(const record of records)for(const wrapper of children(record.root,'extensions',namespace)){
      for(const node of wrapper.children)extensions.append(importWithNamespaces(doc,node));
    }
    if(extensions.childElementCount)root.append(extensions);
  }else{
    for(const record of records)for(const node of record.root.children){
      if(node.namespaceURI&&node.namespaceURI!==namespace)root.append(importWithNamespaces(doc,node));
    }
  }
  return '<?xml version="1.0" encoding="UTF-8"?>\n'+new XMLSerializer().serializeToString(doc)+'\n';
}
controls.append(button('Preview GPX merge',async()=>{
  check(sourceFiles.length>=2,'Add at least two GPX files.');
  const files=[...sourceFiles],token=++revision,name=$('#name').value.trim();
  result.replaceChildren(note('Reading GPS files…'));
  try{
    const records=[];
    for(const file of files){
      records.push(await readFile(file));
      if(token!==revision)return;
    }
    check(records.every(record=>record.version===records[0].version),
      'Use files with the same GPX version. Export all input files as GPX 1.1 or all as GPX 1.0 before merging.');
    const total=(field,measure)=>records.reduce((sum,record)=>sum+(measure?record[field].length:record[field]),0);
    const distance=n=>n.toLocaleString(undefined,{maximumFractionDigits:2})+' km';
    const rows=records.map(record=>[record.file,record.tracks.length,record.routes.length,record.waypoints.length,
      record.trackPoints+record.routePoints,distance(record.distance)]);
    result.replaceChildren(metrics([['Tracks',total('tracks',true)],['Routes',total('routes',true)],['Waypoints',total('waypoints',true)],['Track distance',distance(total('distance'))]]),
      note('GPX '+records[0].version+' output. Distance sums recorded track segments without adding gaps between them. The merged file uses a new title instead of source file headers.'),
      table(['Input file','Tracks','Routes','Waypoints','Track + route points','Track distance'],rows),
      button('Download merged GPX',()=>{
        const xml=mergedXml(records,name);
        download(new Blob([xml],{type:'application/gpx+xml;charset=utf-8'}),'merged-tracks.gpx');
      },true));
  }catch(error){if(token===revision){result.replaceChildren();throw error;}}
},true));

