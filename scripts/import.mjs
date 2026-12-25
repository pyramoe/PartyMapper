import { completeIdeologies } from '../web/ideologies.js';
import { correctRegionalScope } from './regional-scopes.mjs';
import { normalizeProfile } from './normalize-catalog.mjs';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve, join } from 'node:path';
import { countryNames } from './import-parse.mjs';
import { fold, sha256, writeAtomic, writeJson } from './shared.mjs';
import { mergeCatalog } from '../web/state.js';
import { coalitionCatalog } from '../web/coalitions.js';
import { transnationalRecords } from '../web/transnational.js';
import { renderCoverage } from './coverage.mjs';
import { buildAudit, renderReconciliation } from './audit.mjs';
import { applyParliamentRosters } from './parliament.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
function appendNew(existing = [], values) {
  const seen = new Set(existing.map(value => JSON.stringify(value)));
  const combined = [...existing];
  for (const value of values) {
    const key = JSON.stringify(value);
    if (!seen.has(key)) combined.push(value);
    seen.add(key);
  }
  return combined;
}
const evidence = row => row.sources ?? (row.sourceUrl ? [{ url: row.sourceUrl, label: row.sourceLabel ?? row.source ?? 'Imported snapshot' }] : []);
const identity = row => `${row.country}:${[...(row.regions ?? [])].sort().join(',')}:${fold(row.nativeName)}`;

// Deliberately excludes abbreviations: matching acronyms cannot establish identity.
export function buildImport({ seed, previous = [], review = [], excluded: previouslyExcluded = [], snapshots = [], curated = [], territories = [], parliament = [], reserved = new Map() }) {
  const warnings = [];
  const receipts = [];
  // Publication is independent of activity. Preserve order too: the first match
  // can determine the canonical ID when the editor merges namesakes.
  const published = new Set(previous.map(row => row.id));
  const excludedIds = new Set(previouslyExcluded.map(row => row.id));
  const known = new Map();
  for (const rows of [previous, previouslyExcluded, review]) {
    const seen = new Set();
    for (const row of rows) {
      if (!row.id || seen.has(row.id)) throw new Error('Missing or duplicate stored party ID: ' + row.id);
      seen.add(row.id);
      const prior = known.get(row.id);
      if (!prior) {
        known.set(row.id, structuredClone(row));
        continue;
      }
      if (prior.country !== row.country || (prior.qid && row.qid && prior.qid !== row.qid)
        || (row.mergedInto && row.mergedInto !== prior.mergedInto)) {
        throw new Error('Conflicting stored identities for ' + row.id);
      }
      // A stale queue row may survive publication (e.g. bg-volya).
      for (const key of ['aliasIds', 'aliases', 'formerNames', 'sourceRecords', 'sources']) {
        const values = key === 'sources' ? evidence(row) : row[key];
        if (values?.length) prior[key] = appendNew(key === 'sources' ? evidence(prior) : prior[key], values);
      }
      if (row.nativeName && row.nativeName !== prior.nativeName) prior.aliases = appendNew(prior.aliases, [row.nativeName]);
      warnings.push({ id: row.id, reason: 'Duplicate queue entry consolidated. Kept the existing decision and both sets of evidence.' });
    }
  }
  const stored = new Set(known.keys());
  const owners = new Map(reserved);
  for (const party of [...known.values(), ...curated, ...territories]) {
    const target = owners.get(party.id) ?? party.mergedInto ?? party.supplementOf ?? party.id;
    if (!stored.has(party.id) || published.has(party.id) || party.mergedInto) owners.set(party.id, target);
    for (const alias of party.aliasIds ?? []) if (!owners.has(alias)) owners.set(alias, target);
  }
  for (const row of seed) {
    if (!row.id || !row.nativeName || !countryNames[row.country]) throw new Error('Invalid seed party: ' + JSON.stringify(row));
    if (known.has(row.id)) {
      // Even absence can be a correction. The audit keeps the seed citations.
      if (row.status !== known.get(row.id).status) warnings.push({ id: row.id, reason: 'Seed and existing status differ. Retained existing decision.' });
    } else if (!owners.has(row.id)) known.set(row.id, structuredClone(row));
  }
  const matches = new Map(), bySource = new Map(), byQid = new Map();
  const sourceKey = (row, source, id) => JSON.stringify([row.country, source, id]);
  function index(map, key, row) {
    if (!map.has(key)) map.set(key, new Map());
    map.get(key).set(row.id, row);
  }
  for (const row of known.values()) {
    for (const link of row.sourceRecords ?? []) index(bySource, sourceKey(row, link.source, link.sourceId), row);
  }
  // A retired seed can still identify a source observation under its old name.
  const retiredSeeds = seed.filter(row => !known.has(row.id) && owners.has(row.id));
  for (const row of [...retiredSeeds, ...known.values(), ...curated, ...territories]) {
    index(matches, identity(row), row);
    if (row.qid) index(byQid, row.country + ':' + row.qid, row);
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
    const linkKey = sourceKey(raw, source, sourceId);
    const linked = [...(bySource.get(linkKey)?.values() ?? [])];
    const qidMatches = raw.qid ? [...(byQid.get(raw.country + ':' + raw.qid)?.values() ?? [])] : [];
    const nameMatches = [...(matches.get(identity(raw))?.values() ?? [])];
    const incompatible = nameMatches.filter(row => row.qid && raw.qid && row.qid !== raw.qid);
    if (!linked.length && !qidMatches.length && incompatible.length) warnings.push({ source, sourceId,
      reason: 'Identical name has conflicting Wikidata IDs; kept separate for identity review.' });
    const candidates = linked.length ? linked : qidMatches.length ? qidMatches : nameMatches.filter(row => !incompatible.includes(row));
    const targets = new Set(candidates.map(row => owners.get(row.id) ?? row.id));
    if (targets.size === 1) {
      const [canonicalId] = targets;
      const viaAlias = candidates.some(row => row.id !== canonicalId);
      receipts.push({ ...receipt, canonicalId,
        resolution: viaAlias ? 'alias' : linked.length ? 'source-id' : qidMatches.length ? 'qid' : 'full-name', duplicate: true });
      if (raw.dissolved || /dissolved|defunct|merged|inactive/i.test(raw.sourceStatus ?? '')) {
        warnings.push({ id: canonicalId, source: raw.source, reportedDissolution: raw.dissolved ?? null,
          reportedStatus: raw.sourceStatus ?? null, reason: 'Snapshot reports possible inactivity; retained existing decision pending evidence review.' });
      }
      // Record alias observations in the audit. A match to a former branch
      // must not transfer its evidence or QID to the national party.
      const target = !viaAlias && known.get(canonicalId);
      if (target) {
        if (target.nativeName !== raw.nativeName) warnings.push({ id: target.id, source, reportedName: raw.nativeName, reason: 'Source name changed. Retained existing name pending review.' });
        if (raw.qid && target.qid && target.qid !== raw.qid) {
          warnings.push({ id: target.id, source, sourceId, reason: 'Linked source has a conflicting Wikidata ID. Retained the reviewed identity.' });
        } else if (!linked.length) {
          // A replay must not put a withdrawn citation or QID back on the profile.
          target.sources = appendNew(evidence(target), evidence(raw));
          target.sourceRecords = appendNew(target.sourceRecords, [{ source, sourceId }]);
          index(bySource, linkKey, target);
          if (raw.qid && !target.qid && source === 'wikidata' && !stored.has(target.id)) {
            target.qid = raw.qid;
            index(byQid, target.country + ':' + target.qid, target);
          }
        }
      }
      continue;
    }
    const id = 'candidate-' + sha256(source + ':' + sourceId).slice(0, 24);
    if (owners.has(id)) {
      receipts.push({ ...receipt, canonicalId: owners.get(id), duplicate: true, resolution: 'reserved-id' });
      continue;
    }
    receipts.push({ ...receipt, canonicalId: id, duplicate: known.has(id),
      resolution: candidates.length > 1 ? 'ambiguous-identity' : incompatible.length ? 'conflicting-qid' : 'new-candidate' });
    if (!known.has(id)) known.set(id, {
      id, country: raw.country, regions: raw.regions ?? [], nativeName: raw.nativeName,
      englishName: raw.englishName ?? null, abbreviation: raw.abbreviation ?? null,
      qid: raw.qid ?? null, aliases: raw.aliases ?? [], founded: raw.founded ?? null,
      color: /^#[\da-f]{6}$/i.test(raw.color ?? '') ? raw.color : null,
      ideologies: completeIdeologies(raw.ideologies), website: raw.website ?? null,
      status: 'pending', verifiedAt: null, quality: 'needs-review', sources: evidence(raw),
      sourceRecords: [{ source, sourceId }],
      reviewReason: candidates.length > 1 ? 'Ambiguous name match; confirm organizational identity.' : 'Snapshot inclusion does not establish current activity.',
      ...(raw.dissolved && { reportedDissolution: raw.dissolved }),
      ...(raw.sourceStatus && { reportedStatus: raw.sourceStatus }),
    });
    const candidate = known.get(id);
    index(bySource, linkKey, candidate);
    if (candidate.qid) index(byQid, candidate.country + ':' + candidate.qid, candidate);
  }
  applyParliamentRosters(known, [...curated, ...territories], parliament, receipts, published, owners);
  const parties = [], pending = [], excluded = [];
  for (const row of known.values()) {
    if (published.has(row.id)) {
      parties.push(row);
      if (row.status === 'active' && (!row.verifiedAt || !evidence(row).length)) {
        warnings.push({ id: row.id, reason: 'Published active record lacks a date or source. Retained for manual verification.' });
      }
      continue;
    }
    if (excludedIds.has(row.id)) {
      excluded.push(row);
      continue;
    }
    if (!stored.has(row.id)) correctRegionalScope(row);
    if (!stored.has(row.id) && row.country === 'BE' && Array.isArray(row.regions) && row.regions.length === 3
      && row.regions.includes('BE-BRU') && row.regions.includes('BE-VLG') && row.regions.includes('BE-WAL')) {
      row.regions = [];
    }
    if (row.mergedInto) pending.push(row);
    else if (row.status === 'active' && row.verifiedAt && evidence(row).length) parties.push(row);
    else if (['defunct', 'dissolved', 'inactive', 'out-of-scope', 'merged'].includes(row.status)) excluded.push(row);
    else if (stored.has(row.id) && row.status !== 'active') pending.push(row);
    else pending.push({ ...row, status: 'pending', quality: 'needs-review' });
  }
  const resolved = new Map([...curated, ...territories, ...excluded, ...pending, ...parties].map(row => [row.id, row]));
  const reservedSeed = id => owners.has(id) && !published.has(id);
  const outcomes = [...seed.map((row, index) => ({ kind: 'seed', index: index + 1, source: row.source ?? 'base-seed',
    sourceId: row.id, country: row.country, name: row.nativeName, canonicalId: owners.get(row.id) ?? row.id,
    sourceUrls: evidence(row).map(source => source.url ?? source),
    resolution: reservedSeed(row.id) ? 'reserved-id' : 'stable-id', duplicate: reservedSeed(row.id) })),
    ...[['curated-left', curated], ['territory-records', territories]].flatMap(([source, rows]) => rows.map((row, index) => ({
      kind: 'curated', index: index + 1, source, sourceId: row.id, country: row.country, name: row.nativeName,
      canonicalId: row.id, sourceUrls: evidence(row).map(value => value.url ?? value), resolution: 'stable-id', duplicate: false,
    }))), ...receipts]
    .map(receipt => {
      if (!receipt.canonicalId) return receipt;
      const target = resolved.get(receipt.canonicalId);
      const outcome = target?.status === 'active' ? (receipt.duplicate ? 'merged-duplicate' : 'included')
        : published.has(receipt.canonicalId) ? 'retained-published'
        : !target && owners.has(receipt.canonicalId) ? 'reserved-id'
        : target?.status === 'out-of-scope' ? 'outside-scope'
        : ['defunct', 'dissolved', 'merged'].includes(target?.status) ? 'excluded-defunct'
        : target?.status === 'inactive' ? 'excluded-inactive' : 'pending-verification';
      return { ...receipt, outcome, canonicalStatus: target?.status ?? null };
    });
  return { parties, review: pending, excluded, warnings, outcomes };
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

// Match web/app.js through identity resolution. Enrichment and personal edits
// happen later. The supplementary files are read-only and outside the source audit.
function runtimeIds(imported, review, supplements, transnational, roster) {
  const curated = [...supplements, ...transnationalRecords(transnational, [...imported, ...supplements]),
    ...coalitionCatalog(imported, supplements)];
  const catalog = mergeCatalog([...imported, ...review.filter(row => row.mergedInto)], curated, {}, {}, {}, roster);
  return new Map([...catalog.parties.keys(), ...catalog.aliases.keys()].map(id => [id, catalog.lookup(id)?.id]));
}

export async function runImport(directory = root, { dryRun = false } = {}) {
  const data = name => join(directory, 'data', name);
  // An empty directory can bootstrap a new catalog. A partial set of files
  // cannot establish which IDs were previously published or redirected.
  const files = ['parties.json', 'review.json', 'excluded.json'];
  const missing = Symbol('missing');
  const stored = await Promise.all(files.map(name => load(data(name), missing)));
  if (stored.includes(missing) && (stored.some(rows => rows !== missing) || resolve(directory) === resolve(root))) {
    throw new Error('Missing stored catalog file: ' + files[stored.indexOf(missing)]);
  }
  const [previous, review, excluded] = stored.map(rows => rows === missing ? [] : rows);
  // Parse every input before changing any generated file. Missing snapshots fail explicitly.
  const [seed, bundledReference, picker, curated, territories, pickerCoverage, logos, wikidata, wikidataReport, ppdb, europeVote, referencesReport] = await Promise.all([
    lines(data('base-seed.jsonl')),
    lines(data('reference-snapshot.jsonl')), lines(data('picker-snapshot.jsonl')),
    load(data('curated-left.json')), load(data('territory-parties.json')),
    load(data('picker-snapshot-coverage.json'), {}), load(data('logo-index.json'), {}),
    optionalLines(data('wikidata-snapshot.jsonl')), load(data('wikidata-report.json'), null),
    optionalLines(data('ppdb-snapshot.jsonl')), optionalLines(data('europe-vote-snapshot.jsonl')), load(data('references-report.json'), null),
  ]);
  const europePartyMap = await optionalLines(data('europe-party-map-snapshot.jsonl'));
  const parliament = await load(data('parliament-rosters.json'), []);
  const reference = [...bundledReference.filter(row => !(row.source === 'ppdb' && ppdb.length)
    && !(row.source === 'europe-vote' && europeVote.length)), ...ppdb, ...europeVote, ...europePartyMap];
  const [americas, world, listed, affiliates, transnational, roster] = await Promise.all([
    'north-america-parties', 'world-parties', 'listed-parties', 'affiliate-parties', 'transnational-parties', 'ruling-list',
  ].map(name => load(data(name + '.json'), name === 'ruling-list' ? null : [])));
  const supplements = [territories, americas, world, curated, listed, affiliates].flatMap(rows => rows.parties ?? rows);
  const identities = (rows, queue) => runtimeIds(rows, queue, supplements, transnational, roster);
  const reserved = identities(previous, review);
  const result = buildImport({ seed, previous, review, excluded, snapshots: [...reference, ...picker, ...wikidata], curated, territories, parliament, reserved });
  const old = new Map(previous.map(row => [row.id, row]));
  result.parties = result.parties.map(row => old.has(row.id) ? row : normalizeProfile(row));
  const next = new Set(result.parties.map(row => row.id));
  const after = identities(result.parties, result.review);
  for (const id of old.keys()) if (!next.has(id)) throw new Error('Import would remove published ID: ' + id);
  for (const [id, target] of reserved) {
    if (after.get(id) !== target) throw new Error('Import would change saved ID ' + id + ' from ' + target + ' to ' + (after.get(id) ?? 'unresolved'));
  }
  const merged = mergeCatalog([...result.parties, ...result.review.filter(row => row.mergedInto)], [...territories, ...curated], {}, {}, logos);
  const catalog = [...merged.parties.values()];
  const audit = buildAudit({ catalog, result, aliases: merged.aliases, acquisitionReport: wikidataReport, referenceReport: referencesReport });
  const countries = Object.entries(countryNames).map(([id, name]) => ({ id, name,
    active: catalog.filter(row => row.country === id && row.status === 'active').length,
    review: result.review.filter(row => row.country === id).length,
    logos: catalog.filter(row => row.country === id && row.logo).length,
  }));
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
    published: result.parties.length, active: result.parties.filter(row => row.status === 'active').length,
    preservedIds: reserved.size, catalogActive: catalog.filter(row => row.status === 'active').length,
    review: result.review.length, excluded: result.excluded.length, countries, warnings: result.warnings,
    changes: { added: result.parties.filter(row => !old.has(row.id)).map(row => row.id),
      updated: result.parties.filter(row => old.has(row.id) && JSON.stringify(old.get(row.id)) !== JSON.stringify(row)).map(row => row.id),
      removed: previous.filter(row => !next.has(row.id)).map(row => row.id) },
    snapshotHashes: Object.fromEntries(await Promise.all(['base-seed.jsonl', 'reference-snapshot.jsonl', 'picker-snapshot.jsonl', 'curated-left.json', 'territory-parties.json', ...(wikidata.length ? ['wikidata-snapshot.jsonl'] : []), ...(ppdb.length ? ['ppdb-snapshot.jsonl'] : []), ...(europeVote.length ? ['europe-vote-snapshot.jsonl'] : []), ...(europePartyMap.length ? ['europe-party-map-snapshot.jsonl'] : []), ...(parliament.length ? ['parliament-rosters.json'] : [])].map(async name => [name, sha256(await readFile(data(name)))]))),
  };
  const coverage = renderCoverage({ report, reference, picker, wikidata, pickerCoverage, audit });
  if (dryRun) return report;
  for (const [name, before] of [['parties', previous], ['review', review], ['excluded', excluded]]) {
    if (!before.length || JSON.stringify(before) !== JSON.stringify(result[name])) await writeJson(data(name + '.json'), result[name]);
  }
  await writeJson(data('import-report.json'), report);
  await writeAtomic(data('IMPORT-COVERAGE.md'), coverage);
  await writeJson(data('source-audit.json'), audit);
  await writeAtomic(data('SOURCE-RECONCILIATION.md'), renderReconciliation(audit));
  await writeAtomic(data('IMPORT-CHANGELOG.md'), `# Snapshot rebuild changelog

The importer used local snapshots. It made no network requests and performed no new activity checks.

| Measure | Count |
| --- | ---: |
| Published records added | ${report.changes.added.length} |
| Published records changed | ${report.changes.updated.length} |
| Published records removed | ${report.changes.removed.length} |
| Records in review | ${report.review} |
| Existing runtime IDs and aliases checked | ${report.preservedIds} |

See [import coverage](IMPORT-COVERAGE.md) and the [report with IDs, warnings and input hashes](import-report.json).
`);
  return report;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  if (args.length && (args.length !== 1 || args[0] !== '--dry-run')) throw new Error('Usage: npm run update:parties -- [--dry-run]');
  const dryRun = args.includes('--dry-run');
  const report = await runImport(root, { dryRun });
  console.log(`${dryRun ? 'Preview' : 'Local snapshot rebuild'}: ${report.published} published (${report.active} active), ${report.review} in review, ${report.excluded} excluded.`);
  console.log(`Checked ${report.preservedIds} existing runtime IDs and aliases. ${report.changes.added.length} added, ${report.changes.updated.length} updated, ${report.changes.removed.length} removed in parties.json. ${report.warnings.length} warnings.`);
  console.log(dryRun ? 'No files written.' : 'See data/IMPORT-COVERAGE.md and data/import-report.json.');
}
