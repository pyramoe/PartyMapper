/**
 * Parliaments that represent a people or community inside a country rather than
 * one of its regions. Each is an optional layer over ordinary territory: it has
 * its own pick, never changes the national or regional pick beneath it, and is
 * drawn only when the map's "assemblies" setting is on.
 *
 * To add one: add an entry here, run
 *   node scripts/build-geography.mjs --party-regions <Natural Earth admin1_10m.json>
 * then give its own parties `regions: ["<id>"]`. A nationwide party that also
 * contests it keeps its normal scope and gets `assemblies: ["<id>"]`.
 */
export const ASSEMBLIES = [
  {
    id: 'SE-SAMI', country: 'SE', name: 'Sámi Parliament of Sweden',
    areas: ['SE-BD', 'SE-AC', 'SE-Z'],
    note: 'Approximate area: Norrbotten, Västerbotten and Jämtland. Sápmi has no official boundary, and Sámi voters are registered across Sweden.',
    source: 'https://en.wikipedia.org/wiki/S%C3%A1pmi',
  },
  {
    id: 'NO-SAMI', country: 'NO', name: 'Sámi Parliament of Norway',
    areas: ['NO-20', 'NO-19', 'NO-18', 'NO-17', 'NO-16'],
    note: 'Approximate area: Finnmark, Troms, Nordland and Trøndelag. Sápmi has no official boundary, and Sámi voters are registered across Norway.',
    source: 'https://en.wikipedia.org/wiki/S%C3%A1pmi',
  },
];

const ids = new Set(ASSEMBLIES.map(assembly => assembly.id));
export const isAssembly = item => ids.has(typeof item === 'string' ? item : item?.id);
