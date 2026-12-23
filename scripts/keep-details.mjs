// Fields that enrichment scripts may add to a built organization record. The builder
// does not make them itself, except a leader named in the source row.
const DETAILS = ['leader', 'headquarters', 'founders', 'formationPlaces', 'predecessors', 'successors', 'splitFrom', 'membership'];
const empty = value => value == null || value === '' || (Array.isArray(value) && !value.length);

// Carry researched details, and the infobox that supports them, from the record of the last build.
export function keepDetails(built, previous) {
  const kept = previous ? DETAILS.filter(field => empty(built[field]) && !empty(previous[field])) : [];
  if (!kept.length) return built;
  const record = { ...built };
  for (const field of kept) record[field] = previous[field];
  if (kept.includes('leader') && previous.leaderAsOf) record.leaderAsOf = previous.leaderAsOf;
  const sources = built.sources ?? [];
  const cited = new Set(sources.map(source => `${source.label}|${source.url}`));
  record.sources = [...sources, ...(previous.sources ?? []).filter(source => / · Wikipedia infobox$/.test(source.label ?? '') && !cited.has(`${source.label}|${source.url}`))];
  return record;
}
