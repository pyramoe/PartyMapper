import fs from 'node:fs';
import {catalog, rows, datasets} from './catalog-coverage.mjs';
import {normalizeSearch} from '../web/parties.js';

const dir = 'data/wikidata-cache/profiles/';
const active = [...catalog.parties.values()].filter(p => p.status === 'active');
const entities = Object.groupBy(active, p => p.qid);
const report = {license:'https://www.wikidata.org/wiki/Wikidata:Licensing', profiles:0, matched:0, dissolutionReview:[], identityReview:[]};
const added = {qid:0,website:0, founded:0, abbreviation:0, aliases:0};
function articleMatches(p, item) {
  const links = typeof p.wikipedia === 'string' ? [p.wikipedia] : Object.values(p.wikipedia ?? {});
  return links.some(link => {
    try {
      const url = new URL(link.url ?? link);
      const lang = /^([a-z-]+)\.wikipedia\.org$/.exec(url.hostname)?.[1];
      return lang && url.pathname.startsWith('/wiki/') &&
        item.sites[lang+'wiki'] === decodeURIComponent(url.pathname.slice(6)).replaceAll('_',' ');
    } catch { return false; }
  });
}
function site(value) {
  try {
    const url = new URL(value);
    if (!/^https?:$/.test(url.protocol) || url.username || url.password || url.port ||
        !/^[a-z0-9.-]+\.[a-z]{2,}$/i.test(url.hostname) ||
        /(^|\.)(archive\.org|facebook\.com|twitter\.com|x\.com|instagram\.com|wikipedia\.org|youtube\.com)$/i.test(url.hostname)) return;
    if (/\.blogspot\./i.test(url.hostname) && url.pathname !== '/') return;
    return url.href;
  } catch { return; }
}
const single = claims => claims.length === 1 && !claims[0].qualifiers.includes('P582') ? claims[0].value : undefined;
const byId = Object.groupBy(rows, p => p.id);
const profiles = fs.readdirSync(dir).filter(name=>/^Q[1-9]\d*\.json$/.test(name))
  .map(name=>JSON.parse(fs.readFileSync(dir+name)));
const byQid = new Map(profiles.map(item=>[item.id,item]));
const byTitle = new Map(profiles.filter(item=>item.sites.enwiki).map(item=>[item.sites.enwiki,item]));
const link = item => 'https://www.wikidata.org/wiki/'+item.id+'?oldid='+item.revision;
const partyType = item => item.claims.P31.some(c=>['Q7278','Q3778417'].includes(c.value?.id));
const unsuitable = item => item.claims.P31.some(c=>['Q5','Q4167410','Q13406463'].includes(c.value?.id));
const named = (p,item) => {
  const names = [p.nativeName,p.englishName].filter(Boolean).map(normalizeSearch);
  return [...item.labels,...item.aliases].some(s=>normalizeSearch(s).length>=5 && names.includes(normalizeSearch(s)));
};
function linkedItem(p) {
  const links = typeof p.wikipedia === 'string' ? [p.wikipedia] : Object.values(p.wikipedia ?? {});
  for (const link of links) {
    if (typeof link!=='string' || !/^https:\/\/en\.wikipedia\.org\/wiki\/[^?#]+$/.test(link)) continue;
    const candidate=byTitle.get(decodeURIComponent(link.split('/wiki/')[1]).replaceAll('_',' '));
    if (candidate && partyType(candidate) && named(p,candidate)) return candidate;
  }
}
for (const p of active) {
  const target = byId[p.id]?.find(r => !r.supplementOf && r.qid===p.qid && r.status==='active');
  let item = byQid.get(p.qid);
  const old = byQid.get(target?.contextQid) ?? item;
  if (item && unsuitable(item)) {
    if (target && item && !target.contextQid) {
      target.contextQid=item.id;
      delete target.qid;
      if (articleMatches(p,item) && typeof target.wikipedia==='string') {
        target.sources ??= [];
        if (!target.sources.some(s=>s.url===target.wikipedia)) target.sources.push({label:'Background reference',url:target.wikipedia});
        (target.sourceNotes??=[]).push('The linked article is a background reference and does not identify this party.');
        delete target.wikipedia;
      }
    }
    item=undefined;
  }
  let corrected=false;
  if (!item && target && !target.qid && !p.distinctOrganization) {
    const candidate=linkedItem(p);
    if (candidate && !candidate.claims.P576.length && !entities[candidate.id]) {
      target.qid=candidate.id;
      entities[candidate.id]=[p];
      item=candidate;
      corrected=true;
      added.qid++;
    }
  }
  if (old && unsuitable(old)) {
    report.identityReview.push({id:p.id,url:link(old),types:old.claims.P31.map(c=>c.value?.id),replacement:target?.qid??null});
  }
  if (!item?.revision) continue;
  report.profiles++;
  const {P576,P856,P571,P1813} = item.claims;
  const url=link(item);
  const article=articleMatches(p,item);
  if (P576.length) {
    report.dissolutionReview.push({id:p.id,url,named:named(p,item),article,dates:P576.map(c=>c.value?.time ?? null)});
    continue;
  }
  if (!target || !partyType(item) || !named(p,item) || !article || p.distinctOrganization || entities[item.id].length !== 1) continue;
  report.matched++;
  const fields = corrected ? ['identity'] : [];
  const website = site(single(P856));
  if (!p.website && website) {
    target.website = website;
    fields.push('website');
    added.website++;
  }
  const inception = single(P571);
  const year = /^\+(\d{4})-/.exec(inception?.time)?.[1];
  if (!p.founded && year && inception.precision >= 9 && Number(year) <= Number(item.retrievedAt.slice(0,4))) {
    target.founded = year;
    fields.push('founding year');
    added.founded++;
  }
  const short = [...new Set(P1813.filter(c=>!c.qualifiers.includes('P582')).map(c=>c.value?.text).filter(s=>s && /^[\p{Lu}\d][\p{L}\d.-]{1,10}$/u.test(s)))];
  if (!p.abbreviation && short.length===1 && short[0]!==p.nativeName) {
    target.abbreviation = short[0];
    fields.push('abbreviation');
    added.abbreviation++;
  }
  const seen = new Set([p.nativeName,p.englishName,p.abbreviation,target.abbreviation,...(p.aliases??[]),...(p.formerNames??[])].map(normalizeSearch));
  for (const alias of item.aliases) {
    const key = normalizeSearch(alias);
    if (key.length<3 || alias.length>120 || /[<>\r\n]|https?:/i.test(alias) || seen.has(key)) continue;
    seen.add(key);
    (target.aliases ??= []).push(alias);
    if (!fields.includes('aliases')) fields.push('aliases');
    added.aliases++;
  }
  if (fields.length) {
    (target.sources ??= []).push({label:'Wikidata (CC0) · '+fields.join(', '),url,retrievedAt:item.retrievedAt});
  }
}
if (process.argv.includes('--write')) {
  for (const [name,after] of datasets) {
    const path = 'data/'+name+'.json';
    const before = JSON.parse(fs.readFileSync(path));
    if (JSON.stringify(before)!==JSON.stringify(after)) fs.writeFileSync(path,JSON.stringify(after,null,2)+'\n');
  }
  fs.writeFileSync('data/profile-review.json',JSON.stringify(report,null,2)+'\n');
}
console.log({profiles:report.profiles,matched:report.matched,identityReview:report.identityReview.length,dissolutionReview:report.dissolutionReview.length,added});
