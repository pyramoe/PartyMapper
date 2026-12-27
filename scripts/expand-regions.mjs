import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { topology } from 'topojson-server';
import { merge } from 'topojson-client';
import europe from './full-europe.mjs';
import asia from './full-asia.mjs';
import others from './full-others.mjs';

// Start from the final schema 6 snapshot, including its independent ballots.
export async function expandRegions({ topologyReader, packRings, simplify, centroid, mainlandWindow }, base, raw) {
  const load = async path => JSON.parse(await readFile(path, 'utf8'));
  const directory = process.env.PM_BOUNDARIES || tmpdir();
  const geography = base ?? await load(process.argv[3]);
  const { countries } = geography;
  const { features } = raw?.admin1_10m ?? await load(process.argv[4]);
  const nuts3 = raw?.nuts3 ?? await load(join(directory, 'pm-nuts3.json'));
  const readers = { nuts3: topologyReader(nuts3), uk2016: topologyReader(raw?.uk2016 ?? await load(join(directory, 'pm-uk2016.json'))) };
  const nuts = (key, prefixes) => packRings(readers[key](prefixes), mainlandWindow, 0);
  const splits = {};
  const shape = (feature, id, name) => ({
    id, name, paths: feature.geometry.type === 'Polygon' ? [feature.geometry.coordinates] : [...feature.geometry.coordinates],
    raw: true,
  });

  function set(id, units) {
    const country = countries.find(c => c.id === id);
    if (!country?.regions.length) throw Error('Previously undivided country ' + id);
    const raw = units.filter(r => r.raw);
    if (raw.length) {
      // Share arcs before simplifying. Dissolve district edges inside a province.
      const objects = Object.fromEntries(raw.map(r => [r.id, { type: 'MultiPolygon', coordinates: r.paths }]));
      const topo = topology(objects);
      topo.arcs = topo.arcs.map(arc => simplify(arc, ['AG','KN','MU','TT','ST'].includes(id) ? 0.0005 : 0.008));
      const dissolve = shapes => packRings(merge(topo, shapes).coordinates.flat(), [-180,-90,180,90], 0);
      for (const r of raw) {
        r.paths = dissolve([topo.objects[r.id]]);
        delete r.raw;
      }
      if (['IR', 'IQ'].includes(id)) country.paths = dissolve(Object.values(topo.objects));
    }
    const ids = new Set();
    for (const r of units) {
      if (!r.name || !r.paths.length || ids.has(r.id) || !r.id.startsWith(id + '-') || !/^[A-Z]{2}-[A-Z0-9]{1,6}$/.test(r.id)) throw Error('Invalid subdivision ' + r.id);
      ids.add(r.id);
      if (r.legacy && r.legacy !== r.id) r.previousRegion = r.legacy;
      r.label ??= centroid(r.paths);
    }
    for (const parent of country.regions) {
      const children = units.filter(r => (r.legacy ?? r.id) === parent.id).map(r => r.id);
      if (!children.length) throw Error('Lost selection ' + parent.id);
      if (children.length > 1 || children[0] !== parent.id) splits[parent.id] = children;
    }
    for (const r of units) delete r.legacy;
    const carrier = country.regions.find(r => r.selectionId === id);
    if (carrier) country.paths = carrier.paths;
    country.regions = units;
  }
  for (const build of [europe, asia, others]) await build({ countries, features, shape, set, nuts, nuts3 });
  const rows = Object.entries(splits).map(([id, codes]) => '  ' + JSON.stringify(id) + ': ' + JSON.stringify(codes) + ',');
  await writeFile('web/region-splits.js', ['// Generated with build-geography.mjs --all-regions.', 'export const regionSplits = {', ...rows, '};', ''].join('\n'));
  await writeFile('data/geography.json', JSON.stringify(geography) + '\n');
  console.log(countries.flatMap(c => c.regions).length, 'regions');
}
