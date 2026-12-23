import { effectiveParty, isSeparateTerritory } from './state.js';

/**
 * Compare what two maps show, whatever map detail each one uses. A country whose
 * regions all changed in the same way counts once; otherwise its regions count separately.
 */
export function compareMaps(current, other, countries, resolve = id => id) {
  const rows = [];
  let same = 0, blank = 0;
  for (const country of countries) {
    const areas = (country.regions ?? []).filter(region =>
      !region.selectionId || region.selectionId === region.id || isSeparateTerritory(region));
    const regular = areas.filter(region => !isSeparateTerritory(region));
    const cell = item => {
      const pick = map => resolve(effectiveParty(map, item.id, country.id)) ?? null;
      return { id: item.id, name: item.name, countryId: country.id, countryName: country.name, current: pick(current), other: pick(other) };
    };
    let cells = regular.map(cell);
    if (!cells.length || cells.every(item => item.current === cells[0].current && item.other === cells[0].other)) {
      cells = [{ ...(cells[0] ?? cell(country)), id: country.id, name: country.name }];
    }
    cells.push(...areas.filter(isSeparateTerritory).map(cell));
    // A hidden layer shows nothing, so its saved pick is not a difference.
    for (const item of country.assemblies ?? []) {
      const pick = map => map.settings?.assemblies ? resolve(map.selections[item.id]) ?? null : null;
      if (!current.settings?.assemblies && !other.settings?.assemblies) continue;
      const picks = { current: pick(current), other: pick(other) };
      if (picks.current || picks.other) cells.push({ id: item.id, name: item.name, countryId: country.id, countryName: country.name, ...picks });
    }
    for (const item of cells) {
      if (item.current !== item.other) {
        rows.push({ ...item, status: !item.current ? 'missing' : !item.other ? 'extra' : 'changed' });
      } else if (item.current) same++;
      else blank++;
    }
  }
  return { rows, same, blank };
}
