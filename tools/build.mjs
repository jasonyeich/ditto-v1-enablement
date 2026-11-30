import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {orderedPublications,outputDirectory} from './catalog.mjs';
const repo=path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const publications=JSON.parse(await fs.readFile(path.join(repo,'publications.json'),'utf8'));
const arg=process.argv[2];
if(arg==='all'&&process.argv.includes('--watch'))throw Error('Watch one publication at a time');
const selected=orderedPublications(publications).filter(p=>['pilot','preserved'].includes(p.status)&&(arg==='all'||p.id===arg));
if(!selected.length){console.error('Usage: npm run build -- atak-user-guide | atak-quick-reference | all');process.exit(1);}
for(const publication of selected){
  if(publication.status==='preserved'){
    if(process.argv.includes('--watch'))throw Error('Preserved files do not support watch; rebuild after replacing the source file');
    const root=path.resolve(repo,publication.path);
    if(!root.startsWith(repo+path.sep))throw Error('Publication outside repository');
    const config=JSON.parse(await fs.readFile(path.join(root,'document.json'),'utf8'));
    const source=path.resolve(root,config.source);
    if(!source.startsWith(root+path.sep)||path.basename(config.output)!==config.output)throw Error('Invalid preserved file path');
    const bytes=await fs.readFile(source);
    if(createHash('sha256').update(bytes).digest('hex')!==config.sha256)throw Error('Preserved source checksum changed: '+publication.id);
    const output=outputDirectory(repo,publication);
    await fs.mkdir(output,{recursive:true});
    await fs.writeFile(path.join(output,config.output),bytes);
    console.log(`Copied ${config.output} unchanged (preserved artifact)`);
    continue;
  }
  const result=spawnSync(process.execPath,[path.join(repo,'tools/render.mjs'),publication.id,...process.argv.slice(3)],{stdio:'inherit'});
  if(result.status!==0)process.exit(result.status||1);
}
