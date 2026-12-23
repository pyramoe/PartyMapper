// Optional online step: download the lead section of every national legislature
// article that has an infobox. Output is a git-ignored cache; the offline
// builder (build-parliaments.mjs) turns it into data/parliaments.json.
import { readFile, writeFile, mkdir, access } from 'node:fs/promises';

const cache = 'data/reference-cache/parliaments/';
const api = 'https://en.wikipedia.org/w/api.php?format=json&formatversion=2&maxlag=5&';
const UA = 'PartyMapper/1.0 (https://github.com/pyramoe/PartyMapper)';
const refresh = process.argv.includes('--refresh');
await mkdir(cache, { recursive: true });

export async function wiki(query, tries = 5) {
  for (let attempt = 0; ; attempt++) {
    const response = await fetch(api + new URLSearchParams(query), { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(45000) }).catch(error => ({ ok: false, status: error.message }));
    const body = response.ok ? await response.json() : null;
    if (body && !['maxlag', 'ratelimited'].includes(body.error?.code)) return body;
    if (attempt >= tries) throw new Error(`Wikipedia request failed: ${response.status}`);
    await new Promise(done => setTimeout(done, 2000 * 2 ** attempt));
  }
}

const targets = JSON.parse(await readFile('data/parliament-sources.json', 'utf8'));
const pages = [...new Set(targets.flatMap(row => row.chambers.map(chamber => chamber.page)))];
const failed = [];
let next = 0;
async function worker() {
  while (next < pages.length) {
    const page = pages[next++];
    const file = cache + encodeURIComponent(page).replaceAll('*', '%2A') + '.json';
    if (!refresh && await access(file).then(() => true, () => false)) continue;
    const body = await wiki({ action: 'parse', page, prop: 'text|revid', section: '0', redirects: '1', disabletoc: '1' });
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
    const { query } = await wiki({ action: 'query', titles: batch.join('|'), redirects: '1', prop: 'pageprops', ppprop: 'wikibase_item' });
    const step = new Map([...(query.normalized ?? []), ...(query.redirects ?? [])].map(row => [row.from, row.to]));
    const byTitle = new Map(query.pages.map(page => [page.title, page]));
    for (const title of batch) {
      let target = title;
      for (let hops = 0; step.has(target) && hops < 5; hops++) target = step.get(target);
      const page = byTitle.get(target);
      if (page && !page.missing) links[title] = { title: page.title, ...(page.pageprops?.wikibase_item && { qid: page.pageprops.wikibase_item }) };
    }
  }
}));
await writeFile(linkFile, JSON.stringify(links));
console.log(`${Object.keys(links).length} group links resolved.`);
