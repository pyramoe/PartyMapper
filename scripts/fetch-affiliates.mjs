// Optional online step for the organizations inside and alongside parties:
// caches member-list articles, chamber rosters, link targets and Wikidata facts.
// The offline builder (build-affiliates.mjs) turns the cache into runtime data.
import { readFile, writeFile, mkdir, access } from 'node:fs/promises';
import { pageFile, rosterPages, linkTargets, cache } from './affiliate-lists.mjs';

const UA = 'PartyMapper/1.0 (https://github.com/pyramoe/PartyMapper)';
const refresh = process.argv.includes('--refresh');
await mkdir(cache, { recursive: true });

async function request(host, query, tries = 5) {
  for (let attempt = 0; ; attempt++) {
    const response = await fetch(`https://${host}/w/api.php?` + new URLSearchParams({ format: 'json', formatversion: 2, maxlag: 5, ...query }),
      { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(45000) }).catch(error => ({ ok: false, status: error.message }));
    const body = response.ok ? await response.json() : null;
    if (body && !['maxlag', 'ratelimited'].includes(body.error?.code)) return body;
    if (attempt >= tries) throw new Error(`${host} request failed: ${response.status}`);
    await new Promise(done => setTimeout(done, 2000 * 2 ** attempt));
  }
}
async function pool(items, task, size = 4) {
  const queue = [...items];
  await Promise.all(Array.from({ length: size }, async () => { while (queue.length) await task(queue.shift()); }));
}

const sources = JSON.parse(await readFile('data/affiliate-sources.json', 'utf8'));
const pages = new Set(rosterPages);
for (const row of sources) {
  for (const page of [row.article, row.mentionedIn, row.members?.page, row.incoming?.page, row.seatTable, ...(row.named ?? []).map(n => n.page), ...(row.listed ?? []).map(n => n.page)]) {
    if (page) pages.add(page.split('#')[0]);
  }
}
const failed = [];
await pool(pages, async page => {
  if (!refresh && await access(pageFile(page)).then(() => true, () => false)) return;
  const [lang, title] = [page.slice(0, page.indexOf(':')), page.slice(page.indexOf(':') + 1)];
  const body = await request(`${lang}.wikipedia.org`, { action: 'parse', page: title, prop: 'wikitext|revid|properties', redirects: 1 });
  if (body.error) return void failed.push(`${page}: ${body.error.code}`);
  await writeFile(pageFile(page), JSON.stringify({
    lang, title: body.parse.title, revid: body.parse.revid, qid: body.parse.properties?.wikibase_item ?? body.parse.properties?.find?.(p => p.name === 'wikibase_item')?.value,
    fetchedAt: new Date().toISOString().slice(0, 10), text: body.parse.wikitext,
  }));
});
console.log(`${pages.size} articles cached, ${failed.length} failed.`, failed.join('; '));

// Member links and roster links often use different redirects for one person.
const linkFile = cache + 'links.json';
const links = refresh ? {} : JSON.parse(await readFile(linkFile, 'utf8').catch(() => '{}'));
for (const [lang, titles] of Object.entries(await linkTargets(sources))) {
  const known = links[lang] ??= {};
  const wanted = titles.filter(title => !(title in known)), batches = [];
  while (wanted.length) batches.push(wanted.splice(0, 50));
  await pool(batches, async batch => {
    const { query } = await request(`${lang}.wikipedia.org`, { action: 'query', titles: batch.join('|'), redirects: 1, prop: 'pageprops', ppprop: 'wikibase_item' });
    const step = new Map([...(query.normalized ?? []), ...(query.redirects ?? [])].map(row => [row.from, row.to]));
    const byTitle = new Map(query.pages.map(page => [page.title, page]));
    for (const title of batch) {
      let target = title;
      for (let hops = 0; step.has(target) && hops < 5; hops++) target = step.get(target);
      const page = byTitle.get(target);
      known[title] = page && !page.missing ? [page.title, page.pageprops?.wikibase_item ?? null] : null;
    }
  }, 3);
  console.log(lang, Object.keys(known).length, 'links resolved');
}
await writeFile(linkFile, JSON.stringify(links));

const qids = [];
for (const row of sources) if (row.article) {
  const page = await readFile(pageFile(row.article), 'utf8').then(JSON.parse).catch(() => null);
  if (page?.qid) qids.push(page.qid);
}
const facts = {};
for (let i = 0; i < qids.length; i += 50) {
  const { entities } = await request('www.wikidata.org', { action: 'wbgetentities', ids: [...new Set(qids.slice(i, i + 50))].join('|'), props: 'claims|labels|sitelinks|info', languages: 'en' });
  for (const [qid, entity] of Object.entries(entities)) {
    const values = property => (entity.claims?.[property] ?? []).filter(c => c.rank !== 'deprecated' && !(property === 'P856' && c.qualifiers?.P582)).sort((a, b) => (b.rank === 'preferred') - (a.rank === 'preferred')).map(c => c.mainsnak.datavalue?.value).filter(Boolean);
    facts[qid] = {
      revision: entity.lastrevid, label: entity.labels?.en?.value, website: values('P856')[0], founded: values('P571')[0], dissolved: values('P576')[0], logo: values('P154')[0],
      sitelinks: Object.fromEntries(Object.entries(entity.sitelinks ?? {}).filter(([key]) => /^(en|fr|de|es|pt|ca|it|ja|tr|sv|no|fi|nl)wiki$/.test(key)).map(([key, link]) => [key.slice(0, -4), link.title])),
    };
  }
}
await writeFile(cache + 'wikidata.json', JSON.stringify(facts));
console.log(`${Object.keys(facts).length} Wikidata items read.`);
