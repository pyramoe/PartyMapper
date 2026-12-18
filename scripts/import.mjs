import { correctRegionalScope } from './regional-scopes.mjs';
import { normalizeProfile } from './normalize-catalog.mjs';
import { createHash, randomUUID } from 'node:crypto';
import { readFile, writeFile, rename } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve, join } from 'node:path';
import { nameKey, countryNames } from './import-parse.mjs';
import { mergeCatalog } from '../web/state.js';
import { renderCoverage } from './coverage.mjs';
import { buildAudit, renderReconciliation } from './audit.mjs';
import { applyParliamentRosters } from './parliament.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const unique = rows => [...new Map(rows.map(row => [JSON.stringify(row), row])).values()];
const evidence = row => row.sources ?? (row.sourceUrl ? [{ url: row.sourceUrl, label: row.sourceLabel ?? row.source ?? 'Imported snapshot' }] : []);
const identity = row => `${row.country}:${[...(row.regions ?? [])].sort().join(',')}:${nameKey(row.nativeName)}`;

// Deliberately excludes abbreviations: matching acronyms cannot establish identity.
export function buildImport({ seed, previous = [], review = [], excluded: previouslyExcluded = [], snapshots = [], curated = [], territories = [], parliament = [] }) {
  const known = new Map([...previous, ...review, ...previouslyExcluded].map(row => [row.id, structuredClone(row)]));
  const warnings = [];
  const receipts = [];
  for (const row of seed) {
    if (!row.id || !row.nativeName || !countryNames[row.country]) throw new Error('Invalid seed party: ' + JSON.stringify(row));
    if (known.has(row.id)) {
      const prior = known.get(row.id);
      // The seed is a preserved source; existing corrections and status decisions win.
      known.set(row.id, { ...row, ...prior, sources: unique([...evidence(row), ...evidence(prior)]) });
      if (row.status !== prior.status) warnings.push({ id: row.id, reason: 'Seed and existing status differ; retained existing decision.' });
    } else known.set(row.id, structuredClone(row));
  }
  const matches = new Map();
  for (const row of [...known.values(), ...curated, ...territories]) {
    const key = identity(row);
    if (!matches.has(key)) matches.set(key, new Map());
    matches.get(key).set(row.id, row);
  }
  for (const raw of snapshots) {
    const source = raw.source ?? 'political-party-picker';
    const sourceId = String(raw.sourceId ?? identity(raw));
    const receipt = { kind: 'snapshot', index: receipts.length + 1, source, sourceId,
      country: raw.country ?? null, countryLabel: raw.countryLabel ?? null,
      name: raw.nativeName ?? null, sourceUrl: raw.sourceUrl ?? null,
      sourceRevision: raw.sourceRevision ?? null, retrievedAt: raw.retrievedAt ?? null };
    if (!raw.nativeName || !countryNames[raw.country]) {
      warnings.push({ source: raw.source, name: raw.nativeName, reason: 'Unknown territory or missing name; retained in raw snapshot only.' });
      receipts.push({ ...receipt, canonicalId: null, resolution: !raw.nativeName ? 'missing-name' : 'unknown-country',
        outcome: raw.country && !countryNames[raw.country] ? 'outside-scope' : 'pending-verification' });
      continue;
    }
    const linked = [...known.values()].filter(row => row.country === raw.country
      && row.sourceRecords?.some(record => record.source === source && record.sourceId === sourceId));
    const qidMatches = raw.qid ? [...known.values(), ...curated, ...territories].filter(row => row.country === raw.country && row.qid === raw.qid) : [];
    const nameMatches = [...(matches.get(identity(raw))?.values() ?? [])];
    const incompatible = nameMatches.filter(row => row.qid && raw.qid && row.qid !== raw.qid);
    if (!linked.length && !qidMatches.length && incompatible.length) warnings.push({ source, sourceId,
      reason: 'Identical name has conflicting Wikidata IDs; kept separate for identity review.' });
    const candidates = linked.length ? linked : qidMatches.length ? qidMatches : nameMatches.filter(row => !incompatible.includes(row));
    if (candidates.length === 1) {
      receipts.push({ ...receipt, canonicalId: candidates[0].id,
        resolution: linked.length ? 'source-id' : qidMatches.length ? 'qid' : 'full-name', duplicate: true });
      if (raw.dissolved || /dissolved|defunct|merged|inactive/i.test(raw.sourceStatus ?? '')) {
        warnings.push({ id: candidates[0].id, source: raw.source, reportedDissolution: raw.dissolved ?? null,
          reportedStatus: raw.sourceStatus ?? null, reason: 'Snapshot reports possible inactivity; retained existing decision pending evidence review.' });
      }
      const target = known.get(candidates[0].id);
      // Curated inputs remain separate, never rewritten by this generator.
      if (target) {
        target.sources = unique([...evidence(target), ...evidence(raw)]);
        target.sourceRecords = unique([...(target.sourceRecords ?? []), { source, sourceId }]);
        if (target.nativeName !== raw.nativeName) warnings.push({ id: target.id, source, reportedName: raw.nativeName, reason: 'Source name changed; retained existing name pending review.' });
        if (raw.qid && !target.qid && source === 'wikidata') target.qid = raw.qid;
      }
      continue;
    }
    const id = 'candidate-' + createHash('sha256').update(source + ':' + sourceId).digest('hex').slice(0, 24);
    receipts.push({ ...receipt, canonicalId: id, duplicate: known.has(id),
      resolution: candidates.length > 1 ? 'ambiguous-identity' : incompatible.length ? 'conflicting-qid' : 'new-candidate' });
    if (!known.has(id)) known.set(id, {
      id, country: raw.country, regions: raw.regions ?? [], nativeName: raw.nativeName,
      englishName: raw.englishName ?? null, abbreviation: raw.abbreviation ?? null,
      qid: raw.qid ?? null, aliases: raw.aliases ?? [], founded: raw.founded ?? null,
      color: /^#[\da-f]{6}$/i.test(raw.color ?? '') ? raw.color : null,
      ideologies: raw.ideologies ?? [], website: raw.website ?? null,
      status: 'pending', verifiedAt: null, quality: 'needs-review', sources: evidence(raw),
      sourceRecords: [{ source, sourceId }],
      reviewReason: candidates.length > 1 ? 'Ambiguous name match; confirm organizational identity.' : 'Snapshot inclusion does not establish current activity.',
      ...(raw.dissolved && { reportedDissolution: raw.dissolved }),
      ...(raw.sourceStatus && { reportedStatus: raw.sourceStatus }),
    });
  }
  applyParliamentRosters(known, [...curated, ...territories], parliament, receipts);
  const parties = [], pending = [], excluded = [];
  for (const row of known.values()) {
    correctRegionalScope(row);
    if (row.country === 'BE' && Array.isArray(row.regions) && row.regions.length === 3
      && row.regions.includes('BE-BRU') && row.regions.includes('BE-VLG') && row.regions.includes('BE-WAL')) {
      row.regions = [];
    }
    if (row.status === 'active' && row.verifiedAt && evidence(row).length) parties.push(row);
    else if (['defunct', 'dissolved', 'inactive', 'out-of-scope', 'merged'].includes(row.status)) excluded.push(row);
    else pending.push({ ...row, status: 'pending', quality: 'needs-review' });
  }
  const sort = rows => rows.sort((a, b) => a.id.localeCompare(b.id, 'en'));
  const resolved = new Map([...parties, ...pending, ...excluded, ...curated, ...territories].map(row => [row.id, row]));
  const outcomes = [...seed.map((row, index) => ({ kind: 'seed', index: index + 1, source: row.source ?? 'base-seed',
    sourceId: row.id, country: row.country, name: row.nativeName, canonicalId: row.id,
    sourceUrls: evidence(row).map(source => source.url ?? source), resolution: 'stable-id', duplicate: false })),
    ...[['curated-left', curated], ['territory-records', territories]].flatMap(([source, rows]) => rows.map((row, index) => ({
      kind: 'curated', index: index + 1, source, sourceId: row.id, country: row.country, name: row.nativeName,
      canonicalId: row.id, sourceUrls: evidence(row).map(value => value.url ?? value), resolution: 'stable-id', duplicate: false,
    }))), ...receipts]
    .map(receipt => {
      if (!receipt.canonicalId) return receipt;
      const target = resolved.get(receipt.canonicalId);
      const outcome = target?.status === 'active' ? (receipt.duplicate ? 'merged-duplicate' : 'included')
        : target?.status === 'out-of-scope' ? 'outside-scope'
        : ['defunct', 'dissolved', 'merged'].includes(target?.status) ? 'excluded-defunct'
        : target?.status === 'inactive' ? 'excluded-inactive' : 'pending-verification';
      return { ...receipt, outcome, canonicalStatus: target?.status ?? null };
    });
  return { parties: sort(parties), review: sort(pending), excluded: sort(excluded), warnings, outcomes };
}

async function load(path, fallback) {
  try { return JSON.parse((await readFile(path, 'utf8')).replace(/^\uFEFF/, '')); }
  catch (error) { if (error.code === 'ENOENT' && fallback !== undefined) return fallback; throw error; }
}
async function lines(path) {
  return (await readFile(path, 'utf8')).replace(/^\uFEFF/, '').split(/\r?\n/).filter(line => line.trim()).map(line => JSON.parse(line));
}
async function optionalLines(path) {
  try { return await lines(path); }
  catch (error) { if (error.code === 'ENOENT') return []; throw error; }
}
async function atomic(path, content) {
  const temp = path + '.' + randomUUID() + '.tmp';
  await writeFile(temp, content);
  await rename(temp, path);
}

export async function runImport(directory = root) {
  const data = name => join(directory, 'data', name);
  // Parse every input before changing any generated file. Missing snapshots fail explicitly.
  const [seed, previous, review, bundledReference, picker, curated, territories, pickerCoverage, logos, wikidata, excluded, wikidataReport, ppdb, europeVote, referencesReport] = await Promise.all([
    lines(data('base-seed.jsonl')), load(data('parties.json'), []), load(data('review.json'), []),
    lines(data('reference-snapshot.jsonl')), lines(data('picker-snapshot.jsonl')),
    load(data('curated-left.json')), load(data('territory-parties.json')),
    load(data('picker-snapshot-coverage.json'), {}), load(data('logo-index.json'), {}),
    optionalLines(data('wikidata-snapshot.jsonl')), load(data('excluded.json'), []), load(data('wikidata-report.json'), null),
    optionalLines(data('ppdb-snapshot.jsonl')), optionalLines(data('europe-vote-snapshot.jsonl')), load(data('references-report.json'), null),
  ]);
  const europePartyMap = await optionalLines(data('europe-party-map-snapshot.jsonl'));
  const parliament = await load(data('parliament-rosters.json'), []);
  const reference = [...bundledReference.filter(row => !(row.source === 'ppdb' && ppdb.length)
    && !(row.source === 'europe-vote' && europeVote.length)), ...ppdb, ...europeVote, ...europePartyMap];
  const result = buildImport({ seed, previous, review, excluded, snapshots: [...reference, ...picker, ...wikidata], curated, territories, parliament });
  result.parties = result.parties.map(normalizeProfile);
  const merged = mergeCatalog(result.parties, [...curated, ...territories], {}, {}, logos);
  const catalog = [...merged.parties.values()];
  const audit = buildAudit({ catalog, result, aliases: merged.aliases, acquisitionReport: wikidataReport, referenceReport: referencesReport });
  const countries = Object.entries(countryNames).map(([id, name]) => ({ id, name,
    active: catalog.filter(row => row.country === id && row.status === 'active').length,
    review: result.review.filter(row => row.country === id).length,
    logos: catalog.filter(row => row.country === id && row.logo).length,
  }));
  const old = new Map(previous.map(row => [row.id, row]));
  const report = {
    mode: 'local-snapshots', liveRetrieval: false,
    inputs: { seed: seed.length, reference: reference.length, picker: picker.length, curated: curated.length, territories: territories.length, wikidata: wikidata.length },
    wikidataAcquisition: wikidataReport,
    referenceAcquisition: referencesReport,
    parliamentRosters: parliament.map(({ parties, ...roster }) => ({
      ...roster,
      catalogEntries: parties.filter(row => row.id).length,
      seatsRecorded: parties.reduce((sum, row) => sum + row.seats, 0),
      seatsWithoutPartyLink: parties.filter(row => !row.id).reduce((sum, row) => sum + row.seats, 0),
    })),
    auditSummary: audit.summary,
    active: result.parties.length, catalogActive: catalog.filter(row => row.status === 'active').length,
    review: result.review.length, excluded: result.excluded.length, countries, warnings: result.warnings,
    changes: { added: result.parties.filter(row => !old.has(row.id)).map(row => row.id),
      updated: result.parties.filter(row => old.has(row.id) && JSON.stringify(old.get(row.id)) !== JSON.stringify(row)).map(row => row.id),
      removed: previous.filter(row => !result.parties.some(party => party.id === row.id)).map(row => row.id) },
    snapshotHashes: Object.fromEntries(await Promise.all(['base-seed.jsonl', 'reference-snapshot.jsonl', 'picker-snapshot.jsonl', 'curated-left.json', 'territory-parties.json', ...(wikidata.length ? ['wikidata-snapshot.jsonl'] : []), ...(ppdb.length ? ['ppdb-snapshot.jsonl'] : []), ...(europeVote.length ? ['europe-vote-snapshot.jsonl'] : []), ...(europePartyMap.length ? ['europe-party-map-snapshot.jsonl'] : []), ...(parliament.length ? ['parliament-rosters.json'] : [])].map(async name => [name, createHash('sha256').update(await readFile(data(name))).digest('hex')]))),
  };
  const coverage = renderCoverage({ report, reference, picker, wikidata, pickerCoverage, audit });
  for (const [name, value] of [['parties.json', result.parties], ['review.json', result.review], ['excluded.json', result.excluded], ['import-report.json', report]]) {
    await atomic(data(name), JSON.stringify(value, null, 2) + '\n');
  }
  await atomic(join(directory, 'COVERAGE.md'), coverage);
  await atomic(data('source-audit.json'), JSON.stringify(audit, null, 2) + '\n');
  await atomic(data('SOURCE-RECONCILIATION.md'), renderReconciliation(audit));
  await atomic(join(directory, 'data', 'IMPORT-CHANGELOG.md'), `# Snapshot rebuild changelog\n\nNo live retrieval or activity reverification was performed.\n\n- Active records added: ${report.changes.added.length}\n- Active records changed: ${report.changes.updated.length}\n- Active records removed: ${report.changes.removed.length}\n- Candidates in review: ${report.review}\n\nExact IDs, warnings and input SHA-256 hashes: [import-report.json](import-report.json).\n`);
  return report;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (process.argv.length > 2) throw new Error('This importer accepts no arguments; it rebuilds bundled local snapshots.');
  const report = await runImport();
  console.log(`Local snapshot rebuild: ${report.active} imported active records, ${report.review} review candidates. No live retrieval. See COVERAGE.md.`);
}
