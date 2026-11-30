import fs from 'node:fs/promises';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {readPublication} from './publication.mjs';
export async function fingerprint(repo,root,config){
  const catalog=JSON.parse(await fs.readFile(path.join(repo,'publications.json'),'utf8'));
  const entry=catalog.find(p=>path.resolve(repo,p.path)===root);
  const publication=await readPublication(repo,entry.id);
  const files=[...publication.dependencies,path.join(repo,'themes',config.theme||'ditto.css'),path.join(repo,'package-lock.json'),path.join(repo,'package.json'),...['render.mjs','build.mjs','inputs.mjs','publication.mjs','catalog.mjs'].map(f=>path.join(repo,'tools',f))];
  const hash=createHash('sha256');
  for(const file of [...new Set(files)].sort()){hash.update(path.relative(repo,file));hash.update('\0');hash.update(await fs.readFile(file));hash.update('\0');}
  return hash.digest('hex');
}
