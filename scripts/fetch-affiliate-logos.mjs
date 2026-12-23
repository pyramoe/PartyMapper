// Optional online step: store logos for affiliate organizations that have no
// catalog party record. Commons or Wikipedia file pages are the only sources and
// their license text is kept, including for non-free marks.
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { api, fetchBounded, sanitizedSvgBytes, validatedRasterExtension, isReusableLicense } from './logos.mjs';
import { directory } from './catalog-coverage.mjs';
import { cache, readPage } from './affiliate-lists.mjs';

const read = file => JSON.parse(readFileSync(file, 'utf8'));
const facts = read(cache + 'wikidata.json'), index = read('data/logo-index.json');
const built = new Map(read('data/affiliates.json').map(row => [row.id, row]));
const infobox = /\|\s*(?:logo|image|logotipo|Logo|Dateiname|imagen)\s*=\s*(?:\[\[)?(?:File:|Image:|Datei:|Fichier:|Fitxer:)?([^|\]\n{}]+\.(?:svg|png|jpe?g|webp))/i;
const existing = id => { const party = directory.lookup(id); return party && !party.partOf; };
// A wordmark drawn by PartyMapper is only a stand-in, so a published logo replaces it.
const hasLogo = id => index[id]?.logo && index[id].evidence !== 'Unofficial wordmark by PartyMapper';
const jobs = [];
for (const row of read('data/affiliate-sources.json')) {
  if (!built.has(row.id) || existing(row.id) || hasLogo(row.id) || row.logo === 'none') continue;
  const page = row.article && await readPage(row.article);
  const files = [...new Set([row.logo, facts[page?.qid]?.logo, page && infobox.exec(page.text)?.[1]].filter(Boolean).map(file => file.replace(/^File:/, '').trim()))];
  if (files.length) jobs.push({ id: row.id, files, lang: page?.lang ?? 'en' });
}
// One lookup per wiki and one download at a time keeps within Wikimedia's limits.
const info = {}, pause = ms => new Promise(done => setTimeout(done, ms));
for (const lang of new Set(jobs.map(job => job.lang))) {
  const names = [...new Set(jobs.filter(job => job.lang === lang).flatMap(job => job.files))];
  for (let i = 0; i < names.length; i += 40) {
    const { query } = await api(`https://${lang}.wikipedia.org/w/api.php`, { action: 'query', titles: names.slice(i, i + 40).map(name => 'File:' + name).join('|'), prop: 'imageinfo', iiprop: 'url|mime|size|extmetadata', iiextmetadatafilter: 'LicenseShortName|LicenseUrl|Artist', iiurlwidth: '960' });
    const step = new Map((query.normalized ?? []).map(row => [row.from, row.to]));
    for (const name of names.slice(i, i + 40)) info[`${lang}|${name}`] = query.pages.find(page => page.title === (step.get('File:' + name) ?? 'File:' + name))?.imageinfo?.[0];
    await pause(1500);
  }
}
let saved = 0;
const failures = [];
async function store({ id, files, lang }) {
  const errors = [];
  for (const file of files) {
    try {
      const found = info[`${lang}|${file}`];
      if (!found) throw new Error('no such file');
      const license = found.extmetadata?.LicenseShortName?.value ?? '';
      const svg = found.mime === 'image/svg+xml', small = Math.max(found.width, found.height) <= 1440;
      const pick = async url => {
        const { bytes, mime } = await fetchBounded(url.split('?')[0], 5 * 1024 * 1024, 'image/*');
        return mime === 'image/svg+xml' ? { bytes: sanitizedSvgBytes(bytes), format: 'svg', original: bytes } : { bytes, format: validatedRasterExtension(bytes, mime) };
      };
      const art = await pick(svg || small ? found.url : found.thumburl).catch(error => { if (!found.thumburl) throw error; return pick(found.thumburl); });
      const sha256 = createHash('sha256').update(art.bytes).digest('hex'), path = `data/logos/${sha256}.${art.format}`;
      if (!existsSync(path)) writeFileSync(path, art.bytes);
      if (art.original) { const original = `data/logo-originals/${createHash('sha256').update(art.original).digest('hex')}.bin`; if (!existsSync(original)) writeFileSync(original, art.original); }
      const free = isReusableLicense(license);
      index[id] = {
        logo: '/' + path, sha256, format: art.format, ...(art.format === 'svg' && { sanitized: true }), logoSource: found.descriptionurl,
        author: String(found.extmetadata?.Artist?.value ?? '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 300) || null,
        license: free ? license : 'Non-free logo · Wikipedia file page', licenseUrl: free && found.extmetadata?.LicenseUrl?.value || found.descriptionurl,
        evidence: `Logo file used by the organization’s ${found.descriptionurl.includes('commons.') ? 'Wikimedia Commons' : 'Wikipedia'} record`, acquiredAt: new Date().toISOString(), logoVariants: [],
      };
      saved++;
      return;
    } catch (error) { errors.push(`${file}: ${error.message}`); }
  }
  failures.push(`${id} — ${errors.join('; ')}`);
}
const total = jobs.length;
for (const job of jobs) { await store(job); await pause(4000); }
writeFileSync('data/logo-index.json', JSON.stringify(index, null, 2) + '\n');
console.log(`${saved} of ${total} logos stored.`);
for (const failure of failures) console.log(' ', failure);
