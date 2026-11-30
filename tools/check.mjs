import {fingerprint} from './inputs.mjs';
import {orderedPublications,outputDirectory} from './catalog.mjs';
import {readPublication,pageGeometry} from './publication.mjs';
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
import {createHash} from 'node:crypto';
const repo=path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const require=createRequire(import.meta.url);
let pdfLib;try{pdfLib=require('pdf-lib');}catch{pdfLib=require(path.join(os.homedir(),'.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/pdf-lib'));}
const {PDFDocument}=pdfLib;
const read=async p=>JSON.parse(await fs.readFile(p,'utf8'));
const catalog=orderedPublications(await read(path.join(repo,'publications.json')));
assert.equal(new Set(catalog.map(p=>p.id)).size,catalog.length,'Duplicate publication ID');
const normalize=s=>s.replace(/\s/g,'');
for(const publication of catalog.filter(p=>p.status==='preserved')){
  const root=path.resolve(repo,publication.path);assert(root.startsWith(repo+path.sep));
  const config=await read(path.join(root,'document.json'));
  const source=path.resolve(root,config.source);assert(source.startsWith(root+path.sep));
  assert.equal(path.basename(config.output),config.output);
  const bytes=await fs.readFile(source);
  assert.equal(createHash('sha256').update(bytes).digest('hex'),config.sha256,'Preserved source changed: '+publication.id);
  assert.deepEqual(await fs.readFile(path.join(outputDirectory(repo,publication),config.output)),bytes,'Preserved output is stale: '+publication.id);
  if(config.pages){const pdf=await PDFDocument.load(bytes);assert.equal(pdf.getPageCount(),config.pages);}
  console.log(`PASS ${publication.id}: preserved source checksum and exact output copy valid`);
}
for(const publication of catalog.filter(p=>p.status==='pilot')){
  const root=path.resolve(repo,publication.path);assert(root.startsWith(repo+path.sep));
  const assembled=await readPublication(repo,publication.id);
  const config=assembled.config;
  const output=outputDirectory(repo,publication);
  const source=assembled.source;
  const report=await read(path.join(output,'build-report.json'));
  assert.equal(report.inputFingerprint,await fingerprint(repo,root,config),'Build is stale: rebuild '+publication.id);
  const pageMap=await read(path.join(output,'page-map.json'));
  const pdf=await PDFDocument.load(await fs.readFile(path.join(output,config.output)));
  assert.equal(pdf.getPageCount(),config.expectedPages);
  const {pageWidth,pageHeight}=pageGeometry(config);
  // Retained front matter keeps its original dimensions (ATAK's opening pages are landscape).
  for(const page of pdf.getPages().slice(config.frontMatterPages||0)){
    assert(Math.abs(page.getWidth()-pageWidth)<0.02,'Unexpected PDF page width: '+publication.id);
    assert(Math.abs(page.getHeight()-pageHeight)<0.02,'Unexpected PDF page height: '+publication.id);
  }
  assert.equal(report.pages,pdf.getPageCount());assert.deepEqual(report.horizontalOverflow,[]);
  const ids=[...source.matchAll(/^<!-- page: ([a-z0-9-]+) \| ([a-z]+) -->/gm)].map(m=>m[1]);
  assert.equal(new Set(ids).size,ids.length);assert.equal(report.topics,ids.length);
  if(config.layout==='slides'){
    assert.deepEqual(report.slideOverflow,[],'Slide content exceeds its frame');
    const notes=await read(path.join(output,'speaker-notes.json'));
    assert.deepEqual(notes.map(note=>note.id),ids,'Slide notes/order mismatch');
    assert(notes.every(note=>note.text.trim()),'Missing presenter notes');
  }
  for(const m of source.matchAll(/\]\((assets\/[^)]+)\)/g)){
    const asset=assembled.assets.get(m[1]);assert(asset,'Unresolved asset '+m[1]);await fs.access(asset);
  }
  for(const m of source.matchAll(/\]\(#([^)]+)\)/g))assert(ids.includes(m[1]),'Broken link '+m[1]);
  for(const m of source.matchAll(/\[\[page:([^\]]+)\]\]/g))assert(pageMap.contents[m[1]],'Unresolved page reference');
  // Optional migration audit: baseline is intentionally frozen. Normal edits need only build + check.
  if(process.argv.includes('--audit-import') && publication.origin!=='authored'){
    const baseline=await read(path.join(root,'source-content.json'));
    const rendered=await read(path.join(output,'text-content.json'));
    assert.equal(baseline.length,rendered.length);
    let count=0;
    for(let i=0;i<baseline.length;i++){
      const text=normalize(rendered[i].text);
      for(const block of baseline[i].texts){
        const expected=normalize(block.replace(/^\d+\s{2,}/gm,''));
        assert(text.includes(expected),`${publication.id} topic ${rendered[i].id}: source text missing: ${block.slice(0,100)}`);count++;
      }
      for(const code of baseline[i].codes)assert(rendered[i].codes.some(c=>c.includes(code)),'Source code changed');
    }
    const conversion=await read(path.join(root,'conversion-report.json'));
    assert.deepEqual(conversion.unmapped_body_blocks,[]);
    console.log(`PASS ${publication.id}: ${count} original text/table blocks and source code retained`);
  }
  console.log(`PASS ${publication.id}: ${report.pages} pages; ${report.images} images; source assets, links and page references valid`);
}

// The training companions deliberately share the same stable action hierarchy.
const training=[];
for(const publication of catalog.filter(p=>p.status==='pilot')){
  const root=path.join(repo,publication.path);
  const config=await read(path.join(root,'document.json'));
  if(config.layout!=='training')continue;
  const source=await fs.readFile(path.join(root,config.source),'utf8');
  const actions=[...source.matchAll(/^#### (\d+\.\d+\.\d+) (.+)$/gm)].map(m=>[m[1],m[2]]);
  assert.equal(actions.length,56,'Draft 05 shared action count changed');
  assert.equal(new Set(actions.map(a=>a[0])).size,actions.length,'Duplicate training action');
  const groups=[...source.matchAll(/^:::step\s+#### ([\s\S]*?)^:::result\s+([\s\S]*?)^:::\s+^:::/gm)];
  assert.equal(groups.length,actions.length,'Every action needs its adjacent expected result in a step block');
  if(process.argv.includes('--audit-import')){
    const baseline=await read(path.join(root,'source-content.json'));
    const rendered=await read(path.join(outputDirectory(repo,publication),'text-content.json'));
    assert.equal(normalize(rendered.map(t=>t.text).join('')),normalize(baseline.flatMap(t=>t.texts).join('')),'Training source content/order changed');
  }
  training.push(actions);
}
if(training.length===2){assert.deepEqual(training[0],training[1],'Instructor and learner action numbers/titles differ');console.log('PASS training companions: all 56 shared action numbers/titles match; actions and results stay grouped');}
