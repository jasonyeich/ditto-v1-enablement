import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import {readPublication,pageGeometry} from './publication.mjs';
import {fingerprint} from './inputs.mjs';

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
  for(const name of ['package.json','package-lock.json','themes/ditto.css',...['render','build','inputs','publication'].map(n=>'tools/'+n+'.mjs')])await put(name,'');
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
