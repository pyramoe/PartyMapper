import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { setTimeout as sleep } from 'node:timers/promises';
import { catalog } from './catalog-coverage.mjs';
import { api, selectWikidataLogo, normalizeLogoName, commonsAsset, fetchBounded, sanitizedSvgBytes, validatedRasterExtension } from './logos.mjs';

const path = 'data/logo-index.json';
const index = JSON.parse(readFileSync(path));
const candidates = [...catalog.parties.values()].filter(p => p.status==='active' && p.qid && !p.distinctOrganization &&
  !index[p.id]?.pinned && /^Generated\b/i.test(index[p.id]?.evidence ?? ''));
const queue = [];
const cache = 'data/reference-cache/brand-candidates.json';
mkdirSync('data/reference-cache',{recursive:true});
if (process.argv.includes('--discover')) {
  const start = Number(process.argv.find(arg=>arg.startsWith('--start='))?.split('=')[1] ?? 0);
  if (start) queue.push(...JSON.parse(readFileSync(cache)));
  for (let i=start; i<candidates.length; i+=45) {
    const batch=candidates.slice(i,i+45);
    const result = await api('https://www.wikidata.org/w/api.php',{action:'wbgetentities',ids:batch.map(p=>p.qid).join('|'),props:'claims|sitelinks|labels|info',sitefilter:'enwiki',maxlag:5});
    for (const p of batch) {
      const entity=result.entities[p.qid];
      const title=entity?.sitelinks?.enwiki?.title;
      if (!title || !entity.claims?.P31?.some(c=>['Q7278','Q3778417'].includes(c.mainsnak.datavalue?.value.id)) || entity.claims.P576?.length) continue;
      const urls=typeof p.wikipedia==='string'?[p.wikipedia]:Object.values(p.wikipedia??{});
      if(!urls.some(url=>typeof url==='string' && url.startsWith('https://en.wikipedia.org/wiki/') && decodeURIComponent(url.split('/wiki/')[1]).replaceAll('_',' ')===title)) continue;
      const names=[p.nativeName,p.englishName].filter(Boolean).map(normalizeLogoName);
      if(!Object.values(entity.labels).some(l=>names.includes(normalizeLogoName(l.value))))continue;
      const file=selectWikidataLogo(entity.claims.P154?.filter(c=>!c.qualifiers?.P582));
      if(file) queue.push({id:p.id,title,file,qid:p.qid,revision:entity.lastrevid});
    }
    console.log(i+batch.length,queue.length); writeFileSync(cache,JSON.stringify(queue,null,2));
    await sleep(6000);
  }
  console.log(queue.length,'candidates');
}

if (process.argv.includes('--apply')) {
  for (const {id,qid,file,revision} of JSON.parse(readFileSync(cache))) {
    if (file==='Soleil wiki.jpg' || !candidates.some(p=>p.id===id && p.qid===qid) || !Number.isInteger(revision)) continue;
    try {
      const asset = await commonsAsset(file);
      let {bytes,mime} = await fetchBounded(asset.url, 5*1024*1024,'image/*');
      const originalSha256 = createHash('sha256').update(bytes).digest('hex');
      let format;
      if (asset.svg) {
        mkdirSync('data/logo-originals',{recursive:true});
        writeFileSync('data/logo-originals/'+originalSha256+'.bin',bytes);
        bytes = sanitizedSvgBytes(bytes);
        format='svg';
      } else format=validatedRasterExtension(bytes,mime);
      const sha256=createHash('sha256').update(bytes).digest('hex');
      const logo='/data/logos/'+sha256+'.'+format;
      if(!existsSync('.'+logo)) writeFileSync('.'+logo,bytes);
      index[id]={logo,sha256,originalSha256,format,logoSource:asset.logoSource,author:asset.author,
        license:asset.license,licenseUrl:asset.licenseUrl,acquiredAt:new Date().toISOString(),
        evidence:'Wikidata P154',logoIdentitySource:'https://www.wikidata.org/wiki/'+qid+'?oldid='+revision,
        logoVariants:index[id].logoVariants??[],previousArtwork:index[id]};
      console.log(id,asset.license);
    } catch (error) { console.warn(id,error.message); }
    await sleep(900);
  }
  writeFileSync(path,JSON.stringify(index,null,2)+'\n');
}
