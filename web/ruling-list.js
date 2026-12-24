// A source's placement is evidence about that edition, not a current office.
// Apply after coalition/territory resolution and before personal overrides.
export function applyRulingList(catalog, snapshot) {
  for (const [id, { listed, sources = [], ...profile }] of Object.entries(snapshot.profiles)) {
    let party = catalog.lookup(id);
    if (!party) {
      if (!profile.country || !profile.nativeName) continue;
      party = { id, ...profile };
      catalog.parties.set(id, party);
    } else {
      for (const [key, value] of Object.entries(profile)) {
        if (Array.isArray(value) && key !== 'regions') {
          party[key] = [...new Set([...(party[key] ?? []), ...value])];
        } else if (!party[key]) {
          party[key] = value;
        }
      }
    }
    party.rulingList = listed;
    const evidence = [...(party.sources ?? [])];
    for (const source of [...sources, {
      label: 'Wikipedia · Ruling and other parties (' + snapshot.checkedAt + ')',
      url: snapshot.source, checkedAt: snapshot.checkedAt,
    }]) {
      if (!evidence.some(item => item.url === source.url)) evidence.push(source);
    }
    party.sources = evidence;
  }
}

// The roster is a dated snapshot. Its national entry is left out where the record's own,
// newer role contradicts it; regional entries have no such record and stay.
const COUNTRY_NAMES = new Intl.DisplayNames('en', { type: 'region' });
const ROSTER_NAMES = { TR: 'Turkey', XK: 'Kosovo', MM: 'Myanmar', CG: 'Republic of the Congo', CD: 'Democratic Republic of the Congo', PS: 'Palestine', CI: 'Ivory Coast' };
export function currentRoster(party) {
  const countryName = ROSTER_NAMES[party.country] ?? (/^[A-Z]{2}$/.test(party.country ?? '') ? COUNTRY_NAMES.of(party.country).replace('&', 'and') : undefined);
  const governing = /government$/.test(party.governmentRole ?? '');
  return (party.rulingList ?? []).filter(entry => {
    const [place, side] = entry.split(' · ');
    return place !== countryName || !party.governmentRole || (side === 'ruling') === governing;
  });
}
