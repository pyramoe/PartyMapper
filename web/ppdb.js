/** PPDB is a directory, not evidence that a party is currently selectable. */
export function ppdbCandidate(row) {
  return {
    id: 'ppdb-' + row.id.replaceAll("'", '_'),
    country: row.country,
    regions: row.territories[0] === 'Abkhazia' ? ['GE-AB'] : [],
    nativeName: row.native?.split('\n')[0] || row.name,
    englishName: row.name,
    color: row.color,
    status: row.status === 'Dissolved' ? 'defunct' : 'pending',
    reportedStatus: row.status,
    dissolved: row.dissolved,
    quality: 'needs-review',
    distinctOrganization: true,
  };
}

export function enrichFromPpdb(party, row, overrides = {}) {
  if (!row) return party;
  const source = { label: 'PPDB · ' + row.id, url: 'https://platelru.github.io/ppdb/party/' + encodeURIComponent(row.id) + '/' };
  const sources = [...(party.sources ?? [])];
  if (!sources.some(s => s.url === source.url)) sources.push(source);
  if (row.qid) sources.push({
    label: 'Wikidata (CC0) · ' + row.qid + (row.wdWebsite ? ' · website' : ''),
    url: 'https://www.wikidata.org/wiki/Special:EntityData/' + row.qid + '.json?revision=' + row.revision,
  });
  const result = { ...party, ppdb: row, sources: overrides.sources ?? sources };
  const wiki = row.references?.filter(url => /^https?:\/\/[a-z-]+\.wikipedia\.org\/(wiki\/|w\/index)/.test(url))
    .sort((a,b) => Number(b.includes('//en.')) - Number(a.includes('//en.')));
  const fields = {
    website: row.website || row.wdWebsite,
    wikipedia: row.wdWiki || wiki,
    abbreviation: row.acronym,
    englishName: row.name,
    founded: row.established?.slice(0, 4),
    ideologies: row.labels,
    qid: row.qid,
  };
  for (const [key, value] of Object.entries(fields)) {
    const current = result[key];
    const empty = !current || (typeof current === 'object' && !Object.keys(current).length);
    if (value?.length && empty && !Object.hasOwn(overrides, key)) result[key] = value;
  }
  if (row.logo && !Object.hasOwn(overrides, 'logo') &&
      (!party.logo || /initial|generated|monogram/i.test([party.evidence, party.author].join(' ')))) {
    Object.assign(result, {
      logo: row.logo, logoSource: row.artUrl, evidence: 'PPDB artwork', license: null,
      licenseUrl: null, author: null, originalSha256: row.originalHash,
      sha256: row.logo.split('/').pop().split('.')[0], format: 'webp',
    });
  }
  return result;
}
