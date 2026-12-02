import { readFile, writeFile, rename } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createClient } from './wikidata.mjs';
import { countryNames } from './import-parse.mjs';

const data = fileURLToPath(new URL('../data/', import.meta.url));
const target = join(data, 'wikidata-logo-candidates.json');
const previous = JSON.parse(await readFile(target, 'utf8').catch(error => {
  if (error.code === 'ENOENT') return '{}';
  throw error;
}));
const request = await createClient(join(data, 'wikidata-cache'));
const codes = Object.keys(countryNames).filter(code => /^[A-Z]{2}$/.test(code) && code !== 'NC');
const failures = [];

// Country labels and exact filenames are evidence leads. Commons licenses are
// checked separately by the logo updater before a file can enter the index.
for (let offset = 0; offset < codes.length; offset += 6) {
  const batch = codes.slice(offset, offset + 6);
  const query = `PREFIX wd: <http://www.wikidata.org/entity/>
PREFIX wdt: <http://www.wikidata.org/prop/direct/>
PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>
SELECT DISTINCT ?code ?party ?file ?label WHERE {
  { VALUES ?code { ${batch.filter(code => code !== 'XK').map(JSON.stringify).join(' ')} }
    ?country wdt:P297 ?code . }
  UNION { VALUES (?country ?code) { ${batch.includes('XK') ? '(wd:Q1246 "XK")' : ''} } }
  ?party wdt:P17 ?country ; wdt:P154 ?file ; wdt:P31/wdt:P279* wd:Q7278 ; rdfs:label ?label .
} LIMIT 30000`;
  const url = new URL('https://query.wikidata.org/sparql');
  url.search = new URLSearchParams({ query, format: 'json' });
  try {
    const result = await request(url.href, payload => {
      if (!Array.isArray(payload?.results?.bindings) || payload.results.bindings.length >= 30000) {
        throw new Error('Logo discovery response is missing or exceeded the batch limit.');
      }
    });
    const records = new Map();
    for (const row of result.payload.results.bindings) {
      const country = row.code?.value;
      const qid = row.party?.value.match(/^https?:\/\/www\.wikidata\.org\/entity\/(Q\d+)$/)?.[1];
      const label = row.label?.value;
      const file = row.file?.value.match(/^https?:\/\/commons\.wikimedia\.org\/wiki\/Special:FilePath\/(.+)$/)?.[1];
      if (!batch.includes(country) || !qid || !label || !file) continue;
      const key = country + ':' + qid;
      if (!records.has(key)) records.set(key, { country, qid, labels: new Set(), files: new Set() });
      records.get(key).labels.add(label);
      records.get(key).files.add(decodeURIComponent(file));
    }
    for (const code of batch) previous[code] = { retrievedAt: result.retrievedAt,
      records: [...records.values()].filter(row => row.country === code).map(row => ({ country: code,
        qid: row.qid, labels: [...row.labels].sort(), logoCandidates: [...row.files].sort() })) };
    await writeFile(target + '.tmp', JSON.stringify(previous) + '\n');
    await rename(target + '.tmp', target);
    console.log(`Logo discovery ${batch.join(', ')}: ${records.size} Wikidata items.`);
  } catch (error) {
    failures.push({ countries: batch, error: error.message });
    console.error(`Logo discovery ${batch.join(', ')}: ${error.message}`);
  }
}
await writeFile(join(data, 'wikidata-logo-discovery-report.json'), JSON.stringify({ failures }, null, 2) + '\n');
if (failures.length) process.exitCode = 1;
