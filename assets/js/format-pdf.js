
import { $, h, controls, result, tool, file, fields, number, button, note, check, num, validate, loadLib, download, canvasToBlob } from './kit.js';
import { openPdf, renderPdfPage } from './site.js';
import { wordToMarkdown } from './word-markdown.js';

const flatten=tool==='flatten-pdf-forms', word=tool==='docx-to-pdf';
let source;
controls.append(file('source',word?'Choose a DOCX file':'Choose a PDF file',word?'.docx':'.pdf',f=>{
  source=undefined;result.replaceChildren();check(f.size<=25*1048576,'Choose a file up to 25 MiB.');
  source=f;result.append(note(f.name));
}));
if(!flatten&&!word)controls.append(fields(number('first','First page',1,1,1000,1),number('last','Last page',1,1,1000,1)),
  note('English OCR. Selected pages become a new PDF with the scan image and a selectable text layer.'));
controls.append(button(flatten?'Flatten form fields':word?'Preview printable document':'Make searchable PDF',async()=>{
  validate();check(source,'Choose a file first.');
  const input=source;result.replaceChildren(note('Processing…'));
  try{
    if(word){
      const {marked}=await loadLib('marked'),sanitizer=(await loadLib('dompurify')).default;
      const content=sanitizer.sanitize(marked.parse(await wordToMarkdown(input)),{
        ALLOWED_TAGS:['h1','h2','h3','h4','h5','h6','p','br','strong','em','code','pre','ul','ol','li','table','thead','tbody','th','tr','td','blockquote'],
        ALLOWED_ATTR:['colspan','rowspan']
      });
      check(content.trim(),'No supported Word content found.');
      if(source!==input)return;
      const html='<!doctype html><html lang="en"><meta charset="utf-8"><title>Word document</title>'+
        '<style>@page{margin:16mm}body{font:14px/1.6 Georgia,serif;color:#171717;margin:18px;overflow-wrap:anywhere}table{border-collapse:collapse;width:100%}th,td{border:1px solid #888;padding:6px}h1,h2,h3{break-after:avoid}pre{white-space:pre-wrap}</style><body>'+content+'</body></html>';
      const frame=h('iframe',{title:'Printable document preview',sandbox:'allow-same-origin allow-modals',style:'width:100%;height:540px;border:1px solid var(--line)'});
      frame.srcdoc=html;
      result.replaceChildren(note('Print the preview and choose Save as PDF. Basic text and tables reflow to the selected paper size.'),frame,
        button('Print or save PDF',()=>{frame.contentWindow.focus();frame.contentWindow.print();},true));
      return;
    }
    const pdfLib=await loadLib('pdf-lib'),{PDFDocument}=pdfLib;
    if(flatten){
      const doc=await PDFDocument.load(await input.arrayBuffer()),form=doc.getForm();
      const count=form.getFields().length;
      check(count,'This PDF has no standard interactive form fields.');
      form.flatten({updateFieldAppearances:true});
      const blob=new Blob([await doc.save()],{type:'application/pdf'});
      if(source===input)result.replaceChildren(note(count+' form fields flattened.'),button('Download PDF',()=>download(blob,'flattened-form.pdf'),true));
      return;
    }
    const first=num('first'),last=num('last');
    check(last>=first&&last-first<20,'Choose up to 20 pages in an increasing range.');
    const pdf=await openPdf(input);let worker;
    try{
      check(last<=pdf.numPages,'The PDF contains only '+pdf.numPages+' pages.');
      worker=await (await loadLib('tesseract')).default.createWorker('eng');
      const out=await PDFDocument.create(),font=await out.embedFont(pdfLib.StandardFonts.Helvetica);
      let recognized=0;
      for(let i=first;i<=last;i++){
        if(source!==input)return;
        result.replaceChildren(note('Reading page '+i+' of '+last+'…'));
        const original=await pdf.getPage(i),vp=original.getViewport({scale:1});
        check(vp.width>0&&vp.height>0&&vp.width*vp.height<8000000,'This page is too large to rasterize in the browser.');
        const scale=Math.min(2,Math.sqrt(7000000/(vp.width*vp.height)));
        const canvas=await renderPdfPage(original,scale);
        const words=(await worker.recognize(canvas,{}, {text:true,blocks:true})).data.words||[];
        const photo=await out.embedPng(await (await canvasToBlob(canvas)).arrayBuffer());
        const page=out.addPage([vp.width,vp.height]);
        page.drawImage(photo,{x:0,y:0,width:vp.width,height:vp.height});
        page.pushOperators(pdfLib.setTextRenderingMode(pdfLib.TextRenderingMode.Invisible));
        const sx=vp.width/canvas.width,sy=vp.height/canvas.height;
        for(const word of words){
          const {bbox}=word,text=word.text.normalize('NFKC').replace(/[^\x20-\x7e\xa0-\xff]/g,'').trim();
          if(!text||!bbox)continue;
          const width=(bbox.x1-bbox.x0)*sx,height=(bbox.y1-bbox.y0)*sy;
          if(width<=0||height<=0)continue;
          const size=Math.min(height,font.widthOfTextAtSize(text,1)>0?width/font.widthOfTextAtSize(text,1):height);
          page.drawText(text,{x:bbox.x0*sx,y:vp.height-bbox.y1*sy,font,size});recognized++;
        }
        page.pushOperators(pdfLib.setTextRenderingMode(pdfLib.TextRenderingMode.Fill));
        canvas.width=canvas.height=1;
      }
      check(recognized,'No readable English text was found in the selected pages.');
      const blob=new Blob([await out.save()],{type:'application/pdf'});
      if(source===input)result.replaceChildren(note(recognized+' words placed on '+(last-first+1)+' pages. Open the PDF and check search and copy results.'),button('Download searchable PDF',()=>download(blob,'searchable.pdf'),true));
    }finally{
      try{await worker?.terminate();}finally{await pdf.destroy();}
    }
  }catch(error){if(source===input)result.replaceChildren();throw error;}
},true));
