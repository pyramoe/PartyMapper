// Optional online step for the organizations inside and alongside parties:
// caches member-list articles, chamber rosters, link targets and Wikidata facts.
// The offline builder (build-affiliates.mjs) turns the cache into runtime data.
import { readFile, writeFile, mkdir, access } from 'node:fs/promises';
import { pageFile, rosterPages, linkTargets, cache } from './affiliate-lists.mjs';
import { mediaWiki, resolveTitles } from './shared.mjs';

const refresh = process.argv.includes('--refresh');
await mkdir(cache, { recursive: true });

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
  const body = await mediaWiki(`${lang}.wikipedia.org`, { action: 'parse', page: title, prop: 'wikitext|revid|properties', redirects: 1 });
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
    for (const [title, page] of await resolveTitles(`${lang}.wikipedia.org`, batch)) {
      known[title] = page && [page.title, page.pageprops?.wikibase_item ?? null];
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
  const { entities } = await mediaWiki('www.wikidata.org', { action: 'wbgetentities', ids: [...new Set(qids.slice(i, i + 50))].join('|'), props: 'claims|labels|sitelinks|info', languages: 'en' });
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
