import assert from 'node:assert/strict';
import test from 'node:test';
import { breakPartyListTie } from '../web/parties.js';

test('party list ties favor larger reported memberships, then existing profile and name order', () => {
  const parties = [
    { nativeName: 'Alpha' },
    { nativeName: 'Charlie', membership: { count: 90 } },
    { nativeName: 'Zulu', membership: { count: 1000 } },
    { nativeName: 'Bravo', membership: { count: 90 } },
    { nativeName: 'Delta', membership: { count: 90 }, ideologies: ['Liberalism'] },
  ];
  assert.deepEqual(parties.sort(breakPartyListTie).map(p => p.nativeName),
    ['Zulu', 'Delta', 'Bravo', 'Charlie', 'Alpha']);
});
