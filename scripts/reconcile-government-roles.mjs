// Aligns recorded government roles with the side the current seat chart gives a party.
// Offline. Prints every change; run with --write to apply it.
import { readFileSync, writeFileSync } from 'node:fs';
import { directory } from './catalog-coverage.mjs';
import { partyFiles } from './normalize-catalog.mjs';

// Countries where the chart was checked and does not settle the role.
const SKIP = {
  BO: 'Unidad left the government in July 2026, after the breakdown used in the article.',
  TH: 'Prachachart and United Thai Nation backed the government in March and April 2026.',
  DZ: 'The two parties support the president without a formal place on either side.',
  EG: 'Elected on the pro-government list, but the parties act as opposition.',
  RU: 'The article counts the LDPR with the majority; it is not in the government.',
  IQ: 'The article does not say how it divides the small blocs.',
  PG: 'Members change sides often and the article is not dated.',
  PH: 'The same parties are listed on both sides.',
};
// Cases where the leading role itself changed, each with its report.
const REVIEWED = {
  'st-adi': ['main-government', 'https://www.africanews.com/2026/11/13/sao-tomes-president-reappoints-pm-following-legislative-elections/'],
  'st-mlstp': ['main-opposition', 'https://www.africanews.com/2026/11/13/sao-tomes-president-reappoints-pm-following-legislative-elections/'],
  'jp-komeito': ['opposition', 'https://www.komei.or.jp/en/news/detail/20251011_28969'],
  'ma-rni': ['opposition', 'https://www.middleeastmonitor.com/20261017-morocco-forms-new-government-under-1st-ever-female-prime-minister/'],
  'my-umno': ['opposition', 'https://www.malaymail.com/news/malaysia/2026/12/21/bn-pulls-plug-on-anwars-unity-government-zahid-announces-mass-cabinet-resignations/247946'],
  'hr-dp': ['opposition', 'https://www.thestar.com.my/news/world/2026/12/17/croatia039s-ruling-coalition-breaks-up-after-junior-partner-quits'],
};
const ROLE = { government: 'government', support: 'parliamentary-support', opposition: 'opposition' };
const inOffice = role => /government$/.test(role ?? ''), against = role => /opposition$/.test(role ?? '');
const conflicts = (side, role) => side === 'government' ? against(role) : side === 'support' ? against(role) : side === 'opposition' ? inOffice(role) : false;

export function roleChanges(chambers, lookup) {
  const changes = new Map();
  for (const chamber of chambers) {
    if (chamber.region || chamber.incoming || chamber.lapsed || chamber.level === 'upper' || SKIP[chamber.country]) continue;
    // Spain keeps the convention that the winner of the latest election is shown in government.
    if (chambers.some(other => other.id === chamber.id + ':elected')) continue;
    const sides = Map.groupBy(chamber.groups.filter(group => group.party && lookup(group.party)), group => lookup(group.party).id);
    for (const [id, groups] of sides) {
      const side = groups[0].side, role = lookup(id).governmentRole;
      // A regional party's role describes its own region.
      if (lookup(id).regions?.length || groups.some(group => group.side !== side) || !conflicts(side, role)) continue;
      changes.set(id, { from: role, to: ROLE[side], label: chamber.name, url: chamber.source, checkedAt: chamber.checkedAt });
    }
  }
  for (const [id, [to, url]] of Object.entries(REVIEWED)) {
    const role = lookup(id)?.governmentRole;
    if (role !== to) changes.set(id, { from: role, to, label: 'Government formation', url, checkedAt: '2026-12-23' });
    else changes.delete(id);
  }
  return changes;
}

if (import.meta.main) {
  const changes = roleChanges(JSON.parse(readFileSync('data/parliaments.json', 'utf8')), id => directory.lookup(id));
  for (const [id, change] of changes) console.log(id, change.from ?? '-', '→', change.to);
  if (process.argv.includes('--write')) for (const name of partyFiles) {
    const path = `data/${name}.json`, text = readFileSync(path, 'utf8'), rows = JSON.parse(text);
    let touched = 0;
    for (const row of rows) {
      const change = changes.get(directory.lookup(row.id)?.id);
      if (!change || (row.governmentRole === undefined && row.id !== directory.lookup(row.id).id)) continue;
      row.governmentRole = change.to;
      if (!(row.sources ??= []).some(source => source.url === change.url)) row.sources.push({ label: `${change.label} · government role`, url: change.url, checkedAt: change.checkedAt });
      touched++;
    }
    if (touched) writeFileSync(path, JSON.stringify(rows, null, 2) + '\n');
  }
  console.log(`${changes.size} roles differ.`);
}
