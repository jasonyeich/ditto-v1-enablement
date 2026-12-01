import path from 'node:path';

export const groups={
  '01-user-guides':'User guides',
  '02-training-material':'Training material',
  '03-overviews-and-briefings':'Overviews and briefings'
};

export function orderedPublications(catalog){
  const positions=new Set();
  for(const entry of catalog){
    if(entry.status==='component')continue;
    if(!Object.hasOwn(groups,entry.group)||!Number.isInteger(entry.order)||entry.order<1)
      throw Error('Publication needs a known group and positive integer order: '+entry.id);
    const position=entry.group+':'+entry.order;
    if(positions.has(position))throw Error('Duplicate publication position: '+position);
    positions.add(position);
  }
  return [...catalog].sort((a,b)=>(a.group||'zz-components').localeCompare(b.group||'zz-components')||(a.order||0)-(b.order||0));
}

export function outputDirectory(repo,entry){
  if(entry.status==='component')throw Error('Source components do not have output folders');
  orderedPublications([entry]);
  if(!/^[a-z0-9-]+$/.test(entry.id))throw Error('Invalid publication ID');
  return path.join(repo,'dist',entry.group,String(entry.order).padStart(2,'0')+'-'+entry.id);
}
