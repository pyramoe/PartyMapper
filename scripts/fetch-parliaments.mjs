// Optional online step: download the lead section of every national legislature
// article that has an infobox. Output is a git-ignored cache; the offline
// builder (build-parliaments.mjs) turns it into data/parliaments.json.
import { readFile, writeFile, mkdir, access } from 'node:fs/promises';
import { mediaWiki, resolveTitles } from './shared.mjs';

const cache = 'data/reference-cache/parliaments/';
const refresh = process.argv.includes('--refresh');
await mkdir(cache, { recursive: true });

const targets = JSON.parse(await readFile('data/parliament-sources.json', 'utf8'));
const pages = [...new Set(targets.flatMap(row => row.chambers.map(chamber => chamber.page)))];
const failed = [];
let next = 0;
async function worker() {
  while (next < pages.length) {
    const page = pages[next++];
    const file = cache + encodeURIComponent(page).replaceAll('*', '%2A') + '.json';
    if (!refresh && await access(file).then(() => true, () => false)) continue;
    const body = await mediaWiki('en.wikipedia.org', { action: 'parse', page, prop: 'text|revid', section: '0', redirects: '1', disabletoc: '1' });
    if (body.error) failed.push(`${page}: ${body.error.code}`);
    else await writeFile(file, JSON.stringify({ title: body.parse.title, revid: body.parse.revid, fetchedAt: new Date().toISOString().slice(0, 10), html: body.parse.text }));
  }
}
await Promise.all([worker(), worker(), worker(), worker()]);
console.log(`${pages.length} legislature articles cached, ${failed.length} failed.`);
for (const row of failed) console.log(' ', row);

// Resolve redirects so a group link and a party article compare by Wikidata item.
const { infoboxRows, compositionOf } = await import('./parliament-infobox.mjs');
const linkFile = cache + 'links.json';
const links = JSON.parse(await readFile(linkFile, 'utf8').catch(() => '{}'));
const wanted = new Set();
for (const page of pages) {
  const body = await readFile(cache + encodeURIComponent(page) + '.json', 'utf8').then(JSON.parse).catch(() => null);
  for (const row of body ? infoboxRows(body.html) : []) {
    if (!/political groups/i.test(row.label)) continue;
    for (const entry of compositionOf(row.html)) for (const title of [entry.page, entry.alliancePage]) if (title && !links[title]) wanted.add(title);
  }
}
const titles = [...wanted], batches = [];
while (titles.length) batches.push(titles.splice(0, 50));
await Promise.all(Array.from({ length: 3 }, async () => {
  for (let batch; (batch = batches.pop());) {
    for (const [title, page] of await resolveTitles('en.wikipedia.org', batch)) {
      if (page) links[title] = { title: page.title, ...(page.pageprops?.wikibase_item && { qid: page.pageprops.wikibase_item }) };
    }
  }
}));
await writeFile(linkFile, JSON.stringify(links));
console.log(`${Object.keys(links).length} group links resolved.`);
