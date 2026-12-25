import assert from 'node:assert/strict';
import test from 'node:test';
import { visibleTerritories } from '../web/map.js';
import { regionBoundaries, crossBorderBoundaries } from '../web/region-boundaries.js';
import { transnationalPartyKey } from '../web/transnational.js';
import { normalizeMap } from '../web/state.js';
import { readData } from '../scripts/shared.mjs';

const geography = readData('geography');

test('regional views survive import and overlap without changing selections', () => {
  const selections = { EG: 'egypt', TR: 'turkey', FJ: 'fiji' };
  for (const [region, included, excluded] of [
    ['africa', 'EG ZA EH KM XS RE SH YT', 'TR IR AU'],
    ['asia', 'CN JP IN TR AM AZ GE CY KZ RU IR PS', 'EG AU FJ'],
    ['oceania', 'AU NZ FJ WS KI NCL PF WF PN GU MP AS', 'JP ID RE'],
    ['mena', 'DZ BH KM DJ EG IQ JO KW LB LY MR MA OM PS QA SA SO SD SY TN AE YE EH XS ER ET IL CY TR IR AM AZ GE', 'RU KZ KE PK NG'],
  ]) {
    const config = normalizeMap({ mode: 'national', selections, settings: { region } });
    assert.equal(config.settings.region, region);
    const units = visibleTerritories(geography, config);
    const ids = new Set(units.map(unit => unit.country.id));
    for (const id of included.split(' ')) assert.ok(ids.has(id), region + ' includes ' + id);
    for (const id of excluded.split(' ')) assert.ok(!ids.has(id), region + ' excludes ' + id);
    assert.deepEqual(config.selections, selections);
  }
});
const countryById = id=>geography.countries.find(country=>country.id===id);
const spain = countryById('ES');
const spanish = config=>visibleTerritories(geography,config).filter(unit=>unit.country.id==='ES');

test('offline geography covers the complete project country list and local subdivision IDs',()=>{
  const required = 'AL AD AM AT AZ BY BE BA BG HR CY CZ DK EE FI FR GE DE GR HU IS IE IT KZ XK LV LI LT LU MT MD MC ME NL MK NO PL PT RO RU SM RS SK SI ES SE CH TR UA GB VA GI JE GG IM'.split(' ');
  for (const id of required) {
    const territory = geography.countries.find(country=>country.id===id);
    assert.ok(territory,id);
    assert.ok(territory.paths.length || territory.point,id);
  }
  for (const [id,parent] of [['DK-GL','DK'],['DK-FO','DK'],['FI-AX','FI'],['GB-NIR','GB'],
    ['BE-DE','BE'],['FR-COR','FR'],['IT-88','IT'],['ES-CT','ES'],['ES-CN','ES'],['DE-BY','DE'],
    ['CY-NC','CY'],['MD-PMR','MD']]) {
    const country = countryById(parent);
    assert.ok(country.regions.find(region=>region.id===id)?.paths.length,id);
  }
});

test('SVG territory inputs inherit national assignments and cannot erase a regional override',()=>{
  const config = {
    mode:'regional', selections:{ES:'pce','ES-CT':'cup'},
    styles:{ES:{color:'#bb1122'},'ES-CT':{label:'Catalunya'}},
  };
  const regions = spanish(config);
  assert.equal(regions.length,spain.regions.length);
  assert.equal(regions.find(unit=>unit.id==='ES-CT').partyId,'cup');
  assert.equal(regions.find(unit=>unit.id==='ES-CT').customLabel,'Catalunya');
  assert.ok(Array.isArray(regions.find(unit=>unit.id==='ES-CT').label));
  assert.equal(regions.find(unit=>unit.id==='ES-GA').partyId,'pce');
  assert.equal(regions.find(unit=>unit.id==='ES-GA').color,'#bb1122');
  assert.deepEqual(spanish({...config,mode:'national'}).map(unit=>[unit.id,unit.partyId]),[['ES','pce']]);
  assert.equal(spanish({...config,mode:'custom',subdivisions:{ES:true}}).find(unit=>unit.id==='ES-CT').partyId,'cup');
  assert.equal(spanish({...config,mode:'custom',subdivisions:{ES:false}}).length,1);
});

test('visually identical regions collapse while explicit styles and assignments remain recoverable',()=>{
  const settings = {consolidate:true};
  const config = {mode:'regional',selections:{ES:'pce','ES-CT':'pce'},settings};
  assert.deepEqual(spanish(config).map(unit=>[unit.id,unit.partyId]),[['ES','pce']]);
  const allRegionsExplicit = Object.fromEntries(spain.regions.map(region=>[region.id,'party-b']));
  assert.deepEqual(spanish({...config,selections:allRegionsExplicit}).map(unit=>[unit.id,unit.partyId]),[['ES','party-b']]);
  assert.equal(spanish({...config,styles:{'ES-CT':{label:'Catalunya'}}}).length,spain.regions.length);
  assert.equal(spanish({...config,settings:{consolidate:false}}).find(unit=>unit.id==='ES-CT').partyId,'pce');
});

test('a national choice for a regional party only fills the covered regions and keeps the rest wholly selectable', () => {
  const config = normalizeMap({ mode:'national', selections:{ ES:'cup', 'ES-GA':'old-override' },
    nationalScopes:{ ES:['ES-CT','FR-COR','ES-CT'] } });
  assert.deepEqual(config.nationalScopes.ES,['ES-CT']);
  const units = spanish(config);
  assert.deepEqual(units.filter(unit => unit.partyId).map(unit => [unit.id,unit.partyId]), [['ES-CT','cup']]);
  assert.equal(units.find(unit => unit.id === 'ES-CT').selectionId, 'ES-CT');
  assert.equal(units.find(unit => unit.id === 'ES-GA').selectionId, 'ES');
  assert.equal(units.find(unit => unit.id === 'ES-MD').selectionId, 'ES');

  const withRemainder = normalizeMap({ mode:'national', selections:{ ES:'pce', 'ES-CT':'cup' }, nationalScopes:{ ES:['ES-CT'] } });
  const splitUnits = spanish(withRemainder);
  assert.equal(splitUnits.find(unit => unit.id === 'ES-CT').partyId, 'cup');
  assert.equal(splitUnits.find(unit => unit.id === 'ES-CT').selectionId, 'ES-CT');
  assert.equal(splitUnits.find(unit => unit.id === 'ES-GA').partyId, 'pce');
  assert.equal(splitUnits.find(unit => unit.id === 'ES-GA').selectionId, 'ES');
  assert.equal(splitUnits.find(unit => unit.id === 'ES-MD').partyId, 'pce');
});

test('shared region edges disappear only between adjacent matching parties', () => {
  const config = { mode:'regional', selections:{'ES-CT':'same','ES-AR':'same','ES-GA':'same'} };
  const regions = spanish(config);
  const { joins, hideMarkers, markerGroups } = regionBoundaries(spain, regions);
  assert.ok(joins.some(edge => edge.owners.has('ES-CT') && edge.owners.has('ES-AR')));
  assert.ok(!joins.some(edge => edge.owners.has('ES-GA')));
  assert.equal(['ES-CT','ES-AR'].filter(id => hideMarkers.has(id)).length, 1);
  const rep = ['ES-CT','ES-AR'].find(id => !hideMarkers.has(id));
  const group = markerGroups.get(rep);
  assert.ok(group && group.members.length === 2);
  assert.ok(group.outerEdges.length > 0);
  assert.ok(group.outerEdges.every(edge => !(edge.owners.has('ES-CT') && edge.owners.has('ES-AR'))));
});

test('transnational parties merge across national borders into one contiguous area and marker', () => {
  const sfGb = { id: 'gb-sf', nativeName: 'Sinn Féin', color: '#326760' };
  const sfIe = { id: 'ie-sf', nativeName: 'Sinn Féin', color: '#326760' };
  const rsfIe = { id: 'epm-ie-rsf', nativeName: 'Republican Sinn Féin', color: '#008800' };
  const voltDe = { id: 'de-volt', nativeName: 'Volt Deutschland', color: '#502379' };
  const voltNl = { id: 'nl-volt', nativeName: 'Volt Nederland', color: '#502379' };
  const voltBe = { id: 'epm-be-volt', nativeName: 'Volt Belgium', color: '#502379' };
  const voltLu = { id: 'lu-volt', nativeName: 'Volt Lëtzebuerg', color: '#502379' };
  const voltFr = { id: 'epm-fr-volt', nativeName: 'Volt France', color: '#502379' };
  const voltCy = { id: 'cy-volt', nativeName: 'Volt Kypros', color: '#502379' };
  const labGb = { id: 'gb-lab', nativeName: 'Labour Party', color: '#E41C3E' };
  const labIe = { id: 'ie-lab', nativeName: 'Labour Party', color: '#CC0000' };
  const ssnpSy = { id: 'sy-ssnp', englishName: 'Syrian Social Nationalist Party', color: '#B71C1C' };
  const ssnpLb = { id: 'lb-ssnp', englishName: 'Syrian Social Nationalist Party', color: '#B71C1C' };
  const wpkKp = { id: 'kp-wpk', englishName: "Workers' Party of Korea", color: '#CE1126' };
  const wpkKr = { id: 'kr-wpk', englishName: "Workers' Party of Korea", color: '#CE1126' };

  assert.equal(transnationalPartyKey(sfGb), 'transnational:sinn-fein');
  assert.equal(transnationalPartyKey(sfIe), 'transnational:sinn-fein');
  assert.notEqual(transnationalPartyKey(rsfIe), 'transnational:sinn-fein');
  assert.equal(transnationalPartyKey(voltDe), 'transnational:volt');
  assert.equal(transnationalPartyKey(voltNl), 'transnational:volt');
  assert.equal(transnationalPartyKey(voltCy), 'transnational:volt');
  assert.notEqual(transnationalPartyKey(labGb), transnationalPartyKey(labIe));
  assert.equal(transnationalPartyKey(ssnpSy), 'transnational:ssnp');
  assert.equal(transnationalPartyKey(ssnpLb), 'transnational:ssnp');
  assert.equal(transnationalPartyKey(wpkKp), 'transnational:wpk');
  assert.equal(transnationalPartyKey(wpkKr), 'transnational:wpk');

  const partyMap = new Map([sfGb, sfIe, voltDe, voltNl, voltBe, voltLu, voltFr, voltCy, ssnpSy, ssnpLb, wpkKp, wpkKr].map(p => [p.id, p]));
  const config = normalizeMap({
    mode: 'national',
    selections: {
      'GB-NIR': 'gb-sf',
      IE: 'ie-sf',
      DE: 'de-volt',
      NL: 'nl-volt',
      BE: 'epm-be-volt',
      LU: 'lu-volt',
      FR: 'epm-fr-volt',
      CY: 'cy-volt',
      SY: 'sy-ssnp',
      LB: 'lb-ssnp',
      KP: 'kp-wpk',
      KR: 'kr-wpk',
    },
    nationalScopes: { GB: ['GB-NIR'] },
  });
  const units = visibleTerritories(geography, config);
  const { joins, hideMarkers, markerGroups } = crossBorderBoundaries(units, {
    partyKey: id => transnationalPartyKey(partyMap.get(id)) ?? id,
    fillOf: unit => partyMap.get(unit.partyId)?.color ?? null,
  });

  // Sinn Féin merges GB-NIR + IE into one contiguous island with one marker.
  assert.ok(joins.some(j => j.fill === '#326760'));
  assert.equal(['GB-NIR', 'IE'].filter(id => hideMarkers.has(id)).length, 1);
  const sfLeader = ['GB-NIR', 'IE'].find(id => !hideMarkers.has(id));
  assert.deepEqual(markerGroups.get(sfLeader)?.members.map(m => m.id).sort(), ['GB-NIR', 'IE']);

  // SSNP merges SY + LB across their shared border into one contiguous area with one marker.
  assert.ok(joins.some(j => j.fill === '#B71C1C'));
  assert.equal(['SY', 'LB'].filter(id => hideMarkers.has(id)).length, 1);
  const ssnpLeader = ['SY', 'LB'].find(id => !hideMarkers.has(id));
  assert.deepEqual(markerGroups.get(ssnpLeader)?.members.map(m => m.id).sort(), ['LB', 'SY']);

  // WPK merges KP + KR across the DMZ into one contiguous Korean Peninsula with one marker.
  assert.ok(joins.some(j => j.fill === '#CE1126'));
  assert.equal(['KP', 'KR'].filter(id => hideMarkers.has(id)).length, 1);
  const wpkLeader = ['KP', 'KR'].find(id => !hideMarkers.has(id));
  assert.deepEqual(markerGroups.get(wpkLeader)?.members.map(m => m.id).sort(), ['KP', 'KR']);

  // Volt merges mainland DE+NL+BE+LU+FR into one contiguous area, while keeping island CY separate.
  assert.ok(joins.some(j => j.fill === '#502379'));
  const mainland = ['BE', 'DE', 'FR', 'LU', 'NL'];
  assert.equal(mainland.filter(id => hideMarkers.has(id)).length, 4);
  const voltLeader = mainland.find(id => !hideMarkers.has(id));
  assert.deepEqual(markerGroups.get(voltLeader)?.members.map(m => m.id).sort(), mainland);
  assert.ok(!hideMarkers.has('CY'));
  assert.ok(!markerGroups.has('CY'));
});

test('islands and exclaves hide duplicate logos when assigned the same party as the mainland', () => {
  const sameParty = normalizeMap({ mode: 'regional', selections: { ES: 'es-psoe' } });
  const esUnits = visibleTerritories(geography, sameParty).filter(unit => unit.country.id === 'ES');
  const esSame = regionBoundaries(spain, esUnits);
  assert.ok(esSame.hideMarkers.has('ES-IB'));
  assert.equal(esUnits.filter(u => !esSame.hideMarkers.has(u.id)).length, 1);

  const diffParty = normalizeMap({ mode: 'regional', selections: { ES: 'es-psoe', 'ES-IB': 'es-pp' } });
  const esDiffUnits = visibleTerritories(geography, diffParty).filter(unit => unit.country.id === 'ES');
  const esDiff = regionBoundaries(spain, esDiffUnits);
  assert.ok(!esDiff.hideMarkers.has('ES-IB'));
});

test('separate-ballot territories stay independent and never inherit parent national parties', () => {
  const config = normalizeMap({
    mode: 'national',
    selections: {
      DK: 'dk-a',
      'DK-GL': 'gl-ia',
      FI: 'fi-sdp',
      CY: 'cy-akel',
      MD: 'md-pas',
    },
  });
  const units = visibleTerritories(geography, config);
  const byId = new Map(units.map(u => [u.id, u]));

  assert.equal(byId.get('DK-0')?.partyId, 'dk-a');
  assert.equal(byId.get('DK-0')?.selectionId, 'DK');
  assert.equal(byId.get('DK-GL')?.partyId, 'gl-ia');
  assert.equal(byId.get('DK-GL')?.selectionId, 'DK-GL');
  assert.equal(byId.get('DK-FO')?.partyId, null);
  assert.equal(byId.get('DK-FO')?.selectionId, 'DK-FO');

  assert.equal(byId.get('FI-0')?.partyId, 'fi-sdp');
  assert.equal(byId.get('FI-AX')?.partyId, null);

  assert.equal(byId.get('CY-0')?.partyId, 'cy-akel');
  assert.equal(byId.get('CY-NC')?.partyId, null);

  assert.equal(byId.get('MD-0')?.partyId, 'md-pas');
  assert.equal(byId.get('MD-PMR')?.partyId, null);

  // Even in regional mode, parent national selections do not bleed into separate territories.
  const regionalUnits = visibleTerritories(geography, { ...config, mode: 'regional' });
  const regById = new Map(regionalUnits.map(u => [u.id, u]));
  assert.equal(regById.get('DK-FO')?.partyId, null);
  assert.equal(regById.get('FI-AX')?.partyId, null);
  assert.equal(regById.get('CY-NC')?.partyId, null);
  assert.equal(regById.get('MD-PMR')?.partyId, null);
});

test('North America geography covers US (50 states + DC), Canada (13 provinces/territories), Puerto Rico, and region filtering', () => {
  const us = geography.countries.find(c => c.id === 'US');
  const ca = geography.countries.find(c => c.id === 'CA');
  const mx = geography.countries.find(c => c.id === 'MX');
  const cu = geography.countries.find(c => c.id === 'CU');
  const bs = geography.countries.find(c => c.id === 'BS');
  const jm = geography.countries.find(c => c.id === 'JM');
  const dom = geography.countries.find(c => c.id === 'DO');
  const ht = geography.countries.find(c => c.id === 'HT');
  const cr = geography.countries.find(c => c.id === 'CR');
  const pa = geography.countries.find(c => c.id === 'PA');
  const bz = geography.countries.find(c => c.id === 'BZ');
  const sv = geography.countries.find(c => c.id === 'SV');
  const ni = geography.countries.find(c => c.id === 'NI');
  const hn = geography.countries.find(c => c.id === 'HN');
  const gt = geography.countries.find(c => c.id === 'GT');
  const pr = geography.countries.find(c => c.id === 'PR');
  assert.ok(us && us.continent === 'NA' && us.regions.length === 51);
  assert.ok(ca && ca.continent === 'NA' && ca.regions.length === 13);
  assert.ok(mx && mx.continent === 'NA' && mx.paths.length > 0);
  assert.ok(cu && cu.continent === 'NA' && cu.paths.length > 0);
  assert.ok(bs && bs.continent === 'NA' && bs.paths.length > 0);
  assert.ok(jm && jm.continent === 'NA' && jm.paths.length > 0);
  assert.ok(dom && dom.continent === 'NA' && dom.paths.length > 0);
  assert.ok(ht && ht.continent === 'NA' && ht.paths.length > 0);
  assert.ok(cr && cr.continent === 'NA' && cr.paths.length > 0);
  assert.ok(pa && pa.continent === 'NA' && pa.paths.length > 0);
  assert.ok(bz && bz.continent === 'NA' && bz.paths.length > 0);
  assert.ok(sv && sv.continent === 'NA' && sv.paths.length > 0);
  assert.ok(ni && ni.continent === 'NA' && ni.paths.length > 0);
  assert.ok(hn && hn.continent === 'NA' && hn.paths.length > 0);
  assert.ok(gt && gt.continent === 'NA' && gt.paths.length > 0);
  assert.ok(pr && pr.continent === 'NA' && !pr.inset && pr.paths.length > 0);
  assert.ok(!us.regions.find(r => r.id === 'US-AK')?.inset && us.regions.find(r => r.id === 'US-AK')?.paths.length > 0);
  assert.ok(!us.regions.find(r => r.id === 'US-HI')?.inset && us.regions.find(r => r.id === 'US-HI')?.paths.length > 0);
  assert.equal(us.regions.find(r => r.id === 'US-DC')?.point, true);
  assert.ok(Array.isArray(geography.contextAll));
  assert.ok(geography.contextNA?.length > 10);
  for (const code of ['VI', 'PM', 'GP', 'MQ', 'BL', 'MF', 'BM', 'KY', 'TC', 'VG', 'AI', 'MS', 'AW', 'CW', 'SX', 'AG', 'KN', 'DM', 'LC', 'VC', 'BB', 'GD', 'TT']) {
    const terr = geography.countries.find(c => c.id === code);
    assert.ok(terr && terr.continent === 'NA' && terr.point === true, code);
  }
  const bq = geography.countries.find(c => c.id === 'BQ');
  assert.ok(bq && bq.continent === 'NA' && bq.regions.length === 3);
  for (const id of ['BQ-BO', 'BQ-SE', 'BQ-SA']) {
    const isl = bq.regions.find(r => r.id === id);
    assert.ok(isl && isl.point === true && isl.paths.length > 0 && isl.partyCountries?.includes('BQ'), id);
  }
  assert.ok(ca.regions.find(r => r.id === 'CA-QC')?.paths.length);
  assert.ok(ca.regions.find(r => r.id === 'CA-NU')?.paths.length);

  const euOnly = visibleTerritories(geography, normalizeMap({ mode: 'national', selections: {}, settings: { region: 'europe' } }));
  assert.ok(!euOnly.some(u => u.country.id === 'US' || u.country.id === 'CA' || u.country.id === 'PR'));
  assert.ok(euOnly.some(u => u.country.id === 'DE'));
  assert.ok(!euOnly.some(u => u.id === 'BZ'));

  const naOnly = visibleTerritories(geography, normalizeMap({ mode: 'regional', selections: { US: 'us-gop', 'US-VT': 'us-vt-vpp', CA: 'ca-lpc', 'CA-QC': 'ca-qc-caq', PR: 'pr-pnp', 'DK-GL': 'gl-ia' }, settings: { region: 'north-america' } }));
  assert.ok(!naOnly.some(u => u.country.id === 'DE'));
  assert.equal(naOnly.find(u => u.id === 'DK-GL')?.partyId, 'gl-ia');
  assert.equal(naOnly.find(u => u.id === 'US-VT')?.partyId, 'us-vt-vpp');
  assert.equal(naOnly.find(u => u.id === 'US-TX')?.partyId, 'us-gop');
  assert.equal(naOnly.find(u => u.id === 'CA-QC')?.partyId, 'ca-qc-caq');
  assert.equal(naOnly.find(u => u.id === 'CA-ON')?.partyId, 'ca-lpc');
  assert.equal(naOnly.find(u => u.id === 'PR')?.partyId, 'pr-pnp');
  assert.ok(naOnly.some(u => u.id === 'BZ'));

  const latAmOnly = visibleTerritories(geography, normalizeMap({ mode: 'national', selections: {}, settings: { region: 'latin-america' } }));
  const latAmIds = new Set(latAmOnly.map(u => u.country.id));
  for (const id of ['MX', 'BZ', 'GT', 'CR', 'PA', 'CU', 'DO', 'JM', 'PR', 'AR', 'BO', 'BR', 'CL', 'CO', 'EC', 'FK', 'GF', 'GY', 'PE', 'PY', 'SR', 'UY', 'VE']) {
    assert.ok(latAmIds.has(id), 'Latin America view should include ' + id);
  }
  for (const id of ['US', 'CA', 'DK', 'DE', 'FR', 'AU', 'JP']) {
    assert.ok(!latAmIds.has(id), 'Latin America view should exclude ' + id);
  }
});

function contains(unit,x,y) {
  let inside = false;
  for (const p of unit.paths) {
    for (let i=0,j=p.length-2; i<p.length; j=i,i+=2) {
      if ((p[i+1]>y) !== (p[j+1]>y) && x < p[i]+(y-p[i+1])*(p[j]-p[i])/(p[j+1]-p[i+1])) inside = !inside;
    }
  }
  return inside;
}

function checkMergedOutline(country) {
  const units = country.regions.map(r=>({...r,partyId:'same'}));
  const { boundaries, joins } = regionBoundaries(country,units,{lines:'picks'});
  const edge = (a,b) => [String(a),String(b)].sort().join('|');
  const outer = [];
  for (const path of country.paths) {
    for (let i=0; i<path.length; i+=2) {
      const j = (i+2)%path.length;
      outer.push(edge(path.slice(i,i+2),path.slice(j,j+2)));
    }
  }
  assert.deepEqual(boundaries.map(({from,to})=>edge(from,to)).sort(),outer.sort());
  assert.ok(joins.length>0);
}

test('Iran shares regional borders, includes Ardabil and encloses Fars without overlap', () => {
  const iran = countryById('IR');
  checkMergedOutline(iran);
  for (const [town,x,y,expected] of [
    ['Ardabil',48.29,38.25,'IR-AZ'], ['Tabriz',46.29,38.08,'IR-AZ'],
    ['Urmia',45.07,37.55,'IR-KR'], ['Khorramabad',48.36,33.49,'IR-LO'],
    ['Shiraz',52.54,29.61,'IR-FA'], ['Gorgan',54.44,36.84,'IR-GO'],
    ['Tehran',51.39,35.69,'IR-0'], ['Qeshm',55.8,26.8,'IR-0'],
    ['Ahvaz',48.67,31.32,'IR-KZ'], ['Zahedan',60.86,29.5,'IR-SB'],
    ['Kerman',57.08,30.28,'IR-0'], ['Bushehr',50.98,28.95,'IR-0'],
  ]) assert.deepEqual(iran.regions.filter(r=>contains(r,x,y)).map(r=>r.id),[expected],town);
});

test('Iraq stops at the Gulf coast and both regions share one continuous border', () => {
  const iraq = countryById('IQ');
  const [federal,kurdistan] = ['IQ-0','IQ-KR'].map(id=>iraq.regions.find(r=>r.id===id));
  for (const unit of [iraq,federal]) {
    assert.ok(contains(unit,48.47,29.97),'Al-Faw peninsula');
    assert.ok(!contains(unit,48.60,29.80),'open Gulf');
  }
  for (const [town,x,y,expected] of [
    ['Erbil',44.01,36.19,kurdistan], ['Dohuk',42.99,36.87,kurdistan],
    ['Sulaymaniyah',45.44,35.56,kurdistan], ['Halabja',45.986,35.18,kurdistan],
    ['Akre',43.89,36.74,kurdistan], ['Shekhan',43.35,36.69,kurdistan],
    ['Bardarash',43.58,36.50,kurdistan], ['Kalar',45.32,34.63,kurdistan],
    ['Kifri',44.97,34.69,kurdistan], ['Makhmur',43.61,35.78,federal],
    ['Kirkuk',44.39,35.47,federal], ['Mosul',43.13,36.34,federal], ['Baghdad',44.37,33.31,federal],
  ]) assert.deepEqual(iraq.regions.filter(r=>contains(r,x,y)).map(r=>r.id),[expected.id],town);

  checkMergedOutline(iraq);
});
