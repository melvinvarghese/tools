import { $, h, loadImage, busy, download, canvasToBlob, loadLib } from './site.js';

export const value = id => $('#'+id).value.trim();
export const number = id => Number(value(id));
export function check(ok, message) { if (!ok) throw Error(message); }
export function problem(error) {
  $('#problem').hidden = !error;
  $('#problem').textContent = error ? error.message || String(error) : '';
}
export function action(selector, fn) {
  const button = $(selector);
  button.onclick = async () => {
    busy(button,true);
    problem();
    try { await fn(button); }
    catch (e) { problem(e); }
    finally { busy(button,false); }
  };
}
export async function imageFile(file) {
  const url = URL.createObjectURL(file);
  try { return await loadImage(url); }
  finally { URL.revokeObjectURL(url); }
}
export function canvas(w,hgt) {
  const c = h('canvas',{width:Math.round(w),height:Math.round(hgt)});
  const ctx = c.getContext('2d');
  ctx.fillStyle = 'white'; ctx.fillRect(0,0,c.width,c.height);
  return c;
}
export function fit(ctx,img,x,y,w,height,crop=false) {
  const scale = (crop ? Math.max : Math.min)(w/img.width,height/img.height);
  const a = img.width*scale, b = img.height*scale;
  ctx.save(); ctx.beginPath(); ctx.rect(x,y,w,height); ctx.clip();
  ctx.drawImage(img,x+(w-a)/2,y+(height-b)/2,a,b); ctx.restore();
}
export async function saveImage(c,name,jpg=false) {
  const blob = await canvasToBlob(c,jpg?'image/jpeg':'image/png',.95);
  check(blob,'The image could not be saved. Try a smaller size.');
  download(blob,name+(jpg?'.jpg':'.png'));
}
export async function newPdf() {
  const {PDFDocument} = await loadLib('pdf-lib');
  return PDFDocument.create();
}
export async function savePdf(doc,name) {
  download(new Blob([await doc.save()],{type:'application/pdf'}),name+'.pdf');
}
export async function addPage(doc,c,w=c.width*.5,height=c.height*.5) {
  const image = await doc.embedPng(await (await canvasToBlob(c)).arrayBuffer());
  doc.addPage([w,height]).drawImage(image,{x:0,y:0,width:w,height});
}
export const row = values => h('tr',{},values.map(text=>h('td',{},String(text ?? ''))));
