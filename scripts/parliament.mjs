import { countryNames } from './import-parse.mjs';

export function applyParliamentRosters(known, curated, rosters, receipts) {
  const curatedById = new Map(curated.map(row => [row.id, row]));
  const chamberIds = new Set();
  for (const roster of rosters) {
    const { country, chamberId, chamber, checkedAt, url, parties } = roster;
    if (!countryNames[country] || !chamberId?.startsWith(country + '-') || chamberIds.has(chamberId)
      || !chamber || !/^\d{4}-\d{2}-\d{2}$/.test(checkedAt) || !/^https:\/\//.test(url) || !Array.isArray(parties)) {
      throw new Error('Invalid parliamentary roster: ' + chamberId);
    }
    chamberIds.add(chamberId);
  }
  for (const row of known.values()) {
    if (!row.parliamentaryRepresentation) continue;
    row.parliamentaryRepresentation = row.parliamentaryRepresentation.filter(entry => !chamberIds.has(entry.chamberId));
    if (!row.parliamentaryRepresentation.length) delete row.parliamentaryRepresentation;
  }
  for (const { country, chamberId, chamber, checkedAt, url, parties } of rosters) {
    const identities = new Set();
    for (const { id, name, seats, newParty, sourceId, affiliation, regionalEligibility } of parties) {
      if (!name || !Number.isInteger(seats) || seats < 1 || (!id && !affiliation)) {
        throw new Error('Invalid parliamentary affiliation in ' + chamberId + ': ' + name);
      }
      if (!id) continue;
      const prior = known.get(id) ?? curatedById.get(id);
      if (identities.has(id) || (prior && prior.country !== country) || (!prior && !newParty)
        || (prior && ['defunct', 'dissolved', 'inactive', 'merged', 'out-of-scope'].includes(prior.status))) {
        throw new Error('Unresolved parliamentary identity in ' + chamberId + ': ' + id);
      }
      identities.add(id);
      const previousSources = prior?.sources ?? (prior?.sourceUrl ? [{ url: prior.sourceUrl, label: prior.sourceLabel }] : []);
      const sources = [...previousSources, { url, label: chamber + ' membership source' }];
      const row = {
        ...(prior ?? { country, regions: [], nativeName: name, ...newParty, id }),
        status: 'active',
        verifiedAt: prior?.verifiedAt > checkedAt ? prior.verifiedAt : checkedAt,
        quality: prior?.status === 'active' ? prior.quality ?? 'source-checked' : 'source-checked',
        parliamentaryRepresentation: [...(prior?.parliamentaryRepresentation ?? []), { chamberId, chamber, seats, checkedAt, url }],
      };
      if (regionalEligibility) {
        const { regions, url: regionSource } = regionalEligibility;
        if (!Array.isArray(regions) || !regions.every(region => typeof region === 'string' && region.startsWith(country + '-'))
          || !/^https:\/\//.test(regionSource)) throw new Error('Invalid regional party evidence: ' + id);
        row.regions = regions;
        sources.push({ url: regionSource, label: 'Party regional eligibility' });
      }
      row.sources = [...new Map(sources.map(entry => [entry.url ?? entry, entry])).values()];
      delete row.reviewReason;
      known.set(id, row);
      receipts.push({ kind: 'snapshot', index: receipts.length + 1, source: 'parliament-roster',
        sourceId: chamberId + ':' + (sourceId ?? id), country, name, sourceUrl: url, retrievedAt: checkedAt,
        canonicalId: id, resolution: 'curated-identity', duplicate: Boolean(prior) });
    }
  }
}
