import { displayColor, newMap, normalizeMap, migrateRegionSelections, subdivided, scopedSplit, inheritedParty, effectiveParty, regionalOverride, assignNationalParty, assignRegionalParty, removeRegionalOverride, isSeparateTerritory, isLatinAmericaCountry, mergeCatalog, openWorkspace } from './state.js';
import { createMap, loadGeography, visibleTerritories } from './map.js';
import { createPartyPanel, normalizeSearch, partyCanBeSelected, partyIsAvailable, sanitizeLogo } from './parties.js';
import { exportMap, buildMapExport, exportJson, importJson, exportSelectedParties, exportTerritories } from './export.js';
import { defaults } from './state.js';
import { flagIcon } from './flags.js';
import { organizationAffiliation, retiredEuropartyAffiliation, transnationalPartyKey, transnationalRecords } from './transnational.js';

const $ = id => document.getElementById(id);
const selectionsHistory = new Map();
const territories = new Map();
const sortNames = new Intl.Collator('en', { sensitivity: 'base' });
let geography, store, state, map, partyPanel, catalog, imported, curated, review, logos;
let activeTerritory = null;
let databaseMode = false;
let saveNumber = 0;
let lastDeleted = null;
const config = () => state.maps.find(item => item.id === state.activeId);
const countryFor = item => territories.get(item.country);
const activeParty = id => catalog.lookup(id);
const isRegion = item => Boolean(item && item.id !== item.country && !isSeparateTerritory(item));
const selectableRegions = country => (country?.regions ?? []).filter(region => !region.selectionId || region.selectionId === region.id || isSeparateTerritory(region));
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

function rebuildCatalog() {
  const resolvedReview = review.filter(party => party.mergedInto || Object.hasOwn(state.overrides, party.id));
  const custom = Object.fromEntries(Object.entries(state.custom ?? {}).filter(([id]) => !retiredEuropartyAffiliation(id)));
  const merged = mergeCatalog([...imported, ...resolvedReview], curated, state.overrides, custom, logos);
  for (const [alias, id] of merged.aliases) merged.parties.set(alias, merged.parties.get(id));
  state.favorites = [...new Set(state.favorites.map(id => merged.aliases.get(id) ?? id))];
  catalog = merged;
}

function regionCountries(current) {
  const regionView = current?.settings?.region ?? 'world';
  const base = geography.countries.filter(country => {
    const cont = country.continent ?? 'EU';
    if (regionView === 'europe') return cont === 'EU';
    if (regionView === 'north-america') return cont === 'NA';
    if (regionView === 'latin-america') return isLatinAmericaCountry(country);
    return true;
  });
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
        const c1 = displayColor(ranked[0].party);
        const c2 = ranked[1] ? displayColor(ranked[1].party) : null;
        if (c2) swatch.style.background = `linear-gradient(135deg, ${c1} 50%, ${c2} 50%)`;
        else swatch.style.backgroundColor = c1;
        const name = document.createElement('span');
        name.textContent = item.name;
        const abbreviation = document.createElement('small');
        const primary = ranked[0].party.abbreviation || '✓';
        abbreviation.textContent = ranked.length > 1 ? `${primary} +${ranked.length - 1}` : primary;
        row.append(swatch, name, abbreviation);
      } else {
        swatch.style.backgroundColor = current.styles[item.id]?.color || (party ? displayColor(party) : current.settings.neutral);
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
  const sequence = ++saveNumber;
  window.addEventListener('beforeunload', warnUnsaved);
  $('retry-save').hidden = true;
  $('save-status').removeAttribute('title');
  $('save-status').textContent = 'Saving…';
  try {
    await store.save(state);
    if (sequence !== saveNumber) return;
    window.removeEventListener('beforeunload', warnUnsaved);
    $('save-status').textContent = 'Saved locally';
  } catch (error) {
    if (sequence !== saveNumber) return;
    $('retry-save').hidden = false;
    $('save-status').textContent = 'Save failed. Retry or save map JSON from Export map.';
    $('save-status').title = error?.message || 'Local storage unavailable';
  }
}

function updateMap(change, redrawPanel = true) {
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
  const journal = history();
  const snapshot = journal[direction].pop();
  if (!snapshot) return;
  journal[direction === 'undo' ? 'redo' : 'undo'].push(config());
  state.maps[state.maps.indexOf(config())] = snapshot;
  persist();
  render();
}

const compactScreen = matchMedia('(max-width: 860px)');
function showPanel(panel) {
  document.querySelector('.workspace').dataset.panel = panel;
  for (const button of document.querySelectorAll('.panel-nav button')) {
    button.setAttribute('aria-pressed', String(button.dataset.panel === panel));
  }
  if (compactScreen.matches) window.scrollTo(0, 0);
}

function openTerritory(id) {
  if (!territories.has(id)) return;
  setExpanded(false);
  activeTerritory = id;
  databaseMode = false;
  showPanel('parties');
  render();
  if (compactScreen.matches) $('party-panel').scrollTop = 0;
}

function renderScopeNavigation(item, parent, current) {
  const areas = selectableRegions(parent);
  const show = !databaseMode && item && areas.length > 0 &&
    (!isSeparateTerritory(item) || regionCountries(current).some(country => country.id === parent.id));
  $('selection-scope').hidden = !show;
  $('selection-scope-hint').hidden = true;
  if (!show) return;
  const national = $('parent-country');
  national.setAttribute('aria-pressed', String(item.id === parent.id));
  national.setAttribute('aria-label', `National selection for ${parent.name}`);
  const picker = $('region-picker');
  picker.replaceChildren(new Option(`Choose a region (${areas.length})`, ''));
  picker.options[0].disabled = true;
  for (const [label, separate] of [['Regions', false], ['Separate ballots', true]]) {
    const group = document.createElement('optgroup');
    group.label = label;
    for (const region of areas.filter(region => isSeparateTerritory(region) === separate).sort((a, b) => sortNames.compare(a.name, b.name))) {
      const unit = territories.get(region.id);
      const own = activeParty(explicitPartyId(current, unit));
      const effective = separate ? own : activeParty(effectiveParty(current, region.id, parent.id));
      const party = own ?? effective;
      const visible = separate || subdivided(current, parent.id) || current.nationalScopes?.[parent.id]?.includes(region.id);
      const status = party ? (party.abbreviation || party.nativeName) + (own ? (visible ? '' : ' · saved') : ' · inherited') : 'Unpicked';
      group.append(new Option(`${region.name} — ${status}`, region.id));
    }
    if (group.children.length) picker.append(group);
  }
  picker.value = item.id === parent.id ? '' : item.id;
  const hint = $('selection-scope-hint');
  const hiddenOverride = isRegion(item) && !subdivided(current, parent.id) && !current.nationalScopes?.[parent.id]?.includes(item.id);
  const help = item.id === parent.id && regularRegions(parent).length
    ? 'National picks fill regions without their own pick.'
    : hiddenOverride ? 'Pick a party to show this region individually on the map.'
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
  $('territory-kind').textContent = databaseMode ? 'Catalog' : isSeparate ? 'Separate ballot' : regional ? 'Regional selection' : item ? 'National selection' : 'Selection';
  renderScopeNavigation(item, parent, current);
  $('country-mode-label').hidden = databaseMode || isSeparate || !hasRegularRegions;
  $('country-mode').checked = Boolean(parent && subdivided(current, parent.id));
  $('territory-style').hidden = databaseMode || !item;
  if ($('random-party')) $('random-party').hidden = databaseMode || !item;
  const starting = !databaseMode && !item;
  $('start-guide').hidden = !starting;
  $('party-panel').hidden = starting;
  const unique = [...new Set(catalog.parties.values())].filter(party => !party.mergedInto || databaseMode);
  if (databaseMode) unique.push(...review.filter(party => !activeParty(party.id))
    .map(party => ({ ...party, ...(logos[party.id] ?? {}) })));
  if (!databaseMode && !item) {
    partyPanel.render({ territory: null, database: false, parties: [], favorites: [] });
    return;
  }
  const relatedParty = unique.find(party => party.country === 'SE' && party.nativeName?.toLowerCase() === 'kommunistiska partiet');
  const panelTerritory = databaseMode ? null : item;
  const regionNames = Object.fromEntries(geography.countries.flatMap(country => (country.regions ?? []).map(region => [region.id, region.name])));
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
  const units = visibleTerritories(geography, current).filter(unit => !unit.hideMarker);
  const after = units.findIndex(unit => unit.selectionId === activeTerritory) + 1;
  const available = [...new Set(catalog.parties.values())].filter(party => party.status === 'active' && !party.mergedInto);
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

const EP_COLORS = {
  'EPP': '#3399FF', 'S&D': '#E11D48', 'PfE': '#1E3A8A', 'ECR': '#0284C7',
  'Renew': '#EAB308', 'Greens/EFA': '#16A34A', 'The Left': '#B91C1C',
  'ESN': '#334155', 'NI': '#64748B', 'Unaffiliated': '#94A3B8'
};
const POSITION_ORDER = [
  ['far-left', 'Far-left', '#991B1B'],
  ['left', 'Left', '#DC2626'],
  ['centre-left', 'Centre-left', '#F43F5E'],
  ['centre', 'Centre', '#EAB308'],
  ['centre-right', 'Centre-right', '#3B82F6'],
  ['right', 'Right', '#1D4ED8'],
  ['far-right', 'Far-right', '#1E293B'],
  ['syncretic', 'Syncretic / Other', '#8B5CF6']
];

function partyEpGroups(party) {
  if (Array.isArray(party?.epGroups) && party.epGroups.length) return party.epGroups;
  const single = party?.epGroup || party?.europeanParliamentGroup;
  return single ? [single] : [];
}

function renderStats() {
  const body = $('stats-body');
  if (!body) return;
  const current = config();
  const visible = visibleTerritories(geography, current).filter(unit => !unit.hideMarker);
  const picked = visible.filter(unit => activeParty(unit.partyId));
  const uniqueParties = new Set(picked.map(u => activeParty(u.partyId).id));
  const epCounts = new Map();
  const posCounts = new Map();
  const govCounts = new Map();
  const ideoCounts = new Map();
  const affCounts = new Map();
  const GOV_ORDER = [
    ['main-government', 'Main government', '#16A34A'],
    ['government', 'In government', '#4ADE80'],
    ['main-opposition', 'Main opposition', '#F59E0B'],
    ['opposition', 'In opposition', '#FBBF24'],
    ['extra', 'Extra-parliamentary', '#94A3B8'],
  ];
  for (const unit of picked) {
    const party = activeParty(unit.partyId);
    const groups = partyEpGroups(party);
    for (const ep of (groups.length ? groups : ['Unaffiliated'])) {
      epCounts.set(ep, (epCounts.get(ep) ?? 0) + 1);
    }
    const roleKey = GOV_ORDER.some(([k]) => k === party.governmentRole) ? party.governmentRole : 'extra';
    govCounts.set(roleKey, (govCounts.get(roleKey) ?? 0) + 1);
    const posRaw = String(party.position || '').toLowerCase().trim();
    const posKey = POSITION_ORDER.some(([k]) => k === posRaw) ? posRaw : 'syncretic';
    posCounts.set(posKey, (posCounts.get(posKey) ?? 0) + 1);
    for (const ideo of party.ideologies ?? []) ideoCounts.set(ideo, (ideoCounts.get(ideo) ?? 0) + 1);
    for (const aff of [...(party.europeanAffiliations ?? []), ...(party.internationalAffiliations ?? [])]) {
      affCounts.set(aff, (affCounts.get(aff) ?? 0) + 1);
    }
  }
  body.replaceChildren();
  const kpi = document.createElement('div');
  kpi.className = 'stats-kpis';
  const pct = visible.length ? Math.round((picked.length / visible.length) * 100) : 0;
  for (const [val, label] of [
    [`${picked.length} / ${visible.length}`, `Territories (${pct}%)`],
    [String(uniqueParties.size), 'Unique parties'],
    [String([...epCounts.keys()].filter(k => k !== 'Unaffiliated').length), 'EP groups']
  ]) {
    const card = document.createElement('div');
    card.className = 'stats-kpi';
    const strong = document.createElement('strong');
    strong.textContent = val;
    const span = document.createElement('span');
    span.textContent = label;
    card.append(strong, span);
    kpi.append(card);
  }
  body.append(kpi);

  if (!picked.length) {
    const empty = document.createElement('p');
    empty.className = 'empty-note';
    empty.textContent = 'Pick parties on the map to see a live breakdown by European Parliament group, political spectrum, and ideology.';
    body.append(empty);
    return;
  }

  const addBarSection = (title, items) => {
    const sec = document.createElement('section');
    sec.className = 'stats-section';
    const h3 = document.createElement('h3');
    h3.textContent = title;
    sec.append(h3);
    const bar = document.createElement('div');
    bar.className = 'stats-stacked-bar';
    const legend = document.createElement('div');
    legend.className = 'stats-legend';
    const total = items.reduce((sum, item) => sum + item.count, 0) || 1;
    for (const { label, count, color } of items) {
      const seg = document.createElement('span');
      seg.style.width = ((count / total) * 100).toFixed(2) + '%';
      seg.style.backgroundColor = color;
      seg.title = `${label}: ${count}`;
      bar.append(seg);
      const row = document.createElement('span');
      row.className = 'stats-legend-item';
      const dot = document.createElement('i');
      dot.style.backgroundColor = color;
      row.append(dot, `${label} `, Object.assign(document.createElement('b'), { textContent: String(count) }));
      legend.append(row);
    }
    sec.append(bar, legend);
    body.append(sec);
  };

  const epItems = [...epCounts.entries()]
    .sort((a, b) => (a[0] === 'Unaffiliated') - (b[0] === 'Unaffiliated') || b[1] - a[1])
    .map(([label, count]) => ({ label, count, color: EP_COLORS[label] ?? '#94A3B8' }));
  addBarSection('European Parliament groups', epItems);

  const posItems = POSITION_ORDER
    .filter(([k]) => posCounts.has(k))
    .map(([k, label, color]) => ({ label, count: posCounts.get(k), color }));
  addBarSection('Political spectrum', posItems);

  const govItems = GOV_ORDER
    .filter(([k]) => govCounts.has(k))
    .map(([k, label, color]) => ({ label, count: govCounts.get(k), color }));
  addBarSection('Government vs. opposition', govItems);

  // Political Tilt Meter
  const scoreMap = { 'far-left': -3, left: -2, 'centre-left': -1, centre: 0, 'centre-right': 1, right: 2, 'far-right': 3 };
  const scored = picked.map(u => scoreMap[String(activeParty(u.partyId)?.position || '').toLowerCase().trim()]).filter(v => v !== undefined);
  if (scored.length >= 2) {
    const avg = scored.reduce((a, b) => a + b, 0) / scored.length;
    const variance = scored.reduce((a, b) => a + (b - avg) ** 2, 0) / scored.length;
    const tiltPct = Math.max(2, Math.min(98, ((avg + 3) / 6) * 100));
    const vibe = variance > 3.2 ? 'Polarized Continent'
      : avg <= -2.1 ? 'Revolutionary Red Europe'
      : avg <= -1.2 ? 'Left-Wing Europe'
      : avg <= -0.35 ? 'Social Democratic Heartland'
      : avg <= 0.35 ? 'Centrist Coalition'
      : avg <= 1.2 ? 'Centre-Right Europe'
      : avg <= 2.1 ? 'Conservative Europe'
      : 'Hard-Right Europe';
    const sec = document.createElement('section');
    sec.className = 'stats-section';
    const h3 = document.createElement('h3');
    h3.textContent = 'European political tilt';
    const meter = document.createElement('div');
    meter.className = 'tilt-meter';
    const track = document.createElement('div');
    track.className = 'tilt-track';
    const needle = document.createElement('span');
    needle.className = 'tilt-needle';
    needle.style.left = tiltPct.toFixed(1) + '%';
    track.append(needle);
    const caption = document.createElement('div');
    caption.className = 'tilt-caption';
    const strong = document.createElement('strong');
    strong.textContent = vibe;
    const ends = document.createElement('span');
    ends.textContent = `Avg: ${avg > 0 ? '+' : ''}${avg.toFixed(2)} (−3 Far-left · +3 Far-right)`;
    caption.append(strong, ends);
    meter.append(track, caption);
    sec.append(h3, meter);
    body.append(sec);
  }

  const addChipSection = (title, map) => {
    const top = [...map.entries()].sort((a, b) => b[1] - a[1]).slice(0, 10);
    if (!top.length) return;
    const sec = document.createElement('section');
    sec.className = 'stats-section';
    const h3 = document.createElement('h3');
    h3.textContent = title;
    const chips = document.createElement('div');
    chips.className = 'stats-chips';
    for (const [label, count] of top) {
      const chip = document.createElement('span');
      chip.className = 'stats-chip';
      chip.textContent = `${label} · ${count}`;
      chips.append(chip);
    }
    sec.append(h3, chips);
    body.append(sec);
  };
  addChipSection('Top ideologies', ideoCounts);
  addChipSection('European & international affiliations', affCounts);
}

function buildStatsSummaryText() {
  const current = config();
  const visible = visibleTerritories(geography, current).filter(unit => !unit.hideMarker);
  const picked = visible.filter(unit => activeParty(unit.partyId));
  const pct = visible.length ? Math.round((picked.length / visible.length) * 100) : 0;
  const epCounts = new Map();
  const posCounts = new Map();
  const govCounts = new Map();
  const govLabels = {
    'main-government': 'Main government',
    government: 'In government',
    'main-opposition': 'Main opposition',
    opposition: 'In opposition',
  };
  for (const unit of picked) {
    const party = activeParty(unit.partyId);
    const groups = partyEpGroups(party);
    for (const ep of (groups.length ? groups : ['Unaffiliated'])) {
      epCounts.set(ep, (epCounts.get(ep) ?? 0) + 1);
    }
    const posRaw = String(party.position || '').toLowerCase().trim();
    const posEntry = POSITION_ORDER.find(([k]) => k === posRaw) ?? POSITION_ORDER.at(-1);
    posCounts.set(posEntry[1], (posCounts.get(posEntry[1]) ?? 0) + 1);
    const govLabel = govLabels[party.governmentRole] ?? 'Extra-parliamentary';
    govCounts.set(govLabel, (govCounts.get(govLabel) ?? 0) + 1);
  }
  const lines = [
    `${current.name} — PartyMapper (${picked.length}/${visible.length} territories, ${pct}%)`,
    '',
    'EP Groups:',
    ...[...epCounts.entries()].sort((a, b) => b[1] - a[1]).map(([k, v]) => `- ${k}: ${v}`),
    '',
    'Political Spectrum:',
    ...[...posCounts.entries()].sort((a, b) => b[1] - a[1]).map(([k, v]) => `- ${k}: ${v}`),
    '',
    'Government vs. Opposition:',
    ...[...govCounts.entries()].sort((a, b) => b[1] - a[1]).map(([k, v]) => `- ${k}: ${v}`),
  ];
  return lines.join('\n');
}

const NON_NATIONAL_CHAMBER = /municipal|local|councillor|councilor|council led|councils led|city council|city assembl|town council|council seats|county|district council|borough council|parish|regional|\bregions\b|provinc|canton|prefect|parlament.*catal|scottish|senedd|northern ireland|london assembly|european parliament|senate|senat\b|bundesrat|house of lords|upper house|ständerat|eerste kamer|federation council|council of the republic|house of councillors|conseil de|asamblea|cortes de|parlamento de|consiglio regionale|conseil régional|assemblea|mayor|alcalde|burgomaster|kommun|regionfullmäktige|fylkesting|amtsråd|byråd|gemeinderat|stadtrat|bezirk|voivodeship|sejmik|oblast|krai|okrug|governor|juntas generales|zagreb|budapest|prague|sofia|ward|commune|dept|département|departamental|metropolitan|assembly of vojvod|general assembly of|flemish parliament|walloon parliament|brussels parliament|parliament of the french community|parliament of the german-speaking community|state parliament|landtage|landtag seats|landtag of (?!liechtenstein)|corsican|canarian|cabildo|island councils|water board|states-provincial|benelux|pccs and pfccs/i;
const NATIONAL_LOWER_CHAMBER = /^(?:parliament|national assembly|chamber of deputies|chamber of representatives|congress of deputies|house of commons|house of representatives|national council|general council|grand and general council|supreme council|assembly|sabor|sejm|seimas|saeima|riigikogu|riksdag|folketing|storting|eduskunta|bundestag|tweede kamer|nationalrat|dáil éireann|alþingi|verkhovna rada|state duma|mazhilis|hellenic parliament|assembly of the republic|assembleia da república|camera deputaților|parlamentul|conseil national|lagtinget|løgting|inatsisartut|states assembly|states of guernsey|house of keys|türkiye büyük millet|grand national assembly|landtag)|(?:riksdag|folketing|storting|eduskunta|bundestag|house of commons|national assembly|chamber of deputies|chamber of representatives|congress of deputies|sejm|tweede kamer|house of representatives|nationalrat|national council|dáil éireann|alþingi|seimas|saeima|riigikogu|sabor|verkhovna rada|state duma|mazhilis|hellenic parliament|assembly of the republic|assembleia da república|camera deputaților|parlamentul|grand and general council|landtag of liechtenstein|conseil national|general council|lagtinget|løgting|inatsisartut|states assembly|states of guernsey|house of keys|supreme council|parliament of |assembly of kosovo|türkiye büyük millet|grand national assembly|national parliament|seats in parliament)/i;

function partySeats(party) {
  const reps = Array.isArray(party?.parliamentaryRepresentation) ? party.parliamentaryRepresentation : [];
  const valid = reps.filter(r => Number.isFinite(r?.seats) && r.seats > 0);
  if (!valid.length) return 0;
  const exact = valid.filter(r => NATIONAL_LOWER_CHAMBER.test(r.chamber || '') && !NON_NATIONAL_CHAMBER.test(r.chamber || ''));
  if (exact.length) return Math.max(...exact.map(r => r.seats));
  const nonLocal = valid.filter(r => !NON_NATIONAL_CHAMBER.test(r.chamber || ''));
  if (nonLocal.length) return Math.max(...nonLocal.map(r => r.seats));
  return 0;
}

// Regional fallbacks ONLY for regions where the country's largest party is NOT voteable
// and nationwide seat totals of other parties would otherwise outrank the true regional leader (e.g. CSU in Bavaria).
const REGIONAL_FALLBACK_LEADERS = {
  'DE-BY': ['de-csu', 'de-afd'],
};

const REGIONAL_EP_FALLBACK = {
  'DE-BY': 'de-csu',
};

function partyVoteShare(party) {
  const results = Array.isArray(party?.results) ? party.results : [];
  const valid = [...results].filter(r => r && Number.isFinite(Number(r.voteShare))).sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
  const natParl = valid.find(r => !/european parliament|\bpresidential\b/i.test(String(r.election || '')));
  const nat = valid.find(r => !/european parliament/i.test(String(r.election || '')));
  const pick = natParl ?? nat ?? valid[0];
  return pick ? Number(pick.voteShare) : 0;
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
    || partyAnySeats(b) - partyAnySeats(a)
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
    active ??= [...new Set(catalog.parties.values())].filter(party =>
      party.status === 'active' && !party.mergedInto && partyCanBeSelected(party)).sort(comparePartySize);
    const members = active.filter(party => hasAffiliation(party, affiliation));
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

function isNonPartisanPlaceholder(party) {
  return /-(?:nonpartisan|ind)$/i.test(String(party?.id || ''))
    || /^(?:non-?partisan|independents?)$/i.test(String(party?.englishName || party?.nativeName || '').trim());
}

function isNonPartyRuler(party) {
  if (party?.governmentRole !== 'main-government') return false;
  return /(?:^|-)(?:house-of-[a-z-]+|holy-see|taliban|transition|mpsr|cnsp|sac|hts|pfdj|polisario|saf|gnu)$/i.test(String(party?.id || ''));
}

function govRoleRank(party) {
  if (party?.governmentRole === 'main-government') return 4;
  if (party?.governmentRole === 'government') return 3;
  if (party?.governmentRole === 'junior-government') return 2;
  if (party?.governmentRole === 'support') return 1;
  return 0;
}

function pickRankedForTerritory(list, territory, rankIndex) {
  if (!list.length) return null;
  const fallbackIds = REGIONAL_FALLBACK_LEADERS[territory?.id];
  if (fallbackIds?.[rankIndex]) {
    const hit = list.find(p => p.id === fallbackIds[rankIndex]);
    if (hit) return hit;
  }
  if (territory?.id === 'IQ-KR') {
    const krgSeats = p => {
      const reps = Array.isArray(p?.parliamentaryRepresentation) ? p.parliamentaryRepresentation : [];
      const hit = reps.find(r => /kurdistan region parliament/i.test(String(r?.chamber || '')) && Number.isFinite(r?.seats) && r.seats > 0);
      return hit ? hit.seats : 0;
    };
    const krgShare = p => {
      const results = Array.isArray(p?.results) ? p.results : [];
      const hit = results.find(r => /kurdistan region/i.test(String(r?.election || '')) && Number.isFinite(Number(r?.voteShare)));
      return hit ? Number(hit.voteShare) : 0;
    };
    const rankedKrg = [...list].sort((a, b) => krgSeats(b) - krgSeats(a) || krgShare(b) - krgShare(a) || comparePartySize(a, b));
    return rankedKrg[rankIndex] ?? rankedKrg[0] ?? null;
  }
  const seated = list.filter(p => partySeats(p) > 0);
  const hasRealMultiPartySeats = seated.some(p => !isNonPartisanPlaceholder(p));
  const mainGov = list.filter(p => p.governmentRole === 'main-government').sort(comparePartySize);
  const topBySize = [...list].sort((a, b) => comparePartySize(a, b) || govRoleRank(b) - govRoleRank(a))[0];
  // In absolute monarchies, non-party regimes, and military/transitional authorities (e.g., Saudi Arabia, Kuwait, UAE, Qatar, Oman, Bahrain, Brunei, Eswatini, Vatican, Afghanistan, Eritrea, Mali, Burkina Faso, Niger, Syria, Myanmar),
  // place the ruling royal house or governing authority at #1 ahead of non-partisan council placeholders or dissolved-parliament parties.
  if (mainGov.length && (!hasRealMultiPartySeats || isNonPartisanPlaceholder(topBySize) || isNonPartyRuler(mainGov[0]))) {
    const rest = list.filter(p => p.id !== mainGov[0].id).sort((a, b) => comparePartySize(a, b) || govRoleRank(b) - govRoleRank(a));
    const ordered = [mainGov[0], ...rest];
    return ordered[rankIndex] ?? ordered[0] ?? null;
  }
  const ordered = [...list].sort((a, b) => comparePartySize(a, b) || govRoleRank(b) - govRoleRank(a));
  return ordered[rankIndex] ?? ordered[0] ?? null;
}

function partyEpSeats(party) {
  const reps = Array.isArray(party?.parliamentaryRepresentation) ? party.parliamentaryRepresentation : [];
  const ep = reps.find(r => /^european parliament$/i.test(String(r?.chamber || '').trim()) && Number.isFinite(r?.seats) && r.seats > 0);
  return ep ? ep.seats : 0;
}

function foundedYear(party) {
  const m = String(party?.founded || '').match(/\b(1[789]\d{2}|20\d{2})\b/);
  return m ? Number(m[1]) : null;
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
  let h = 0;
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
  const affCounts = new Map();
  const ideoCounts = new Map();
  const organizations = new Map();
  const selectable = [...new Set(catalog.parties.values())].filter(party => !party.mergedInto && partyCanBeSelected(party));
  // Sharing a map identity across branches does not make a party an affiliation.
  const worldwide = new Set(selectable.filter(party => party.status === 'active' &&
    (party.country === 'INT' || party.worldwide)).map(transnationalPartyKey));
  for (const party of selectable) {
    const active = party.status === 'active';
    const key = transnationalPartyKey(party);
    const affiliation = organizationAffiliation(key);
    if ((active && (affiliation || worldwide.has(key))) || (affiliation && party.autofillMapCoverage === true)) {
      const value = affiliation ?? 'organization:' + key;
      const group = organizations.get(value) ?? { name: party.englishName || party.nativeName, parties: [] };
      group.name = affiliation || party.transnationalName || group.name;
      group.parties.push(party);
      organizations.set(value, group);
    }
    if (!active) continue;
    for (const aff of [...(party.europeanAffiliations ?? []), ...(party.internationalAffiliations ?? [])]) {
      affCounts.set(aff, (affCounts.get(aff) ?? 0) + 1);
    }
    for (const ideo of party.ideologies ?? []) {
      ideoCounts.set(ideo, (ideoCounts.get(ideo) ?? 0) + 1);
    }
  }
  if (select) {
    const previous = select.value;
    const options = new Map([...affCounts.entries()]
      .filter(([, n]) => n >= 2)
      .map(([name, n]) => [name, `${name} (${n})`]));
    const nameCounts = new Map();
    for (const { name } of organizations.values()) nameCounts.set(name, (nameCounts.get(name) ?? 0) + 1);
    for (const [value, { name, parties }] of organizations) {
      const area = nameCounts.get(name) > 1 ? [...new Set(parties.map(party => party.country))].sort().join(', ') : '';
      options.set(value, area ? `${name} (${area})` : name);
    }
    select.replaceChildren(...[...options.entries()]
      .sort(([, a], [, b]) => sortNames.compare(a, b))
      .map(([value, label]) => new Option(label, value)));
    if (options.has(previous)) select.value = previous;
  }
  if (ideoSelect) {
    const options = [...ideoCounts.entries()]
      .filter(([, n]) => n >= 4)
      .sort((a, b) => b[1] - a[1] || sortNames.compare(a[0], b[0]))
      .map(([name, n]) => new Option(`${name} (${n})`, name));
    ideoSelect.replaceChildren(...options);
  }
  return organizations;
}

function existingPick(current, territory) {
  return explicitPartyId(current, territory) || effectiveParty(current, territory.id, territory.country);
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
      : `No matching ${emptyOnly ? 'unselected ' : ''}territories for ${label}`;
    if (!dialog.open) return showToast(message);
    $('fill-feedback').textContent = message;
    $('fill-feedback').scrollIntoView({ block: 'nearest' });
    return;
  }
  const count = changes.length + (changes.length === 1 ? ' selection' : ' selections');
  const apply = () => {
    if (config() !== current) return showToast('Map changed. Run auto-fill again.');
    updateMap(item => {
      for (const [territory, partyId] of changes) {
        const { id, country } = territory;
        if (isSeparateTerritory(territory)) item.selections[id] = partyId;
        else if (id === country) assignNationalParty(item, country, partyId);
        else assignRegionalParty(item, country, [id], partyId);
      }
    });
    dialog.close();
    showToast(`Updated ${count} (${label}) — Ctrl+Z to undo`);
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

function autofillOrganization({ name, parties }, chooseFromMatches) {
  const current = config();
  const emptyOnly = $('autofill-empty-only').checked;
  const assignments = new Map();
  const considered = new Set();
  const pick = territory => {
    const { id, country } = territory;
    if (considered.has(id)) return assignments.has(id);
    considered.add(id);
    if (emptyOnly && existingPick(current, territory)) return false;
    const candidates = parties.filter(party => partyIsAvailable(party, territory) &&
      (id !== country || !party.regions?.length));
    const local = candidates.filter(party => party.country !== 'INT' && !party.worldwide);
    const chosen = chooseFromMatches(local.length ? local : candidates);
    if (chosen) assignments.set(id, [territory, chosen.id]);
    return Boolean(chosen);
  };
  const targets = new Set(visibleTerritories(geography, current).filter(unit => !unit.hideMarker).map(unit => unit.selectionId));
  for (const id of targets) {
    const territory = territories.get(id);
    if (!territory) continue;
    const regions = id === territory.country ? regularRegions(territory) : [];
    if (!(regions.length && subdivided(current, id)) && pick(territory)) continue;
    for (const region of regions) pick(territories.get(region.id));
  }
  completeAutofill(name, emptyOnly, assignments);
}

function runAutofill(label, pickBest, options = {}) {
  const emptyOnly = options.emptyOnly ?? ($('autofill-empty-only')?.checked ?? true);
  const current = config();
  const visible = visibleTerritories(geography, current).filter(unit => !unit.hideMarker);
  const allActive = [...new Set(catalog.parties.values())].filter(p => p.status === 'active' && !p.mergedInto && !p.archived);
  const assignments = new Map();
  const targets = new Set(visible.map(unit => unit.selectionId));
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
        return regularRegions.length > 0 && p.regions.length >= Math.ceil(regularRegions.length / 2);
      }
      return true;
    });
    const chosen = pickBest(eligible, territory);
    if (!chosen) continue;
    if (isNational && Array.isArray(chosen.regions) && chosen.regions.length > 0) {
      for (const region of regularRegions) {
        const target = territories.get(region.id);
        if (!eligibleTarget(target)) continue;
        const match = chosen.regions.includes(region.id) ? chosen
          : pickBest(allActive.filter(p => partyIsAvailable(p, target)), target);
        if (match) assignments.set(region.id, [target, match.id]);
      }
    } else {
      assignments.set(targetId, [territory, chosen.id]);
    }
  }
  completeAutofill(label, emptyOnly, assignments);
}

function pickRandomPartyForActive() {
  const item = territories.get(activeTerritory);
  if (!item || databaseMode) return;
  const allActive = [...new Set(catalog.parties.values())].filter(p => p.status === 'active' && !p.mergedInto && !p.archived);
  const isNational = item.id === item.country && !isSeparateTerritory(item);
  const eligible = allActive.filter(p => partyIsAvailable(p, item) && (!isNational || !p.regions?.length));
  if (!eligible.length) { showToast('No eligible parties here'); return; }
  const current = config();
  const currentId = activeParty(explicitPartyId(current, item) ??
    (isRegion(item) ? inheritedParty(current, item.id, item.country) : undefined))?.id;
  const pool = eligible.length > 1 ? eligible.filter(p => p.id !== currentId) : eligible;
  const chosen = pool[Math.floor(Math.random() * pool.length)];
  assignParty(item, chosen);
  showToast(`🎲 ${item.name}: ${chosen.nativeName || chosen.englishName}`);
}

const quizState = {
  score: 0, total: 0, streak: 0,
  best: Number(localStorage.getItem('partymapper-quiz-best') || 0),
  question: null, answered: false, hintShown: false
};

function territoryNameForParty(party) {
  if (party.worldwide === true || party.country === 'INT') return 'Worldwide';
  const separateCodeMap = { FO: 'DK-FO', GL: 'DK-GL', AX: 'FI-AX', NC: 'CY-NC', PMR: 'MD-PMR', AB: 'GE-AB', OS: 'GE-OS', NSB: 'PG-NSB' };
  const tid = separateCodeMap[party.country] ?? (party.regions?.length === 1 ? party.regions[0] : party.country);
  return territories.get(tid)?.name ?? territories.get(party.country)?.name ?? party.country;
}

function territoryIdForParty(party) {
  const separateCodeMap = { FO: 'DK-FO', GL: 'DK-GL', AX: 'FI-AX', NC: 'CY-NC', PMR: 'MD-PMR', AB: 'GE-AB', OS: 'GE-OS', NSB: 'PG-NSB' };
  if (separateCodeMap[party.country]) return separateCodeMap[party.country];
  if (party.regions?.length === 1 && territories.has(party.regions[0])) return party.regions[0];
  return territories.has(party.country) ? party.country : null;
}

function nextQuizQuestion() {
  const poolMode = $('quiz-pool')?.value || 'parliament';
  const allReal = [...new Set(catalog.parties.values())].filter(p =>
    p.status === 'active' && !p.mergedInto && partyCanBeSelected(p) && p.logo
    && !String(p.evidence || '').includes('Generated vector monogram')
  );
  let pool = allReal;
  if (poolMode === 'parliament') pool = allReal.filter(p => partySeats(p) > 0);
  else if (poolMode === 'left') pool = allReal.filter(p => ['far-left', 'left'].includes(String(p.position || '').toLowerCase()));
  if (pool.length < 4) pool = allReal;
  const correct = pool[Math.floor(Math.random() * pool.length)];
  const distractors = [];
  const usedNames = new Set([(correct.nativeName || '').toLowerCase()]);
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  for (const cand of shuffled) {
    if (distractors.length >= 3) break;
    const key = (cand.nativeName || '').toLowerCase();
    if (cand.id === correct.id || usedNames.has(key)) continue;
    usedNames.add(key);
    distractors.push(cand);
  }
  const options = [correct, ...distractors].sort(() => Math.random() - 0.5);
  quizState.question = { correct, options };
  quizState.answered = false;
  quizState.hintShown = false;
  renderQuiz();
}

function answerQuiz(choice) {
  if (quizState.answered || !quizState.question) return;
  quizState.answered = true;
  quizState.total++;
  const isRight = choice.id === quizState.question.correct.id;
  if (isRight) {
    quizState.score++;
    quizState.streak++;
    if (quizState.streak > quizState.best) {
      quizState.best = quizState.streak;
      try { localStorage.setItem('partymapper-quiz-best', String(quizState.best)); } catch { /* ignore */ }
    }
  } else {
    quizState.streak = 0;
  }
  quizState.lastChoiceId = choice.id;
  renderQuiz();
}

function renderQuiz() {
  const body = $('quiz-body');
  if (!body || !quizState.question) return;
  const { correct, options } = quizState.question;
  body.replaceChildren();

  const bar = document.createElement('div');
  bar.className = 'quiz-scoreboard';
  for (const [label, val] of [
    ['Score', `${quizState.score} / ${quizState.total}`],
    ['Streak', `${quizState.streak}${quizState.streak >= 3 ? ' 🔥' : ''}`],
    ['Best', String(quizState.best)]
  ]) {
    const item = document.createElement('span');
    item.textContent = `${label}: `;
    item.append(Object.assign(document.createElement('strong'), { textContent: val }));
    bar.append(item);
  }
  body.append(bar);

  const stage = document.createElement('div');
  stage.className = 'quiz-logo-stage';
  stage.style.backgroundColor = displayColor(correct);
  const img = document.createElement('img');
  img.src = correct.logo;
  img.alt = 'Mystery party logo';
  stage.append(img);
  body.append(stage);

  const hintRow = document.createElement('div');
  hintRow.className = 'quiz-hint-row';
  if (quizState.hintShown || quizState.answered) {
    const hint = document.createElement('span');
    hint.className = 'quiz-hint-text';
    const parts = [territoryNameForParty(correct)];
    if (correct.founded) parts.push(`Founded ${String(correct.founded).slice(0, 4)}`);
    if (correct.position) parts.push(correct.position);
    hint.textContent = parts.join(' · ');
    hintRow.append(hint);
  } else {
    const hintBtn = document.createElement('button');
    hintBtn.type = 'button';
    hintBtn.className = 'link-button';
    hintBtn.textContent = 'Show hint (country & era)';
    hintBtn.onclick = () => { quizState.hintShown = true; renderQuiz(); };
    hintRow.append(hintBtn);
  }
  body.append(hintRow);

  const grid = document.createElement('div');
  grid.className = 'quiz-options';
  options.forEach((opt, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'quiz-option';
    if (quizState.answered) {
      btn.disabled = true;
      if (opt.id === correct.id) btn.classList.add('correct');
      else if (opt.id === quizState.lastChoiceId) btn.classList.add('wrong');
    }
    const num = document.createElement('kbd');
    num.textContent = String(idx + 1);
    const labelWrap = document.createElement('span');
    labelWrap.className = 'quiz-option-text';
    const strong = document.createElement('strong');
    strong.textContent = opt.nativeName || opt.englishName;
    labelWrap.append(strong);
    const subParts = [];
    if (opt.englishName && opt.englishName !== opt.nativeName) subParts.push(opt.englishName);
    if (quizState.answered) subParts.push(territoryNameForParty(opt));
    if (subParts.length) {
      const sub = document.createElement('small');
      sub.textContent = subParts.join(' · ');
      labelWrap.append(sub);
    }
    btn.append(num, labelWrap);
    btn.onclick = () => answerQuiz(opt);
    grid.append(btn);
  });
  body.append(grid);

  if (quizState.answered) {
    const footer = document.createElement('div');
    footer.className = 'quiz-footer';
    const tid = territoryIdForParty(correct);
    if (tid) {
      const pickBtn = document.createElement('button');
      pickBtn.type = 'button';
      pickBtn.className = 'button';
      pickBtn.textContent = `Pick on map (${territoryNameForParty(correct)})`;
      pickBtn.onclick = () => {
        $('quiz-dialog').close();
        openTerritory(tid);
        assignParty(territories.get(tid), correct);
        map.focusTerritory(tid);
      };
      footer.append(pickBtn);
    }
    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'button primary';
    nextBtn.textContent = 'Next logo →';
    nextBtn.onclick = nextQuizQuestion;
    footer.append(nextBtn);
    body.append(footer);
  }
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
  sub.textContent = party ? (party.nativeName || party.englishName) : 'Unselected';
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
  addAction('Customize color & label', () => { openTerritory(id); $('territory-style').click(); });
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
    const pos = String(party.position || '').trim();
    if (pos) {
      const posLabel = pos.replace(/^./u, c => c.toUpperCase());
      addAction(`Fill map with ${posLabel} parties`, () => runAutofill(
        posLabel,
        list => [...list].filter(p => String(p.position || '').trim().toLowerCase() === pos.toLowerCase()).sort(comparePartySize)[0] ?? null,
        { emptyOnly: false },
      ));
    }
    if (explicitPartyId(current, item)) {
      addAction(isRegion(item) ? 'Remove regional override' : 'Clear selection', () => clearParty(item), true);
    }
  }

  menu.hidden = false;
  const rect = menu.getBoundingClientRect();
  const left = Math.min(event.clientX, window.innerWidth - rect.width - 10);
  const top = Math.min(event.clientY, window.innerHeight - rect.height - 10);
  menu.style.left = Math.max(8, left) + 'px';
  menu.style.top = Math.max(8, top) + 'px';
}

function render(redrawPanel = true) {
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
    btn.setAttribute('aria-pressed', String(btn.dataset.colourChoice === colourMode));
  }
  $('consolidate').checked = current.settings.consolidate;
  $('consolidate').disabled = current.mode === 'national';
  $('undo').disabled = !history().undo.length;
  $('redo').disabled = !history().redo.length;
  $('reset').disabled = !Object.keys(current.selections).length && !Object.keys(current.styles).length;
  const visible = visibleTerritories(geography, current).filter(unit => !unit.hideMarker);
  const pickedCount = visible.filter(unit => unit.partyId).length;
  const pct = visible.length ? Math.round((pickedCount / visible.length) * 100) : 0;
  $('selection-count').textContent = `${pickedCount} / ${visible.length} picked (${pct}%)`;
  if ($('progress-fill')) $('progress-fill').style.width = pct + '%';
  $('next-unpicked').disabled = !nextUnpicked(current);
  refreshTerritories();
  const selected = territories.get(activeTerritory);
  const mapActiveId = isRegion(selected) && !visible.some(unit => unit.selectionId === activeTerritory)
    ? selected.country : activeTerritory;
  map.render({ config: current, parties: catalog.parties, activeId: mapActiveId });
  if (redrawPanel) renderPanel();
}

function switchMap(id) {
  if (!state.maps.some(item => item.id === id)) return;
  state.activeId = id;
  activeTerritory = null;
  databaseMode = false;
  showPanel('map');
  map.setView(config().view);
  persist();
  render();
}

function confirmMap({ title, name = '', note, action = 'Save' }, commit) {
  const dialog = $('text-dialog');
  dialog.returnValue = 'cancel';
  $('text-title').textContent = title;
  $('text-value').value = name;
  $('text-field').hidden = Boolean(note);
  $('text-note').hidden = !note;
  $('text-note').textContent = note || '';
  $('confirm-text').textContent = action;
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
    ['neutral', 'Unselected territory', 'color'], ['border', 'Country border', 'color'],
    ['colourMode', 'Territory colors', { party: 'Party colors', ep: 'European Parliament groups', spectrum: 'Political spectrum' }],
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
        field.replaceChildren(...Object.entries(type).map(([id, name]) => new Option(name, id)));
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
  for (const button of document.querySelectorAll('.panel-nav button')) {
    button.onclick = () => showPanel(button.dataset.panel);
  }
  $('open-help').onclick = () => $('help-dialog').showModal();
  $('start-search').onclick = () => {
    showPanel('territories');
    $('territory-search').focus();
    $('territory-search').select();
  };
  $('find-on-map').onclick = $('start-search').onclick;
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
        : 'Shareable map link copied to clipboard');
    } catch (error) {
      showToast('Could not copy the map link. ' + error.message);
    }
  };
  window.addEventListener('hashchange', readMapLink);
  $('next-unpicked').onclick = () => {
    const id = nextUnpicked(config());
    if (id) openTerritory(id);
  };
  $('territory-list').addEventListener('click', event => {
    const button = event.target.closest('[data-territory]');
    if (button) openTerritory(button.dataset.territory);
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
      openTerritory(match.dataset.territory);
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
      updateMap(item => { item.settings.region = btn.dataset.regionChoice; });
      map.resetView();
      showPanel('map');
    };
  }
  for (const btn of document.querySelectorAll('[data-mode-choice]')) {
    btn.onclick = () => updateMap(item => { item.mode = btn.dataset.modeChoice; });
  }
  for (const btn of document.querySelectorAll('[data-colour-choice]')) {
    btn.onclick = () => updateMap(item => { item.settings.colourMode = btn.dataset.colourChoice; }, false);
  }
  const hoverPill = $('map-hover-pill');
  if (hoverPill) {
    const hoverDot = hoverPill.querySelector('.hover-dot');
    const hoverName = hoverPill.querySelector('.hover-name');
    const hoverParty = hoverPill.querySelector('.hover-party');
    $('map-canvas').addEventListener('pointermove', event => {
      const target = event.target.closest?.('[data-territory]');
      if (!target) { hoverPill.hidden = true; return; }
      const id = target.dataset.territory;
      const item = territories.get(id);
      if (!item) { hoverPill.hidden = true; return; }
      const current = config();
      const pid = target.dataset.party || effectiveParty(current, id, item.country);
      const party = activeParty(pid);
      hoverDot.style.backgroundColor = current.styles[id]?.color || (party ? displayColor(party) : current.settings.neutral);
      hoverName.textContent = current.styles[id]?.label || item.name;
      if (party) {
        const label = party.nativeName || party.englishName || party.abbreviation;
        const groups = partyEpGroups(party);
        const suffix = [party.abbreviation && party.abbreviation !== label ? `(${party.abbreviation})` : '', groups.length ? `[${groups.join(' / ')}]` : ''].filter(Boolean).join(' ');
        hoverParty.textContent = '· ' + label + (suffix ? ' ' + suffix : '');
      } else {
        hoverParty.textContent = '· Click to pick';
      }
      hoverPill.hidden = false;
    });
    $('map-canvas').addEventListener('pointerleave', () => { hoverPill.hidden = true; });
  }
  $('map-canvas').addEventListener('contextmenu', event => {
    const target = event.target.closest?.('[data-territory]');
    if (!target) return;
    event.preventDefault();
    openContextMenu(event, target.dataset.territory);
  });
  $('map-canvas').addEventListener('dblclick', event => {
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
      const useParty = partySearch && !(compactScreen.matches && document.querySelector('.workspace').dataset.panel === 'territories');
      showPanel(useParty ? 'parties' : 'territories');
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
      if (databaseMode) { databaseMode = false; render(); }
      else if (activeTerritory) { activeTerritory = null; render(); }
    }
  });
  $('parent-country').onclick = () => openTerritory(territories.get(activeTerritory)?.country);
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
  $('consolidate').onchange = event => updateMap(item => { item.settings.consolidate = event.target.checked; });
  $('mode').onchange = event => updateMap(item => { item.mode = event.target.value; });
  $('maps').onchange = event => switchMap(event.target.value);
  $('new-map').onclick = () => copyOrCreate(false);
  $('duplicate-map').onclick = () => copyOrCreate(true);
  $('rename-map').onclick = () => confirmMap({ title: 'Rename map', name: config().name }, name => updateMap(item => { item.name = name; }));
  $('delete-map').onclick = () => {
    const item = config();
    confirmMap({
      title: 'Delete map', action: 'Delete',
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
  $('open-db').onclick = () => { databaseMode = true; showPanel('parties'); render(); };
  if ($('random-party')) $('random-party').onclick = pickRandomPartyForActive;
  if ($('open-quiz')) {
    $('open-quiz').onclick = () => {
      if (!quizState.question) nextQuizQuestion();
      else renderQuiz();
      $('quiz-dialog').showModal();
    };
  }
  if ($('quiz-pool')) $('quiz-pool').onchange = nextQuizQuestion;
  $('quiz-dialog')?.addEventListener('keydown', event => {
    if (!quizState.question) return;
    if (!quizState.answered && ['1', '2', '3', '4'].includes(event.key)) {
      const opt = quizState.question.options[Number(event.key) - 1];
      if (opt) { event.preventDefault(); answerQuiz(opt); }
    } else if (!quizState.answered && event.key.toLowerCase() === 'h' && !quizState.hintShown) {
      event.preventDefault();
      quizState.hintShown = true;
      renderQuiz();
    } else if (quizState.answered && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      nextQuizQuestion();
    }
  });
  $('open-stats').onclick = () => { renderStats(); $('stats-dialog').showModal(); };
  if ($('copy-stats')) {
    $('copy-stats').onclick = async () => {
      try {
        await navigator.clipboard.writeText(buildStatsSummaryText());
        showToast('Map summary copied to clipboard');
      } catch {
        showToast('Could not copy summary');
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
  if ($('autofill-largest')) {
    $('autofill-largest').onclick = () => runAutofill('Largest party (#1)', (list, territory) => pickRankedForTerritory(list, territory, 0));
  }
  if ($('autofill-second')) {
    $('autofill-second').onclick = () => runAutofill('Runner-up (#2)', (list, territory) => pickRankedForTerritory(list, territory, 1));
  }
  if ($('autofill-ep-largest')) {
    $('autofill-ep-largest').onclick = () => runAutofill('Largest EP party (EU-27)', (list, territory) => pickEpForTerritory(list, territory));
  }
  const REGIONAL_GOV_FALLBACK = {
    'DE-BY': 'de-csu',
  };
  if ($('autofill-main-gov')) {
    $('autofill-main-gov').onclick = () => runAutofill('Main government party', (list, territory) => {
      if (!list.length) return null;
      const main = list.filter(p => p.governmentRole === 'main-government').sort(comparePartySize);
      if (main.length) return main[0];
      const fallbackId = REGIONAL_GOV_FALLBACK[territory?.id];
      if (fallbackId) {
        const hit = list.find(p => p.id === fallbackId);
        if (hit) return hit;
      }
      const gov = list.filter(p => p.governmentRole === 'government' || p.governmentRole === 'junior-government').sort(comparePartySize);
      if (gov.length) return gov[0];
      const support = list.filter(p => p.governmentRole === 'support').sort(comparePartySize);
      if (support.length) return support[0];
      return pickRankedForTerritory(list, territory, 0);
    });
  }
  if ($('autofill-main-opp')) {
    $('autofill-main-opp').onclick = () => runAutofill('Main opposition party', (list, territory) => {
      if (!list.length) return null;
      const main = list.filter(p => p.governmentRole === 'main-opposition').sort(comparePartySize);
      if (main.length) return main[0];
      const opp = list.filter(p => p.governmentRole === 'opposition').sort(comparePartySize);
      if (opp.length) return opp[0];
      const nonGov = list.filter(p => !/government|support/i.test(String(p.governmentRole || ''))).sort(comparePartySize);
      if (nonGov.length) return nonGov[0];
      return pickRankedForTerritory(list, territory, 1) ?? pickRankedForTerritory(list, territory, 0);
    });
  }
  if ($('autofill-oldest')) {
    $('autofill-oldest').onclick = () => runAutofill('Oldest party', list => {
      if (!list.length) return null;
      const dated = list.filter(p => foundedYear(p) !== null);
      if (!dated.length) return chooseFromMatches(list);
      const minYear = Math.min(...dated.map(foundedYear));
      return chooseFromMatches(dated.filter(p => foundedYear(p) === minYear));
    });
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
    $('autofill-random').onclick = () => runAutofill('Random', list => list.length ? list[Math.floor(Math.random() * list.length)] : null);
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
      runAutofill(aff.split(' / ')[0], list => chooseFromMatches(list.filter(party => hasAffiliation(party, aff))));
    };
  }
  if ($('autofill-ideology-apply')) {
    $('autofill-ideology-apply').onclick = () => {
      const ideo = $('autofill-ideology').value;
      if (!ideo) return;
      runAutofill(ideo, list => chooseFromMatches(list.filter(p => (p.ideologies ?? []).includes(ideo))));
    };
  }
  if ($('autofill-position-apply')) {
    $('autofill-position-apply').onclick = () => {
      const pos = $('autofill-position').value;
      runAutofill(pos, list => chooseFromMatches(list.filter(p => String(p.position || '').toLowerCase() === pos)));
    };
  }
  if ($('autofill-color-apply')) {
    $('autofill-color-apply').onclick = () => {
      const fam = $('autofill-color').value;
      runAutofill(`Color: ${fam}`, list => chooseFromMatches(list.filter(p => colorFamilyOf(p.color) === fam)));
    };
  }
  $('undo').onclick = () => traverseHistory('undo');
  $('redo').onclick = () => traverseHistory('redo');
  $('reset').onclick = () => confirmMap({
    title: 'Clear the entire map?', action: 'Clear map',
    note: 'This removes all picks and territory styles from “' + config().name + '”, including areas outside this view. Map settings and other saved maps stay unchanged.'
  }, () => {
    updateMap(item => { item.selections = {}; item.nationalScopes = {}; item.styles = {}; });
    showToast('Map cleared. Use Undo to restore it.');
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
    $('territory-style-title').textContent = item.name + ' style';
    $('custom-label').value = style.label ?? '';
    const party = activeParty(effectiveParty(current, item.id, item.country));
    $('custom-color').value = style.color ?? (party ? displayColor(party) : current.settings.neutral);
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
  $('open-export').onclick = () => {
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
      await exportMap(map.svg, { ...exportDimensions(), filename: config().name, format: $('export-format').value.toLowerCase() });
      $('export-status').textContent = 'Download prepared.';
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
  $('download-territories').onclick = () => exportTerritories(visibleTerritories(geography, config()), activeParty, config().name);
  $('download-csv').onclick = () => exportSelectedParties(selectedRecords(), 'csv');
  $('download-parties').onclick = () => exportSelectedParties(selectedRecords(), 'json');
  $('import-map').onclick = () => $('import-file').click();
  $('import-file').onchange = async event => {
    const file = event.target.files[0];
    event.target.value = '';
    if (!file) return;
    try {
      const payload = await importJson(file);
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
      $('export-dialog').close();
    } catch (error) { $('export-status').textContent = error.message; }
  };
}

async function start() {
  const values = await Promise.all([
    loadGeography(), openWorkspace(), localData('/data/parties.json', []),
    localData('/data/curated-left.json', []), localData('/data/logo-index.json', {}),
    localData('/data/review.json', []), localData('/data/territory-parties.json', []),
    localData('/data/north-america-parties.json', []), localData('/data/world-parties.json', []),
    localData('/data/transnational-parties.json', []),
  ]);
  const [geo, database, seed, left, localLogos, candidates, localTerritories, northAmerica, worldParties, transnational] = values;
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
  ];
  curated.push(...transnationalRecords(transnational, [...imported, ...curated]));
  logos = localLogos.logos ?? localLogos;
  review = Array.isArray(candidates) ? candidates : candidates.parties ?? [];
  for (const country of geography.countries) {
    territories.set(country.id, { ...country, country: country.id });
    for (const region of country.regions ?? []) territories.set(region.id, { ...region, country: country.id });
  }
  rebuildCatalog();
  const mapsMigrated = state.maps.map(migrateEuropartySelections).some(Boolean);
  map = createMap($('map-canvas'), { geography, onSelect: openTerritory, onViewChange(view) {
    config().view = view;
    persist();
  } });
  partyPanel = createPartyPanel($('party-panel'), {
    select(id) {
      const territory = territories.get(activeTerritory);
      const party = activeParty(id);
      assignParty(territory, party);
      showPanel('map');
      if (compactScreen.matches) showToast(territory.name + ' · ' + (party.abbreviation || party.nativeName));
    },
    clear() { clearParty(territories.get(activeTerritory)); },
    favorite(id) {
      state.favorites = state.favorites.includes(id) ? state.favorites.filter(item => item !== id) : [...state.favorites, id];
      persist();
      renderPanel();
    },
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
    openDatabase() { databaseMode = true; render(); },
    closeDatabase() { databaseMode = false; showPanel('map'); render(); }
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
