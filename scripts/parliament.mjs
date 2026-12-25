import { countryNames } from './import-parse.mjs';

export function applyParliamentRosters(known, curated, rosters, receipts, published = new Set(), owners = new Map()) {
  const curatedById = new Map(curated.map(row => [row.id, row]));
  const chambers = new Map();
  for (const roster of rosters) {
    const { country, chamberId, chamber, checkedAt, url, parties } = roster;
    if (!countryNames[country] || !chamberId?.startsWith(country + '-') || chambers.has(chamberId)
      || !chamber || !/^\d{4}-\d{2}-\d{2}$/.test(checkedAt) || !/^https:\/\//.test(url) || !Array.isArray(parties)) {
      throw new Error('Invalid parliamentary roster: ' + chamberId);
    }
    chambers.set(chamberId, { ...roster, listed: new Set(parties.map(p => owners.get(p.id) ?? p.id)) });
  }
  for (const row of known.values()) {
    if (!row.parliamentaryRepresentation) continue;
    // Only the roster's own dated entries can be withdrawn by a refresh.
    const retained = row.parliamentaryRepresentation.filter(entry => {
      const roster = chambers.get(entry.chamberId);
      return !roster || roster.listed.has(row.id) || !entry.checkedAt || entry.checkedAt > roster.checkedAt
        || entry.url !== roster.url || row.verifiedAt > roster.checkedAt;
    });
    if (retained.length !== row.parliamentaryRepresentation.length) {
      if (retained.length) row.parliamentaryRepresentation = retained;
      else delete row.parliamentaryRepresentation;
    }
  }
  for (const { country, chamberId, chamber, checkedAt, url, parties } of rosters) {
    const identities = new Set();
    for (const { id: listedId, name, seats, newParty, sourceId, affiliation, regionalEligibility } of parties) {
      const id = owners.get(listedId) ?? listedId;
      if (!name || !Number.isInteger(seats) || seats < 1 || (!id && !affiliation)) {
        throw new Error('Invalid parliamentary affiliation in ' + chamberId + ': ' + name);
      }
      if (!id) continue;
      const prior = known.get(id) ?? curatedById.get(id);
      if (identities.has(id) || (prior && prior.country !== country) || (!prior && !newParty)
        || (!published.has(id) && prior && ['defunct', 'dissolved', 'inactive', 'merged', 'out-of-scope'].includes(prior.status))) {
        throw new Error('Unresolved parliamentary identity in ' + chamberId + ': ' + id);
      }
      identities.add(id);
      receipts.push({ kind: 'snapshot', index: receipts.length + 1, source: 'parliament-roster',
        sourceId: chamberId + ':' + (sourceId ?? listedId), country, name, sourceUrl: url, retrievedAt: checkedAt,
        canonicalId: id, resolution: 'curated-identity', duplicate: Boolean(prior) });
      const seatsRow = { chamberId, chamber, seats, checkedAt, url };
      const entries = prior?.parliamentaryRepresentation ?? [];
      const match = entries.find(entry => entry.chamberId === chamberId);
      // A roster is evidence for its own chamber only. Do not replay an old
      // count over a correction, a newer count without an ID or a status decision.
      const existing = published.has(id);
      if (existing && (prior.status !== 'active' || prior.verifiedAt >= checkedAt ||
        (match && (!match.checkedAt || match.checkedAt >= checkedAt || match.url !== url)) ||
        entries.some(entry => !entry.chamberId && entry.chamber === chamber))) continue;
      const previousSources = prior?.sources ?? (prior?.sourceUrl ? [{ url: prior.sourceUrl, label: prior.sourceLabel }] : []);
      const sources = [{ url, label: chamber + ' membership source' }];
      const row = {
        ...(prior ?? { country, regions: [], nativeName: name, ...newParty, id }),
        ...(!existing && {
          status: 'active',
          verifiedAt: prior?.verifiedAt > checkedAt ? prior.verifiedAt : checkedAt,
          quality: prior?.status === 'active' ? prior.quality ?? 'source-checked' : 'source-checked',
        }),
        parliamentaryRepresentation: match
          ? entries.map(entry => entry === match ? { ...entry, ...seatsRow } : entry)
          : [...entries, seatsRow],
      };
      if (regionalEligibility) {
        const { regions, url: regionSource } = regionalEligibility;
        if (!Array.isArray(regions) || !regions.every(region => typeof region === 'string' && region.startsWith(country + '-'))
          || !/^https:\/\//.test(regionSource)) throw new Error('Invalid regional party evidence: ' + id);
        if (!existing) row.regions = regions;
        sources.push({ url: regionSource, label: 'Party regional eligibility' });
      }
      row.sources = [...previousSources];
      for (const source of sources) {
        if (!row.sources.some(entry => (entry.url ?? entry) === source.url)) row.sources.push(source);
      }
      if (!existing) delete row.reviewReason;
      known.set(id, row);
    }
  }
}
