import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import {readPublication,pageGeometry} from './publication.mjs';
import {fingerprint} from './inputs.mjs';
import {orderedPublications,outputDirectory} from './catalog.mjs';

test('page geometry preserves guide defaults and supports widescreen slide frames',()=>{
  const manual=pageGeometry({});
  assert.equal(manual.pageWidth,612);
  assert.equal(manual.pageHeight,792);
  assert(Math.abs(manual.contentWidth-(612-2*0.444*72))<1e-9);
  assert(Math.abs(manual.contentHeight-(792-(0.431+0.556)*72))<1e-9);
  const slides=pageGeometry({layout:'slides',pageSize:{width:'960pt',height:'7.5in'}});
  assert.equal(slides.pageWidth,960);
  assert.equal(slides.pageHeight,540);
  assert.equal(slides.contentWidth,960);
  assert.equal(slides.contentHeight,540);
});

test('invalid page units and margins that consume the page fail before rendering',()=>{
  assert.throws(()=>pageGeometry({pageSize:{width:'1280px',height:'720px'}}),/must use in or pt/);
  assert.throws(()=>pageGeometry({pageSize:{width:'0pt',height:'540pt'}}),/positive content/);
  assert.throws(()=>pageGeometry({pageMargins:{top:'6in',bottom:'6in',left:'0in',right:'0in'}}),/positive content/);
});

async function fixture(t){
  const repo=await fs.mkdtemp(path.join(os.tmpdir(),'publication-test-'));
  t.after(()=>fs.rm(repo,{recursive:true,force:true}));
  const put=async(name,text)=>{const file=path.join(repo,name);await fs.mkdir(path.dirname(file),{recursive:true});await fs.writeFile(file,text);};
  const json=async(name,value)=>put(name,JSON.stringify(value));
  await json('publications.json',['user','setup','combined'].map(id=>({id,path:id,status:'pilot'})));
  for(const id of ['user','setup']){
    await json(id+'/document.json',{title:id,source:'guide.md',stylesheet:'layout.css',output:id+'.pdf'});
    await put(id+'/layout.css','#overview { color:green; }');
    await put(id+'/assets/same.png',id+' screenshot');
    await put(id+'/assets/ditto-mark.png','brand');
  }
  await put('user/guide.md','<!-- page: overview | standard -->\n# User\n![User](assets/same.png)\n[[publication:setup#overview|Setup instructions]]\n');
  await put('setup/guide.md','<!-- page: overview | standard -->\n# Setup\n![Setup](assets/same.png)\n[Start](#overview) · [[page:overview]]\n[[publication:user#overview|User guide]]\n');
  await json('combined/document.json',{basePublication:'user',appendices:[{publication:'setup',prefix:'a-',heading:'Appendix A Setup'}],output:'combined.pdf'});
  for(const name of ['package.json','package-lock.json','themes/ditto.css',...['render','build','inputs','publication','catalog'].map(n=>'tools/'+n+'.mjs')])await put(name,'');
  return {repo,put,json};
}

test('combined edition qualifies overlapping topics, assets and reciprocal references',async t=>{
  const {repo}=await fixture(t);
  const result=await readPublication(repo,'combined');
  assert.match(result.source,/<!-- page: a-overview/);
  assert.match(result.source,/# Appendix A Setup/);
  assert.match(result.source,/\[Setup instructions\]\(#a-overview\)/);
  assert.match(result.source,/\[User guide\]\(#overview\)/);
  assert.match(result.source,/\[Start\]\(#a-overview\).*\[\[page:a-overview\]\]/);
  assert.equal(result.assets.get('assets/same.png'),path.join(repo,'user/assets/same.png'));
  assert.equal(result.assets.get('assets/a-same.png'),path.join(repo,'setup/assets/same.png'));
  assert.match(result.styles[1],/#a-overview/);
  assert.equal(result.config.appendixStart,'a-overview');
});

test('standalone references stay readable and invalid target topics fail',async t=>{
  const {repo,put}=await fixture(t);
  const standalone=await readPublication(repo,'user');
  assert.match(standalone.source,/Setup instructions/);
  assert.doesNotMatch(standalone.source,/\[\[publication:/);
  assert.doesNotMatch(standalone.source,/#a-overview/);
  await put('user/guide.md','<!-- page: overview | standard -->\n[[publication:setup#missing|Broken]]');
  await assert.rejects(readPublication(repo,'user'),/Unknown referenced topic/);
});

test('combined freshness includes canonical appendix prose and screenshots',async t=>{
  const {repo,put}=await fixture(t);
  const load=async()=>{const p=await readPublication(repo,'combined');return fingerprint(repo,p.root,p.config);};
  const original=await load();
  await fs.appendFile(path.join(repo,'setup/guide.md'),'\nChanged setup instruction\n');
  const proseChanged=await load();assert.notEqual(original,proseChanged);
  await put('setup/assets/same.png','changed screenshot');
  assert.notEqual(proseChanged,await load());
});

test('asset traversal, unsafe prefixes and unsupported multi-appendix layouts are rejected',async t=>{
  const {repo,put,json}=await fixture(t);
  await put('setup/guide.md','<!-- page: overview | standard -->\n![bad](assets/../../outside.png)');
  await assert.rejects(readPublication(repo,'combined'),/Asset outside publication/);
  await json('combined/document.json',{basePublication:'user',appendices:[{publication:'setup',prefix:'../'}]});
  await assert.rejects(readPublication(repo,'combined'),/Appendix prefix/);
  await json('combined/document.json',{basePublication:'user',appendices:[{publication:'setup',prefix:'a-'},{publication:'setup',prefix:'a-'}]});
  await assert.rejects(readPublication(repo,'combined'),/One appendix/);
});

test('ordinary source and local styles remain unchanged by assembly',async t=>{
  const {repo,put}=await fixture(t);
  const source='<!-- page: overview | standard -->\n# Setup\n![Setup](assets/same.png)\n[Start](#overview) · [[page:overview]]\n';
  await put('setup/guide.md',source);
  const result=await readPublication(repo,'setup');
  assert.equal(result.source,source);
  assert.equal(result.styles[0],'#overview { color:green; }');
  assert.equal(result.config.appendixStart,undefined);
});

test('catalog order and output folders follow the same groups and reject ambiguous positions',()=>{
  const entries=[
    {id:'instructor',group:'02-training-material',order:4},
    {id:'setup',group:'01-user-guides',order:3},
    {id:'quick',group:'01-user-guides',order:1}
  ];
  assert.deepEqual(orderedPublications(entries).map(p=>p.id),['quick','setup','instructor']);
  assert.equal(outputDirectory('/repo',entries[1]),'/repo/dist/01-user-guides/03-setup');
  assert.throws(()=>orderedPublications([...entries,{...entries[1],id:'duplicate'}]),/Duplicate publication position/);
  assert.throws(()=>outputDirectory('/repo',{...entries[1],group:'../outside'}),/known group/);
  assert.throws(()=>outputDirectory('/repo',{...entries[1],id:'../outside'}),/Invalid publication ID/);
});

test('standalone appendix reuses canonical text and assets without inheriting front matter',async t=>{
  const {repo,put,json}=await fixture(t);
  await json('setup/document.json',{source:'guide.md',stylesheet:'layout.css',frontMatter:'assets/front.pdf',frontMatterPages:2,appendixStart:'installation',appendixLabel:'APPENDIX A'});
  await put('setup/assets/front.pdf','retained front matter');
  const appendix='<!-- page: installation | standard -->\n# Install\n![Step](assets/same.png)\n';
  await put('setup/guide.md','<!-- page: overview | standard -->\n# Operations\n'+appendix);
  await json('combined/document.json',{extract:{publication:'setup',fromTopic:'installation'},title:'Standalone setup',label:'INSTALLATION AND CONFIGURATION',expectedPages:1});
  const result=await readPublication(repo,'combined');
  assert.equal(result.source,appendix);
  assert.equal(result.assets.get('assets/same.png'),path.join(repo,'setup/assets/same.png'));
  assert.equal(result.config.frontMatter,undefined);
  assert.equal(result.config.frontMatterPages,undefined);
  assert.equal(result.config.appendixStart,undefined);
  assert.equal(result.config.title,'Standalone setup');
  const before=await fingerprint(repo,result.root,result.config);
  await fs.appendFile(path.join(repo,'setup/guide.md'),'\nUpdated canonical appendix\n');
  assert.notEqual(before,await fingerprint(repo,result.root,result.config));
  await json('combined/document.json',{extract:{publication:'setup',fromTopic:'missing'}});
  await assert.rejects(readPublication(repo,'combined'),/Unknown extract topic/);
});

test('a covered User Guide includes an internal setup component and tracks cover changes',async t=>{
  const {repo,put,json}=await fixture(t);
  const entries=[{id:'user',path:'user',status:'pilot',group:'01-user-guides',order:1},{id:'setup',path:'setup',status:'component'}];
  await json('publications.json',entries);
  await put('user/assets/tak-cover.png','original TAK artwork');
  await json('user/document.json',{source:'guide.md',stylesheet:'layout.css',frontMatterPages:1,cover:{artwork:'assets/tak-cover.png'},appendices:[{publication:'setup',prefix:'setup-',heading:'Appendix A Setup'}]});
  const combined=await readPublication(repo,'user');
  assert.match(combined.source,/<!-- page: setup-overview/);
  assert.match(combined.source,/\[Setup instructions\]\(#setup-overview\)/);
  assert.equal(combined.config.frontMatterPages,1);
  assert.equal(combined.assets.get('assets/tak-cover.png'),path.join(repo,'user/assets/tak-cover.png'));
  assert.equal(combined.config.appendixStart,'setup-overview');
  assert.deepEqual(orderedPublications(entries).filter(p=>p.status!=='component').map(p=>p.id),['user']);
  assert.throws(()=>outputDirectory(repo,entries[1]),/components do not have output/);
  const before=await fingerprint(repo,combined.root,combined.config);
  await put('user/assets/tak-cover.png','updated TAK artwork');
  assert.notEqual(before,await fingerprint(repo,combined.root,combined.config));
  await json('user/document.json',{source:'guide.md',cover:{artwork:'../outside.png'}});
  await assert.rejects(readPublication(repo,'user'),/Cover artwork outside/);
});
