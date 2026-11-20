import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
const repo=path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const publications=JSON.parse(await fs.readFile(path.join(repo,'publications.json'),'utf8'));
const arg=process.argv[2];
if(arg==='all'&&process.argv.includes('--watch'))throw Error('Watch one publication at a time');
const selected=arg==='all'?publications.filter(p=>p.status==='pilot'):publications.filter(p=>p.id===arg&&p.status==='pilot');
if(!selected.length){console.error('Usage: npm run build -- atak-user-guide | atak-quick-reference | all');process.exit(1);}
for(const publication of selected){
  const result=spawnSync(process.execPath,[path.join(repo,'tools/render.mjs'),publication.id,...process.argv.slice(3)],{stdio:'inherit'});
  if(result.status!==0)process.exit(result.status||1);
}
