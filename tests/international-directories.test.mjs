import assert from 'node:assert/strict';
import test from 'node:test';
import { readData } from '../scripts/shared.mjs';
import { appCatalog } from './app-catalog.mjs';

test('international directory evidence retains membership grades and historical qualifications', () => {
  const { lookup } = appCatalog();
  for (const [party, org, role, relationship, period = 'current'] of [
    ['ec-creo', 'idu', 'Associate member', 'associate'],
    ['za-ifp', 'idu', 'Observer', 'observer'],
    ['ru-sps', 'idu', 'Associate member', 'former', 'historical'],
    ['gb-lab', 'si', 'Observer', 'observer'],
    ['tr-dem', 'si', 'Consultative member', 'member'],
    ['tr-chp', 'si', 'Suspended', 'suspended'],
    ['il-yeshatid', 'li', 'Observer', 'observer'],
    ['ml-urd', 'li', 'Observer', 'observer', 'historical'],
  ]) {
    const ties = lookup(party).internationalTies.filter(tie => tie.international.id === org);
    assert.deepEqual(ties.map(tie => [tie.role, tie.relationship, tie.period]), [[role, relationship, period]], party);
  }
  const evidence = Object.values(readData('ideology-evidence'));
  for (const [org, expected] of [['nordic-centre', 30], ['nordic-social-democrats', 8], ['nordic-conservatives', 7], ['nordic-freedom', 3]]) {
    const listings = evidence.filter(row => row.relationships?.some(tie =>
      tie.international === org && tie.sourceType === 'directory' && tie.relationship === 'member'));
    assert.equal(listings.length, expected, org);
  }
});
