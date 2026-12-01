import {fingerprint} from './inputs.mjs';
import {orderedPublications,outputDirectory,groups} from './catalog.mjs';
import {readPublication,pageGeometry} from './publication.mjs';
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
const repo=path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const id=process.argv[2];
const catalog=JSON.parse(await fs.readFile(path.join(repo,'publications.json'),'utf8'));
if(id==='--list'){
  let group;
  for(const p of orderedPublications(catalog).filter(p=>p.status!=='component')){
    if(p.group!==group){group=p.group;console.log(`\n${groups[group]}`);}
    console.log(`  ${String(p.order).padStart(2,'0')}. ${p.id}: ${p.status}`);
  }
  process.exit(0);
}
const entry=catalog.find(p=>p.id===id);
if(!entry || entry.status!=='pilot')throw Error('Choose a buildable publication from npm run list');
const root=path.join(repo,entry.path);
const publication=await readPublication(repo,id);
const config=publication.config;
const output=outputDirectory(repo,entry);
const frontCount=config.frontMatterPages||0;
const training=['training','training-reference'].includes(config.layout);
const slides=config.layout==='slides';
const {pageWidth,pageHeight,margins,contentWidth,contentHeight}=pageGeometry(config);
const require=createRequire(import.meta.url);
function dependency(name) {
  try{return require.resolve(name);}catch{return require.resolve(name,{paths:[path.join(os.homedir(),'.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules')]});}
}
const {marked}=await import(pathToFileURL(dependency('marked')).href);
const {chromium}=require(dependency('playwright'));
const {PDFDocument,PDFName,PDFArray,StandardFonts,rgb}=require(dependency('pdf-lib'));
const filename=config.output;
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
function renderMarkdown(source) {
  const lines=source.split('\n');let pos=0;
  function parse(){
    let html='',buffer=[];
    const flush=()=>{html+=marked.parse(buffer.join('\n'),{gfm:true});buffer=[];};
    let fence=false;
    while(pos<lines.length){
      const line=lines[pos];
      if(line.startsWith('```')){fence=!fence;buffer.push(line);pos++;continue;}
      if(!fence && (line===':::' || line===':::next')){flush();return {html,stop:line};}
      const m=!fence&&line.match(/^:::(panel|columns|gallery|small|kicker|caption|outcome|result|step|placeholder|notes)(?: (\d+))?$/);
      if(m){
        flush();pos++;const first=parse();
        if(m[1]==='columns'){
          if(first.stop!==':::next')throw Error('A columns block needs :::next');
          pos++;const second=parse();if(second.stop!==':::')throw Error('Unclosed columns');pos++;
          html+=`<div class="columns" style="--left:${m[2]||36}%"><div>${first.html}</div><div>${second.html}</div></div>`;
        }else{
          if(first.stop!==':::')throw Error('Unclosed '+m[1]);pos++;
          html+=`<div class="${m[1]}"${m[1]==='gallery'?` style="--count:${m[2]||3}"`:m[1]==='small'?` style="--small:${m[2]||52}%"`:m[1]==='panel'&&m[2]?` style="min-height:${Number(m[2])}pt"`:m[1]==='placeholder'?` style="--placeholder-height:${Number(m[2]||175)}pt"`:''}>${first.html}</div>`;
        }
      }else{buffer.push(line);pos++;}
    }
    flush();return {html,stop:null};
  }
  const result=parse();if(result.stop)throw Error('Unexpected layout closing directive');
  return result.html.replace(/<!-- table-widths: ([0-9. ]+) -->\s*<table>/g,(_,widths)=>'<table><colgroup>'+widths.trim().split(/ +/).map(w=>`<col style="width:${Number(w)}%">`).join('')+'</colgroup>').replace(/<code>(ditto\.[^<]+)<\/code>/g,(_,key)=>'<code>'+key.replaceAll('.', '.<wbr>')+'</code>').replace(/<table>\s*<thead>\s*<tr>\s*<th>(Control|Indicator)<\/th>/g, (_,kind)=>`<table class="${kind.toLowerCase()}-table"><thead><tr><th>${kind}</th>`).replace(/<td>([A-L]) /g,'<td><span class="callout-label">$1</span> ').replace(/<p>REVIEW/g, '<p class="review">REVIEW').replace(/<h([12])>(\d+(?:\.\d+)*) (.*?)<\/h\1>/g,'<h$1><span class="section-number">$2</span>$3</h$1>');
}
function destinationMap(doc){
  const result={};const dests=doc.catalog.lookup(PDFName.of('Dests'));
  if(!dests)return result;
  const pages=new Map(doc.getPages().map((p,i)=>[p.ref.toString(),i+1+frontCount]));
  for(const [name,value] of dests.entries()){
    const arr=doc.context.lookup(value);if(arr instanceof PDFArray){
      const page=pages.get(arr.get(0).toString());if(page)result[name.decodeText()]=page;
    }
  }
  return result;
}
async function build(){
  const assembled=await readPublication(repo,id);
  const source=assembled.source;
  await fs.mkdir(output,{recursive:true});
  let css=await fs.readFile(path.join(repo,'themes',config.theme||'ditto.css'),'utf8');
  css+='\n'+assembled.styles.join('\n');
  if(slides)css+=`\n:root { --slide-width:${pageWidth*96/72}px; --slide-height:${pageHeight*96/72}px; }`;
  const examples=[...source.matchAll(/<!-- example: ([A-Za-z0-9_./-]+) -->\s*```(xml|json|yaml)\n([\s\S]*?)\n```/g)];
  const exampleRoot=path.resolve(output,'examples');
  const groupedExamples=new Map();
  for(const example of examples){
    groupedExamples.set(example[1], [...(groupedExamples.get(example[1])||[]),example[3]]);
  }
  for(const [name,fragments] of groupedExamples){
    const dest=path.resolve(exampleRoot,name);
    if(!dest.startsWith(exampleRoot+path.sep))throw Error('Example path must stay inside examples/');
    await fs.mkdir(path.dirname(dest),{recursive:true});await fs.writeFile(dest,fragments.join('\n')+'\n');
  }
  const pieces=source.split(/(?=^<!-- page: )/m).filter(x=>x.trim());
  const topics=pieces.map(piece=>{
    const meta=piece.match(/^<!-- page: ([a-z0-9-]+) \| ([a-z]+) -->/);
    if(!meta)throw Error('Each topic must start with <!-- page: unique-id | standard -->');
    if(meta&&!['standard','compact','reference','codepage','cards','training','wintak','wintakuser','slide'].includes(meta[2]))throw Error('Unknown page profile '+meta[2]);
    if((meta[2]==='slide')!==slides)throw Error('The slide profile requires layout: slides for every topic');
    const text=piece.replace(meta[0],'').replace(/\[\[page:([a-z0-9-]+)\]\]/g,(_,id)=>`<a href="#${id}" class="page-number" data-page-ref="${id}">00</a>`);
    return {id:meta[1],profile:meta[2],html:renderMarkdown(text)};
  });
  const ids=new Set(topics.map(x=>x.id));if(ids.size!==topics.length)throw Error('Duplicate topic IDs');
  let html=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(config.title)}</title><style>${css}</style></head><body><div class="screen-note">${frontCount ? "The PDF also includes its cover/front matter. " : ""}Save the Markdown source and rebuild to update this preview.${slides?' <a href="presenter-notes.html">Presenter notes and sources</a>':''}</div>${topics.map((t,i)=>`<section class="topic ${t.profile}" id="${t.id}">${t.html}${slides?`<footer class="slide-footer"><span>${esc(config.edition)}</span><span>${String(i+1).padStart(2,'0')}</span></footer>`:''}</section>`).join('\n')}</body></html>`;
  // Embed only referenced images; the preview can be opened without a server.
  for(const f of [...new Set([...html.matchAll(/src="(assets\/[^\"]+)"/g)].map(m=>m[1]))]){
    const assetPath=assembled.assets.get(f);if(!assetPath)throw Error('Unresolved publication asset: '+f);const bytes=await fs.readFile(assetPath);const mime=f.endsWith('.svg')?'svg+xml':'png';
    html=html.replaceAll(`src="${f}"`,`src="data:image/${mime};base64,${bytes.toString('base64')}"`);
  }
  let executablePath=process.env.CHROME_PATH||chromium.executablePath();
  try{await fs.access(executablePath);}catch{executablePath='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';await fs.access(executablePath);}
  const browser=await chromium.launch({headless:true,executablePath,args:['--disable-crash-reporter','--disable-breakpad']});
  try{
    const page=await browser.newPage({viewport:{width:Math.ceil(contentWidth*96/72),height:1000}});await page.emulateMedia({media:'print'});
    const logo=training||slides?'':(await fs.readFile(assembled.assets.get('assets/ditto-mark.png'))).toString('base64');
    const pdfOptions={...(config.pageSize?{width:pageWidth*96/72,height:pageHeight*96/72}:{format:'Letter'}),printBackground:true,displayHeaderFooter:!slides,tagged:true,outline:true,
      margin:margins,
      headerTemplate:`<div style="font-family:Arial,sans-serif;font-size:7pt;color:#315a42;width:100%;margin:0 32pt"><img style="width:8pt;height:8pt;vertical-align:middle;margin-right:6pt" src="data:image/png;base64,${logo}">${esc(config.product)}</div>`,
      footerTemplate:`<div style="font-family:Arial,sans-serif;font-size:6.5pt;color:#657066;width:100%;margin:0 32pt;border-top:0.5pt solid #d7e1d2;padding-top:5pt"><div>${esc(config.edition)}</div><div style="margin-top:4pt;font-size:6pt">${config.footerNote?esc(config.footerNote):'<a style="color:inherit;text-decoration:none" href="https://tak.gov/plugins/ditto-edge-sync">Download: tak.gov/plugins/ditto-edge-sync</a> | <a style="color:inherit;text-decoration:none" href="https://ditto.com/products/ditto-atak-plugin">Docs: ditto.com/products/ditto-atak-plugin</a>'}</div></div>`};
    if(training){
      pdfOptions.headerTemplate=`<div style="width:100%;margin:0 54pt;font-family:Arial,sans-serif;font-size:9pt;color:black">${esc(config.product)}　 /　 ${esc(config.audience)}</div>`;
      pdfOptions.footerTemplate=`<div style="width:100%;margin:0 54pt;font-family:Arial,sans-serif;font-size:9pt;color:black;display:flex;justify-content:space-between"><span>${esc(config.edition)}</span><span class="pageNumber"></span></div>`;
    }
    let raw,mapping,previous='';
    for(let pass=0;pass<4;pass++){
      await page.setContent(html,{waitUntil:'load'});await page.evaluate(()=>document.fonts.ready);
      const bad=await page.evaluate(()=>[...document.images].filter(x=>!x.complete||x.naturalWidth===0).map(x=>x.alt));if(bad.length)throw Error('Missing images: '+bad.join(', '));
      raw=await page.pdf(pdfOptions);
      mapping=destinationMap(await PDFDocument.load(raw));const signature=JSON.stringify(mapping);
      if(pass>0&&signature===previous)break;
      if(pass===3)throw Error('Page references did not stabilize');previous=signature;
      html=html.replace(/(<a href="#[^"]+" class="page-number" data-page-ref="([^"]+)">)[^<]+(<\/a>)/g,(_,open,id,close)=>{
        if(!mapping[id])throw Error('Unresolved contents destination '+id);return open+mapping[id]+close;
      });
    }
    const overflow=await page.evaluate(()=>[...document.querySelectorAll('pre,table,.columns')].filter(x=>x.scrollWidth>x.clientWidth+3).map(x=>x.tagName));if(overflow.length)throw Error('Horizontal overflow: '+overflow.join(', '));
    const slideOverflow=slides?await page.evaluate(()=>[...document.querySelectorAll('.topic.slide')].flatMap(slide=>{
      const frame=slide.getBoundingClientRect();
      return [...slide.querySelectorAll('*')].filter(el=>{
        if(!el.getClientRects().length)return false;
        const rect=el.getBoundingClientRect();
        return rect.left<frame.left-1||rect.right>frame.right+1||rect.top<frame.top-1||rect.bottom>frame.bottom+1||el.scrollWidth>el.clientWidth+3||el.scrollHeight>el.clientHeight+3;
      }).map(el=>({slide:slide.id,element:el.tagName,text:el.textContent.slice(0,100)}));
    })):[];
    if(slideOverflow.length)throw Error('Slide content exceeds its frame: '+JSON.stringify(slideOverflow));
    const anchors=await page.evaluate(()=>[...document.querySelectorAll('a[href^="#"]')].map(x=>x.getAttribute('href').slice(1)));
    for(const anchor of anchors)if(!ids.has(anchor))throw Error('Broken internal link: '+anchor);
    await fs.writeFile(path.join(output,'text-content.json'),JSON.stringify(await page.evaluate(()=>[...document.querySelectorAll('section.topic')].map(x=>({id:x.id,text:x.textContent,codes:[...x.querySelectorAll('code')].map(c=>c.textContent)}))),null,2)+'\n');
    const doc=await PDFDocument.load(raw);
    if(frontCount){
      let cover;
      if(config.cover){
        if(frontCount!==1||config.frontMatter)throw Error('An artwork cover needs exactly one front page and no retained PDF');
        cover=await PDFDocument.create();const p=cover.addPage([792,612]);
        const art=await cover.embedPng(await fs.readFile(assembled.assets.get(config.cover.artwork)));
        p.drawImage(art,{x:0,y:0,width:792,height:612});
        const regular=await cover.embedFont(StandardFonts.Helvetica),bold=await cover.embedFont(StandardFonts.HelveticaBold);
        const lines=[['title',24,330,bold],['subtitle',18,306,regular],['detail',11,286,regular],['edition',10,269,regular]];
        for(const [key,size,y,font] of lines){
          const text=config.cover[key];if(!text)continue;
          const width=font.widthOfTextAtSize(text,size);if(width>540)throw Error('Cover text exceeds title band: '+key);
          p.drawText(text,{x:230+(540-width)/2,y,size,font,color:rgb(0,0,0)});
        }
      }else cover=await PDFDocument.load(await fs.readFile(path.join(root,config.frontMatter)));
      if(cover.getPageCount()!==frontCount)throw Error('Front matter page count mismatch');
      const front=await doc.copyPages(cover,Array.from({length:frontCount},(_,i)=>i));
      front.forEach((p,i)=>doc.insertPage(i,p));
    }
    const total=doc.getPageCount();const font=await doc.embedFont(StandardFonts.Helvetica);const bold=await doc.embedFont(StandardFonts.HelveticaBold);
    const appendixPage=config.appendixStart?mapping[config.appendixStart]:Infinity;
    for(let i=frontCount;!training&&!slides&&i<total;i++){
      const p=doc.getPage(i);const number=`${i+1} / ${total}`;
      p.drawText(number,{x:580-font.widthOfTextAtSize(number,6.5),y:27,size:6.5,font,color:rgb(.396,.439,.4)});
      const header=i+1>=appendixPage?config.appendixLabel:config.label;
      p.drawText(header,{x:580-bold.widthOfTextAtSize(header,6.2),y:773,size:6.2,font:bold,color:rgb(.192,.353,.259)});
    }
    doc.setTitle(config.title);doc.setSubject(config.edition);doc.setLanguage('en-US');
    const heights=await page.evaluate(()=>[...document.querySelectorAll('.topic')].map(x=>({id:x.id,height:x.getBoundingClientRect().height*72/96})));
    const oversized=heights.filter(x=>x.height>contentHeight+1);
    if(oversized.length)throw Error('Topic exceeds page height: '+JSON.stringify(oversized));
    if(config.expectedPages && total!==config.expectedPages)throw Error(`Expected ${config.expectedPages} pages; got ${total}. Review layout and update expectedPages only after approval.`);
    await fs.writeFile(path.join(output,filename),await doc.save());
    await fs.writeFile(path.join(output,'preview.html'),html);
    if(slides){
      const notes=await page.evaluate(()=>[...document.querySelectorAll('.topic.slide')].map((slide,i)=>({slide:i+1,id:slide.id,title:slide.querySelector('h1')?.textContent,html:slide.querySelector('.notes')?.innerHTML||'',text:slide.querySelector('.notes')?.textContent||''})));
      if(notes.some(note=>!note.text.trim()))throw Error('Each slide needs presenter notes and source context');
      await fs.writeFile(path.join(output,'speaker-notes.json'),JSON.stringify(notes,null,2)+'\n');
      await fs.writeFile(path.join(output,'presenter-notes.html'),`<!doctype html><html lang="en"><meta charset="utf-8"><title>${esc(config.title)} - presenter notes</title><style>body{font:18px/1.5 Arial,sans-serif;max-width:900px;margin:40px auto;padding:0 24px;color:#172c24}section{border-top:1px solid #d7e1d2;margin-top:32px}h1,h2,a{color:#315a42}code{overflow-wrap:anywhere}</style><h1>${esc(config.title)}</h1><p>${esc(config.edition)}. Presenter notes and source references accompany the slides and do not appear in the slide PDF.</p><a href="preview.html">Slide preview</a>${notes.map(note=>`<section><h2>${note.slide}. ${esc(note.title)}</h2>${note.html}</section>`).join('')}</html>`);
    }
    await fs.writeFile(path.join(output,'page-map.json'),JSON.stringify({pages:total,frontMatterPages:frontCount,bodyPages:total-frontCount,contents:mapping},null,2)+'\n');
    await fs.writeFile(path.join(output,'build-report.json'),JSON.stringify({inputFingerprint:await fingerprint(repo,root,config),publication:id,pages:total,topics:topics.length,images:await page.locator('img').count(),horizontalOverflow:overflow,slideOverflow,pageSize:{width:pageWidth,height:pageHeight},topicHeights:heights},null,2)+'\n');
    console.log(`Updated ${filename} (${total} pages), preview.html and page-map.json`);
  }finally{await browser.close();}
}
await build();
if(process.argv.includes('--watch')){
  const {watch}=await import('node:fs');let timer;let queue=Promise.resolve();
  console.log('Watching publication source/assets and shared styles. Save to rebuild; refresh the preview.');
  for(const p of [...publication.watchPaths,path.join(repo,'themes',config.theme||'ditto.css')])watch(p,()=>{clearTimeout(timer);timer=setTimeout(()=>{queue=queue.then(build).catch(console.error);},350);});
}
