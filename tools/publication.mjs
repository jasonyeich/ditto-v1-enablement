import fs from 'node:fs/promises';
import path from 'node:path';

export function pageGeometry(config){
  const points=value=>{
    const match=String(value).match(/^([0-9]+(?:\.[0-9]+)?)(in|pt)$/);
    if(!match)throw Error('Page dimensions and margins must use in or pt');
    const result=Number(match[1])*(match[2]==='in'?72:1);
    if(!Number.isFinite(result))throw Error('Invalid page dimension');
    return result;
  };
  const size=config.pageSize||{width:'612pt',height:'792pt'};
  const margins=config.pageMargins||(config.layout==='slides'
    ?{top:'0in',bottom:'0in',left:'0in',right:'0in'}
    :{top:'0.431in',bottom:'0.556in',left:'0.444in',right:'0.444in'});
  const pageWidth=points(size.width),pageHeight=points(size.height);
  const contentWidth=pageWidth-points(margins.left)-points(margins.right);
  const contentHeight=pageHeight-points(margins.top)-points(margins.bottom);
  if(pageWidth<=0||pageHeight<=0||contentWidth<=0||contentHeight<=0)
    throw Error('Page size must leave positive content width and height');
  return {pageWidth,pageHeight,contentWidth,contentHeight,margins};
}

// Assemble editable publications before rendering so shared appendices have one owner.
export async function readPublication(repo,id){
  const catalog=JSON.parse(await fs.readFile(path.join(repo,'publications.json'),'utf8'));
  const dependencies=new Set([path.join(repo,'publications.json')]);
  const watchPaths=new Set();
  async function readEntry(key){
    const entry=catalog.find(p=>p.id===key&&['pilot','component'].includes(p.status));
    if(!entry)throw Error('Unknown buildable publication: '+key);
    const root=path.resolve(repo,entry.path);
    if(!root.startsWith(repo+path.sep))throw Error('Publication outside repository');
    const manifest=path.join(root,'document.json');
    dependencies.add(manifest);watchPaths.add(manifest);
    return {id:key,root,config:JSON.parse(await fs.readFile(manifest,'utf8'))};
  }
  const requested=await readEntry(id);
  const extract=requested.config.extract;
  if(extract&&(requested.config.basePublication||requested.config.appendices))throw Error('Extracts cannot also compose appendices');
  const baseId=requested.config.basePublication||extract?.publication;
  const base=baseId?await readEntry(baseId):requested;
  if(base.config.basePublication||base.config.extract)throw Error('Nested derived publications are not supported');
  if(requested.config.basePublication&&base.config.frontMatter)throw Error('Composite bases must not have retained front matter');
  if((requested.config.appendices||[]).length>1)throw Error('One appendix publication per composite is supported');
  const config={...base.config,...requested.config};
  if(extract){
    for(const key of ['frontMatter','frontMatterPages','appendixStart','appendixLabel'])delete config[key];
  }
  const parts=[{...base,prefix:''}];
  for(const appendix of requested.config.appendices||[]){
    if(!/^[a-z][a-z0-9-]*-$/.test(appendix.prefix))throw Error('Appendix prefix must be a unique anchor prefix ending in -');
    const part=await readEntry(appendix.publication);
    if(part.config.basePublication||part.config.extract||part.config.frontMatter||part.config.cover)throw Error('Appendices must be editable sources without front matter');
    parts.push({...part,...appendix});
  }
  if(new Set(parts.map(p=>p.prefix)).size!==parts.length)throw Error('Duplicate appendix prefix');
  const assets=new Map(),styles=[];
  async function scan(dir){
    for(const item of await fs.readdir(dir,{withFileTypes:true})){
      const file=path.join(dir,item.name);
      if(item.isDirectory())await scan(file);else dependencies.add(file);
    }
  }
  for(const part of parts){
    const sourcePath=path.resolve(part.root,part.config.source);
    if(!sourcePath.startsWith(part.root+path.sep))throw Error('Source outside publication');
    dependencies.add(sourcePath);watchPaths.add(sourcePath);
    part.source=await fs.readFile(sourcePath,'utf8');
    if(extract){
      if(!/^[a-z0-9-]+$/.test(extract.fromTopic))throw Error('Extract requires a valid fromTopic');
      const marker=new RegExp('^<!-- page: '+extract.fromTopic+' \\| [a-z]+ -->','m');
      const match=marker.exec(part.source);
      if(!match)throw Error('Unknown extract topic: '+extract.fromTopic);
      part.source=part.source.slice(match.index);
    }
    part.ids=[...part.source.matchAll(/^<!-- page: ([a-z0-9-]+) \| [a-z]+ -->/gm)].map(m=>m[1]);
    if(!part.ids.length)throw Error('Publication has no page topics: '+part.id);
    for(const m of part.source.matchAll(/\]\((assets\/[^)]+)\)/g)){
      const file=path.resolve(part.root,m[1]);
      if(!file.startsWith(path.join(part.root,'assets')+path.sep))throw Error('Asset outside publication');
      assets.set(m[1].replace('assets/','assets/'+part.prefix),file);
    }
    const assetDir=path.join(part.root,'assets');
    await scan(assetDir);watchPaths.add(assetDir);
    if(part.config.stylesheet){
      const cssPath=path.resolve(part.root,part.config.stylesheet);
      if(!cssPath.startsWith(part.root+path.sep))throw Error('Stylesheet outside publication');
      dependencies.add(cssPath);watchPaths.add(cssPath);
      let css=await fs.readFile(cssPath,'utf8');
      // Preserve publication-specific ID selectors when its topics become an appendix.
      for(const topic of [...part.ids].sort((a,b)=>b.length-a.length))
        css=css.replace(new RegExp('#'+topic+'(?=[^a-z0-9-]|$)','g'),'#'+part.prefix+topic);
      styles.push(css);
    }
    if(part.config.frontMatter)dependencies.add(path.join(part.root,part.config.frontMatter));
  }
  assets.set('assets/ditto-mark.png',path.join(base.root,'assets/ditto-mark.png'));
  if(config.cover){
    const artwork=path.resolve(requested.root,config.cover.artwork);
    if(!artwork.startsWith(path.join(requested.root,'assets')+path.sep))throw Error('Cover artwork outside publication assets');
    assets.set(config.cover.artwork,artwork);dependencies.add(artwork);watchPaths.add(artwork);
  }
  const referenceTopics=new Map(parts.map(p=>[p.id,p.ids]));
  for(const part of parts){
    for(const m of part.source.matchAll(/\[\[publication:([a-z0-9-]+)#([a-z0-9-]+)\|/g)){
      if(!referenceTopics.has(m[1])){
        const target=await readEntry(m[1]);
        if(target.config.basePublication)throw Error('Cross-references must target a canonical publication');
        const file=path.join(target.root,target.config.source);
        dependencies.add(file);watchPaths.add(file);
        const text=await fs.readFile(file,'utf8');
        referenceTopics.set(target.id,[...text.matchAll(/^<!-- page: ([a-z0-9-]+) \|/gm)].map(x=>x[1]));
      }
      if(!referenceTopics.get(m[1]).includes(m[2]))throw Error('Unknown referenced topic: '+m[1]+'#'+m[2]);
    }
  }
  const sources=[];
  for(const part of parts){
    let source=part.source;
    if(part.prefix){
      source=source.replace(/<!-- page: ([a-z0-9-]+) \|/g,(_,topic)=>'<!-- page: '+part.prefix+topic+' |')
        .replace(/\]\(#([a-z0-9-]+)\)/g,(_,topic)=>'](#'+part.prefix+topic+')')
        .replace(/\[\[page:([a-z0-9-]+)\]\]/g,(_,topic)=>'[[page:'+part.prefix+topic+']]')
        .replace(/\]\(assets\//g,'](assets/'+part.prefix);
      if(part.heading)source=source.replace(/^# .+$/m,'# '+part.heading);
    }
    source=source.replace(/\[\[publication:([a-z0-9-]+)#([a-z0-9-]+)\|([^\]]+)\]\]/g,(_,target,topic,label)=>{
      const included=parts.find(p=>p.id===target);
      if(included){
        if(!included.ids.includes(topic))throw Error('Unknown referenced topic: '+target+'#'+topic);
        const anchor=included.prefix+topic;
        return `[${label}](#${anchor}) · [[page:${anchor}]]`;
      }
      if(!catalog.some(p=>p.id===target))throw Error('Unknown referenced publication: '+target);
      // Standalone editions retain a readable companion reference without fragile file paths.
      return label;
    });
    sources.push(source);
  }
  if(parts.length>1){
    config.appendixStart=parts[1].prefix+parts[1].ids[0];
    config.appendixLabel=parts[1].label||'APPENDIX A  INSTALLATION AND CONFIGURATION';
  }
  return {root:requested.root,config,source:sources.join('\n\n'),styles,assets,parts,
    dependencies:[...dependencies],watchPaths:[...watchPaths]};
}
