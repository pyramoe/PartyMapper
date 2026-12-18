import test from 'node:test';
import assert from 'node:assert/strict';
import { catalog } from '../scripts/catalog-coverage.mjs';
import { pickRankedForTerritory, pickMainGovernment } from '../web/autofill.js';

import { readFileSync } from 'node:fs';
import { partyIsAvailable } from '../web/parties.js';
import { visibleTerritories } from '../web/map.js';
import { normalizeMap } from '../web/state.js';

const geo = JSON.parse(readFileSync('data/geography.json', 'utf8'));
const parties = [...new Set(catalog.parties.values())].filter(p => !p.mergedInto && (p.status === 'active' || (p.mapSelectable && p.status !== 'defunct')));

test('government and largest cover every target in both map modes', () => {
  const territories = new Map(geo.countries.flatMap(c => [c,...c.regions].map(t => [t.id, {...t,country:c.id}])));
  const expected = {SY:'sy-hts', SA:'sa-house-of-saud', AF:'af-taliban', SD:'sd-saf', HT:'ht-cabinet',
    'YE-N':'ye-houthis','YE-S':'ye-plc','PS-GZZ':'ps-hamas','IQ-KR':'iq-kdp', KZ:'kz-adilet'};
  for (const mode of ['national','regional']) {
    const targets = visibleTerritories(geo, normalizeMap({mode,selections:{},settings:{region:'world',consolidate:false}}));
    for (const unit of targets.filter(u => !u.hideMarker)) {
      const t = territories.get(unit.selectionId);
      const list = parties.filter(p => partyIsAvailable(p,t) && (t.id !== t.country || !p.regions?.length ||
        p.regions.length >= Math.ceil(t.regions.filter(r => !r.partyCountries).length/2)));
      for (const pick of [pickMainGovernment(list,t),pickRankedForTerritory(list,t,0)]) {
        assert.ok(pick, mode+' '+t.id);
        if (expected[t.id]) assert.equal(pick.id, expected[t.id],t.id);
      }
    }
  }
});

test('roles and seat rankings are independent and require evidence', () => {
  const party = (id, governmentRole, seats, chamber = 'National Assembly') =>
    ({ id, governmentRole, parliamentaryRepresentation: [{ chamber, seats }] });
  const a = party('a', 'support', 5);
  const b = party('b', 'government', 5);
  const c = party('c', 'main-government', 100, 'Senate');
  assert.equal(pickMainGovernment([a,b]), null);
  assert.equal(pickMainGovernment([a,b,c]), c);
  assert.equal(pickRankedForTerritory([a,b,c], {}, 0), c);
  assert.equal(pickRankedForTerritory([a,c], {}, 0), a);
  const bloc = { ...party('ind', undefined, 60), englishName: 'Independents' };
  assert.equal(pickRankedForTerritory([a,bloc,c], {}, 0), c);
  assert.equal(pickRankedForTerritory([a,c], {}, 1), null);
  assert.equal(pickRankedForTerritory([c], {}, 0), c);
});
