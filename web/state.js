import { regionSplits } from './region-splits.js';
import { applyRulingList } from './ruling-list.js';
import { linkAlliances } from './coalitions.js';
import { isAssembly } from './assemblies.js';

export const defaults = Object.freeze({
  regionalLines: 'all', consolidate: false, background: '#10192b', sea: '#10192b', neutral: '#394f6b',
  border: '#91a7c2', borderWidth: 1, regionBorder: '#7089a7', regionBorderWidth: 0.7,
  logos: true, logoSize: 24, abbreviations: true, countryLabels: false,
  declutter: true, assemblies: false,
  fitLogos: true, logoAbbreviations: false,
  colourMode: 'party',
  legend: false, legendPlacement: 'right', legendGroup: 'country', legendCountryStyle: 'flag-code',
  font: 'system-ui', fontSize: 13, title: '', subtitle: '', width: 1920, height: 1440,
  transparent: false, projection: 'lambert', region: 'world'
});

export function newMap(name = 'Untitled map') {
  return { id: crypto.randomUUID(), name, mode: 'national', selections: {}, nationalScopes: {}, subdivisions: {}, styles: {}, settings: { ...defaults }, regionSchema: 7 };
}

// These parties were national or Finnmark picks before their parliaments got a layer.
const assemblyParties = {
  'SE-SAMI': ['se-jakt-och-fiskesamerna', 'se-samelandspartiet', 'se-guovssonasti', 'se-vuovdega', 'se-landspartiet-svenska-samer', 'se-samerna', 'se-min-geaidnu'],
  'NO-SAMI': ['no-nsr', 'no-nkf', 'no-samealbmot', 'no-flyttsamelista'],
};

function migrateAssemblySelections(map) {
  for (const [assembly, parties] of Object.entries(assemblyParties)) {
    const country = assembly.slice(0, 2);
    for (const [id, party] of Object.entries(map.selections)) {
      if (id === assembly || id.split('-')[0] !== country || !parties.includes(party)) continue;
      map.selections[assembly] ??= party;
      (map.settings ??= {}).assemblies = true;
      if (id === country) delete map.selections[id];
      else removeRegionalOverride(map, id, country);
    }
  }
  return splitDutchProvinces(map);
}

// Four provinces with parties of their own left NL-0 in schema 6 and keep its pick.
function splitDutchProvinces(map) {
  const scope = map.nationalScopes?.NL;
  for (const code of ['NL-GR', 'NL-DR', 'NL-ZE', 'NL-NB']) {
    if (map.selections['NL-0']) map.selections[code] ??= map.selections['NL-0'];
    if (map.styles?.['NL-0']) map.styles[code] ??= { ...map.styles['NL-0'] };
    if (scope?.includes('NL-0') && !scope.includes(code)) scope.push(code);
  }
  return splitRemainingRegions(map);
}

function splitRemainingRegions(map) {
  for (const [parent, children] of Object.entries(regionSplits)) {
    const country = parent.slice(0, 2);
    const scope = map.nationalScopes?.[country];
    if (scope?.includes(parent)) {
      map.nationalScopes[country] = [...new Set(scope.flatMap(id => id === parent ? children : [id]))];
    }
    for (const id of children) {
      if (map.selections[parent]) map.selections[id] ??= map.selections[parent];
      if (map.styles?.[parent]) map.styles[id] ??= { ...map.styles[parent] };
    }
    if (!children.includes(parent)) {
      delete map.selections[parent];
      if (map.styles) delete map.styles[parent];
    }
  }
  map.regionSchema = 7;
  return map;
}

export function colourModeAvailable(mode, region) {
  return mode !== 'ep' || region === 'europe';
}

export function migrateRegionSelections(map) {
  if (!colourModeAvailable(map.settings?.colourMode, map.settings?.region)) {
    map.settings.colourMode = defaults.colourMode;
  }
  const version = Number.isInteger(map.regionSchema) ? map.regionSchema : 0;
  if (version >= 7) return map;
  if (version === 6) return splitRemainingRegions(map);
  if (version === 5) return splitDutchProvinces(map);
  if (version === 4) return migrateAssemblySelections(map);
  // Switch the former default once. Keep maps explicitly limited to selection changes.
  if (map.settings?.regionalLines === 'political') map.settings.regionalLines = 'all';
  const splits = [];
  if (version < 1) splits.push(['FR-NAQ', 'FR-64'], ['FR-OCC', 'FR-66']);
  if (version < 2) splits.push(['CH-0', 'CH-ZG']);
  if (version < 3) splits.push(['GB-ENG', 'GB-CON'], ['GB-ENG', 'GB-NE'], ['GB-ENG', 'GB-YKS']);
  if (version < 3) splits.push(['FR-GES', 'FR-6AE'], ['FR-PDL', 'FR-44'], ['IT-32', 'IT-BZ'], ['IT-32', 'IT-TN']);
  const retired = {
    'US-0': 'AL AR AZ GA ID IL IN KS KY MO MS MT NC NM OH OK SD TN VA WA WI WY',
    'US-IANE': 'IA NE',
    'AU-0': 'NSW WA ACT',
    'ES-0': 'RI CM MC CE ML',
    'DE-0': 'BW BE HB HH HE MV NI NW RP SL ST',
    'CZ-0': '20 32 41 52 53 63 64 71 72',
    'FR-0': 'IDF CVL BFC NOR HDF',
    'FR-SE': 'ARA PAC',
    'IT-0': '21 42 25 34 36 45 52 55 57 62',
    'IT-S': '65 67 72 75 77 78',
  };
  for (const [parent, codes] of Object.entries(retired)) {
    for (const code of codes.split(' ')) splits.push([parent, parent.slice(0, 3) + code]);
  }
  for (const [previous, added] of splits) {
    const scope = map.nationalScopes?.[previous.split('-')[0]];
    if (map.selections[previous]) map.selections[added] ??= map.selections[previous];
    if (map.styles?.[previous]) map.styles[added] ??= { ...map.styles[previous] };
    if (scope?.includes(previous) && !scope.includes(added)) scope.push(added);
  }
  for (const id of ['IT-32', ...Object.keys(retired)]) {
    delete map.selections[id];
    if (map.styles) delete map.styles[id];
    const country = id.slice(0, 2);
    if (map.nationalScopes?.[country]) map.nationalScopes[country] = map.nationalScopes[country].filter(code => code !== id);
  }
  return migrateAssemblySelections(map);
}

const territoryCode = /^[A-Z0-9]{2,3}(?:-[A-Z0-9]{1,6})?$/;
export const partyId = /^[a-zA-Z0-9][a-zA-Z0-9_.:-]{0,159}$/;
const color = /^#[0-9a-f]{6}$/i;
export const blocked = new Set(['__proto__', 'prototype', 'constructor']);

const palette = ['#486b89', '#a05068', '#3e8070', '#9d7042', '#71649f', '#73773b', '#a35942', '#437f90', '#915e93', '#5a7953', '#87694f', '#5369a0'];

export function displayColor(party) {
  if (color.test(party?.color ?? '')) return party.color;
  let hash = 0;
  for (const char of (party?.id ?? '')) hash = (Math.imul(hash, 31) + char.codePointAt(0)) >>> 0;
  return palette[hash % palette.length];
}
const validPartyId = id => typeof id === 'string' && partyId.test(id) && !blocked.has(id);
const entries = value => value && typeof value === 'object' && !Array.isArray(value) ? Object.entries(value) : [];
const limited = (value, limit) => typeof value === 'string' ? value.trim().slice(0, limit) : '';

const LATIN_AMERICA_CODES = new Set([
  // South America (12 sovereign + 2 territories)
  'AR', 'BO', 'BR', 'CL', 'CO', 'EC', 'FK', 'GF', 'GY', 'PE', 'PY', 'SR', 'UY', 'VE',
  // Mexico & Central America (8)
  'MX', 'BZ', 'GT', 'SV', 'HN', 'NI', 'CR', 'PA',
  // Caribbean (28)
  'CU', 'BS', 'JM', 'DO', 'HT', 'PR', 'VI', 'GP', 'MQ', 'BL', 'MF', 'KY', 'TC', 'VG',
  'AI', 'MS', 'AW', 'CW', 'SX', 'AG', 'KN', 'DM', 'LC', 'VC', 'BB', 'GD', 'TT', 'BQ',
]);

const SOUTH_CAUCASUS = ['AM', 'AZ', 'GE'];
const ASIA_OVERLAP = new Set([...SOUTH_CAUCASUS, 'CY', 'KZ', 'RU', 'TR']);
const MENA_CODES = new Set([
  'DZ', 'BH', 'KM', 'DJ', 'EG', 'IQ', 'JO', 'KW', 'LB', 'LY', 'MR', 'MA',
  'OM', 'PS', 'QA', 'SA', 'SO', 'SD', 'SY', 'TN', 'AE', 'YE',
  'EH', 'XS', 'ER', 'ET', 'IL', 'CY', 'TR', 'IR', ...SOUTH_CAUCASUS,
]);

const regionFilters = {
  europe: c => (c.continent ?? 'EU') === 'EU',
  'north-america': c => c.continent === 'NA',
  'latin-america': c => LATIN_AMERICA_CODES.has(c.id),
  africa: c => c.continent === 'AF' || ['RE', 'YT', 'SH'].includes(c.id),
  asia: c => c.continent === 'AS' || ASIA_OVERLAP.has(c.id),
  oceania: c => c.continent === 'OC' || ['NCL', 'PF', 'WF', 'PN', 'GU', 'MP', 'AS'].includes(c.id),
  mena: c => MENA_CODES.has(c.id),
};

export function countriesInView(countries, region) {
  return Object.hasOwn(regionFilters, region) ? countries.filter(regionFilters[region]) : countries;
}

export function normalizeMap(raw, fallbackName = 'Imported map') {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) throw new Error('This file does not contain a map.');
  const result = newMap(limited(raw.name, 90) || fallbackName);
  if (!raw.selections || typeof raw.selections !== 'object' || Array.isArray(raw.selections)) throw new Error('The map has no selections object.');
  if (['national', 'regional', 'custom'].includes(raw.mode)) result.mode = raw.mode;
  if (raw.view && ['zoom', 'x', 'y'].every(key => Number.isFinite(raw.view[key]))) {
    result.view = { zoom: raw.view.zoom, x: raw.view.x, y: raw.view.y };
  }
  result.selections = Object.fromEntries(entries(raw.selections).filter(([id, value]) => territoryCode.test(id) && validPartyId(value)));
  result.nationalScopes = Object.fromEntries(entries(raw.nationalScopes).flatMap(([id, regions]) => {
    if (!/^[A-Z]{2}$/.test(id) || !Array.isArray(regions)) return [];
    const valid = [...new Set(regions.filter(region => typeof region === 'string' && territoryCode.test(region) && region.startsWith(id + '-')))];
    if (!valid.length || (!result.selections[id] && !valid.some(region => result.selections[region]))) return [];
    return [[id, valid]];
  }));
  result.subdivisions = Object.fromEntries(entries(raw.subdivisions).filter(([id, value]) => /^[A-Z]{2}$/.test(id) && typeof value === 'boolean'));
  result.styles = Object.fromEntries(entries(raw.styles).filter(([id, value]) => territoryCode.test(id) && value && typeof value === 'object').map(([id, value]) => [id, {
    ...(color.test(value.color) && { color: value.color }),
    ...(typeof value.label === 'string' && { label: limited(value.label, 80) })
  }]));
  const choices = {
    regionalLines: ['political', 'all', 'picks'],
    legendPlacement: ['left', 'right', 'bottom'],
    legendGroup: ['country', 'ideology', 'affiliation'],
    legendCountryStyle: ['flag-code', 'flag-name', 'code', 'name', 'flag'],
    font: ['system-ui', 'Georgia', 'Arial', 'Verdana'],
    projection: ['lambert', 'equirectangular'],
    region: ['world', 'transatlantic', ...Object.keys(regionFilters)],
    colourMode: ['party', 'ep', 'spectrum', 'role', 'era'],
  };
  const bounds = { width: [120, 8192], height: [120, 8192], borderWidth: [0, 6], regionBorderWidth: [0, 6], logoSize: [6, 90], fontSize: [8, 40] };
  for (const [key, value] of entries(raw.settings)) {
    if (!Object.hasOwn(defaults, key)) continue;
    if (choices[key]) {
      if (choices[key].includes(value)) result.settings[key] = value;
    } else if (bounds[key]) {
      if (!Number.isFinite(value)) continue;
      const [min, max] = bounds[key];
      result.settings[key] = Math.min(max, Math.max(min, value));
    } else if (typeof defaults[key] === 'boolean') {
      if (typeof value === 'boolean') result.settings[key] = value;
    } else if (key === 'title' || key === 'subtitle') {
      result.settings[key] = limited(value, 160);
    } else if (color.test(value)) {
      result.settings[key] = value;
    }
  }
  result.regionSchema = raw.regionSchema;
  return migrateRegionSelections(result);
}

const SEPARATE_TERRITORIES = new Set(['DK-FO', 'DK-GL', 'FI-AX', 'CY-NC', 'MD-PMR', 'GE-AB', 'GE-OS', 'PG-NSB', 'BQ-BO', 'BQ-SE', 'BQ-SA']);

export function isSeparateTerritory(regionOrId) {
  if (!regionOrId) return false;
  if (isAssembly(regionOrId)) return true;
  if (typeof regionOrId === 'string') return SEPARATE_TERRITORIES.has(regionOrId);
  return Boolean(regionOrId.partyCountries?.length || SEPARATE_TERRITORIES.has(regionOrId.id));
}

export function subdivided(config, country) {
  return config.mode === 'regional' || (config.mode === 'custom' && Boolean(config.subdivisions[country]));
}

export function scopedSplit(config, country) {
  const scoped = config.nationalScopes?.[country];
  return Boolean(scoped?.length && scoped.some(region => config.selections?.[region] != null));
}

export function regionalOverride(config, id, country) {
  const scoped = config.nationalScopes?.[country];
  return config.selections[id] ?? (scoped?.includes(id) && !scopedSplit(config, country)
    ? config.selections[country] : undefined);
}

function expandRegionalPicks(config, country) {
  const scoped = config.nationalScopes?.[country];
  if (!scoped?.length || scopedSplit(config, country) || !config.selections[country]) return;
  for (const id of scoped) config.selections[id] = config.selections[country];
  delete config.selections[country];
}

export function assignNationalParty(config, country, partyId) {
  expandRegionalPicks(config, country);
  config.selections[country] = partyId;
}

export function assignRegionalParty(config, country, regions, partyId, showInNational = false) {
  if (!regions.length) return;
  expandRegionalPicks(config, country);
  for (const id of regions) config.selections[id] = partyId;
  if (showInNational || !subdivided(config, country)) {
    config.nationalScopes ??= {};
    config.nationalScopes[country] = [...new Set([...(config.nationalScopes[country] ?? []), ...regions])];
  }
}

export function removeRegionalOverride(config, id, country) {
  const scoped = config.nationalScopes?.[country];
  if (scoped?.includes(id)) {
    expandRegionalPicks(config, country);
    const remaining = scoped.filter(region => region !== id);
    if (remaining.length) config.nationalScopes[country] = remaining;
    else delete config.nationalScopes[country];
  }
  delete config.selections[id];
}

export function inheritedParty(config, id, country) {
  if (id === country || isSeparateTerritory(id)) return undefined;
  const scoped = config.nationalScopes?.[country];
  if (scoped?.length) {
    if (scopedSplit(config, country)) return scoped.includes(id) ? undefined : config.selections[country];
    return scoped.includes(id) ? config.selections[country] : undefined;
  }
  return config.selections[country];
}

export function effectiveParty(config, id, country) {
  if (isSeparateTerritory(id)) return config.selections[id];
  const scoped = config.nationalScopes?.[country];
  if (id === country) {
    if (!scoped?.length) return config.selections[id];
    return scopedSplit(config, country) ? config.selections[id] : undefined;
  }
  const explicit = (subdivided(config, country) || scoped?.includes(id)) ? config.selections[id] : undefined;
  return explicit ?? inheritedParty(config, id, country);
}

const SEPARATE_REGION_COUNTRY = { 'DK-FO': 'FO', 'DK-GL': 'GL', 'FI-AX': 'AX', 'CY-NC': 'NC', 'MD-PMR': 'PMR', 'GE-AB': 'AB', 'GE-OS': 'OS', 'PG-NSB': 'NSB' };

function catalogScope(party) {
  if (Array.isArray(party?.regions) && party.regions.length === 1 && SEPARATE_REGION_COUNTRY[party.regions[0]]) {
    return SEPARATE_REGION_COUNTRY[party.regions[0]];
  }
  return party?.country;
}

function identity(party) {
  return [catalogScope(party), party.nativeName].join(':').normalize('NFKC').toLowerCase().trim().replace(/\s+/g, ' ');
}

const profileFields = new Set([
  'qid', 'aliases', 'englishName', 'abbreviation', 'searchTranslations', 'wikipedia', 'website',
  'organizationType', 'ideologies', 'position', 'founded', 'founders', 'formationPlaces',
  'splitFrom', 'predecessors', 'successors', 'historicalEvents', 'headquarters', 'membership',
  'relatedTerritories', 'leader', 'leaderAsOf', 'color',
]);

// Apply research after resolving aliases, before local edits. A reference item
// must never merge parties or change a party's scope or eligibility.
function applyProfile(party, profile) {
  const { item, revision, fields, sources = [] } = profile;
  const known = party.qid || party.wikidataId;
  if (item && known && item !== known) return;
  for (const [key, value] of Object.entries(fields)) {
    if (!profileFields.has(key)) continue;
    if (key === 'aliases' || key === 'wikipedia') {
      party[key] = [...new Set([...(party[key] ?? []), ...value])];
    } else if (key === 'founded' && /^\d{4}$/.test(party.founded) && value.startsWith(party.founded + '-')) {
      party.founded = value;
    } else if (!party[key] || (Array.isArray(party[key]) && !party[key].length)) {
      party[key] = value;
    }
  }
  const refs = [...sources];
  if (item) refs.push({
    label: 'Wikidata (CC0) · ' + Object.keys(fields).map(key =>
      key.replace(/[A-Z]/g, letter => ' ' + letter.toLowerCase())).join(', '),
    url: 'https://www.wikidata.org/wiki/' + item + '?oldid=' + revision,
  });
  if (refs.length) party.sources = [...(party.sources ?? []), ...refs];
}

export function mergeCatalog(imported, curated, overrides, custom, logos = {}, rulingList, profiles = {}) {
  const parties = new Map();
  const byQid = new Map();
  const byName = new Map();
  const aliases = new Map();
  const mergedRecords = new Map();
  const supplements = [];
  for (const party of [...imported, ...curated]) {
    if (!validPartyId(party?.id) || !party.nativeName || !party.country) continue;
    if (validPartyId(party.supplementOf)) {
      supplements.push(party);
      continue;
    }
    if (validPartyId(party.mergedInto) && party.mergedInto !== party.id) {
      mergedRecords.set(party.id, party);
      continue;
    }
    const scope = catalogScope(party);
    const qidKey = party.qid ? `${scope}:${party.qid}` : null;
    const isDistinct = party.distinctOrganization === true;
    const existing = aliases.get(party.id) || (!isDistinct && qidKey && byQid.get(qidKey)) || (!isDistinct && byName.get(identity(party))) || party.id;
    if (existing !== party.id) aliases.set(party.id, existing);
    const incoming = Object.fromEntries(entries(party).filter(([, value]) => value !== null && value !== undefined));
    const prior = parties.get(existing);
    const merged = { ...prior, ...incoming, id: existing };
    // A later row without seats or results does not erase the earlier row's.
    for (const key of ['parliamentaryRepresentation', 'headquarters', 'founders']) {
      if (prior?.[key]?.length && !incoming[key]?.length) merged[key] = prior[key];
    }
    if (prior?.results?.length && Array.isArray(incoming.results)) {
      const same = new Set(incoming.results.map(row => row.date + '|' + row.scope));
      const days = new Set(incoming.results.map(row => row.date));
      merged.results = [...incoming.results, ...prior.results.filter(row => row.scope ? !same.has(row.date + '|' + row.scope) : !days.has(row.date))];
    }
    for (const key of ['aliases', 'aliasIds', 'formerNames', 'ideologies', 'epGroups', 'europeanAffiliations', 'internationalAffiliations']) {
      if (Array.isArray(prior?.[key]) && Array.isArray(incoming[key])) merged[key] = [...new Set([...prior[key], ...incoming[key]])];
    }
    if (prior && prior.country === incoming.country && Array.isArray(prior.regions) && Array.isArray(incoming.regions)) {
      merged.regions = !prior.regions.length || !incoming.regions.length ? [] : [...new Set([...prior.regions, ...incoming.regions])];
    }
    for (const [key, field] of [['sources', 'url'], ['relationships', null]]) {
      if (Array.isArray(prior?.[key]) && Array.isArray(incoming[key])) merged[key] = [...new Map([...prior[key], ...incoming[key]].map(value => [field ? value?.[field] ?? value : JSON.stringify(value), value])).values()];
    }
    parties.set(existing, merged);
    if (!isDistinct) {
      if (qidKey) byQid.set(qidKey, existing);
      byName.set(identity(party), existing);
    }
    for (const aliasId of Array.isArray(merged.aliasIds) ? merged.aliasIds : []) {
      if (validPartyId(aliasId) && aliasId !== existing) aliases.set(aliasId, existing);
    }
  }
  // Directory supplements can precede their targets. Keep the primary record's
  // identity, activity, territory, representation and manual corrections.
  for (const extra of supplements) {
    const target = parties.get(aliases.get(extra.supplementOf) ?? extra.supplementOf);
    if (!target || target.country !== extra.country) continue;
    if (extra.id !== target.id) aliases.set(extra.id, target.id);
    // Roster corrections apply only to the named labels, before user edits.
    if (extra.supersededAffiliations?.length) {
      for (const key of ['internationalAffiliations', 'europeanAffiliations']) {
        if (target[key]) target[key] = target[key].filter(name => !extra.supersededAffiliations.includes(name));
      }
    }
    if (extra.notes && extra.notes !== target.notes) target.notes = [target.notes, extra.notes].filter(Boolean).join(' ');
    for (const key of ['website', 'wikipedia', 'founded', 'abbreviation', 'position', 'englishName']) {
      if (!target[key] && extra[key]) target[key] = extra[key];
    }
    // A roster supplement may name the Wikidata item a primary record lacks.
    if (extra.qid && !target.qid && !target.wikidataId) target.qid = extra.qid;
    for (const key of ['ideologies', 'europeanAffiliations', 'internationalAffiliations', 'sourceNotes', 'secondaryColors', 'rosterLinks']) {
      if (extra[key]?.length) target[key] = [...new Set([...(target[key] ?? []), ...extra[key]])];
    }
    const names = [extra.nativeName, extra.englishName, ...(extra.aliases ?? [])];
    target.aliases = [...new Set([...(target.aliases ?? []), ...names.filter(name =>
      name && name !== target.nativeName && name !== target.englishName)])];
    target.sources = [...new Map([...(extra.sources ?? []), ...(target.sources ?? [])]
      .map(source => [source?.url ?? source, source])).values()];
  }
  // Keep the national record's scope, representation and artwork when retiring branch IDs.
  for (const [id, branch] of mergedRecords) {
    const target = parties.get(aliases.get(branch.mergedInto) ?? branch.mergedInto);
    if (!target || target.country !== branch.country) continue;
    aliases.set(id, target.id);
    target.aliases = [...new Set([...(target.aliases ?? []), branch.nativeName, ...(branch.aliases ?? [])])];
    target.sources = [...new Map([...(target.sources ?? []), ...(branch.sources ?? [])]
      .map(source => [source?.url ?? source, source])).values()];
  }
  if (rulingList) {
    applyRulingList({ parties, lookup }, rulingList);
    linkAlliances({ parties, lookup });
  }
  for (const [id, profile] of Object.entries(profiles)) {
    const party = parties.get(id);
    if (party) applyProfile(party, profile);
  }
  const reverseAliases = new Map();
  for (const [alias, target] of aliases) {
    if (!reverseAliases.has(target)) reverseAliases.set(target, []);
    reverseAliases.get(target).push(alias);
  }
  for (const [id, party] of parties) {
    const aliasLogo = (reverseAliases.get(id) ?? []).filter(alias => !mergedRecords.has(alias)).map(alias => logos[alias]).find(Boolean);
    const ownLogo = logos[id] ?? logos[party.qid] ?? aliasLogo;
    const logo = party.sharedLogoId ? logos[party.sharedLogoId] ?? ownLogo : ownLogo;
    parties.set(id, { ...party, ...logo, ...(overrides[id] ?? {}) });
  }
  for (const [id, patch] of entries(overrides)) {
    const canonical = aliases.get(id);
    if (canonical && !mergedRecords.has(id)) parties.set(canonical, { ...parties.get(canonical), ...patch, id: canonical });
  }
  for (const [id, party] of parties) {
    const shared = party.transnationalName && overrides[party.transnationalId];
    if (shared) parties.set(id, { ...party, ...shared });
  }
  for (const [id, party] of entries(custom)) {
    if (validPartyId(id) && party?.nativeName && !parties.has(id)) parties.set(id, { ...party, id, custom: true });
  }
  // Expand old custom and overridden party scopes as well as saved map picks.
  for (const [id, party] of parties) {
    if (party.regions?.some(code => code === 'IT-32' || regionSplits[code])) parties.set(id, { ...party,
      regions: [...new Set(party.regions.flatMap(code => code === 'IT-32' ? ['IT-BZ', 'IT-TN'] : regionSplits[code] ?? [code]))] });
  }
  function lookup(id) { return parties.get(aliases.get(id) ?? id); }
  // Resolve the reverse links after aliases and local name edits. Keep the
  // ballot's scope, results and selection separate from each member's.
  for (const list of parties.values()) {
    if (!list.coalition?.jointList) continue;
    const { members, year, url } = list.coalition;
    const { id, nativeName, englishName, abbreviation } = list;
    for (const memberId of members) {
      const member = lookup(memberId);
      if (!member) continue;
      (member.jointLists ??= []).push({ id, nativeName, englishName, abbreviation, year, url });
    }
  }
  return { parties, lookup, aliases };
}

export function freshWorkspace() {
  const map = newMap();
  return { maps: [map], activeId: map.id, favorites: [], overrides: {}, custom: {}, theme: 'dark' };
}

export async function openWorkspace() {
  const db = await new Promise((resolve, reject) => {
    const request = indexedDB.open('partymapper', 1);
    request.onupgradeneeded = () => request.result.createObjectStore('local');
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
  const state = await new Promise((resolve, reject) => {
    const request = db.transaction('local').objectStore('local').get('workspace');
    request.onsuccess = () => resolve(request.result ?? freshWorkspace());
    request.onerror = () => reject(request.error);
  });
  return { state, save(value) {
    return new Promise((resolve, reject) => {
      const transaction = db.transaction('local', 'readwrite');
      transaction.objectStore('local').put(value, 'workspace');
      transaction.oncomplete = resolve;
      transaction.onabort = () => reject(transaction.error);
    });
  } };
}
