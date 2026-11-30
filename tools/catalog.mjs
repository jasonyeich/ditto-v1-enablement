import path from 'node:path';

export const groups={
  '01-user-guides':'User guides',
  '02-training-material':'Training material',
  '03-overviews-and-briefings':'Overviews and briefings'
};

export function orderedPublications(catalog){
  const positions=new Set();
  for(const entry of catalog){
    if(!Object.hasOwn(groups,entry.group)||!Number.isInteger(entry.order)||entry.order<1)
      throw Error('Publication needs a known group and positive integer order: '+entry.id);
    const position=entry.group+':'+entry.order;
    if(positions.has(position))throw Error('Duplicate publication position: '+position);
    positions.add(position);
  }
  return [...catalog].sort((a,b)=>a.group.localeCompare(b.group)||a.order-b.order);
}

export function outputDirectory(repo,entry){
  orderedPublications([entry]);
  if(!/^[a-z0-9-]+$/.test(entry.id))throw Error('Invalid publication ID');
  return path.join(repo,'dist',entry.group,String(entry.order).padStart(2,'0')+'-'+entry.id);
}
