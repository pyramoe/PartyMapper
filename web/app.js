import { coversHalfOfBallots } from './autofill.js';
import { enrichFromPpdb, ppdbCandidate } from './ppdb.js';
import {
  affiliationOptions, coalitionPartners, foundedIn, isInParliament, mostMembers, onSide, outermostInParliament, partySeats,
  pickMainGovernment, pickRankedForTerritory, smallestInParliament, withRole,
} from './autofill.js';
import { colourCategories, colourCategory, foundedYear, foundingPeriods, positionKey, partyEpGroups, partyFill } from './party-colors.js';
import { compareMaps } from './compare.js';
import { isAssembly, roleIn } from './assemblies.js';
import { nameScore, partyIndex, searchIndex } from './party-search.js';
import { BACKUP_KIND, createBackup, restoreBackup } from './backup.js';
import { preferredLogo, presentCatalogLogo } from './logo-style.js';
import { defaults, displayColor, newMap, normalizeMap, migrateRegionSelections, subdivided, scopedSplit, inheritedParty, effectiveParty, regionalOverride, assignNationalParty, assignRegionalParty, removeRegionalOverride, isSeparateTerritory, countriesInView, colourModeAvailable, mergeCatalog, openWorkspace } from './state.js';
import { createMap, loadGeography, localLogo, visibleTerritories } from './map.js';
import { createPartyPanel, latestResult, normalizeSearch, partyCanBeAutofilled, partyCanBeSelected, partyIsAvailable, sanitizeLogo } from './parties.js';
import { exportMap, buildMapExport, exportJson, importJson, exportSelectedParties, exportTerritories } from './export.js';
import { flagIcon } from './flags.js';
import { coalitionCatalog } from './coalitions.js';
import { linkOrganizations, linkAlliances, applyRepresentation, createAffiliations } from './affiliations.js';
import { createParliament } from './parliament.js';
import { applyIdeologies, ideologiesOf } from './ideologies.js';
import { applyInternationals, internationalDirectory } from './internationals.js';
import { createGames } from './games.js';
import { createMapGame } from './map-game.js';
import { timelineAt } from './game-rules.js';
import { retiredEuropartyAffiliation, transnationalRecords } from './transnational.js';

import { openDatabase } from './database.js';
import { partyTable, records } from './database-model.js';

const $ = id => document.getElementById(id);
const selectionsHistory = new Map();
const territories = new Map();
const ppdb = new Map();
let rulingList;
let europeanProfiles;
let internationals = [], internationalHistory, internationalReview;
let ideologyEvidence = {};
const sortNames = new Intl.Collator('en', { sensitivity: 'base' });
let geography, store, state, map, partyPanel, catalog, imported, curated, review, logos;
let activeTerritory = null;
let databaseMode = false;
let ppdbProfiles;

function databaseParties() {
  const parties = [...new Set(catalog.parties.values())];
  return parties.concat(review.filter(party => !activeParty(party.id))
    .map(party => enrichFromPpdb({ ...party, ...(logos[party.id] ?? {}) }, ppdb.get(party.id))));
}

function browseDatabase() {
  toggleFinder(false);
  const parties = databaseParties();
  let directory;
  const internationalData = () => directory ??= internationalDirectory(catalog.parties.values(), internationals, internationalHistory, internationalReview);
  const collections = {
    'Election results': () => parties.flatMap(p => (p.results ?? []).map(r => ({ party: p.id, country: p.country, ...r }))),
    'Representation': () => parties.flatMap(p => (p.parliamentaryRepresentation ?? []).map(r => ({ party: p.id, country: p.country, ...r }))),
    'Party sources': () => parties.flatMap(p => (p.sources ?? []).map(r => ({ party: p.id, country: p.country, ...(typeof r === 'string' ? { url: r } : r) }))),
    Parliaments: seatData.chambers, Legislators: seatData.legislators.people, Rosters: seatData.legislators.rosters,
    Organizations: seatData.organizations,
    'Ideology evidence': ideologyEvidence,
    'European profiles': europeanProfiles,
    'Ruling list': () => Object.entries(rulingList?.profiles ?? {}).map(([party, profile]) =>
      ({ party, ...profile, listSource: rulingList.source, listCheckedAt: rulingList.checkedAt })),
    'Logo records': logos, 'Review queue': review, 'Imported parties': imported, 'Curated parties': curated,
    'Country geography': geography.countries,
    'Map context': () => Object.entries(geography).filter(([key]) => key !== 'countries').map(([key, value]) => ({ key, value })),
    'Saved maps': state.maps, 'Local parties': state.custom,
    'Local edits': state.overrides, Workspace: () => Object.entries(state).map(([key, value]) => ({ key, value })),
  };
  openDatabase({
    Parties: () => partyTable(parties, { territories, chambers: seatData.chambers, favorites: new Set(state.favorites),
      canonical: id => catalog.aliases.get(id) ?? id }),
    PPDB: () => records(ppdbProfiles),
    Internationals: () => ({
      ...records(internationalData().organizations, { artwork: true }),
      defaults: ['$logo', 'name', 'abbreviation', 'status', 'category', 'linkedParties', 'labelsOnly', 'founded'],
    }),
    'International affiliations': () => ({
      ...records(internationalData().links.map(link => {
        const party = catalog.parties.get(link.party);
        const { abbreviation, founded, website, headquarters, position, ideologies, status, logoSource, profileSource } = party;
        return { ...link, internationalAbbreviation: link.abbreviation, abbreviation, founded, website, headquarters, position, ideologies,
          status, logo: preferredLogo(party), logoSource, profileSource };
      }), { artwork: true }),
      defaults: ['$logo', 'international', 'partyName', 'country', 'role', 'period', 'evidence', 'party'],
    }),
    'Other international affiliates': () => ({
      ...records(internationalData().affiliates, { artwork: true }),
      defaults: ['$logo', 'international', 'name', 'country', 'role', 'period', 'website', 'url'],
    }),
    'International roster audit': () => ({
      ...records(internationalData().register),
      defaults: ['international', 'name', 'country', 'role', 'period', 'destination', 'reference'],
    }),
    ...Object.fromEntries(Object.entries(collections).map(([name, data]) =>
      [name, () => records(typeof data === 'function' ? data() : data)])),
  }, party => {
    databaseMode = true;
    render();
    if (party) partyPanel.reveal(party);
  });
}
let pendingSave = null;
let lastDeleted = null;
let searchCache = null;
let spotlight = null; // { key, label, test(unit, party) }: dims the rest of the map on screen
let paint = null; // { label, apply(id) }: an auto-fill rule applied by clicking
let mapsToCompare = null;
let games = null, mapGame = null;
let timeline = null; // { first, last, year, timer }: replays the map by founding year, as a spotlight
let affiliations = null, parliament = null, seatData = null;
// This display preference belongs to the browser, independently of saved maps.
const hierarchyKey = 'partymapper.showHierarchy';
const hierarchy = {
  enabled: true,
  set(enabled) {
    this.enabled = enabled;
    try { localStorage.setItem(hierarchyKey, String(enabled)); } catch { /* Keep the choice for this session. */ }
    partyPanel.refreshHierarchy();
  },
};
try { hierarchy.enabled = localStorage.getItem(hierarchyKey) !== 'false'; } catch { /* Use the default. */ }

const config = () => state.maps.find(item => item.id === state.activeId);
const countryFor = item => territories.get(item.country);
const activeParty = id => catalog.lookup(id);
// The catalog lists a party under each of its IDs; this gives every record once.
const catalogParties = () => [...new Set(catalog.parties.values())].filter(party => !party.mergedInto);
// The places on a map that can hold a pick, without insets and repeated markers.
const mapUnits = current => visibleTerritories(geography, current).filter(unit => !unit.hideMarker);
const isRegion = item => Boolean(item && item.id !== item.country && !isSeparateTerritory(item));
const selectableRegions = country => (country?.regions ?? []).filter(region => !region.selectionId || region.selectionId === region.id || isSeparateTerritory(region));
const overlappingAssemblies = country => country?.assemblies ?? [];
const regularRegions = country => selectableRegions(country).filter(region => !isSeparateTerritory(region));

function explicitPartyId(current, item) {
  if (isSeparateTerritory(item)) return current.selections[item.id];
  if (isRegion(item)) return regionalOverride(current, item.id, item.country);
  return effectiveParty(current, item.id, item.country);
}

function assignParty(territory, party) {
  if (!territory || !party || !partyIsAvailable(party, territory)) return;
  updateMap(item => {
    if (isSeparateTerritory(territory)) {
      item.selections[territory.id] = party.id;
      if (isAssembly(territory)) item.settings.assemblies = true;
    } else if (isRegion(territory)) {
      assignRegionalParty(item, territory.country, [territory.id], party.id);
    } else if (party.regions?.length) {
      const covered = regularRegions(territory).filter(region => partyIsAvailable(party, { ...region, country: territory.id }));
      assignRegionalParty(item, territory.id, covered.map(region => region.id), party.id, true);
    } else {
      assignNationalParty(item, territory.id, party.id);
    }
  });
}

function clearParty(territory) {
  if (!territory || !explicitPartyId(config(), territory)) return;
  updateMap(item => {
    if (isRegion(territory)) {
      removeRegionalOverride(item, territory.id, territory.country);
    } else {
      delete item.selections[territory.id];
    }
  });
  showToast(isRegion(territory) ? `Removed the override for ${territory.name}` : `Cleared ${territory.name}`);
}

const buildVersion = document.querySelector('meta[name="app-build"]')?.content || '';
const versionedUrl = path => (buildVersion ? `${path}${path.includes('?') ? '&' : '?'}v=${encodeURIComponent(buildVersion)}` : path);

async function localData(path, fallback) {
  const response = await fetch(versionedUrl(path), { cache: 'no-cache' });
  if (response.status === 404 && fallback !== undefined) return fallback;
  if (!response.ok) throw new Error('Could not load ' + path + ' (' + response.status + ').');
  return response.json();
}

function buildAffiliations() {
  affiliations = createAffiliations({ ...seatData, parties: catalog.parties.values(), lookup: id => activeParty(id) });
  parliament = createParliament($('parliament-dialog'), {
    data: affiliations, showParty, hierarchy,
    countryName: id => id === 'EU' ? 'European Union' : territories.get(id)?.name,
    download(content, filename, type) {
      const link = Object.assign(document.createElement('a'), { href: URL.createObjectURL(new Blob([content], { type })), download: filename });
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    },
  });
}

function rebuildCatalog() {
  const resolvedReview = review.filter(party => party.mergedInto || Object.hasOwn(state.overrides, party.id));
  const custom = Object.fromEntries(Object.entries(state.custom ?? {}).filter(([id]) => !retiredEuropartyAffiliation(id)));
  const merged = mergeCatalog([...imported, ...resolvedReview], curated, state.overrides, custom, logos, rulingList, europeanProfiles);
  for (const [id, row] of ppdb) {
    const party = merged.parties.get(id);
    if (party) merged.parties.set(id, enrichFromPpdb(party, row, state.overrides[id]));
  }
  applyInternationals(merged.parties, internationals, ideologyEvidence, { ...state.overrides, ...custom }, internationalReview?.partyProfiles);
  applyIdeologies(merged.parties, { ...state.overrides, ...custom });
  applyRepresentation(merged.parties, id => merged.parties.get(merged.aliases.get(id) ?? id), seatData.chambers, { ...state.overrides, ...custom });
  linkOrganizations(merged.parties, id => merged.parties.get(merged.aliases.get(id) ?? id), seatData.organizations, seatData.chambers, { ...state.overrides, ...custom });
  linkAlliances(merged.parties, id => merged.parties.get(merged.aliases.get(id) ?? id), seatData.organizations, { ...state.overrides, ...custom });
  for (const [alias, id] of merged.aliases) merged.parties.set(alias, merged.parties.get(id));
  state.favorites = [...new Set(state.favorites.map(id => merged.aliases.get(id) ?? id))];
  catalog = merged;
  searchCache = null;
  games?.reset();
  buildAffiliations();
}

function regionCountries(current) {
  const regionView = current?.settings?.region ?? 'world';
  const base = countriesInView(geography.countries, regionView);
  if (regionView === 'north-america') {
    const gl = geography.countries.find(c => c.id === 'DK')?.regions?.find(r => r.id === 'DK-GL');
    if (gl) return [...base, { ...gl, regions: [] }].sort((a, b) => sortNames.compare(a.name, b.name));
  }
  return base;
}

function refreshTerritories() {
  const query = normalizeSearch($('territory-search').value);
  const unpickedOnly = $('unpicked-only')?.getAttribute('aria-pressed') === 'true';
  const current = config();
  const list = $('territory-list');
  const fragment = document.createDocumentFragment();
  for (const country of regionCountries(current)) {
    const separateRegions = selectableRegions(country).filter(isSeparateTerritory);
    const regularSelectable = regularRegions(country);
    const mapChildren = subdivided(current, country.id)
      ? regularSelectable
      : (current.nationalScopes?.[country.id] ?? [])
        .map(id => regularSelectable.find(region => region.id === id))
        .filter(Boolean);
    const childParties = mapChildren.map(r => activeParty(effectiveParty(current, r.id, country.id))).filter(Boolean);
    const countryFullyPicked = Boolean(
      activeParty(effectiveParty(current, country.id, country.id))
      || (regularSelectable.length > 0 && regularSelectable.every(r => activeParty(effectiveParty(current, r.id, country.id))))
    );
    const matchesName = item => !query || normalizeSearch(item.name + ' ' + item.id).includes(query);
    const assigned = item => isSeparateTerritory(item) ? current.selections[item.id] : effectiveParty(current, item.id, country.id);
    const eligible = item => !unpickedOnly || !activeParty(assigned(item));
    const countryMatches = matchesName(country) && (!unpickedOnly || !countryFullyPicked);
    const children = regularSelectable.filter(child => eligible(child) && (
      mapChildren.includes(child) ? matchesName(child) || matchesName(country) : query && matchesName(child)
    ));
    const addRow = (item, isRegion, match = true) => {
      const row = document.createElement('button');
      row.type = 'button';
      row.className = 'territory-row' + (isRegion ? ' region' : '');
      row.dataset.territory = item.id;
      if (match) row.dataset.match = [item.id, item.name].some(value => normalizeSearch(value) === query) ? 'exact' : 'partial';
      if (item.id === activeTerritory && !databaseMode) row.setAttribute('aria-current', 'true');
      const swatch = document.createElement('span');
      swatch.className = 'swatch';
      const party = activeParty(assigned(item));
      const regionalSummary = !isRegion && !party && childParties.length ? childParties : null;
      if (regionalSummary) {
        const counts = new Map();
        for (const p of regionalSummary) counts.set(p.id, { party: p, n: (counts.get(p.id)?.n ?? 0) + 1 });
        const ranked = [...counts.values()].sort((a, b) => b.n - a.n);
        const c1 = partyFill(ranked[0].party, current.settings);
        const c2 = ranked[1] ? partyFill(ranked[1].party, current.settings) : null;
        if (c2) swatch.style.background = `linear-gradient(135deg, ${c1} 50%, ${c2} 50%)`;
        else swatch.style.backgroundColor = c1;
        const name = document.createElement('span');
        name.textContent = item.name;
        const abbreviation = document.createElement('small');
        const primary = ranked[0].party.abbreviation || '✓';
        abbreviation.textContent = ranked.length > 1 ? `${primary} +${ranked.length - 1}` : primary;
        row.append(swatch, name, abbreviation);
      } else {
        swatch.style.backgroundColor = current.styles[item.id]?.color || (party ? partyFill(party, current.settings) : current.settings.neutral);
        const name = document.createElement('span');
        name.textContent = item.name;
        row.append(swatch, name);
        if (party) {
          const abbreviation = document.createElement('small');
          abbreviation.textContent = party.abbreviation || '✓';
          row.append(abbreviation);
        }
      }
      if (!isRegion) {
        const flag = flagIcon(item.id, 0, 0, 21, 14);
        if (flag) row.prepend(flag);
        if (!party && !regionalSummary && !current.styles[item.id]?.color) {
          const code = document.createElement('small');
          code.textContent = item.id;
          swatch.replaceWith(code);
        }
      }
      fragment.append(row);
    };
    if (countryMatches || children.length) {
      addRow(country, false, countryMatches);
      if (query || activeTerritory === country.id || (territories.get(activeTerritory)?.country === country.id && !isSeparateTerritory(activeTerritory))) {
        for (const child of children) addRow(child, true);
      }
    }
    for (const separate of separateRegions) {
      if (matchesName(separate) && eligible(separate)) addRow(separate, false);
    }
    for (const assembly of overlappingAssemblies(country)) {
      // Parliaments that share land are listed once picked, or while their country is open.
      const listed = query || current.settings.assemblies && (!assembly.overlaps || current.selections[assembly.id] || territories.get(activeTerritory)?.country === country.id);
      if (listed && matchesName(assembly) && eligible(assembly)) addRow(assembly, true);
    }
  }
  const count = fragment.querySelectorAll('[data-match]').length;
  $('territory-count').textContent = query || unpickedOnly ? count + (count === 1 ? ' result' : ' results') : count;
  if (!count) {
    const note = document.createElement('p');
    note.className = 'empty-note';
    note.textContent = query ? 'No matching territories in this view.' : 'All territories in this view have picks.';
    const clear = document.createElement('button');
    clear.className = 'button';
    clear.textContent = 'Clear filters';
    clear.onclick = () => {
      $('territory-search').value = '';
      $('unpicked-only').setAttribute('aria-pressed', 'false');
      refreshTerritories();
      $('territory-search').focus();
    };
    fragment.append(note, clear);
  }
  const scroll = list.scrollTop;
  const focused = document.activeElement?.dataset.territory;
  list.replaceChildren(fragment);
  if (focused) list.querySelector('[data-territory="' + CSS.escape(focused) + '"]')?.focus({ preventScroll: true });
  list.scrollTop = scroll;
}

function history() {
  if (!selectionsHistory.has(state.activeId)) selectionsHistory.set(state.activeId, { undo: [], redo: [] });
  return selectionsHistory.get(state.activeId);
}

function warnUnsaved(event) {
  event.preventDefault();
  event.returnValue = true;
}

async function persist() {
  const attempt = {};
  pendingSave = attempt;
  window.addEventListener('beforeunload', warnUnsaved);
  $('retry-save').hidden = true;
  $('save-status').removeAttribute('title');
  $('save-status').textContent = 'Saving…';
  try {
    // A render can recenter the map while IndexedDB is still writing. Save
    // that view only after success, unless a newer edit took over the save.
    do {
      attempt.layoutChanged = false;
      await store.save(state);
      if (attempt !== pendingSave) return;
    } while (attempt.layoutChanged);
    window.removeEventListener('beforeunload', warnUnsaved);
    $('save-status').textContent = 'Saved locally';
  } catch (error) {
    if (attempt !== pendingSave) return;
    $('retry-save').hidden = false;
    $('save-status').textContent = 'Save failed. Retry or save map JSON from Export map.';
    $('save-status').title = error?.message || 'Local storage unavailable';
  }
  pendingSave = null;
}

function updateMap(change, redrawPanel = true) {
  mapGame.stop();
  const current = config();
  const previous = structuredClone(current);
  change(current);
  if (JSON.stringify(previous) === JSON.stringify(current)) return;
  const journal = history();
  journal.undo.push(previous);
  journal.redo.length = 0;
  if (journal.undo.length > 100) journal.undo.shift();
  persist();
  render(redrawPanel);
}

function traverseHistory(direction) {
  mapGame.stop();
  const journal = history();
  const snapshot = journal[direction].pop();
  if (!snapshot) return;
  journal[direction === 'undo' ? 'redo' : 'undo'].push(config());
  state.maps[state.maps.indexOf(config())] = snapshot;
  persist();
  render();
}

const compactScreen = matchMedia('(max-width: 860px), (max-width: 1100px) and (max-height: 500px)');
function toggleFinder(open) {
  const button = $('find-on-map');
  button.setAttribute('aria-expanded', String(open));
  button.textContent = open ? 'Back to parties' : 'Find a territory';
  document.querySelector('.workspace').classList.toggle('finding', open);
  if (open) setExpanded(false);
  if (open && compactScreen.matches) $('navigator').scrollTop = 0;
}

function openTerritory(id) {
  if (!territories.has(id)) return;
  mapGame.stop();
  setExpanded(false);
  activeTerritory = id;
  databaseMode = false;
  toggleFinder(false);
  render();
  if (compactScreen.matches) document.querySelector('.inspector').scrollTop = 0;
}

// Small screens show the world too small to spot a country picked from a list.
function openListed(id) {
  openTerritory(id);
  if (compactScreen.matches && !territories.get(id)?.inset) map.focusTerritory(id);
}

function renderScopeNavigation(item, parent, current) {
  const areas = [...selectableRegions(parent), ...overlappingAssemblies(parent)];
  const show = !databaseMode && item && areas.length > 0 &&
    (!isSeparateTerritory(item) || regionCountries(current).some(country => country.id === parent.id));
  $('selection-scope').hidden = !show;
  $('selection-scope-hint').hidden = true;
  if (!show) return;
  const national = $('parent-country');
  national.setAttribute('aria-pressed', String(item.id === parent.id));
  national.setAttribute('aria-label', `National selection for ${parent.name}`);
  const picker = $('region-picker');
  picker.replaceChildren(new Option(regularRegions(parent).length ? `Choose a region (${areas.length})` : `Choose another ballot (${areas.length})`, ''));
  picker.options[0].disabled = true;
  for (const [label, matches] of [['Regions', region => !isSeparateTerritory(region)],
    ['Separate ballots', region => isSeparateTerritory(region) && !isAssembly(region)], ['Overlapping parliaments', isAssembly]]) {
    const group = document.createElement('optgroup');
    group.label = label;
    for (const region of areas.filter(matches).sort((a, b) => sortNames.compare(a.name, b.name))) {
      const unit = territories.get(region.id);
      const separate = isSeparateTerritory(region);
      const own = activeParty(explicitPartyId(current, unit));
      const effective = separate ? own : activeParty(effectiveParty(current, region.id, parent.id));
      const party = own ?? effective;
      const visible = isAssembly(region) ? current.settings.assemblies : separate || subdivided(current, parent.id) || current.nationalScopes?.[parent.id]?.includes(region.id);
      const status = party ? (party.abbreviation || party.nativeName) + (own ? (visible ? '' : ' · saved') : ' · inherited') : 'Unpicked';
      group.append(new Option(`${region.name} — ${status}`, region.id));
    }
    if (group.children.length) picker.append(group);
  }
  picker.value = item.id === parent.id ? '' : item.id;
  const hint = $('selection-scope-hint');
  const hiddenOverride = isRegion(item) && !subdivided(current, parent.id) && !current.nationalScopes?.[parent.id]?.includes(item.id);
  const help = item.id === parent.id && regularRegions(parent).length
    ? 'National picks fill unpicked regions. Search by region name or code to find regional parties.'
    : hiddenOverride ? 'Pick a party to show this region individually on the map.'
      : isAssembly(item) ? `${item.note} ${current.settings.assemblies ? 'The national pick stays in place beneath it.' : 'Pick a party to show this parliament on the map.'}`
      : isSeparateTerritory(item) ? 'This territory has its own party selection.' : '';
  hint.textContent = help;
  hint.hidden = !help;
}

function renderPanel() {
  const item = territories.get(activeTerritory);
  const current = config();
  const parent = item && countryFor(item);
  const isSeparate = isSeparateTerritory(item);
  const regional = isRegion(item);
  const hasRegularRegions = regularRegions(parent).length > 0;
  const scopedList = current.nationalScopes?.[item?.country] ?? [];
  const expanded = item && subdivided(current, item.country);
  const visibleRegion = regional && (expanded || scopedList.includes(item.id));
  $('territory-name').textContent = databaseMode ? 'Party database' : item?.name || 'Choose a territory';
  $('territory-kind').textContent = databaseMode ? 'Catalog' : isAssembly(item) ? 'Overlapping parliament' : isSeparate ? 'Separate ballot' : regional ? 'Regional selection' : item ? 'National selection' : 'Selection';
  renderScopeNavigation(item, parent, current);
  $('country-mode-label').hidden = databaseMode || isSeparate || !hasRegularRegions;
  $('country-mode').checked = Boolean(parent && subdivided(current, parent.id));
  $('territory-style').hidden = databaseMode || !item;
  if ($('random-party')) $('random-party').hidden = databaseMode || !item;
  const starting = !databaseMode && !item;
  $('start-guide').hidden = !starting;
  $('party-panel').hidden = starting;
  const seatsHere = !databaseMode && item && parliament.card(item.country, regional || isSeparate ? item.id : undefined);
  $('parliament-card').hidden = !seatsHere;
  $('parliament-card').replaceChildren(...(seatsHere ? [seatsHere] : []));
  const unique = databaseMode ? databaseParties() : [...new Set(catalog.parties.values())].filter(party => !party.mergedInto);
  if (!databaseMode && !item) {
    partyPanel.render({ territory: null, database: false, parties: [], favorites: [] });
    return;
  }
  const relatedParty = unique.find(party => party.country === 'SE' && party.nativeName?.toLowerCase() === 'kommunistiska partiet');
  const panelTerritory = databaseMode ? null : item;
  const regionNames = Object.fromEntries(geography.countries.flatMap(country => [...(country.regions ?? []), ...overlappingAssemblies(country)].map(region => [region.id, region.name])));
  const explicitSelected = item && explicitPartyId(current, item);
  const regionalPicks = item && item.id === item.country
    ? (expanded ? regularRegions(item).map(region => region.id) : scopedList).flatMap(regionId => {
      const party = activeParty(regionalOverride(current, regionId, item.id));
      return party ? [{ regionId, regionName: regionNames[regionId] ?? regionId, party }] : [];
    }) : [];
  partyPanel.render({
    territory: panelTerritory, database: databaseMode, parties: unique,
    favorites: state.favorites, selectedId: activeParty(explicitSelected)?.id,
    inheritedId: regional ? activeParty(inheritedParty(current, item.id, item.country))?.id : undefined,
    relatedTo: relatedParty?.id, regionNames, regionalPicks, regional, separateBallot: isSeparate,
    savedOverride: regional && !visibleRegion && Boolean(explicitSelected),
  });
}

function nextUnpicked(current) {
  const units = mapUnits(current);
  const after = units.findIndex(unit => unit.selectionId === activeTerritory) + 1;
  const available = catalogParties().filter(party => party.status === 'active');
  return [...units.slice(after), ...units.slice(0, after)].find(unit =>
    !unit.partyId && available.some(party => partyIsAvailable(party, territories.get(unit.selectionId))))?.selectionId;
}

let toastTimer = null;
function showToast(message) {
  const el = $('toast');
  if (!el) return;
  el.textContent = message;
  el.hidden = false;
  el.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.classList.remove('visible');
    toastTimer = setTimeout(() => { el.hidden = true; }, 220);
  }, 2400);
}

function mapTally() {
  const visible = mapUnits(config());
  const picked = visible.flatMap(unit => {
    const party = activeParty(unit.partyId);
    return party ? [{ unit, party }] : [];
  });
  const count = values => {
    const totals = new Map();
    for (const { party } of picked) for (const value of new Set(values(party))) totals.set(value, (totals.get(value) ?? 0) + 1);
    return totals;
  };
  // A party in two EP groups counts in both.
  const keys = mode => party => mode === 'ep' && partyEpGroups(party).length
    ? partyEpGroups(party) : [colourCategory(party, mode).key];
  return {
    visible, picked, unique: new Set(picked.map(({ party }) => party.id)).size,
    percent: visible.length ? Math.round(picked.length / visible.length * 100) : 0,
    ideologies: count(ideologiesOf),
    affiliations: count(affiliationsOf),
    categories(mode) {
      const totals = count(keys(mode));
      return colourCategories(mode).filter(({ key }) => totals.has(key)).map(item => ({
        ...item, count: totals.get(item.key),
        spotlight: { key: mode + ':' + item.key, label: item.label, test: (unit, party) => Boolean(party) && keys(mode)(party).includes(item.key) },
      }));
    },
  };
}

const affiliationsOf = party => [...(party.europeanAffiliations ?? []), ...(party.internationalAffiliations ?? [])];
const affiliationSpotlight = label => ({
  key: 'affiliation:' + label, label: label.split(' / ')[0],
  test: (unit, party) => Boolean(party) && affiliationsOf(party).includes(label),
});
const node = (tag, className, text) => Object.assign(document.createElement(tag), { className, ...(text != null && { textContent: text }) });

function setSpotlight(next) {
  spotlight = next && next.key === spotlight?.key ? null : next;
  render(false);
}

function renderStats() {
  const body = $('stats-body');
  const tally = mapTally();
  const { visible, picked } = tally;
  body.replaceChildren();
  const kpi = node('div', 'stats-kpis');
  const roles = tally.categories('role');
  const governing = roles.filter(({ key }) => ['main-government', 'government'].includes(key)).reduce((sum, item) => sum + item.count, 0);
  for (const [value, label] of [
    [`${picked.length} / ${visible.length}`, `Territories (${tally.percent}%)`],
    [String(tally.unique), 'Unique parties'],
    [String(governing), 'Shown under a governing party'],
  ]) {
    const card = node('div', 'stats-kpi');
    card.append(node('strong', '', value), node('span', '', label));
    kpi.append(card);
  }
  body.append(kpi);
  if (!picked.length) {
    body.append(node('p', 'empty-note', 'Pick parties on the map to see a breakdown by political spectrum, government role, ideology and affiliation.'));
    return;
  }
  body.append(node('p', 'stats-hint', 'Click an entry to highlight it on the map.'));
  const highlight = (button, target) => {
    button.type = 'button';
    button.setAttribute('aria-pressed', String(spotlight?.key === target.key));
    button.onclick = () => { $('stats-dialog').close(); setSpotlight(target); };
  };
  const section = title => {
    const element = node('section', 'stats-section');
    element.append(node('h3', '', title));
    body.append(element);
    return element;
  };
  const addBars = (title, items) => {
    const bar = node('div', 'stats-stacked-bar');
    const legend = node('div', 'stats-legend');
    const total = items.reduce((sum, item) => sum + item.count, 0);
    for (const { label, count, color, spotlight: target } of items) {
      const segment = node('span');
      segment.style.width = (count / total * 100).toFixed(2) + '%';
      segment.style.backgroundColor = color;
      segment.title = `${label}: ${count}`;
      bar.append(segment);
      const button = node('button', 'stats-legend-item');
      const dot = node('i');
      dot.style.backgroundColor = color;
      button.append(dot, `${label} `, node('b', '', String(count)));
      highlight(button, target);
      legend.append(button);
    }
    const element = section(title);
    element.append(bar, legend);
    return element;
  };
  addBars('Political spectrum', tally.categories('spectrum'));

  const scale = { 'far-left': -3, left: -2, 'centre-left': -1, centre: 0, 'centre-right': 1, right: 2, 'far-right': 3 };
  const scores = picked.map(({ party }) => scale[positionKey(party.position)]).filter(score => score !== undefined);
  if (scores.length >= 2) {
    const average = scores.reduce((a, b) => a + b, 0) / scores.length;
    const nearest = Object.keys(scale).find(key => scale[key] === Math.round(average));
    const meter = node('div', 'tilt-meter');
    const track = node('div', 'tilt-track');
    const needle = node('span', 'tilt-needle');
    needle.style.left = Math.max(2, Math.min(98, (average + 3) / 6 * 100)).toFixed(1) + '%';
    track.append(needle);
    const caption = node('div', 'tilt-caption');
    caption.append(node('strong', '', colourCategories('spectrum').find(({ key }) => key === nearest).label),
      node('span', '', `${average > 0 ? '+' : ''}${average.toFixed(2)} from −3 (far-left) to +3 (far-right) · ${scores.length} rated`));
    meter.append(track, caption);
    section('Average position').append(meter);
  }

  addBars('Government and opposition', roles);
  const groups = tally.categories('ep');
  if (groups.some(({ key }) => key !== 'Unaffiliated')) addBars('European Parliament groups', groups);
  addBars('Party founded', tally.categories('era')).append(timelineButton('Play timeline'));

  const addChips = (title, totals, target) => {
    const top = [...totals].sort((a, b) => b[1] - a[1] || sortNames.compare(a[0], b[0])).slice(0, 10);
    if (!top.length) return;
    const chips = node('div', 'stats-chips');
    for (const [label, count] of top) {
      const chip = node('button', 'stats-chip', `${label} · ${count}`);
      highlight(chip, target(label));
      chips.append(chip);
    }
    section(title).append(chips);
  };
  addChips('Top ideologies', tally.ideologies, label => ({
    key: 'ideology:' + label, label, test: (unit, party) => ideologiesOf(party).includes(label),
  }));
  addChips('Top affiliations', tally.affiliations, affiliationSpotlight);
}

function buildStatsSummaryText() {
  const tally = mapTally();
  const lines = [`${config().name} — PartyMapper (${tally.picked.length}/${tally.visible.length} territories, ${tally.percent}%)`];
  for (const [title, mode] of [['Political spectrum', 'spectrum'], ['Government and opposition', 'role'], ['European Parliament groups', 'ep'], ['Party founded', 'era']]) {
    const items = tally.categories(mode);
    if (!items.length || (mode === 'ep' && items.every(({ key }) => key === 'Unaffiliated'))) continue;
    lines.push('', title + ':', ...items.map(({ label, count }) => `- ${label}: ${count}`));
  }
  return lines.join('\n');
}

const REGIONAL_EP_FALLBACK = {
  'DE-BY': 'de-csu',
};

function partyVoteShare(party) {
  const results = Array.isArray(party?.results) ? party.results : [];
  const votes = results.filter(r => r?.voteShare != null && Number.isFinite(Number(r.voteShare)));
  return Number(latestResult({ country: party.country, results: votes })?.voteShare ?? 0);
}

function partyAnySeats(party) {
  const reps = Array.isArray(party?.parliamentaryRepresentation) ? party.parliamentaryRepresentation : [];
  const valid = reps.filter(r => Number.isFinite(r?.seats) && r.seats > 0);
  return valid.length ? Math.max(...valid.map(r => r.seats)) : 0;
}

function comparePartySize(a, b) {
  return partySeats(b) - partySeats(a)
    || partyEpSeats(b) - partyEpSeats(a)
    || partyVoteShare(b) - partyVoteShare(a)
    || (partyEpGroups(b).length ? 1 : 0) - (partyEpGroups(a).length ? 1 : 0);
}

function hasAffiliation(party, label) {
  return (party.europeanAffiliations ?? []).includes(label) || (party.internationalAffiliations ?? []).includes(label);
}

function migrateEuropartySelections(item) {
  let active;
  for (const [id, partyId] of Object.entries(item.selections)) {
    const affiliation = retiredEuropartyAffiliation(partyId);
    if (!affiliation) continue;
    active ??= catalogParties().filter(party =>
      party.status === 'active' && partyCanBeSelected(party)).sort(comparePartySize);
    // Prefer the member parties themselves to an alliance that shares their label.
    const tagged = active.filter(party => hasAffiliation(party, affiliation));
    const parties = tagged.filter(party => !party.coalition);
    const members = parties.length ? parties : tagged;
    const territory = territories.get(id);
    const national = id === territory?.country;
    const replacement = territory && members.find(party =>
      (!national || !party.regions?.length) && partyIsAvailable(party, territory));
    if (replacement) {
      item.selections[id] = replacement.id;
    } else if (isRegion(territory)) {
      removeRegionalOverride(item, id, territory.country);
    } else {
      const scope = item.nationalScopes?.[id];
      const restricted = scope?.length && !scopedSplit(item, id);
      delete item.selections[id];
      if (national) {
        for (const region of regularRegions(territory)) {
          if (item.selections[region.id] || (restricted && !scope.includes(region.id))) continue;
          const member = members.find(party => partyIsAvailable(party, territories.get(region.id)));
          if (member) assignRegionalParty(item, id, [region.id], member.id, true);
        }
      }
      if (scope && !item.nationalScopes[id].some(region => item.selections[region])) delete item.nationalScopes[id];
    }
  }
  return Boolean(active);
}

function pickEpForTerritory(list, territory) {
  const fallbackId = REGIONAL_EP_FALLBACK[territory?.id];
  if (fallbackId) {
    const hit = list.find(p => p.id === fallbackId);
    if (hit) return hit;
  }
  const ranked = list.filter(p => partyEpSeats(p) > 0).sort((a, b) => partyEpSeats(b) - partyEpSeats(a) || comparePartySize(a, b));
  return ranked[0] ?? null;
}

function partyEpSeats(party) {
  const reps = Array.isArray(party?.parliamentaryRepresentation) ? party.parliamentaryRepresentation : [];
  const ep = reps.find(r => /^european parliament$/i.test(String(r?.chamber || '').trim()) && Number.isFinite(r?.seats) && r.seats > 0);
  return ep ? ep.seats : 0;
}

function colorFamilyOf(hex) {
  if (!/^#[0-9a-f]{6}$/i.test(hex || '')) return null;
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  const l = (max + min) / 2;
  const d = max - min;
  const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
  if (l < 0.22 || (s < 0.14 && l < 0.45)) return 'dark';
  if (s < 0.14) return null;
  let h;
  if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) * 60;
  else if (max === g) h = ((b - r) / d + 2) * 60;
  else h = ((r - g) / d + 4) * 60;
  if (h < 15 || h >= 342) return 'red';
  if (h < 42) return 'orange';
  if (h < 68) return 'yellow';
  if (h < 175) return 'green';
  if (h < 258) return 'blue';
  return 'purple';
}

function populateAutofillAffiliations() {
  const select = $('autofill-affiliation');
  const ideoSelect = $('autofill-ideology');
  const parties = catalogParties().filter(partyCanBeSelected);
  const { options, organizations } = affiliationOptions(parties);
  const ideoCounts = new Map();
  for (const party of parties) {
    if (party.status !== 'active') continue;
    for (const ideo of ideologiesOf(party)) {
      ideoCounts.set(ideo, (ideoCounts.get(ideo) ?? 0) + 1);
    }
  }
  if (select) {
    const previous = select.value;
    select.replaceChildren(...options.map(({ value, name, count }) => new Option(`${name} (${count})`, value)));
    if (options.some(({ value }) => value === previous)) select.value = previous;
  }
  if (ideoSelect) {
    const ideologies = [...ideoCounts.entries()]
      .filter(([, n]) => n >= 4)
      .sort((a, b) => b[1] - a[1] || sortNames.compare(a[0], b[0]))
      .map(([name, n]) => new Option(`${name} (${n})`, name));
    ideoSelect.replaceChildren(...ideologies);
  }
  return organizations;
}

function existingPick(current, territory) {
  return explicitPartyId(current, territory) || effectiveParty(current, territory.id, territory.country);
}

function applyPick(item, territory, partyId) {
  const { id, country } = territory;
  if (isSeparateTerritory(territory)) item.selections[id] = partyId;
  else if (id === country) assignNationalParty(item, country, partyId);
  else assignRegionalParty(item, country, [id], partyId);
}

// With Paint on, choosing a rule keeps it ready for map clicks instead of filling the map.
function startPaint(label, apply) {
  if (!$('autofill-dialog').open || !$('autofill-paint').checked) return false;
  $('autofill-dialog').close();
  paint = { label, apply };
  setExpanded(false);
  render(false);
  return true;
}

function selectOnMap(id) {
  if (mapGame.active) mapGame.answer(id);
  else if (paint && territories.has(id)) paint.apply(id);
  else openTerritory(id);
}

function completeAutofill(label, emptyOnly, assignments) {
  const current = config();
  const changes = [...assignments.values()].filter(([territory, id]) =>
    explicitPartyId(current, territory) !== id ||
    (isRegion(territory) && !subdivided(current, territory.country) &&
      !current.nationalScopes?.[territory.country]?.includes(territory.id)));
  const dialog = $('autofill-dialog');
  if (!changes.length) {
    const message = assignments.size ? 'Selections already match ' + label + '.'
      : `No matching ${emptyOnly ? 'unpicked ' : ''}territories for ${label}`;
    if (!dialog.open) return showToast(message);
    $('fill-feedback').textContent = message;
    $('fill-feedback').scrollIntoView({ block: 'nearest' });
    return;
  }
  const count = changes.length + (changes.length === 1 ? ' selection' : ' selections');
  const apply = () => {
    if (config() !== current) return showToast('Map changed. Run auto-fill again.');
    updateMap(item => {
      for (const [territory, partyId] of changes) applyPick(item, territory, partyId);
    });
    dialog.close();
    showToast(`Updated ${count} (${label}). Use Undo to reverse it.`);
  };
  if (!dialog.open || !$('autofill-preview').checked) return apply();

  const partyName = id => {
    const party = activeParty(id);
    return party?.abbreviation || party?.nativeName || id || 'Unpicked';
  };
  $('fill-summary').textContent = label + ' · ' + count;
  const rows = changes.map(([territory, id]) => {
    const row = document.createElement('div');
    row.dataset.fillTarget = territory.id;
    const before = document.createElement('span');
    const after = document.createElement('b');
    before.textContent = partyName(existingPick(current, territory)) + ' → ';
    after.textContent = partyName(id);
    before.append(after);
    row.append(territory.name + ' (' + territory.id + ')', before);
    return row;
  });
  $('fill-changes').replaceChildren(...rows);
  $('fill-review').showModal();
  $('fill-changes').scrollTop = 0;
  $('fill-apply').onclick = () => {
    $('fill-review').close();
    apply();
  };
}

// The dialog's parliament filter does not apply to fills started elsewhere, such as the map menu.
const parliamentOnly = () => $('autofill-dialog').open && $('autofill-parliament-only').checked;

function autofillOrganization({ name, parties }, chooseFromMatches, only, seatedOnly = parliamentOnly()) {
  if (!only && startPaint(name, id => autofillOrganization({ name, parties }, chooseFromMatches, [id], seatedOnly))) return;
  const current = config();
  const emptyOnly = !only && $('autofill-empty-only').checked;
  const assignments = new Map();
  const considered = new Set();
  const pick = territory => {
    const { id, country } = territory;
    if (considered.has(id)) return assignments.has(id);
    considered.add(id);
    if (emptyOnly && existingPick(current, territory)) return false;
    const candidates = parties.filter(party => partyIsAvailable(party, territory) &&
      (id !== country || !party.regions?.length) && (!seatedOnly || isInParliament(party, territory)));
    const chosen = chooseFromMatches(candidates);
    if (chosen) assignments.set(id, [territory, chosen.id]);
    return Boolean(chosen);
  };
  const targets = new Set(only ?? mapUnits(current).map(unit => unit.selectionId));
  for (const id of targets) {
    const territory = territories.get(id);
    if (!territory) continue;
    const regions = id === territory.country ? regularRegions(territory) : [];
    if (!(regions.length && subdivided(current, id)) && pick(territory)) continue;
    for (const region of regions) pick(territories.get(region.id));
  }
  completeAutofill(paintedLabel(name, only), emptyOnly, assignments);
}

const paintedLabel = (label, only) => only ? `${label} · ${territories.get(only[0]).name}` : label;

function runAutofill(label, pickBest, options = {}) {
  const seatedOnly = options.seatedOnly ?? parliamentOnly();
  if (!options.only && startPaint(label, id => runAutofill(label, pickBest, { ...options, emptyOnly: false, seatedOnly, only: [id] }))) return;
  const emptyOnly = options.emptyOnly ?? ($('autofill-empty-only')?.checked ?? true);
  const current = config();
  const visible = mapUnits(current);
  const allActive = catalogParties().filter(p => partyCanBeAutofilled(p) && (p.status === 'active' || p.mapSelectable));
  const assignments = new Map();
  // A caucus is not its party's rival, so ranking and random rules skip it.
  // Affiliation and ideology rules look for exactly such groups.
  const candidates = (list, territory) => list.filter(party => (options.withFactions || !party.partOf) &&
    (!seatedOnly || isInParliament(party, territory)));
  const targets = new Set(options.only ?? visible.map(unit => unit.selectionId));
  const eligibleTarget = territory => territory && !assignments.has(territory.id) &&
    !(emptyOnly && existingPick(current, territory));
  for (const targetId of targets) {
    const territory = territories.get(targetId);
    if (!eligibleTarget(territory)) continue;
    const isNational = territory.id === territory.country && !isSeparateTerritory(territory);
    const regularRegions = isNational
      ? (territory.regions ?? []).filter(r => !isSeparateTerritory(r) && (!r.selectionId || r.selectionId === r.id))
      : [];
    const eligible = allActive.filter(p => {
      if (!partyIsAvailable(p, territory)) return false;
      if (isNational && Array.isArray(p.regions) && p.regions.length > 0) {
        return coversHalfOfBallots(p.regions, regularRegions);
      }
      return true;
    });
    const chosen = pickBest(candidates(eligible, territory), territory);
    if (!chosen) continue;
    if (isNational && Array.isArray(chosen.regions) && chosen.regions.length > 0) {
      for (const region of regularRegions) {
        const target = territories.get(region.id);
        if (!eligibleTarget(target)) continue;
        const match = chosen.regions.includes(region.id) ? chosen
          : pickBest(candidates(allActive.filter(p => partyIsAvailable(p, target)), target), target);
        if (match) assignments.set(region.id, [target, match.id]);
      }
    } else {
      assignments.set(targetId, [territory, chosen.id]);
    }
  }
  completeAutofill(paintedLabel(label, options.only), emptyOnly, assignments);
}

function pickRandomPartyForActive() {
  const item = territories.get(activeTerritory);
  if (!item || databaseMode) return;
  const allActive = catalogParties().filter(p => p.status === 'active' && !p.archived);
  const isNational = item.id === item.country && !isSeparateTerritory(item);
  const eligible = allActive.filter(p => partyIsAvailable(p, item) && (!isNational || !p.regions?.length));
  if (!eligible.length) { showToast('No eligible parties here'); return; }
  const current = config();
  const currentId = activeParty(explicitPartyId(current, item) ??
    (isRegion(item) ? inheritedParty(current, item.id, item.country) : undefined))?.id;
  const pool = eligible.length > 1 ? eligible.filter(p => p.id !== currentId) : eligible;
  const chosen = pool[Math.floor(Math.random() * pool.length)];
  assignParty(item, chosen);
  showToast(`${item.name}: ${chosen.nativeName || chosen.englishName}`);
}

// Parties filed under these country codes belong to a region on the map.
const SEPARATE_TERRITORY_REGIONS = { FO: 'DK-FO', GL: 'DK-GL', AX: 'FI-AX', NC: 'CY-NC', PMR: 'MD-PMR', AB: 'GE-AB', OS: 'GE-OS', NSB: 'PG-NSB' };

function territoryNameForParty(party) {
  if (party.worldwide === true || party.country === 'INT') return 'Worldwide';
  const tid = SEPARATE_TERRITORY_REGIONS[party.country] ?? (party.regions?.length === 1 ? party.regions[0] : party.country);
  return territories.get(tid)?.name ?? territories.get(party.country)?.name ?? party.country;
}

function territoryIdForParty(party) {
  if (SEPARATE_TERRITORY_REGIONS[party.country]) return SEPARATE_TERRITORY_REGIONS[party.country];
  if (party.regions?.length === 1 && territories.has(party.regions[0])) return party.regions[0];
  return territories.has(party.country) ? party.country : null;
}

function closeContextMenu() {
  const menu = $('map-context-menu');
  if (menu) menu.hidden = true;
}

function openContextMenu(event, id) {
  const menu = $('map-context-menu');
  const item = territories.get(id);
  if (!menu || !item) return;
  const current = config();
  const parent = countryFor(item);
  const isSeparate = isSeparateTerritory(item);
  const party = activeParty(effectiveParty(current, item.id, item.country));
  const hasRegularRegions = Boolean(!isSeparate && parent?.regions?.some(r => !isSeparateTerritory(r) && (!r.selectionId || r.selectionId === r.id)));
  menu.replaceChildren();
  const header = document.createElement('div');
  header.className = 'context-menu-header';
  const title = document.createElement('strong');
  title.textContent = item.name;
  const sub = document.createElement('span');
  sub.textContent = party ? (party.nativeName || party.englishName) : 'Unpicked';
  header.append(title, sub);
  menu.append(header);

  const addAction = (label, fn, danger = false) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.role = 'menuitem';
    btn.className = 'context-menu-item' + (danger ? ' danger' : '');
    btn.textContent = label;
    btn.onclick = () => { closeContextMenu(); fn(); };
    menu.append(btn);
  };

  addAction('Select in panel', () => openTerritory(id));
  if (!item.inset) addAction('Zoom to territory', () => { openTerritory(id); map.focusTerritory(id); });
  addAction('Customize territory', () => { openTerritory(id); $('territory-style').click(); });
  if (hasRegularRegions) {
    const isSub = subdivided(current, parent.id);
    addAction(isSub ? `Collapse ${parent.name} regions` : `Show ${parent.name} regions`, () => {
      openTerritory(id);
      $('country-mode').checked = !isSub;
      $('country-mode').dispatchEvent(new Event('change'));
    });
  }
  if (party) {
    const ep = partyEpGroups(party)[0];
    if (ep) {
      addAction(`Fill map with ${ep} parties`, () => runAutofill(
        ep,
        list => [...list].filter(p => partyEpGroups(p).includes(ep)).sort(comparePartySize)[0] ?? null,
        { emptyOnly: false },
      ));
    }
    const affiliation = affiliationsOf(party)[0];
    if (affiliation) {
      const target = affiliationSpotlight(affiliation);
      addAction(`Highlight ${target.label} parties`, () => { spotlight = null; setSpotlight(target); });
    }
    const pos = String(party.position || '').trim();
    if (pos) {
      const posLabel = pos.replace(/^./u, c => c.toUpperCase());
      addAction(`Fill map with ${posLabel} parties`, () => runAutofill(
        posLabel,
        list => [...list].filter(p => positionKey(pos) === 'unclassified'
          ? String(p.position || '').trim().toLowerCase() === pos.toLowerCase()
          : positionKey(p.position) === positionKey(pos)).sort(comparePartySize)[0] ?? null,
        { emptyOnly: false },
      ));
    }
    if (explicitPartyId(current, item)) {
      addAction(isRegion(item) ? 'Remove override' : 'Clear selection', () => clearParty(item), true);
    }
  }

  menu.hidden = false;
  const rect = menu.getBoundingClientRect();
  const left = Math.min(event.clientX, window.innerWidth - rect.width - 10);
  const top = Math.min(event.clientY, window.innerHeight - rect.height - 10);
  menu.style.left = Math.max(8, left) + 'px';
  menu.style.top = Math.max(8, top) + 'px';
}

function render(redrawPanel = true, pickingRegion = false) {
  const current = config();
  document.documentElement.dataset.theme = state.theme;
  $('maps').replaceChildren(...state.maps.map(item => new Option(item.name, item.id, false, item.id === current.id)));
  $('map-name').textContent = current.name;
  $('mode').value = current.mode;
  for (const btn of document.querySelectorAll('[data-mode-choice]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.modeChoice === current.mode));
  }
  const rawRegion = current.settings.region ?? 'world';
  const regionView = rawRegion === 'transatlantic' ? 'world' : rawRegion;
  for (const btn of document.querySelectorAll('[data-region-choice]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.regionChoice === regionView));
  }
  const colourMode = current.settings.colourMode ?? 'party';
  for (const btn of document.querySelectorAll('[data-colour-choice]')) {
    btn.hidden = !colourModeAvailable(btn.dataset.colourChoice, regionView);
    btn.setAttribute('aria-pressed', String(btn.dataset.colourChoice === colourMode));
  }
  $('consolidate').checked = current.settings.consolidate;
  $('assemblies').checked = current.settings.assemblies;
  $('consolidate').disabled = current.mode === 'national';
  $('undo').disabled = !history().undo.length;
  $('redo').disabled = !history().redo.length;
  $('reset').disabled = !Object.keys(current.selections).length && !Object.keys(current.styles).length;
  const visible = mapUnits(current);
  const pickedCount = visible.filter(unit => unit.partyId).length;
  const pct = visible.length ? Math.round((pickedCount / visible.length) * 100) : 0;
  $('selection-count').textContent = `${pickedCount} / ${visible.length} picked (${pct}%)`;
  if ($('progress-fill')) $('progress-fill').style.width = pct + '%';
  $('next-unpicked').disabled = !nextUnpicked(current);
  refreshTerritories();
  const selected = territories.get(activeTerritory);
  const mapActiveId = isRegion(selected) && !visible.some(unit => unit.selectionId === activeTerritory)
    ? selected.country : activeTerritory;
  const picker = $('pick-region');
  const regions = current.mode === 'national' && selected && !databaseMode && !isSeparateTerritory(selected)
    ? regularRegions(countryFor(selected)) : [];
  picker.hidden = !regions.length;
  picker.setAttribute('aria-pressed', String(pickingRegion));
  picker.textContent = pickingRegion ? 'Cancel region pick' : 'Pick a region on the map';
  const regionPreview = pickingRegion ? regions : regions.filter(region => region.id === activeTerritory);
  if (isAssembly(selected) && !databaseMode && !visible.some(unit => unit.id === selected.id) && regionCountries(current).some(country => country.id === selected.country)) regionPreview.push(selected);
  $('map-hover-pill').hidden = true;
  const highlighted = spotlight && new Set(visibleTerritories(geography, current)
    .filter(unit => spotlight.test(unit, activeParty(unit.partyId))).map(unit => unit.id));
  renderColourKey(current);
  renderMapBar();
  renderMapStatus(highlighted ? visible.filter(unit => highlighted.has(unit.id)).length : 0);
  if (mapGame.active) map.render({ config: mapGame.blankMap(current), parties: catalog.parties });
  else map.render({ config: current, parties: catalog.parties, activeId: regionPreview.length ? activeTerritory : mapActiveId,
    regionPreview, pickingRegion, spotlight: highlighted });
  if (redrawPanel) renderPanel();
}

function renderColourKey(current) {
  const key = $('colour-key');
  const mode = current.settings.colourMode ?? 'party';
  const items = mode === 'party' || current.settings.legend || mapGame.active ? [] : mapTally().categories(mode);
  key.hidden = !items.length;
  const focused = key.contains(document.activeElement) && document.activeElement.dataset.key;
  key.replaceChildren(...items.map(({ label, count, color, spotlight: target }) => {
    const button = node('button', '');
    const swatch = node('i');
    swatch.style.backgroundColor = color;
    button.type = 'button';
    button.dataset.key = target.key;
    button.title = `Highlight ${label}`;
    button.setAttribute('aria-pressed', String(spotlight?.key === target.key));
    button.append(swatch, label, node('b', '', String(count)));
    button.onclick = () => setSpotlight(target);
    return button;
  }));
  if (mode === 'era' && items.length) key.prepend(timelineButton('Play timeline'));
  if (focused) key.querySelector(`[data-key="${CSS.escape(focused)}"]`)?.focus();
}

function renderMapStatus(count) {
  $('map-status').hidden = !paint && !spotlight || Boolean(timeline);
  $('map-canvas').classList.toggle('painting', Boolean(paint));
  $('map-status').firstElementChild.textContent = paint ? `Painting: ${paint.label}. Click a territory.`
    : spotlight ? `${spotlight.label} · ${count} ${count === 1 ? 'territory' : 'territories'}` : '';
}

// ---------- Timeline ----------

// Replays the picks on the map in the order in which their parties were founded.
function startTimeline() {
  const years = mapTally().picked.map(({ party }) => foundedYear(party)).filter(Boolean);
  if (!years.length) return showToast('Pick parties with a known founding year first.');
  mapGame.stop();
  paint = null;
  if (timeline) pauseTimeline();
  const last = new Date().getFullYear();
  timeline = { first: Math.min(...years) - 1, last, year: Math.min(...years) - 1 };
  setTimelineYear(timeline.year);
  render(false);
  playTimeline();
  $('map-bar').querySelector('button').focus({ preventScroll: true });
}

function timelineButton(label) {
  const button = node('button', 'timeline-start', '▶ ' + label);
  button.type = 'button';
  button.title = 'Replay this map by the year each party was founded';
  button.onclick = () => { $('stats-dialog').close(); startTimeline(); };
  return button;
}

function setTimelineYear(year) {
  timeline.year = year;
  spotlight = { key: 'timeline', label: String(year), test: (unit, party) => foundedYear(party) !== null && foundedYear(party) <= year };
}

function playTimeline() {
  if (timeline.year >= timeline.last) setTimelineYear(timeline.first);
  const pace = Math.min(200, Math.max(50, 15000 / (timeline.last - timeline.first)));
  timeline.timer = setInterval(() => {
    setTimelineYear(timeline.year + 1);
    if (timeline.year >= timeline.last) pauseTimeline();
    drawTimeline();
  }, pace);
  drawTimeline();
}

function pauseTimeline() {
  clearInterval(timeline.timer);
  timeline.timer = null;
}

// Only the dimming changes from year to year, so the map is not drawn again.
function drawTimeline() {
  map.setSpotlight(new Set(visibleTerritories(geography, config())
    .filter(unit => spotlight.test(unit, activeParty(unit.partyId))).map(unit => unit.id)));
  renderMapBar();
}

function renderMapBar() {
  if (timeline && spotlight?.key !== 'timeline') {
    pauseTimeline();
    timeline = null;
  }
  const bar = $('map-bar');
  bar.hidden = !timeline && !mapGame.active;
  bar.classList.toggle('timeline', Boolean(timeline));
  if (mapGame.active) return mapGame.render();
  if (!timeline) return bar.replaceChildren();
  if (!bar.querySelector('#timeline-year')) {
    const play = Object.assign(node('button', 'button icon-button timeline-play'), { type: 'button' });
    play.onclick = () => {
      if (timeline.timer) { pauseTimeline(); renderMapBar(); } else playTimeline();
    };
    const range = Object.assign(node('input'), { id: 'timeline-year', type: 'range', min: timeline.first, max: timeline.last });
    range.setAttribute('aria-label', 'Year');
    range.oninput = () => { pauseTimeline(); setTimelineYear(Number(range.value)); drawTimeline(); };
    const close = Object.assign(node('button', 'button icon-button', '×'), { type: 'button', title: 'Stop (Esc)', onclick: stopMapMode });
    close.setAttribute('aria-label', 'Stop the timeline');
    const text = node('div', 'map-bar-text');
    text.append(node('strong'), node('small'));
    bar.replaceChildren(play, text, range, close);
  }
  const { count, total, undated, arrivals } = timelineAt(mapTally().picked, timeline.year);
  if (arrivals.length) timeline.latest = arrivals.map(({ unit, party }) => `${party.abbreviation || party.nativeName}, ${unit.name}`).join(' · ');
  if (timeline.year <= timeline.first) timeline.latest = '';
  const play = bar.querySelector('.timeline-play');
  play.textContent = timeline.timer ? '❚❚' : '▶';
  play.setAttribute('aria-label', timeline.timer ? 'Pause' : 'Play');
  bar.querySelector('strong').textContent = `${timeline.year} · ${count} of ${total}`;
  bar.querySelector('small').textContent = timeline.year >= timeline.last && undated ? `${undated} with no known founding year` : timeline.latest || 'Before the first party';
  bar.querySelector('input').value = timeline.year;
}

function startMapGame() {
  paint = spotlight = null;
  activeTerritory = null;
  databaseMode = false;
  toggleFinder(false);
  if (!mapGame.start()) showToast('No countries to find in this view.');
}

function stopMapMode() {
  if (mapGame.stop()) return true;
  if (!paint && !spotlight) return false;
  if (paint) paint = null;
  else spotlight = null;
  render(false);
  return true;
}

// ---------- Search everything ----------

const mapActions = [
  ['Auto-fill map', 'open-autofill'], ['Show stats', 'open-stats'], ['Compare with another map', 'open-compare'], ['Parliament seats, members and caucuses', 'open-parliament'],
  ['Export map', 'open-export'], ['Map settings', 'open-settings'], ['New map', 'new-map'], ['Duplicate map', 'duplicate-map'],
  ['Rename map', 'rename-map'], ['Next unpicked territory', 'next-unpicked'], ['Party database', 'open-db'],
  ['Copy map link', 'copy-map-link'], ['Back up all maps', 'backup-all'], ['Fit map to window', 'reset-view'],
  ['Switch light or dark theme', 'theme'], ['Games', 'open-quiz'], ['Help and shortcuts', 'open-help'],
].map(([title, id]) => ({ title, detail: 'Action', run: () => $(id).click(), available: () => !$(id).disabled }));
mapActions.push(...[
  ['Mystery party of the day', () => games.open('mystery')], ['Logo quiz', () => games.open('logo')],
  ['Older or newer', () => games.open('dated')], ['Find the country', startMapGame], ['Play timeline by founding year', startTimeline],
].map(([title, run]) => ({ title, detail: 'Action', run, available: () => true })));

function buttonActions(attribute, prefix) {
  return [...document.querySelectorAll(`[${attribute}]`)].map(button => ({
    title: prefix + button.textContent.trim(), detail: 'View', run: () => button.click(), available: () => !button.hidden,
  }));
}

function homeTerritory(party) {
  const available = id => id && territories.has(id) && partyIsAvailable(party, territories.get(id));
  if (available(activeTerritory)) return activeTerritory;
  const home = territoryIdForParty(party);
  return available(home) ? home : null;
}

function showParty(party) {
  const home = homeTerritory(party);
  if (home) openTerritory(home);
  else {
    databaseMode = true;
    toggleFinder(false);
    render();
  }
  partyPanel.reveal(party);
}

function searchEverything(text) {
  const query = normalizeSearch(text);
  const actions = [...mapActions, ...buttonActions('data-region-choice', 'Map region: '), ...buttonActions('data-colour-choice', 'Color by: ')]
    .filter(action => action.available());
  if (!query) return [['Actions', actions.slice(0, 8)]];
  const rank = (items, names, limit) => items.map(item => ({ item, score: Math.max(...names(item).map(name => nameScore(normalizeSearch(name), query))) }))
    .filter(({ score }) => score).sort((a, b) => b.score - a.score || sortNames.compare(names(a.item)[0], names(b.item)[0]))
    .slice(0, limit);
  searchCache ??= partyIndex(catalogParties());
  const parties = searchIndex(searchCache, text, 12);
  const places = rank([...territories.values()], item => [item.name, item.id], 6);
  const flat = item => normalizeSearch(item);
  const chambers = rank(affiliations.chambers, chamber => [chamber.name, `${territories.get(chamber.country)?.name} parliament`], 3);
  const people = query.length > 2 ? affiliations.people.map(person => ({ item: person, score: flat(person.name) === query ? 3 : flat(person.name).split(' ').some((_, i, words) => words.slice(i).join(' ').startsWith(query)) ? 1 : 0 }))
    .filter(row => row.score).sort((a, b) => b.score - a.score || sortNames.compare(a.item.name, b.item.name)).slice(0, 5) : [];
  const maps = rank(state.maps.filter(item => item.id !== state.activeId), item => [item.name], 4);
  const found = rank(actions, action => [action.title], 5);
  return [
    ['Countries and regions', places.map(({ item }) => ({
      title: item.name, detail: item.id === item.country ? item.id : `${item.id} · ${countryFor(item)?.name ?? item.country}`, flag: item.country,
      run() { openTerritory(item.id); if (!item.inset) map.focusTerritory(item.id); },
    })), places[0]?.score ?? 0],
    ['Parties', parties.map(party => ({
      title: party.nativeName, color: displayColor(party),
      detail: [party.abbreviation, party.englishName !== party.nativeName && party.englishName, territoryNameForParty(party),
        party.status !== 'active' && party.status].filter(Boolean).join(' · '),
      run: () => showParty(party),
      pick() {
        const home = homeTerritory(party);
        if (!home) return showToast('This party can’t be picked on the map.');
        openTerritory(home);
        assignParty(territories.get(home), party);
        map.focusTerritory(home);
        showToast(`${territories.get(home).name}: ${party.nativeName}`);
      },
    })), parties.length ? Math.max(1, ...partyIndex(parties.slice(0, 1))[0].names.map(name => nameScore(name, query))) : 0],
    ['Parliaments', chambers.map(({ item }) => ({
      title: item.name, flag: item.country, detail: `${item.seats} seats · ${territories.get(item.country)?.name ?? item.country}`, run: () => parliament.open({ country: item.country, chamber: item.id }),
    })), (chambers[0]?.score ?? 0) * 0.9],
    ['Legislators', people.map(({ item }) => ({
      title: item.name, flag: item.country, detail: [...item.labels.map(id => affiliations.describe(id)?.abbreviation || affiliations.describe(id)?.nativeName).slice(0, 4), item.seat].filter(Boolean).join(' · '),
      run: () => parliament.open({ country: item.country, chamber: item.chamber, tab: 'members', query: item.name }),
    })), people.length ? people[0].score / 4 : 0],
    ['Saved maps', maps.map(({ item }) => ({ title: item.name, detail: 'Saved map', run: () => switchMap(item.id) })), maps[0]?.score ?? 0],
    ['Actions', found.map(({ item }) => item), found[0]?.score ?? 0],
  ].filter(([, items]) => items.length).sort((a, b) => b[2] - a[2]);
}

function bindSearch() {
  const dialog = $('search-dialog'), input = $('command-search'), list = $('command-results');
  let items = [], active = 0;
  const choose = index => {
    active = index;
    list.querySelectorAll('[role=option]').forEach((option, i) => {
      option.setAttribute('aria-selected', String(i === active));
      if (i === active) option.scrollIntoView({ block: 'nearest' });
    });
    if (items.length) input.setAttribute('aria-activedescendant', 'command-' + active);
    else input.removeAttribute('aria-activedescendant');
  };
  const run = (item, pick) => {
    if (!item) return;
    dialog.close();
    (pick && item.pick ? item.pick : item.run)();
  };
  const refresh = () => {
    items = [];
    const fragment = document.createDocumentFragment();
    for (const [title, rows] of searchEverything(input.value)) {
      const group = node('div', 'command-group');
      group.setAttribute('role', 'group');
      group.setAttribute('aria-label', title);
      group.append(node('p', 'field-label', title));
      for (const item of rows) {
        const option = node('div', 'command-option');
        option.id = 'command-' + items.length;
        option.setAttribute('role', 'option');
        const flag = item.flag && flagIcon(item.flag, 0, 0, 21, 14);
        if (flag) option.append(flag);
        else if (item.color) {
          const dot = node('i');
          dot.style.backgroundColor = item.color;
          option.append(dot);
        }
        option.append(Object.assign(node('strong', '', item.title), { dir: 'auto' }), node('small', '', item.detail));
        const index = items.push(item) - 1;
        option.onpointermove = () => { if (active !== index) choose(index); };
        option.onclick = event => run(item, event.ctrlKey || event.metaKey);
        group.append(option);
      }
      fragment.append(group);
    }
    if (!items.length) fragment.append(node('p', 'empty-note', 'No matches. Try a shorter name, an abbreviation or a country code.'));
    list.replaceChildren(fragment);
    list.scrollTop = 0;
    choose(0);
  };
  input.oninput = refresh;
  dialog.onclick = event => { if (event.target === dialog) dialog.close(); };
  input.onkeydown = event => {
    if (event.isComposing) return;
    if (event.key === 'Enter') run(items[active], event.ctrlKey || event.metaKey);
    else if (event.key === 'ArrowDown' && items.length) choose((active + 1) % items.length);
    else if (event.key === 'ArrowUp' && items.length) choose((active - 1 + items.length) % items.length);
    else return;
    event.preventDefault();
  };
  const open = () => {
    input.value = '';
    refresh();
    dialog.showModal();
    input.focus();
  };
  $('open-search').onclick = open;
  document.addEventListener('keydown', event => {
    if (!(event.ctrlKey || event.metaKey) || event.altKey || event.shiftKey || event.key.toLowerCase() !== 'k') return;
    event.preventDefault();
    if (dialog.open) dialog.close();
    else if (!document.querySelector('dialog[open]')) open();
  });
}

// ---------- Compare maps ----------

function renderComparison() {
  const other = state.maps.find(item => item.id === $('compare-map').value);
  const { rows, same } = compareMaps(config(), other, regionCountries(config()), id => activeParty(id)?.id ?? id);
  mapsToCompare = { rows, other };
  const missing = rows.filter(row => row.status === 'missing');
  $('compare-summary').textContent = rows.length
    ? `${rows.length} ${rows.length === 1 ? 'difference' : 'differences'} · ${same} matching ${same === 1 ? 'pick' : 'picks'}`
    : same ? `No differences in this view. All ${same} picks match.` : 'Neither map has picks in this view.';
  $('compare-show').disabled = !rows.length;
  $('compare-fill').disabled = !missing.length;
  const label = id => {
    const party = id && activeParty(id);
    const element = node('span', 'compare-pick' + (id ? '' : ' empty'), id ? party?.abbreviation || party?.nativeName || id : 'Unpicked');
    if (party) {
      const dot = node('i');
      dot.style.backgroundColor = displayColor(party);
      element.title = party.nativeName;
      element.prepend(dot);
    }
    return element;
  };
  $('compare-rows').replaceChildren(...rows.map(row => {
    const line = node('div', 'compare-row');
    line.dataset.compare = row.id;
    const name = node('button', 'link-button', row.id === row.countryId || !row.countryName ? row.name : `${row.name}, ${row.countryName}`);
    name.type = 'button';
    name.onclick = () => { $('compare-dialog').close(); openTerritory(row.id); };
    const picks = node('span', 'compare-picks');
    picks.append(label(row.current), '→', label(row.other));
    line.append(name, picks);
    if (row.other) {
      const copy = node('button', 'button', 'Copy');
      copy.type = 'button';
      copy.title = `Use the pick from “${other.name}” here`;
      copy.onclick = () => { copyPicks([row]); };
      line.append(copy);
    }
    return line;
  }));
}

function copyPicks(rows) {
  updateMap(item => {
    for (const row of rows) {
      const territory = territories.get(row.id);
      if (row.id === territory.country) {
        // The whole country shows one party in the other map, so drop regional picks here.
        for (const region of regularRegions(territory)) delete item.selections[region.id];
        if (item.nationalScopes) delete item.nationalScopes[row.id];
      }
      applyPick(item, territory, row.other);
    }
  });
  renderComparison();
  showToast(`Copied ${rows.length} ${rows.length === 1 ? 'pick' : 'picks'}. Use Undo to reverse it.`);
}

function bindCompare() {
  $('open-parliament').onclick = () => {
    const item = territories.get(activeTerritory);
    parliament.open({ country: item?.country ?? 'US', chamber: item && affiliations.chambersFor(item.country, item.id)[0]?.id });
  };
  $('open-compare').onclick = () => {
    const others = state.maps.filter(item => item.id !== state.activeId);
    if (!others.length) return showToast('Save a second map to compare, for example with Duplicate.');
    const previous = $('compare-map').value;
    $('compare-map').replaceChildren(...others.map(item => new Option(item.name, item.id)));
    if (others.some(item => item.id === previous)) $('compare-map').value = previous;
    renderComparison();
    $('compare-dialog').showModal();
  };
  $('compare-map').onchange = renderComparison;
  $('compare-fill').onclick = () => copyPicks(mapsToCompare.rows.filter(row => row.status === 'missing'));
  $('compare-show').onclick = () => {
    const ids = new Set(mapsToCompare.rows.map(row => row.id));
    $('compare-dialog').close();
    spotlight = null;
    setSpotlight({
      key: 'compare', label: `Differs from “${mapsToCompare.other.name}”`,
      test: unit => ids.has(unit.id) || (!isSeparateTerritory(unit) && ids.has(unit.country.id)),
    });
  };
}

function switchMap(id) {
  if (!state.maps.some(item => item.id === id)) return;
  mapGame.stop();
  state.activeId = id;
  activeTerritory = null;
  databaseMode = false;
  spotlight = paint = null;
  toggleFinder(false);
  map.setView(config().view);
  persist();
  render();
}

// Actions that remove something get the red button.
function confirmMap({ title, name = '', note, action = 'Save', danger = false }, commit) {
  const dialog = $('text-dialog');
  dialog.returnValue = 'cancel';
  $('text-title').textContent = title;
  $('text-value').value = name;
  $('text-field').hidden = Boolean(note);
  $('text-note').hidden = !note;
  $('text-note').textContent = note || '';
  $('confirm-text').textContent = action;
  $('confirm-text').classList.toggle('danger', danger);
  dialog.addEventListener('close', () => {
    const value = $('text-value').value.trim();
    if (dialog.returnValue === 'confirm' && (value || note)) commit(value);
  }, { once: true });
  dialog.showModal();
}

function copyOrCreate(copy) {
  const original = config();
  confirmMap({
    title: copy ? 'Duplicate map' : 'New map',
    name: copy ? original.name.slice(0, 83) + ' copy' : 'Untitled map'
  }, name => {
    const item = copy ? { ...structuredClone(original), ...{ id: crypto.randomUUID(), name } } : newMap(name);
    state.maps.push(item);
    switchMap(item.id);
  });
}

function editParty(party) {
  const existing = activeParty(party.id) ?? review.find(candidate => candidate.id === party.id);
  const id = existing?.id ?? party.id ?? 'custom-' + crypto.randomUUID();
  if (existing && !existing.custom) {
    const changed = Object.fromEntries(Object.entries(party).filter(([key, value]) => key !== 'id' && JSON.stringify(value) !== JSON.stringify(existing[key])));
    if (existing.transnationalName) {
      const sharedFields = ['color', 'logo', 'logoVariants', 'mapLogo', 'mapLogoBase', 'logoSource', 'logoSettings'];
      const shared = Object.fromEntries(sharedFields.filter(key => Object.hasOwn(changed, key)).map(key => [key, changed[key]]));
      if (Object.keys(shared).length) {
        const groupId = existing.transnationalId;
        state.overrides[groupId] = { ...state.overrides[groupId], ...shared };
        for (const key of sharedFields) delete changed[key];
      }
    }
    state.overrides[id] = { ...state.overrides[id], ...changed };
  } else {
    state.custom[id] = { ...party, id, custom: true };
  }
  rebuildCatalog();
  persist();
  render();
}

const fields = [
  [
    ['title', 'Map title', 'text'], ['subtitle', 'Map subtitle', 'text'],
    ['background', 'Canvas color', 'color'], ['sea', 'Sea color', 'color'],
    ['neutral', 'Unpicked territory', 'color'], ['border', 'Country border', 'color'],
    ['colourMode', 'Territory colors', { party: 'Party colors', ep: 'European Parliament groups', spectrum: 'Political spectrum', role: 'Government role', era: 'Year founded' }],
    ['regionalLines', 'Regional borders', { political: 'National contests & self-rule', all: 'All subdivisions', picks: 'Selection changes only' }],
    ['regionBorder', 'Regional border', 'color'], ['borderWidth', 'Country border width', 'number', 0, 6, 0.1],
    ['regionBorderWidth', 'Regional border width', 'number', 0, 6, 0.1],
    ['projection', 'Projection', { lambert: 'Lambert', equirectangular: 'Equirectangular' }]
  ],
  [
    ['logos', 'Party logos', 'checkbox'], ['abbreviations', 'Party abbreviations', 'checkbox'],
    ['countryLabels', 'Territory names', 'checkbox'], ['legend', 'Legend', 'checkbox'],
    ['declutter', 'Avoid overlapping labels', 'checkbox'],
    ['fitLogos', 'Fit logos to territories', 'checkbox'], ['logoAbbreviations', 'Abbreviations below logos', 'checkbox'],
    ['logoSize', 'Logo size', 'number', 6, 90, 1], ['fontSize', 'Font size', 'number', 8, 40, 1],
    ['font', 'Font', { 'system-ui': 'System', Georgia: 'Georgia', Arial: 'Arial', Verdana: 'Verdana' }],
    ['legendPlacement', 'Legend placement', { left: 'Left', right: 'Right', bottom: 'Bottom' }],
    ['legendGroup', 'Group legend by', { country: 'Country', ideology: 'Ideology', affiliation: 'Affiliation' }],
    ['legendCountryStyle', 'Legend country display', { 'flag-code': 'Flag + code', 'flag-name': 'Flag + full name', code: 'Code only', name: 'Full name only', flag: 'Flag only' }]
  ]
];

function settingsFields() {
  $('settings-fields').replaceChildren(...fields.map(group => {
    const grid = document.createElement('div');
    grid.className = 'settings-grid';
    for (const [key, title, type, min, max, step] of group) {
      const label = document.createElement('label');
      const field = document.createElement(typeof type === 'object' ? 'select' : 'input');
      field.id = 'setting-' + key;
      if (typeof type === 'object') {
        field.replaceChildren(...Object.entries(type)
          .filter(([id]) => key !== 'colourMode' || colourModeAvailable(id, config().settings.region))
          .map(([id, name]) => new Option(name, id)));
      } else {
        field.type = type;
        if (type === 'text') field.maxLength = 160;
        if (type === 'number') Object.assign(field, { min, max, step });
      }
      if (type === 'checkbox') {
        field.checked = config().settings[key] ?? defaults[key];
        label.classList.add('check');
        label.append(field, title);
      } else {
        field.value = config().settings[key];
        label.append(title, field);
      }
      field.addEventListener('change', () => {
        if (!field.checkValidity()) return;
        const value = type === 'checkbox' ? field.checked : type === 'number' ? field.valueAsNumber : field.value;
        if (type === 'number' && !Number.isFinite(value)) return;
        updateMap(item => { item.settings[key] = value; }, false);
      });
      grid.append(label);
    }
    return grid;
  }));
}

function selectedRecords() {
  return [...new Set([...Object.values(config().selections)].map(activeParty).filter(Boolean))];
}

const mapLinkPrefix = '#map=';
const mapLinkLimit = 120_000;
function readMapLink() {
  const fragment = location.hash;
  if (!fragment.startsWith(mapLinkPrefix)) return;
  try {
    if (fragment.length > mapLinkLimit) throw new Error('This map link is too large.');
    const snapshot = JSON.parse(decodeURIComponent(fragment.slice(mapLinkPrefix.length)));
    if (snapshot.version !== 1) throw new Error('This map link version is unsupported.');
    const item = normalizeMap(snapshot.map, 'Linked map');
    migrateEuropartySelections(item);
    state.maps.push(item);
    historyReplaceFragment();
    switchMap(item.id);
  } catch (error) {
    showToast('Could not open map link. ' + error.message);
  }
}

function historyReplaceFragment() {
  window.history.replaceState(null, '', location.pathname + location.search);
}

function safePortableParty(raw) {
  if (!raw || typeof raw !== 'object' || typeof raw.nativeName !== 'string' || !raw.nativeName.trim()) return null;
  if (typeof raw.id !== 'string' || !/^[a-zA-Z0-9][a-zA-Z0-9_.:-]{0,159}$/.test(raw.id) || ['constructor', 'prototype', '__proto__'].includes(raw.id)) return null;
  if (retiredEuropartyAffiliation(raw.id)) return null;
  if (typeof raw.country !== 'string' || !/^[A-Z]{2,3}$/.test(raw.country)) return null;
  const scalar = ['id', 'qid', 'country', 'nativeName', 'englishName', 'abbreviation', 'englishAbbreviation', 'website', 'color', 'founded', 'status', 'legalStatus', 'verifiedAt', 'position', 'epGroup', 'referenceEpGroup', 'governmentRole', 'quality'];
  const clone = Object.fromEntries(scalar.filter(key => typeof raw[key] === 'string').map(key => [key, raw[key]]));
  clone.status = ['active', 'inactive', 'defunct', 'uncertain'].includes(clone.status) ? clone.status : 'uncertain';
  for (const key of ['regions', 'aliases', 'formerNames', 'ideologies', 'secondaryColors', 'epGroups', 'europeanAffiliations', 'internationalAffiliations']) {
    clone[key] = Array.isArray(raw[key]) ? raw[key].filter(value => typeof value === 'string') : [];
  }
  for (const key of ['sources', 'wikipedia', 'results', 'relationships']) {
    clone[key] = Array.isArray(raw[key]) ? raw[key].filter(value => typeof value === 'string' || value && typeof value === 'object') : [];
  }
  clone.representation = raw.representation ?? null;
  clone.parliamentaryRepresentation = Array.isArray(raw.parliamentaryRepresentation)
    ? raw.parliamentaryRepresentation.filter((entry) => typeof entry?.chamber === 'string'
      && typeof entry.checkedAt === 'string' && Number.isInteger(entry.seats) && entry.seats > 0)
    : [];
  clone.logoSource = typeof raw.logoSource === 'string' ? raw.logoSource : null;
  try { clone.logo = sanitizeLogo(raw.logo); } catch { clone.logo = null; }
  try { clone.mapLogo = sanitizeLogo(raw.mapLogo); } catch { clone.mapLogo = null; }
  try { clone.mapLogoBase = sanitizeLogo(raw.mapLogoBase); } catch { clone.mapLogoBase = null; }
  const settings = raw.logoSettings;
  if (settings && typeof settings === 'object') {
    clone.logoSettings = {};
    for (const key of ['scale', 'x', 'y', 'padding']) if (Number.isFinite(settings[key])) clone.logoSettings[key] = settings[key];
    for (const key of ['crop', 'transparent']) if (typeof settings[key] === 'boolean') clone.logoSettings[key] = settings[key];
    if (['party', 'transparent', 'custom'].includes(settings.backgroundMode)) clone.logoSettings.backgroundMode = settings.backgroundMode;
    if (['auto', 'original', 'white', 'black'].includes(settings.contrast)) clone.logoSettings.contrast = settings.contrast;
    if (/^#[0-9a-f]{6}$/i.test(settings.background)) clone.logoSettings.background = settings.background;
    try { clone.logoSettings.variant = sanitizeLogo(settings.variant); } catch { /* Invalid variant is dropped. */ }
    if (Array.isArray(settings.variants)) clone.logoSettings.variants = settings.variants.flatMap(variant => {
      try { return typeof variant.name === 'string' ? [{ name: variant.name, src: sanitizeLogo(variant.src) }] : []; } catch { return []; }
    });
  }
  return clone;
}

function setExpanded(expanded) {
  document.querySelector('.workspace').classList.toggle('expanded', expanded);
  const toggle = $('expand-map');
  toggle.setAttribute('aria-pressed', String(expanded));
  toggle.title = expanded ? 'Restore side panels (Esc)' : 'Expand map';
}

function bindEvents() {
  $('expand-map').onclick = () => setExpanded($('expand-map').getAttribute('aria-pressed') !== 'true');
  compactScreen.addEventListener('change', () => setExpanded(false));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !document.querySelector('dialog[open]')) setExpanded(false);
  });
  const more = $('more-tools');
  const closeTools = () => more.setAttribute('aria-expanded', 'false');
  more.onclick = () => more.setAttribute('aria-expanded', String(more.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('click', event => {
    if (!more.contains(event.target)) closeTools();
  });
  compactScreen.addEventListener('change', closeTools);
  $('open-help').onclick = () => $('help-dialog').showModal();
  $('start-search').onclick = () => {
    toggleFinder(true);
    $('territory-search').focus();
    $('territory-search').select();
  };
  $('find-on-map').onclick = () => {
    if ($('find-on-map').getAttribute('aria-expanded') === 'true') toggleFinder(false);
    else $('start-search').click();
  };
  $('start-fill').onclick = () => {
    $('autofill-preview').checked = true;
    $('open-autofill').click();
  };
  $('start-import').onclick = () => {
    $('open-export').click();
    $('import-map').click();
  };
  $('retry-save').onclick = persist;
  $('copy-map-link').onclick = async () => {
    try {
      const map = structuredClone(config());
      for (const [territory, id] of Object.entries(map.selections)) map.selections[territory] = activeParty(id)?.id ?? id;
      const fragment = mapLinkPrefix + encodeURIComponent(JSON.stringify({ version: 1, map }));
      if (fragment.length > mapLinkLimit) throw new Error('Use map JSON for a map this large.');
      await navigator.clipboard.writeText(location.origin + location.pathname + fragment);
      showToast(selectedRecords().some(party => party.custom)
        ? 'Link copied. Share map JSON to include custom parties.'
        : 'Map link copied to clipboard');
    } catch (error) {
      showToast('Could not copy the map link. ' + error.message);
    }
  };
  window.addEventListener('hashchange', readMapLink);
  $('next-unpicked').onclick = () => {
    const id = nextUnpicked(config());
    if (id) openListed(id);
  };
  $('territory-list').addEventListener('click', event => {
    const button = event.target.closest('[data-territory]');
    if (button) openListed(button.dataset.territory);
  });
  const search = $('territory-search');
  const list = $('territory-list');
  search.addEventListener('input', () => {
    refreshTerritories();
    list.scrollTop = 0;
  });
  search.addEventListener('keydown', event => {
    if (event.isComposing || !['Enter', 'ArrowDown'].includes(event.key)) return;
    const match = list.querySelector('[data-match="exact"]') ?? list.querySelector('[data-match]');
    if (!match) return;
    event.preventDefault();
    if (event.key === 'Enter') {
      openListed(match.dataset.territory);
      if (!compactScreen.matches) list.querySelector('[aria-current]')?.focus();
    } else match.focus();
  });
  list.addEventListener('keydown', event => {
    if (!event.target.dataset.territory) return;
    if (event.key === 'ArrowDown') event.target.nextElementSibling?.focus();
    else if (event.key === 'ArrowUp') (event.target.previousElementSibling ?? search).focus();
    else if (event.key === 'Escape') search.focus();
    else return;
    event.preventDefault();
  });
  if ($('unpicked-only')) {
    $('unpicked-only').onclick = () => {
      const next = $('unpicked-only').getAttribute('aria-pressed') !== 'true';
      $('unpicked-only').setAttribute('aria-pressed', String(next));
      refreshTerritories();
      list.scrollTop = 0;
    };
  }
  for (const btn of document.querySelectorAll('[data-region-choice]')) {
    btn.onclick = () => {
      if (config().settings.region !== btn.dataset.regionChoice) {
        search.value = '';
        activeTerritory = null;
        databaseMode = false;
        list.scrollTop = 0;
      }
      updateMap(({ settings }) => {
        settings.region = btn.dataset.regionChoice;
        if (!colourModeAvailable(settings.colourMode, settings.region)) {
          settings.colourMode = defaults.colourMode;
          spotlight = null;
        }
      });
      map.resetView();
      toggleFinder(false);
    };
  }
  for (const btn of document.querySelectorAll('[data-mode-choice]')) {
    btn.onclick = () => updateMap(item => { item.mode = btn.dataset.modeChoice; });
  }
  for (const btn of document.querySelectorAll('[data-colour-choice]')) {
    btn.onclick = () => { spotlight = null; updateMap(item => { item.settings.colourMode = btn.dataset.colourChoice; }, false); };
  }
  const hoverPill = $('map-hover-pill');
  if (hoverPill) {
    const hoverDot = hoverPill.querySelector('.hover-dot');
    const hoverName = hoverPill.querySelector('.hover-name');
    const hoverParty = hoverPill.querySelector('.hover-party');
    let lastTarget, previewTimer;
    const placePreview = event => {
      const stage = hoverPill.parentElement.getBoundingClientRect();
      const box = event.type === 'focusin' ? event.target.getBoundingClientRect() : null;
      const x = (box ? box.left + box.width / 2 : event.clientX) - stage.left;
      const y = (box ? box.top + box.height / 2 : event.clientY) - stage.top;
      const left = x + 16 + hoverPill.offsetWidth > stage.width ? x - 16 - hoverPill.offsetWidth : x + 16;
      const top = y + 16 + hoverPill.offsetHeight > stage.height ? y - 16 - hoverPill.offsetHeight : y + 16;
      hoverPill.style.translate = `${Math.max(8, Math.min(left, stage.width - hoverPill.offsetWidth - 8))}px ${Math.max(8, top)}px`;
    };
    const showPreview = event => {
      if (event.pointerType === 'touch' || event.buttons) return;
      const target = event.target.closest?.('[data-territory]');
      if (!target) { hoverPill.hidden = true; return; }
      if (target === lastTarget && !hoverPill.hidden) return placePreview(event);
      clearTimeout(previewTimer);
      lastTarget = target;
      const id = target.dataset.territory;
      const item = territories.get(id);
      if (!item) { hoverPill.hidden = true; return; }
      const current = mapGame.active ? mapGame.blankMap(config()) : config();
      const pid = target.dataset.party || effectiveParty(current, id, item.country);
      const party = activeParty(pid);
      hoverDot.style.backgroundColor = current.styles[id]?.color || (party ? partyFill(party, current.settings) : current.settings.neutral);
      const source = party && current.settings.logos && localLogo(preferredLogo(party));
      hoverDot.replaceChildren();
      hoverDot.style.removeProperty('--logo-surface');
      const loadPreview = () => {
        if (hoverPill.hidden || !target.isConnected) return;
        const image = new Image();
        image.alt = '';
        image.addEventListener('load', () => presentCatalogLogo(image, party).catch(() => {}), { once:true });
        image.addEventListener('error', () => image.remove(), { once:true });
        hoverDot.append(image);
        image.src = source;
      };
      hoverName.textContent = current.styles[id]?.label || item.name;
      if (party) {
        const label = party.nativeName || party.englishName || party.abbreviation;
        const groups = partyEpGroups(party);
        const suffix = [party.abbreviation && party.abbreviation !== label ? `(${party.abbreviation})` : '', groups.length ? `[${groups.join(' / ')}]` : ''].filter(Boolean).join(' ');
        hoverParty.textContent = '· ' + label + (suffix ? ' ' + suffix : '');
      } else {
        hoverParty.textContent = mapGame.active ? '· Click to answer' : paint ? '· Click to paint' : '· Click to pick';
      }
      hoverPill.hidden = false;
      placePreview(event);
      if (source) {
        if (event.type === 'focusin') loadPreview();
        else previewTimer = setTimeout(loadPreview, 100);
      }
    };
    $('map-canvas').addEventListener('pointermove', showPreview);
    $('map-canvas').addEventListener('focusin', showPreview);
    $('map-canvas').addEventListener('focusout', () => { hoverPill.hidden = true; });
    $('map-canvas').addEventListener('pointerleave', () => { hoverPill.hidden = true; });
  }
  $('map-canvas').addEventListener('contextmenu', event => {
    const target = event.target.closest?.('[data-territory]');
    if (!target) return;
    event.preventDefault();
    if (mapGame.active) return;
    openContextMenu(event, target.dataset.territory);
  });
  $('map-canvas').addEventListener('dblclick', event => {
    if (paint || mapGame.active) return;
    const target = event.target.closest?.('[data-territory]');
    if (!target) return;
    const id = target.dataset.territory;
    if (territories.has(id)) { openTerritory(id); map.focusTerritory(id); }
  });
  document.addEventListener('click', event => {
    if (!event.target.closest?.('#map-context-menu')) closeContextMenu();
  });
  window.addEventListener('resize', closeContextMenu);
  window.addEventListener('keydown', event => {
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || document.querySelector('dialog[open]')) return;
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    if (event.key === 'Escape' && more.getAttribute('aria-expanded') === 'true') {
      closeTools();
      more.focus();
    } else if (event.key === '?') {
      event.preventDefault();
      $('open-help').click();
    } else if (event.key === '/') {
      event.preventDefault();
      const partySearch = document.querySelector('#party-panel input[type="search"]');
      const useParty = partySearch && !(compactScreen.matches && document.querySelector('.workspace').classList.contains('finding'));
      toggleFinder(!useParty);
      (useParty ? partySearch : $('territory-search')).focus();
    } else if (event.key.toLowerCase() === 'n') {
      const id = nextUnpicked(config());
      if (id) { event.preventDefault(); openTerritory(id); }
    } else if (event.key === '+' || event.key === '=') {
      event.preventDefault();
      map.zoomBy(1.25);
    } else if (event.key === '-') {
      event.preventDefault();
      map.zoomBy(0.8);
    } else if (event.key === '0') {
      event.preventDefault();
      map.resetView();
    } else if ((event.key === 'Delete' || event.key === 'Backspace') && activeTerritory && !databaseMode) {
      const item = territories.get(activeTerritory);
      if (item && explicitPartyId(config(), item)) {
        event.preventDefault();
        clearParty(item);
      }
    } else if (event.key.toLowerCase() === 'r' && activeTerritory && !databaseMode) {
      event.preventDefault();
      pickRandomPartyForActive();
    } else if (event.key === 'Escape') {
      closeContextMenu();
      if (stopMapMode()) return;
      if ($('pick-region').getAttribute('aria-pressed') === 'true') render();
      else if (databaseMode) { databaseMode = false; render(); }
      else if (activeTerritory) { activeTerritory = null; render(); }
    }
  });
  $('parent-country').onclick = () => openTerritory(territories.get(activeTerritory)?.country);
  $('pick-region').onclick = () => render(false, $('pick-region').getAttribute('aria-pressed') !== 'true');
  $('region-picker').onchange = event => openTerritory(event.target.value);
  $('country-mode').onchange = event => {
    const country = territories.get(activeTerritory)?.country;
    if (!country) return;
    updateMap(item => {
      if (item.mode !== 'custom') {
        const enabled = item.mode === 'regional';
        for (const territory of geography.countries) {
          if (territory.regions?.length) item.subdivisions[territory.id] = enabled;
        }
        item.mode = 'custom';
      }
      item.subdivisions[country] = event.target.checked;
    });
  };
  $('assemblies').onchange = event => updateMap(item => { item.settings.assemblies = event.target.checked; });
  $('consolidate').onchange = event => updateMap(item => { item.settings.consolidate = event.target.checked; });
  $('mode').onchange = event => updateMap(item => { item.mode = event.target.value; });
  $('maps').onchange = event => switchMap(event.target.value);
  $('new-map').onclick = () => copyOrCreate(false);
  $('duplicate-map').onclick = () => copyOrCreate(true);
  $('rename-map').onclick = () => confirmMap({ title: 'Rename map', name: config().name }, name => updateMap(item => { item.name = name; }));
  $('delete-map').onclick = () => {
    const item = config();
    confirmMap({
      title: 'Delete map', action: 'Delete', danger: true,
      note: 'Delete “' + item.name + '” from this device? You can restore it until you reload, close this tab or delete another map.'
    }, () => {
      const index = state.maps.indexOf(item);
      if (index < 0) return;
      lastDeleted = { item, index, journal: selectionsHistory.get(item.id) };
      state.maps.splice(index, 1);
      selectionsHistory.delete(item.id);
      if (!state.maps.length) {
        const blank = newMap();
        state.maps.push(blank);
        lastDeleted.blank = JSON.stringify(blank);
      }
      $('restore-map').textContent = 'Restore “' + item.name + '”';
      $('restore-map').hidden = false;
      switchMap(state.maps[Math.min(index, state.maps.length - 1)].id);
    });
  };
  $('restore-map').onclick = () => {
    if (!lastDeleted) return;
    const { item, index, journal, blank } = lastDeleted;
    if (blank && JSON.stringify(state.maps[0]) === blank) state.maps.shift();
    state.maps.splice(index, 0, item);
    if (journal) selectionsHistory.set(item.id, journal);
    lastDeleted = null;
    $('restore-map').hidden = true;
    switchMap(item.id);
    showToast('Map restored');
  };
  $('theme').onclick = () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    persist();
    render(false);
  };
  $('open-db').onclick = browseDatabase;
  if ($('random-party')) $('random-party').onclick = pickRandomPartyForActive;
  games = createGames({
    parties: catalogParties, territoryName: territoryNameForParty, showParty, toast: showToast,
    countries: () => new Map(geography.countries.map(country => [country.id, country])),
    link: () => location.origin + location.pathname,
    pickOnMap(party) {
      const id = territoryIdForParty(party);
      return id && (() => {
        openTerritory(id);
        assignParty(territories.get(id), party);
        map.focusTerritory(id);
      });
    },
    startMapGame,
  });
  mapGame = createMapGame($('map-bar'), {
    parties: catalogParties, territory: id => territories.get(id),
    countries() {
      const shown = new Set(mapUnits({ ...config(), mode: 'national', nationalScopes: {} }).map(unit => unit.selectionId));
      return regionCountries(config()).filter(country => shown.has(country.id));
    },
    draw(focus) {
      document.querySelector('.workspace').classList.add('playing');
      render(false);
      if (focus) map.focusTerritory(focus);
      else map.resetView();
    },
    leave() {
      document.querySelector('.workspace').classList.remove('playing');
      // Drawing at the restored size moves the view, so the saved one is put back last.
      const { view } = config();
      render();
      config().view = view;
      map.setView(view);
    },
  });
  $('open-quiz').onclick = () => games.open();
  $('open-stats').onclick = () => { renderStats(); $('stats-dialog').showModal(); };
  if ($('copy-stats')) {
    $('copy-stats').onclick = async () => {
      try {
        await navigator.clipboard.writeText(buildStatsSummaryText());
        showToast('Map summary copied to clipboard');
      } catch {
        showToast('Could not copy the map summary');
      }
    };
  }
  let autofillOrganizations;
  if ($('open-autofill')) {
    $('autofill-dialog').onchange = () => { $('fill-feedback').textContent = ''; };
    $('open-autofill').onclick = () => {
      $('fill-feedback').textContent = '';
      autofillOrganizations = populateAutofillAffiliations();
      $('autofill-dialog').showModal();
    };
  }
  const chooseFromMatches = list => {
    if (!list.length) return null;
    if ($('autofill-random-tie')?.checked) return list[Math.floor(Math.random() * list.length)];
    return [...list].sort(comparePartySize)[0];
  };
  const pickMainOpposition = (list, territory) => {
    for (const role of ['main-opposition', 'opposition']) {
      const matches = list.filter(party => roleIn(party, territory) === role).sort(comparePartySize);
      if (matches.length) return matches[0];
    }
    return null;
  };
  const pickOldest = list => {
    const dated = list.filter(party => foundedYear(party) !== null);
    if (!dated.length) return chooseFromMatches(list);
    const first = Math.min(...dated.map(foundedYear));
    return chooseFromMatches(dated.filter(party => foundedYear(party) === first));
  };
  if ($('autofill-largest')) {
    $('autofill-largest').onclick = () => runAutofill('Largest party or group', (list, territory) => pickRankedForTerritory(list, territory, 0));
  }
  if ($('autofill-second')) {
    $('autofill-second').onclick = () => runAutofill('Runner-up (#2)', (list, territory) => pickRankedForTerritory(list, territory, 1));
  }
  const matchRules = {
    'autofill-coalition': coalitionPartners,
    'autofill-smallest': smallestInParliament,
    'autofill-most-left': (list, territory) => outermostInParliament(list, territory, -1),
    'autofill-most-right': (list, territory) => outermostInParliament(list, territory, 1),
    'autofill-members': mostMembers,
  };
  for (const [id, matches] of Object.entries(matchRules)) {
    $(id).onclick = () => runAutofill($(id).textContent, (list, territory) => chooseFromMatches(matches(list, territory)));
  }
  $('autofill-third').onclick = () => runAutofill('Third largest (#3)', (list, territory) => pickRankedForTerritory(list, territory, 2));
  $('autofill-role-apply').onclick = () => {
    const role = $('autofill-role');
    runAutofill(role.selectedOptions[0].text, (list, territory) => chooseFromMatches(withRole(list, territory, role.value)));
  };
  $('autofill-founded').replaceChildren(...foundingPeriods.map(({ key, label }) => new Option(label, key)));
  $('autofill-founded-apply').onclick = () => {
    const period = $('autofill-founded').value;
    runAutofill('Founded ' + $('autofill-founded').selectedOptions[0].text.toLowerCase(), list => chooseFromMatches(foundedIn(list, period)));
  };
  if ($('autofill-ep-largest')) {
    $('autofill-ep-largest').onclick = () => runAutofill('Largest EP party (EU-27)', (list, territory) => pickEpForTerritory(list, territory));
  }
  if ($('autofill-main-gov')) {
    $('autofill-main-gov').onclick = () => runAutofill('Governing group', pickMainGovernment);
  }
  if ($('autofill-main-opp')) {
    $('autofill-main-opp').onclick = () => runAutofill('Main opposition group', pickMainOpposition);
  }
  if ($('autofill-oldest')) {
    $('autofill-oldest').onclick = () => runAutofill('Oldest party', pickOldest);
  }
  if ($('autofill-newest')) {
    $('autofill-newest').onclick = () => runAutofill('Newest party', list => {
      if (!list.length) return null;
      const dated = list.filter(p => foundedYear(p) !== null);
      if (!dated.length) return chooseFromMatches(list);
      const maxYear = Math.max(...dated.map(foundedYear));
      return chooseFromMatches(dated.filter(p => foundedYear(p) === maxYear));
    });
  }
  if ($('autofill-random-parl')) {
    $('autofill-random-parl').onclick = () => runAutofill('Random parliamentary', (list, territory) => {
      if (!list.length) return null;
      const parl = list.filter(p => partySeats(p) > 0);
      if (parl.length) return parl[Math.floor(Math.random() * parl.length)];
      const any = list.filter(p => partyAnySeats(p) > 0);
      if (any.length) return any[Math.floor(Math.random() * any.length)];
      return pickRankedForTerritory(list, territory, 0);
    });
  }
  if ($('autofill-random')) {
    $('autofill-random').onclick = () => runAutofill('Random (all)', list => list.length ? list[Math.floor(Math.random() * list.length)] : null);
  }
  if ($('autofill-ep-apply')) {
    $('autofill-ep-apply').onclick = () => {
      const ep = $('autofill-ep').value;
      runAutofill(ep, list => chooseFromMatches(list.filter(p => partyEpGroups(p).includes(ep))));
    };
  }
  if ($('autofill-affiliation-apply')) {
    $('autofill-affiliation-apply').onclick = () => {
      const aff = $('autofill-affiliation').value;
      if (!aff) return;
      const organization = autofillOrganizations?.get(aff);
      if (organization) {
        autofillOrganization(organization, chooseFromMatches);
        return;
      }
      runAutofill(aff.split(' / ')[0], list => chooseFromMatches(list.filter(party => hasAffiliation(party, aff))), { withFactions: true });
    };
  }
  if ($('autofill-ideology-apply')) {
    $('autofill-ideology-apply').onclick = () => {
      const ideo = $('autofill-ideology').value;
      if (!ideo) return;
      runAutofill(ideo, list => chooseFromMatches(list.filter(p => ideologiesOf(p).includes(ideo))), { withFactions: true });
    };
  }
  if ($('autofill-position-apply')) {
    $('autofill-position-apply').onclick = () => {
      const pos = $('autofill-position').value;
      runAutofill($('autofill-position').selectedOptions[0].text, list => chooseFromMatches(
        pos.endsWith('-side') ? onSide(list, pos) : list.filter(p => positionKey(p.position) === pos)));
    };
  }
  if ($('autofill-color-apply')) {
    $('autofill-color-apply').onclick = () => {
      const fam = $('autofill-color').value;
      runAutofill('Color: ' + $('autofill-color').selectedOptions[0].text, list => chooseFromMatches(list.filter(p => colorFamilyOf(p.color) === fam)));
    };
  }
  for (const button of document.querySelectorAll('[data-starter]')) {
    button.onclick = () => runAutofill(button.textContent, {
      governing: pickMainGovernment,
      largest: (list, territory) => pickRankedForTerritory(list, territory, 0),
      opposition: pickMainOpposition,
      oldest: pickOldest,
    }[button.dataset.starter], { emptyOnly: true });
  }
  bindSearch();
  bindCompare();
  $('map-status-close').onclick = stopMapMode;
  $('undo').onclick = () => traverseHistory('undo');
  $('redo').onclick = () => traverseHistory('redo');
  $('reset').onclick = () => confirmMap({
    title: 'Clear map', action: 'Clear map', danger: true,
    note: 'This removes all picks and territory styles from “' + config().name + '”, including areas outside this view. Map settings and other saved maps stay unchanged.'
  }, () => {
    updateMap(item => { item.selections = {}; item.nationalScopes = {}; item.styles = {}; });
    showToast('Map cleared. Use Undo to reverse it.');
  });
  $('zoom-in').onclick = () => map.zoomBy(1.25);
  $('zoom-out').onclick = () => map.zoomBy(0.8);
  $('reset-view').onclick = () => map.resetView();
  document.addEventListener('keydown', event => {
    if ((!event.ctrlKey && !event.metaKey) || event.altKey || event.target.matches?.('input, textarea, select, [contenteditable]') || document.querySelector('dialog[open]')) return;
    const key = event.key.toLowerCase();
    if (key !== 'z' && key !== 'y') return;
    event.preventDefault();
    traverseHistory(key === 'y' || event.shiftKey ? 'redo' : 'undo');
  });
  document.querySelectorAll('[data-close]').forEach(button => { button.onclick = () => button.closest('dialog').close(); });
  $('open-settings').onclick = () => { settingsFields(); $('settings-dialog').showModal(); };
  $('territory-style').onclick = () => {
    const current = config();
    const item = territories.get(activeTerritory);
    const style = current.styles[item.id] ?? {};
    $('territory-style-title').textContent = 'Customize ' + item.name;
    $('custom-label').value = style.label ?? '';
    const party = activeParty(effectiveParty(current, item.id, item.country));
    $('custom-color').value = style.color ?? (party ? partyFill(party, current.settings) : current.settings.neutral);
    $('territory-dialog').showModal();
  };
  $('save-territory-style').onclick = () => {
    updateMap(item => { item.styles[activeTerritory] = { color: $('custom-color').value, label: $('custom-label').value.trim() }; }, false);
    $('territory-dialog').close();
  };
  $('clear-territory-style').onclick = () => {
    updateMap(item => { delete item.styles[activeTerritory]; }, false);
    $('territory-dialog').close();
  };
  const formatHelp = {
    PNG: 'Keeps text and borders sharp. Use for slides or sharing at full resolution.',
    SVG: 'Scale borders and text without losing detail. Embedded bitmap logos keep their original resolution.',
    JPEG: 'Smaller files for sharing. Transparent areas are filled with white.',
    WebP: 'Compact images for websites, with optional transparency.',
    PDF: 'One page with a JPEG image of the map. Transparent areas are filled with white.',
  };
  function updateExportFormat() {
    const format = $('export-format').value;
    $('format-help').textContent = formatHelp[format];
    $('quality-field').hidden = !['JPEG', 'WebP', 'PDF'].includes(format);
    $('transparent-field').hidden = ['JPEG', 'PDF'].includes(format);
    $('download-image').textContent = 'Download ' + format;
    $('export-status').textContent = '';
  }
  $('export-format').onchange = updateExportFormat;
  $('open-export').onclick = () => {
    mapGame.stop();
    updateExportFormat();
    const { width, height, transparent } = config().settings;
    $('export-width').value = width;
    $('export-height').value = height;
    $('export-transparent').checked = transparent;
    $('size-preset').value = [...$('size-preset').options].some(option => option.value === [width, height].join(',')) ? [width, height].join(',') : '';
    $('export-status').textContent = '';
    $('export-dialog').showModal();
  };
  $('size-preset').onchange = event => {
    if (!event.target.value) return;
    const [width, height] = event.target.value.split(',');
    $('export-width').value = width;
    $('export-height').value = height;
  };
  const exportDimensions = () => {
    const width = $('export-width').valueAsNumber;
    const height = $('export-height').valueAsNumber;
    if (!Number.isInteger(width) || !Number.isInteger(height) || !$('export-width').checkValidity() || !$('export-height').checkValidity()) throw new Error('Enter whole-number dimensions from 120 to 8192 pixels.');
    return { width, height, transparent: $('export-transparent').checked };
  };
  for (const id of ['size-preset', 'export-width', 'export-height', 'export-transparent']) {
    $(id).addEventListener('change', () => {
      if (id.startsWith('export-') && id !== 'export-transparent') $('size-preset').value = '';
      try { updateMap(item => Object.assign(item.settings, exportDimensions()), false); } catch { /* Incomplete dimensions remain editable. */ }
    });
  }
  $('download-image').onclick = async () => {
    $('download-image').disabled = true;
    $('export-status').textContent = 'Preparing image…';
    try {
      const format = $('export-format').value;
      await exportMap(map.svg, {
        ...exportDimensions(), filename: config().name, format: format.toLowerCase(),
        transparent: !$('transparent-field').hidden && $('export-transparent').checked,
        quality: Number($('export-quality').value),
      });
      $('export-status').textContent = format + ' download started.';
      showToast('Map download started');
    } catch (error) {
      $('export-status').textContent = error.message;
    } finally { $('download-image').disabled = false; }
  };
  if ($('copy-image')) {
    $('copy-image').onclick = async () => {
      $('copy-image').disabled = true;
      $('export-status').textContent = 'Rendering PNG…';
      try {
        if (!navigator.clipboard?.write || typeof ClipboardItem === 'undefined') {
          throw new Error('Clipboard image copy is not supported in this browser.');
        }
        const blob = await buildMapExport(map.svg, { ...exportDimensions(), format: 'png' });
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
        $('export-status').textContent = 'PNG copied to clipboard.';
        showToast('PNG copied to clipboard');
      } catch (error) {
        $('export-status').textContent = error.message;
      } finally { $('copy-image').disabled = false; }
    };
  }
  $('download-map').onclick = () => {
    const item = structuredClone(config());
    for (const [territory, id] of Object.entries(item.selections)) item.selections[territory] = activeParty(id)?.id ?? id;
    exportJson({ version: 1, map: item, parties: selectedRecords() }, item.name);
  };
  for (const [id, format] of [['download-territories', 'csv'], ['territories-json', 'json'], ['territories-md', 'md']]) {
    $(id).onclick = () => exportTerritories(visibleTerritories(geography, config()), activeParty,
      config().name, format, $('picked-only').checked);
  }
  $('download-csv').onclick = () => exportSelectedParties(selectedRecords(), 'csv');
  $('download-parties').onclick = () => exportSelectedParties(selectedRecords(), 'json');
  $('import-map').onclick = () => $('import-file').click();
  $('import-file').onchange = event => {
    const file = event.target.files[0];
    event.target.value = '';
    if (file) importFile(file);
  };
  $('backup-all').onclick = () => {
    exportJson(createBackup(state), 'partymapper-backup-' + new Date().toISOString().slice(0, 10));
    showToast(`Backed up ${state.maps.length} ${state.maps.length === 1 ? 'map' : 'maps'}`);
  };
  // Images dropped on a logo field keep the browser's own behavior.
  const droppedFile = event => [...(event.dataTransfer?.items ?? [])].some(item => item.kind === 'file' && !item.type.startsWith('image/'));
  window.addEventListener('dragover', event => {
    if (!droppedFile(event)) return;
    event.preventDefault();
    $('drop-hint').hidden = false;
  });
  window.addEventListener('dragleave', event => { if (!event.relatedTarget) $('drop-hint').hidden = true; });
  window.addEventListener('drop', event => {
    $('drop-hint').hidden = true;
    if (!droppedFile(event)) return;
    event.preventDefault();
    importFile(event.dataTransfer.files[0]);
  });
}

async function importFile(file) {
  try {
    const payload = await importJson(file);
    if (payload.kind === BACKUP_KIND) {
      const first = state.maps.length;
      let ready = false;
      const added = restoreBackup(state, payload, item => {
        if (!ready) rebuildCatalog();
        ready = true;
        migrateEuropartySelections(item);
      });
      rebuildCatalog();
      switchMap(state.maps[first]?.id ?? state.activeId);
      showToast(`Added ${added.maps} ${added.maps === 1 ? 'map' : 'maps'}, ${added.parties} custom parties and ${added.edits} party edits` +
        (added.skipped ? `. ${added.skipped} already here.` : ''));
    } else {
      if (payload.version !== undefined && payload.version !== 1) throw new Error('This map version is unsupported.');
      const item = normalizeMap(payload.map ?? payload);
      if (Array.isArray(payload.parties)) {
        const packageIds = new Set(Object.values(item.selections));
        for (const value of payload.parties) {
          const party = safePortableParty(value);
          if (party && packageIds.has(party.id) && !activeParty(party.id)) state.custom[party.id] = { ...party, custom: true };
        }
      }
      rebuildCatalog();
      migrateEuropartySelections(item);
      state.maps.push(item);
      switchMap(item.id);
      showToast(`Imported “${item.name}”`);
    }
    $('export-dialog').close();
  } catch (error) {
    $('export-status').textContent = error.message;
    if (!$('export-dialog').open) showToast('Could not import the file. ' + error.message);
  }
}

async function start() {
  const values = await Promise.all([
    loadGeography(), openWorkspace(), localData('/data/parties.json', []),
    localData('/data/curated-left.json', []), localData('/data/logo-index.json', {}),
    localData('/data/review.json', []), localData('/data/territory-parties.json', []),
    localData('/data/north-america-parties.json', []), localData('/data/world-parties.json', []),
    localData('/data/transnational-parties.json', []), localData('/data/ppdb.json', []),
    localData('/data/ruling-list.json', null),
    localData('/data/europe-profiles.json', {}), localData('/data/internationals.json', []),
    localData('/data/parliaments.json', []), localData('/data/affiliates.json', []), localData('/data/legislators.json', {}),
    localData('/data/affiliate-parties.json', []), localData('/data/ideology-evidence.json', {}),
    localData('/data/listed-parties.json', []), localData('/data/international-history.json', {}),
    localData('/data/international-roster-review.json', {}),
  ]);
  const [geo, database, seed, left, localLogos, candidates, localTerritories, northAmerica, worldParties, transnational, profiles, roster, research, registry, chambers, organizations, legislators, affiliateParties, evidence, listedParties, history, rosterReview] = values;
  internationalReview = rosterReview;
  internationalHistory = history;
  seatData = { chambers, organizations, legislators };
  internationals = Array.isArray(registry) ? registry : [];
  ideologyEvidence = evidence;
  europeanProfiles = research;
  rulingList = roster;
  geography = { ...geo, countries: [...geo.countries].sort((a, b) => sortNames.compare(a.name, b.name)) };
  store = database;
  state = store.state;
  state.maps.forEach(migrateRegionSelections);
  imported = Array.isArray(seed) ? seed : seed.parties ?? [];
  curated = [
    ...localTerritories,
    ...(Array.isArray(northAmerica) ? northAmerica : northAmerica.parties ?? []),
    ...(Array.isArray(worldParties) ? worldParties : worldParties.parties ?? []),
    ...(Array.isArray(left) ? left : left.parties ?? []),
    ...listedParties,
    ...affiliateParties,
  ];
  const coalitionRows = coalitionCatalog(imported, curated);
  const reviewedIds = new Map(coalitionRows.flatMap(row => (row.aliasIds ?? []).map(alias => [alias, row.id])));
  curated.push(...transnationalRecords(transnational, [...imported, ...curated]));
  curated.push(...coalitionRows);
  logos = localLogos.logos ?? localLogos;
  review = Array.isArray(candidates) ? candidates : candidates.parties ?? [];
  ppdbProfiles = profiles;
  for (const row of profiles) {
    const candidate = ppdbCandidate(row);
    const target = reviewedIds.get(row.target || candidate.id) || row.target;
    ppdb.set(target || candidate.id, row);
    if (!target) review.push(candidate);
  }
  for (const country of geography.countries) {
    territories.set(country.id, { ...country, country: country.id });
    for (const region of [...(country.regions ?? []), ...overlappingAssemblies(country)]) territories.set(region.id, { ...region, country: country.id });
  }
  rebuildCatalog();
  const mapsMigrated = state.maps.map(migrateEuropartySelections).some(Boolean);
  map = createMap($('map-canvas'), { geography, onSelect: selectOnMap, onViewChange(view, reason) {
    if (mapGame.active) return; // The game moves the map, but the saved view stays.
    config().view = view;
    // The failed-save message can wrap the footer and resize the map. Retain
    // the adjusted view for Retry without letting that resize retry the write.
    if (reason === 'layout') {
      if (pendingSave) {
        pendingSave.layoutChanged = true;
        return;
      }
      if (!$('retry-save').hidden) return;
    }
    persist();
  } });
  partyPanel = createPartyPanel($('party-panel'), {
    hierarchy,
    select(id) {
      const territory = territories.get(activeTerritory);
      const party = activeParty(id);
      assignParty(territory, party);
    },
    clear() { clearParty(territories.get(activeTerritory)); },
    favorite(id) {
      state.favorites = state.favorites.includes(id) ? state.favorites.filter(item => item !== id) : [...state.favorites, id];
      persist();
      renderPanel();
    },
    affiliations: party => parliament.profile(party),
    upsert: editParty,
    archive(id) { const party = activeParty(id); if (party) editParty({ ...party, archived: true, previousStatus: party.status, status: 'inactive' }); },
    restore(id) { const party = activeParty(id); if (party) editParty({ ...party, archived: false, status: party.previousStatus ?? 'active', mergedInto: null }); },
    merge(fromId, toId) {
      const previous = activeParty(fromId);
      const target = activeParty(toId);
      if (!previous || !target || previous.id === target.id || previous.country !== target.country) return;
      for (const item of state.maps) {
        for (const [territory, id] of Object.entries(item.selections)) if (activeParty(id)?.id === previous.id) item.selections[territory] = target.id;
      }
      state.favorites = [...new Set(state.favorites.map(id => id === previous.id ? target.id : id))];
      editParty({ ...previous, mergedInto: target.id, archived: true, previousStatus: previous.status, status: 'inactive' });
    },
    openRegion(regionId) { openTerritory(regionId); },
    clearRegion(regionId) { clearParty(territories.get(regionId)); },
    openDatabase: browseDatabase,
    closeDatabase() { databaseMode = false; toggleFinder(false); render(); }
  });
  bindEvents();
  render();
  if (config().view && map.setView) map.setView(config().view);
  document.querySelector('.workspace').setAttribute('aria-busy', 'false');
  $('save-status').textContent = 'Local workspace';
  if (mapsMigrated) persist();
  readMapLink();
}

start().catch(error => {
  $('save-status').textContent = error.message;
  $('party-panel').textContent = 'PartyMapper could not open the local workspace. ' + error.message;
  console.error(error);
});
