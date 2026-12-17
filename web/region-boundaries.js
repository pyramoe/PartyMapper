// Shared source segments define adjacency. A point contact alone never joins regions.
const topology = new WeakMap();
function regionEdges(country) {
  if (topology.has(country)) return topology.get(country);
  const edges = new Map();
  for (const region of country.regions) {
    for (const ring of region.paths) {
      for (let index = 0; index < ring.length; index += 2) {
        const next = (index + 2) % ring.length;
        const from = [ring[index], ring[index + 1]];
        const to = [ring[next], ring[next + 1]];
        const a = from.join(','), b = to.join(',');
        if (a === b) continue;
        const key = a < b ? a + '|' + b : b + '|' + a;
        if (!edges.has(key)) edges.set(key, { from, to, owners: new Set() });
        edges.get(key).owners.add(region.id);
      }
    }
  }
  topology.set(country, [...edges.values()]);
  return topology.get(country);
}

export function regionBoundaries(country, regions, { lines, signatures, activeId, partyKey = id => id } = {}) {
  const units = new Map(regions.map(unit => [unit.id, unit]));
  const representatives = new Map(regions.map(unit => [unit.id, unit.id]));
  function root(id) {
    while (representatives.get(id) !== id) id = representatives.get(id);
    return id;
  }
  const boundaries = [];
  const joins = [];
  for (const edge of regionEdges(country)) {
    const owners = [...edge.owners].map(id => units.get(id)).filter(Boolean);
    if (!owners.length) continue;
    const [first, second] = owners;
    const sameParty = second && partyKey(first.partyId) === partyKey(second.partyId)
      && (first.partyId || lines === 'picks' || (lines === 'political'
        && signatures?.get(first.id) === signatures?.get(second.id)
        && !first.customLabel && !second.customLabel && !first.partyCountries && !second.partyCountries));
    if (owners.length === 2 && sameParty && first.color === second.color && !first.disputed && !second.disputed) {
      representatives.set(root(second.id), root(first.id));
      if (lines === 'all') boundaries.push({ ...edge, disputed: false });
      else joins.push({ ...edge, unit: first });
    } else {
      boundaries.push({ ...edge, disputed: owners.some(unit => unit.disputed) });
    }
  }
  const components = new Map();
  for (const unit of regions) {
    const key = root(unit.id);
    if (!components.has(key)) components.set(key, []);
    components.get(key).push(unit);
  }
  const hideMarkers = new Set();
  const markerGroups = new Map();
  const allEdges = regionEdges(country);
  // Track which regions share at least one land edge with another region in this country.
  const landConnected = new Set();
  for (const edge of allEdges) {
    if (edge.owners.size >= 2) {
      for (const owner of edge.owners) landConnected.add(owner);
    }
  }
  for (const group of components.values()) {
    if (group.length < 2) continue;
    const chosen = group.find(unit => unit.selectionId === activeId) ?? group[0];
    const memberIds = new Set(group.map(unit => unit.id));
    const outerEdges = allEdges.filter(edge => {
      let count = 0;
      for (const owner of edge.owners) if (memberIds.has(owner)) count++;
      return count === 1;
    });
    markerGroups.set(chosen.id, { members: group, outerEdges });
    for (const unit of group) {
      if (unit !== chosen && !unit.customLabel) hideMarkers.add(unit.id);
    }
  }
  // Hide duplicate markers on islands / exclaves (regions with no shared land edges in this country)
  // when a larger non-inset component in the same country has the exact same party and color.
  const componentsByParty = new Map();
  for (const group of components.values()) {
    const first = group[0];
    if (!first?.partyId || first.disputed || first.inset) continue;
    const key = `${partyKey(first.partyId)}|${first.color ?? ''}`;
    if (!componentsByParty.has(key)) componentsByParty.set(key, []);
    const area = group.reduce((sum, unit) => sum + (unitGeometry(unit).area || 0), 0);
    const isIslandOrExclave = group.every(unit => !landConnected.has(unit.id));
    componentsByParty.get(key).push({ group, area, isIslandOrExclave });
  }
  for (const list of componentsByParty.values()) {
    if (list.length < 2) continue;
    const primary = list.slice().sort((a, b) => b.area - a.area)[0];
    for (const entry of list) {
      if (entry === primary || !entry.isIslandOrExclave) continue;
      for (const unit of entry.group) {
        if (!unit.customLabel) hideMarkers.add(unit.id);
      }
    }
  }
  return { boundaries, joins, hideMarkers, markerGroups };
}

const unitGeometryCache = new WeakMap();
function unitGeometry(unit) {
  const keyObj = unit.paths;
  if (unitGeometryCache.has(keyObj)) return unitGeometryCache.get(keyObj);
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  const segments = [];
  for (const ring of (unit.paths ?? [])) {
    for (let i = 0; i < ring.length; i += 2) {
      const next = (i + 2) % ring.length;
      const x1 = ring[i], y1 = ring[i + 1], x2 = ring[next], y2 = ring[next + 1];
      if (x1 < minX) minX = x1;
      if (x1 > maxX) maxX = x1;
      if (y1 < minY) minY = y1;
      if (y1 > maxY) maxY = y1;
      if (x1 === x2 && y1 === y2) continue;
      segments.push([x1, y1, x2, y2]);
    }
  }
  const area = Number.isFinite(minX) ? (maxX - minX) * (maxY - minY) : 0;
  const geom = { bbox: [minX, minY, maxX, maxY], area, segments };
  unitGeometryCache.set(keyObj, geom);
  return geom;
}

function pointSegmentDistanceSq(px, py, ax, ay, bx, by) {
  const dx = bx - ax, dy = by - ay;
  const len2 = dx * dx + dy * dy;
  let t = len2 ? ((px - ax) * dx + (py - ay) * dy) / len2 : 0;
  if (t < 0) t = 0; else if (t > 1) t = 1;
  const ex = ax + t * dx - px, ey = ay + t * dy - py;
  return ex * ex + ey * ey;
}

function matchedBorderIndices(geomA, geomB, eps = 0.025) {
  const eps2 = eps * eps;
  const endEps2 = (eps * 1.6) * (eps * 1.6);
  const matched = [];
  const segsB = geomB.segments;
  for (let i = 0; i < geomA.segments.length; i++) {
    const [x1, y1, x2, y2] = geomA.segments[i];
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
    for (let j = 0; j < segsB.length; j++) {
      const [u1, v1, u2, v2] = segsB[j];
      if (pointSegmentDistanceSq(mx, my, u1, v1, u2, v2) <= eps2 &&
        (pointSegmentDistanceSq(x1, y1, u1, v1, u2, v2) <= endEps2 ||
          pointSegmentDistanceSq(x2, y2, u1, v1, u2, v2) <= endEps2)) {
        matched.push(i);
        break;
      }
    }
  }
  return matched;
}

export function crossBorderBoundaries(units, {
  activeId,
  partyKey = id => id,
  fillOf = unit => unit.color,
  intraMarkerGroups = new Map(),
  eps = 0.025,
} = {}) {
  const eligible = units.filter(unit => !unit.inset && unit.paths?.length && unit.partyId && !unit.disputed);
  const byParty = new Map();
  for (const unit of eligible) {
    const key = partyKey(unit.partyId);
    if (!key) continue;
    if (!byParty.has(key)) byParty.set(key, []);
    byParty.get(key).push(unit);
  }

  const joins = [];
  const hideMarkers = new Set();
  const markerGroups = new Map();
  const supersededLeaders = new Set();

  for (const groupUnits of byParty.values()) {
    const countries = new Set(groupUnits.map(unit => unit.country?.id ?? unit.countryId ?? unit.id));
    if (countries.size < 2) continue;

    const representatives = new Map(groupUnits.map(unit => [unit.id, unit.id]));
    function root(id) {
      while (representatives.get(id) !== id) id = representatives.get(id);
      return id;
    }
    function unite(a, b) {
      const ra = root(a), rb = root(b);
      if (ra !== rb) representatives.set(rb, ra);
    }

    // Seed union-find with existing intra-country regional components so multi-region + neighbor merge cleanly.
    const unitById = new Map(groupUnits.map(unit => [unit.id, unit]));
    for (const group of intraMarkerGroups.values()) {
      const inGroup = group.members.filter(member => unitById.has(member.id));
      for (let i = 1; i < inGroup.length; i++) unite(inGroup[0].id, inGroup[i].id);
    }

    const geoms = new Map(groupUnits.map(unit => [unit.id, unitGeometry(unit)]));
    const matchedSegments = new Map(groupUnits.map(unit => [unit.id, new Set()]));
    let anyCrossBorder = false;

    for (let i = 0; i < groupUnits.length; i++) {
      const a = groupUnits[i];
      const aCountry = a.country?.id ?? a.countryId ?? a.id;
      const aFill = fillOf(a);
      const geomA = geoms.get(a.id);
      for (let j = i + 1; j < groupUnits.length; j++) {
        const b = groupUnits[j];
        const bCountry = b.country?.id ?? b.countryId ?? b.id;
        if (aCountry === bCountry) continue;
        if (fillOf(b) !== aFill) continue;
        const geomB = geoms.get(b.id);
        if (geomA.bbox[2] + eps < geomB.bbox[0] || geomB.bbox[2] + eps < geomA.bbox[0] ||
          geomA.bbox[3] + eps < geomB.bbox[1] || geomB.bbox[3] + eps < geomA.bbox[1]) continue;

        const matchA = matchedBorderIndices(geomA, geomB, eps);
        const matchB = matchedBorderIndices(geomB, geomA, eps);
        if (matchA.length < 2 && matchB.length < 2) {
          // Simplified geography can describe a short land border with one exact edge.
          if (matchA.length !== 1 || matchB.length !== 1) continue;
          const [x1, y1, x2, y2] = geomA.segments[matchA[0]];
          const [u1, v1, u2, v2] = geomB.segments[matchB[0]];
          const sameEdge = (x1 === u1 && y1 === v1 && x2 === u2 && y2 === v2)
            || (x1 === u2 && y1 === v2 && x2 === u1 && y2 === v1);
          if (!sameEdge) continue;
        }

        anyCrossBorder = true;
        unite(a.id, b.id);
        for (const idx of matchA) {
          matchedSegments.get(a.id).add(idx);
          const [x1, y1, x2, y2] = geomA.segments[idx];
          joins.push({ from: [x1, y1], to: [x2, y2], fill: aFill, unit: a });
        }
        for (const idx of matchB) {
          matchedSegments.get(b.id).add(idx);
          const [x1, y1, x2, y2] = geomB.segments[idx];
          joins.push({ from: [x1, y1], to: [x2, y2], fill: aFill, unit: b });
        }
      }
    }

    if (!anyCrossBorder) continue;

    const components = new Map();
    for (const unit of groupUnits) {
      const key = root(unit.id);
      if (!components.has(key)) components.set(key, []);
      components.get(key).push(unit);
    }

    for (const members of components.values()) {
      const memberCountries = new Set(members.map(unit => unit.country?.id ?? unit.countryId ?? unit.id));
      if (memberCountries.size < 2) continue;

      // Prefer active territory if selected, otherwise largest non-point member so the logo anchors cleanly.
      const chosen = members.find(unit => unit.selectionId === activeId)
        ?? members.slice().sort((a, b) => {
          if (Boolean(a.point) !== Boolean(b.point)) return a.point ? 1 : -1;
          return (geoms.get(b.id)?.area ?? 0) - (geoms.get(a.id)?.area ?? 0);
        })[0];

      const outerEdges = [];
      for (const member of members) {
        if (intraMarkerGroups.has(member.id) && member.id !== chosen.id) supersededLeaders.add(member.id);
        const geom = geoms.get(member.id);
        const matched = matchedSegments.get(member.id);
        for (let idx = 0; idx < geom.segments.length; idx++) {
          if (matched.has(idx)) continue;
          const [x1, y1, x2, y2] = geom.segments[idx];
          outerEdges.push({ from: [x1, y1], to: [x2, y2] });
        }
        if (member !== chosen && !member.customLabel) hideMarkers.add(member.id);
      }
      markerGroups.set(chosen.id, { members, outerEdges });
    }
  }

  return { joins, hideMarkers, markerGroups, supersededLeaders };
}
