import test from 'node:test';
import assert from 'node:assert/strict';
import { appCatalog } from './app-catalog.mjs';
import { nestParties, partyIsAvailable } from '../web/parties.js';
import { readData } from '../scripts/shared.mjs';

const { parties, lookup } = appCatalog();
const spanish = [...new Set(parties.values())].filter(p => p.country === 'ES');
const results = spanish.flatMap(p => p.results ?? []);
const seats = (id, date) => lookup(id).results.find(r => r.date === date)?.seats;

test('Esquerra Unida Catalunya stays with Comuns even when IU ranks higher', () => {
  const rows = nestParties(['es-iu', 'epm-es-comuns', 'es-eucat'].map(lookup), lookup);
  assert.deepEqual(rows.map(({ party, depth }) => [party.id, depth]), [
    ['es-iu', 0], ['epm-es-comuns', 0], ['es-eucat', 1],
  ]);
});

test('Spanish ballot totals exclude component seats and include lists with no seats', () => {
  for (const [date, count, votes, seats] of [
    ['2024-06-09', 34, 17402783, 61],
    ['2026-11-29', 48, 27931307, 350],
  ]) {
    const lists = results.filter(r => r.date === date && r.votes != null);
    assert.equal(lists.length, count, date);
    assert.equal(lists.reduce((n, r) => n + r.votes, 0), votes, date);
    assert.equal(lists.reduce((n, r) => n + r.seats, 0), seats, date);
    assert.ok(lists.every(r => r.source && r.totalSeats === seats && r.voteShare >= 0));
  }
  assert.equal(seats('es-upn-pp', '2026-11-29'), 2);
  assert.equal(seats('es-upn', '2026-11-29'), undefined);
  assert.equal(seats('es-podemos', '2026-11-29'), 0);
  assert.equal(seats('es-sumar-alliance', '2024-06-09'), 3);
  assert.equal(seats('es-salf', '2024-06-09'), 3);
});

test('Spanish Congress histories preserve electoral alliances across elections', () => {
  for (const [id, date, expected] of [
    ['es-pce', '1977-06-15', 20], ['es-esquerda-galega-1980', '1982-10-28', 0],
    ['es-iu', '1996-03-03', 21], ['es-ecp', '2016-06-26', 12],
    ['es-cdc', '2016-06-26', 8], ['es-jxcat-2017', '2019-04-28', 7],
    ['es-jxcat-2017', '2019-11-10', 8], ['es-sumar-alliance', '2023-07-23', 31],
  ]) assert.equal(seats(id, date), expected, id);
});

test('Spanish regional elections cover each assembly without counting party components twice', () => {
  const returns = results.filter(r => r.scope === 'regional' && r.votes != null && r.checkedAt === '2026-12-26');
  const ballots = Map.groupBy(returns, r => r.source);
  assert.equal(ballots.size, 19);
  assert.equal(returns.length, 200);
  for (const [source, rows] of ballots) {
    assert.equal(rows.reduce((n, r) => n + r.seats, 0), rows[0].totalSeats, source);
  }
  for (const chamber of readData('parliaments').filter(c => c.country === 'ES')) {
    assert.equal(chamber.groups.reduce((n, g) => n + g.seats, 0), chamber.seats, chamber.id);
    for (const g of chamber.groups) if (g.party) assert.equal(lookup(g.party).country, 'ES');
  }
});

test('Spanish regional eligibility distinguishes joint lists and cross-community parties', () => {
  const available = (id, region) => partyIsAvailable(lookup(id), { country: 'ES', id: 'ES-' + region });
  for (const region of ['NC', 'PV']) assert.ok(available('es-pnv', region));
  assert.ok(!available('es-pnv', 'MD'));
  assert.ok(available('es-eb', 'MD'));
  assert.ok(available('es-nafarroa-bai', 'NC'));
  assert.ok(!available('es-nafarroa-bai', 'PV'));
});

test('European election histories use the original Spanish seat allocations', () => {
  for (const [year, total] of [[1987, 60], [1989, 60], [1994, 64], [1999, 64], [2004, 54], [2009, 50], [2014, 54], [2019, 54]]) {
    const lists = results.filter(r => r.date.startsWith(String(year)) && /European Parliament/i.test(r.election) && r.votes != null);
    assert.equal(lists.reduce((n, r) => n + r.seats, 0), total, String(year));
  }
});
