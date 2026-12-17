import fs from 'node:fs';
import {setTimeout as delay} from 'node:timers/promises';
import {catalog} from './catalog-coverage.mjs';

const dir = 'data/wikidata-cache/profiles';
fs.mkdirSync(dir, {recursive:true});
const parties = [...catalog.parties.values()].filter(p => p.status === 'active');
const byTitle = process.argv.includes('--titles');
const knownTitles = new Set(fs.readdirSync(dir).filter(n=>n.endsWith('.json')).map(n=>JSON.parse(fs.readFileSync(dir+'/'+n)).sites.enwiki));
const titles = parties.flatMap(p=>typeof p.wikipedia==='string'?[p.wikipedia]:Object.values(p.wikipedia??{}))
  .filter(link=>typeof link==='string' && /^https:\/\/en\.wikipedia\.org\/wiki\/[^?#]+$/.test(link))
  .map(link=>decodeURIComponent(link.split('/wiki/')[1]).replaceAll('_',' '))
  .filter(title=>!knownTitles.has(title) && !/^(List of |\d{4} )/.test(title));
const ids = byTitle ? [...new Set(titles)] : [...new Set(parties.map(p=>p.qid))]
  .filter(id=>/^Q[1-9]\d*$/.test(id) && !fs.existsSync(dir+'/'+id+'.json'));
console.log('Uncached items',ids.length);
for (let i=0; i<ids.length; i+=50) {
  const batch = ids.slice(i,i+50);
  const keys = byTitle ? {sites:'enwiki',titles:batch.join('|')} : {ids:batch.join('|')};
  const query = new URLSearchParams({action:'wbgetentities',...keys,props:'info|claims|sitelinks|labels|aliases',format:'json',maxlag:'5'});
  for(let attempt=0; attempt<4; attempt++){
    const response = await fetch('https://www.wikidata.org/w/api.php?'+query, {
      headers:{'User-Agent':'PartyMapper/1.0 (https://github.com/pyramoe/PartyMapper; offline catalog maintenance)'},
      signal:AbortSignal.timeout(60000)
    });
    if ([429,503].includes(response.status)) {
      await delay(Math.max(10,Number(response.headers.get('retry-after'))||0)*1000);
      continue;
    }
    if(!response.ok) throw Error(response.status+' '+(await response.text()).slice(0,200));
    const data=await response.json();
    if(data.error?.code==='maxlag'){await delay(10000);continue}
    if(!data.entities) throw Error(JSON.stringify(data.error));
    for(const id of Object.keys(data.entities)){
      const item=data.entities[id];
      if(!/^Q[1-9]\d*$/.test(id) || !item?.lastrevid || item.id!==id) continue;
      const claims=Object.fromEntries(['P31','P17','P856','P571','P576','P1813','P102','P1448','P1142'].map(key=>[key,(item.claims[key]??[]).filter(s=>s.rank!=='deprecated').map(s=>({value:s.mainsnak.datavalue?.value,rank:s.rank,qualifiers:Object.keys(s.qualifiers??{})}))]));
      const profile={id,revision:item.lastrevid,retrievedAt:new Date().toISOString(),claims,labels:Object.values(item.labels).map(l=>l.value),aliases:item.aliases.en?.map(l=>l.value)??[],sites:Object.fromEntries(Object.entries(item.sitelinks).filter(([site])=>site.endsWith('wiki')).map(([site,v])=>[site,v.title]))};
      fs.writeFileSync(dir+'/'+id+'.json',JSON.stringify(profile));
    }
    console.log(i+batch.length,'of',ids.length);
    break;
  }
  await delay(550);
}
