// Progress of the ideology review. Prints the totals, rewrites docs/ideology-review.md, and lists
// the organizations still to research: node scripts/ideology-review.mjs --next 20 [--country PH]
import { appCatalog } from '../tests/app-catalog.mjs';
import { readData, writeAtomic } from './shared.mjs';

const STATUS = {
  evidence: 'Reviewed, with a source for each added label',
  compared: 'Recorded labels compared with the linked article or website, nothing to add',
  inherited: 'Labels only from a current international membership',
  recorded: 'Labels recorded and sourced earlier, not checked again in this review',
  nothing: 'Linked pages read, no ideology stated',
  removed: 'None left after labels without a source were removed',
  open: 'No ideology and not researched yet',
};
const { parties } = appCatalog();
const evidence = readData('ideology-evidence'), review = readData('ideology-review');
const compared = new Set(review.compared), nothing = new Set(review.nothingFound);

export function reviewStatus(id, party) {
  if (evidence[id]) return 'evidence';
  if (nothing.has(id) && !party.ideologies?.length) return 'nothing';
  if (compared.has(id)) return 'compared';
  if (!party.ideologies?.length) return review.removed[id] ? 'removed' : 'open';
  return party.ownIdeologies?.length === 0 ? 'inherited' : 'recorded';
}

const rows = [...parties].filter(([id, party]) => party.id === id).map(([id, party]) => ({ id, party, status: reviewStatus(id, party) }));
const count = test => rows.filter(test).length;
const has = basis => ({ party }) => (party.ideologyBasis ?? []).some(entry => entry.sources.some(source => basis.includes(source.basis)));
const totals = [
  ...Object.entries(STATUS).map(([status, label]) => [label, count(row => row.status === status)]),
  ['Organizations in the catalog', rows.length],
  ['With labels from a formal membership', count(has(['inherited']))],
  ['With labels from an informal tie, shared doctrine or organizational history', count(has(['informal', 'alignment', 'lineage']))],
  ['With former ideologies', count(({ party }) => party.historicalIdeologies)],
  ['With labels left out as uncertain', Object.keys(review.uncertain).length],
  ['With recorded labels that no source found so far names', Object.keys(review.unconfirmed).length],
  ['With labels removed for want of a source', Object.keys(review.removed).length],
];

const option = name => { const at = process.argv.indexOf(name); return at < 0 ? null : process.argv[at + 1]; };
const next = Number(option('--next'));
if (next) {
  const order = ['open', 'removed', 'inherited', 'recorded'];
  const queue = rows.filter(row => order.includes(row.status) && (!option('--country') || row.party.country === option('--country')))
    .sort((a, b) => order.indexOf(a.status) - order.indexOf(b.status) || a.id.localeCompare(b.id));
  for (const { id, party, status } of queue.slice(0, next)) console.log([status, id, party.englishName ?? party.nativeName, party.website ?? party.wikipedia ?? ''].join(' | '));
} else {
  const countries = Map.groupBy(rows.filter(row => ['open', 'nothing', 'removed'].includes(row.status)), row => row.party.country);
  const lines = ['# Ideology review', '', `Written by \`node scripts/ideology-review.mjs\` from data checked on ${review.checkedAt}. The comparison with articles was made by script and checked by sample. Labels in the other rows were not verified in this review.`, '',
    '| Status | Organizations |', '|---|---:|', ...totals.map(([label, value]) => `| ${label} | ${value.toLocaleString('en')} |`), '',
    '## Organizations without an ideology', '', 'IDs marked with an asterisk have linked pages that were read and state none.', '',
    ...[...countries].sort(([a], [b]) => a.localeCompare(b)).map(([country, list]) => `- **${country}**: ${list.map(row => row.id + (row.status === 'nothing' ? '*' : '')).sort().join(', ')}`), ''];
  await writeAtomic('docs/ideology-review.md', lines.join('\n'));
  const removed = Map.groupBy(Object.entries(review.removed).filter(([id]) => parties.has(id)), ([id]) => parties.get(id).country);
  await writeAtomic('docs/ideology-removals.md', ['# Removed ideologies', '',
    'Written by `node scripts/ideology-review.mjs` from `removed` in `data/ideology-review.json`. No source found so far names these labels for the organization, or its own source contradicts them. To restore one, add it with a source to `data/ideology-evidence.json`.', '',
    ...[...removed].sort(([a], [b]) => a.localeCompare(b)).flatMap(([country, list]) => [`## ${country}`, '', '| Organization | ID | Removed | Kept |', '|---|---|---|---|',
      ...list.map(([id, labels]) => { const party = parties.get(id); return `| ${(party.englishName ?? party.nativeName).replaceAll('|', '/')} | ${id} | ${labels.join(', ')} | ${party.ideologies?.join(', ') || 'None'} |`; }), ''])].join('\n'));
  for (const [label, value] of totals) console.log(`${value}\t${label}`);
}
