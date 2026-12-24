// Helpers shared by the maintenance scripts.
import { createHash, randomUUID } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { readFile, rename, writeFile } from 'node:fs/promises';

const UA = 'PartyMapper/1.0 (https://github.com/pyramoe/PartyMapper)';

export const sha256 = bytes => createHash('sha256').update(bytes).digest('hex');

// Names that differ only in case, accents or punctuation get the same key.
export const fold = value => String(value ?? '').normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();

export const readJsonSync = path => JSON.parse(readFileSync(path, 'utf8'));

// One of the files in data/, by its name without the extension.
export const readData = name => readJsonSync(new URL(`../data/${name}.json`, import.meta.url));

// A missing file gives the fallback when there is one.
export async function readJson(path, fallback) {
  try { return JSON.parse((await readFile(path, 'utf8')).replace(/^\uFEFF/u, '')); }
  catch (error) { if (error.code === 'ENOENT' && fallback !== undefined) return fallback; throw error; }
}

// An interrupted write never leaves half a file behind.
export async function writeAtomic(path, content) {
  const temporary = path + '.' + randomUUID() + '.tmp';
  await writeFile(temporary, content);
  await rename(temporary, path);
}
export const writeJson = (path, value) => writeAtomic(path, JSON.stringify(value, null, 2) + '\n');

export async function mediaWiki(host, query, tries = 5) {
  for (let attempt = 0; ; attempt++) {
    const response = await fetch(`https://${host}/w/api.php?` + new URLSearchParams({ format: 'json', formatversion: 2, maxlag: 5, ...query }),
      { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(45000) }).catch(error => ({ ok: false, status: error.message }));
    const body = response.ok ? await response.json() : null;
    if (body && !['maxlag', 'ratelimited'].includes(body.error?.code)) return body;
    if (attempt >= tries) throw new Error(`${host} request failed: ${response.status}`);
    await new Promise(done => setTimeout(done, 2000 * 2 ** attempt));
  }
}

// Look up at most 50 titles. The result maps each title to its page after redirects,
// or to null when there is no such page.
export async function resolveTitles(host, titles) {
  const { query } = await mediaWiki(host, { action: 'query', titles: titles.join('|'), redirects: 1, prop: 'pageprops', ppprop: 'wikibase_item' });
  const step = new Map([...(query.normalized ?? []), ...(query.redirects ?? [])].map(row => [row.from, row.to]));
  const byTitle = new Map(query.pages.map(page => [page.title, page]));
  return new Map(titles.map(title => {
    let target = title;
    for (let hops = 0; step.has(target) && hops < 5; hops++) target = step.get(target);
    const page = byTitle.get(target);
    return [title, page && !page.missing ? page : null];
  }));
}
