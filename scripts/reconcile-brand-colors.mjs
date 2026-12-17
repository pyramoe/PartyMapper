import fs from 'node:fs';
import {catalog,datasets,rows} from './catalog-coverage.mjs';
import {normalizeSearch} from '../web/parties.js';

// These are the repeated palette defaults used by the original batch imports.
// Require an independent article and identity match before replacing one.
const defaults=new Set(('#64748B #DC2626 #16A34A #B91C1C #0284C7 #2563EB #15803D #0D9488 #1D4ED8 #7C3AED #991B1B #EA580C #E11D48 #D97706 #059669 #2E7D32 #B71C1C #4F46E5 #1E3A8A #0EA5E9 #EAB308 #F59E0B #C62828 #1E40AF #CA8A04 #1B5E20 #1565C0 #D32F2F #0F766E #0369A1 #00695C #F97316 #047857 #0288D1 #7F1D1D #1976D2').split(' '));
const read=path=>JSON.parse(fs.readFileSync(path));
const wikiPath='data/reference-inspection/wikipedia-party-colors.json';
if (!fs.existsSync(wikiPath)) throw new Error('Provide the Wikipedia party color snapshot described in docs/logos.md.');
const wiki=read(wikiPath);
const index=read('data/logo-index.json');
const before=read('data/color-report.json').entries;
const path='data/party-color-sources.json';
const report=fs.existsSync(path)?read(path):{
  source:wiki.source, license:wiki.license, licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/',
  capturedAt:wiki.capturedAt, attribution:'Wikipedia contributors, Module:Political party and its data submodules',
  method:'Reference swatches for map display. Exact English article and party identity matches, plus individually reviewed logo swatches. No claim of official brand specifications.',
  entries:{}
};
if(report.capturedAt!==wiki.capturedAt) throw new Error('Review the new reference snapshot before updating color provenance.');
const byQid=Object.groupBy(rows,p=>p.qid);
let changes=0;
for(const p of rows){
  if(p.status!=='active'||p.supplementOf||p.mergedInto||p.distinctOrganization||p.transnationalId||catalog.lookup(p.id)?.transnationalId||p.colorSource||
    !defaults.has(p.color)||report.entries[p.id]||index[p.id]?.pinned||index[p.id]?.mapLogo||catalog.lookup(p.id)?.id!==p.id) continue;
  if(!p.qid || byQid[p.qid].length!==1 || before[p.id]) continue;
  const profile='data/wikidata-cache/profiles/'+p.qid+'.json';
  if(!fs.existsSync(profile)) continue;
  const entity=read(profile);
  if(entity.id!==p.qid||entity.claims.P576.length||!entity.claims.P31.some(c=>['Q7278','Q3778417'].includes(c.value?.id))) continue;
  const title=entity.sites.enwiki;
  const links=typeof p.wikipedia==='string'?[p.wikipedia]:Object.values(p.wikipedia??{});
  if(!title||!links.some(link=>typeof link==='string'&&link.startsWith('https://en.wikipedia.org/wiki/')&&decodeURIComponent(link.split('/wiki/')[1]).replaceAll('_',' ')===title))continue;
  const names=[p.englishName,p.nativeName].filter(Boolean).map(normalizeSearch);
  if(![...entity.labels,...entity.aliases].some(s=>normalizeSearch(s).length>=5&&names.includes(normalizeSearch(s))))continue;
  const revision=entity.revision;
  const color=wiki.full[title]?.toUpperCase();
  if(!/^#[\dA-F]{6}$/.test(color)||color===p.color||['#FFFFFF','#CCCCCC','#DDDDDD','#D3D3D3'].includes(color))continue;
  report.entries[p.id]={previous:p.color,color,title,qid:p.qid,revision};
  p.color=color;
  p.colorSource='Wikipedia · '+title;
  changes++;
}
console.log(changes,'color changes');
if(process.argv.includes('--write') && changes){
  for(const [name,records] of datasets)fs.writeFileSync('data/'+name+'.json',JSON.stringify(records,null,2)+'\n');
  fs.writeFileSync(path,JSON.stringify(report,null,2)+'\n');
}
