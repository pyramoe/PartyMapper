import { regionSplits } from '../web/region-splits.js';
// Reviewed scope corrections. Keep the original snapshot IDs and activity evidence.
const scopes = new Map([
  ['epm-gb-yorks', ['GB-YKS']],
  ['gb-north-east-party', ['GB-NE']],
  ['gb-mk', ['GB-CON']],
  ['epm-fr-ehbai', ['FR-64']],
  ['epm-fr-unser', ['FR-6AE']],
  ['epm-fr-t44', ['FR-44']],
  ['epm-fr-pb', ['FR-BRE', 'FR-44']],
  ['fr-udb', ['FR-BRE', 'FR-44']],
  ['it-svp', ['IT-BZ', 'IT-TN']],
  ['it-ual', ['IT-TN']],
  ['it-verdi-bz', ['IT-BZ']],
  ['it-peu-st', ['IT-BZ']],
]);
for (const [region, keys] of [
  ['IT-TN', 'campobase casaaut civicatn fassa patt'],
  ['IT-BZ', 'civicast freefr freiheitl greensst jwa legaaa stf teamk vita widmann wirbuerger'],
]) {
  for (const key of keys.split(' ')) scopes.set('epm-it-' + key, [region]);
}

export function correctRegionalScope(row) {
  const regions = scopes.get(row.id);
  if (regions) row.regions = [...regions];
  else if (row.regions?.includes('GB-ENG')) {
    row.regions = [...new Set([...row.regions, 'GB-CON', 'GB-NE', 'GB-YKS'])];
  } else if (row.regions?.includes('IT-32')) {
    const provinces = row.sourceRecords?.filter(r => r.source === 'europe-party-map')
      .map(r => r.sourceId?.split(':')[0]).filter(id => ['IT-BZ', 'IT-TN'].includes(id));
    row.regions = provinces?.length ? [...new Set(provinces)] : ['IT-BZ', 'IT-TN'];
  }
  if (row.regions?.length) row.regions = [...new Set(row.regions.flatMap(code => regionSplits[code] ?? [code]))];
}
