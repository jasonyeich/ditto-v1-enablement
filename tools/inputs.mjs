import fs from 'node:fs/promises';
import path from 'node:path';
import {createHash} from 'node:crypto';
export async function fingerprint(repo,root,config){
  const files=[path.join(root,'document.json'),path.join(root,config.source),path.join(repo,'publications.json'),path.join(repo,'themes',config.theme||'ditto.css'),path.join(repo,'package-lock.json'),path.join(repo,'package.json'),...['render.mjs','build.mjs','inputs.mjs'].map(f=>path.join(repo,'tools',f))];
  if(config.stylesheet)files.push(path.join(root,config.stylesheet));
  async function scan(dir){for(const entry of await fs.readdir(dir,{withFileTypes:true})){const p=path.join(dir,entry.name);if(entry.isDirectory())await scan(p);else files.push(p);}}
  await scan(path.join(root,'assets'));
  const hash=createHash('sha256');
  for(const file of files.sort()){hash.update(path.relative(repo,file));hash.update('\0');hash.update(await fs.readFile(file));hash.update('\0');}
  return hash.digest('hex');
}
