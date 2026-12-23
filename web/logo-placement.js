function area(ring) {
  return Math.abs(ring.reduce((sum,point,index)=>{const next=ring[(index+1)%ring.length];return sum+point[0]*next[1]-next[0]*point[1];},0)/2);
}
function pointInRings(x,y,rings) {
  let inside=false;
  for(const ring of rings)for(let i=0,j=ring.length-1;i<ring.length;j=i++) {
    const [ax,ay]=ring[j],[bx,by]=ring[i];
    if((ay>y)!==(by>y)&&x<(bx-ax)*(y-ay)/(by-ay)+ax)inside=!inside;
  }
  return inside;
}
function segmentDistance(x,y,ax,ay,bx,by) {
  const dx=bx-ax,dy=by-ay,t=Math.max(0,Math.min(1,((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy||1)));
  return Math.hypot(x-ax-t*dx,y-ay-t*dy);
}
// `holes` are ring sets the logo must avoid, such as a filled layer or another logo's share.
function clearance(x,y,rings,holes=[]) {
  let inside=false, nearest=Infinity;
  for(const ring of rings)for(let i=0,j=ring.length-1;i<ring.length;j=i++) {
    const [ax,ay]=ring[j],[bx,by]=ring[i];
    if((ay>y)!==(by>y)&&x<(bx-ax)*(y-ay)/(by-ay)+ax)inside=!inside;
    nearest=Math.min(nearest,segmentDistance(x,y,ax,ay,bx,by));
  }
  for(const hole of holes) {
    const gap=clearance(x,y,hole);
    if(gap>0)inside=false;
    nearest=Math.min(nearest,Math.abs(gap));
  }
  return inside?nearest:-nearest;
}

/** Independent bounded grid search for a roomy point on the principal landmass. */
export function interiorLogoPlacement(rings,fallback,holes=[]) {
  const valid=rings.filter(ring=>ring.length>=3);
  const main=[...valid].sort((a,b)=>area(b)-area(a))[0];
  if(!main)return {x:fallback[0],y:fallback[1],radius:4};
  const xs=main.map(point=>point[0]),ys=main.map(point=>point[1]);
  let left=Math.min(...xs),right=Math.max(...xs),top=Math.min(...ys),bottom=Math.max(...ys);
  const center=[(left+right)/2,(top+bottom)/2];
  let best={x:center[0],y:center[1],radius:Math.max(0,clearance(...center,valid,holes))};
  let score=-Infinity;
  for(let pass=0;pass<4;pass++) {
    const sx=(right-left)/12,sy=(bottom-top)/12;
    if(!sx||!sy)break;
    for(let i=0;i<=12;i++)for(let j=0;j<=12;j++) {
      const x=left+i*sx,y=top+j*sy,distance=clearance(x,y,valid,holes);
      if(distance<=0)continue;
      const value=distance-Math.hypot(x-center[0],y-center[1])*0.15;
      if(value>score){best={x,y,radius:distance};score=value;}
    }
    left=best.x-sx;right=best.x+sx;top=best.y-sy;bottom=best.y+sy;
  }
  return best.radius>0?best:{x:fallback[0],y:fallback[1],radius:4};
}

/** Bounded grid search for the visual center of a contiguous group of merged regions. */
export function interiorGroupPlacement(memberRings,outerSegments,fallback) {
  const validMembers=memberRings.map(rings=>rings.filter(ring=>ring.length>=3)).filter(rings=>rings.length);
  if(!validMembers.length||!outerSegments.length)return {x:fallback[0],y:fallback[1],radius:4};
  // Bounding box of the primary ring of each member avoids skewing by tiny coastal islets.
  const mainPoints=validMembers.flatMap(rings=>[...rings].sort((a,b)=>area(b)-area(a))[0]);
  let left=Infinity,right=-Infinity,top=Infinity,bottom=-Infinity;
  for(const [x,y] of mainPoints){if(x<left)left=x;if(x>right)right=x;if(y<top)top=y;if(y>bottom)bottom=y;}
  const center=[(left+right)/2,(top+bottom)/2];
  const groupClearance=(x,y)=>{
    if(!validMembers.some(rings=>pointInRings(x,y,rings)))return -1;
    let nearest=Infinity;
    for(const [ax,ay,bx,by] of outerSegments)nearest=Math.min(nearest,segmentDistance(x,y,ax,ay,bx,by));
    return nearest;
  };
  let best={x:center[0],y:center[1],radius:Math.max(0,groupClearance(...center))};
  let score=best.radius>0?best.radius:-Infinity;
  for(let pass=0;pass<4;pass++) {
    const sx=(right-left)/12,sy=(bottom-top)/12;
    if(!sx||!sy)break;
    for(let i=0;i<=12;i++)for(let j=0;j<=12;j++) {
      const x=left+i*sx,y=top+j*sy,distance=groupClearance(x,y);
      if(distance<=0)continue;
      const value=distance-Math.hypot(x-center[0],y-center[1])*0.15;
      if(value>score){best={x,y,radius:distance};score=value;}
    }
    left=best.x-sx;right=best.x+sx;top=best.y-sy;bottom=best.y+sy;
  }
  return best.radius>0?best:{x:fallback[0],y:fallback[1],radius:4};
}

function segmentsCross(ax, ay, bx, by, cx, cy, dx, dy) {
  const d1 = (dx - cx) * (ay - cy) - (dy - cy) * (ax - cx);
  const d2 = (dx - cx) * (by - cy) - (dy - cy) * (bx - cx);
  if ((d1 > 0 && d2 > 0) || (d1 < 0 && d2 < 0)) return false;
  const d3 = (bx - ax) * (cy - ay) - (by - ay) * (cx - ax);
  const d4 = (bx - ax) * (dy - ay) - (by - ay) * (dx - ax);
  if ((d3 > 0 && d4 > 0) || (d3 < 0 && d4 < 0)) return false;
  return (d1 !== 0 || d2 !== 0 || d3 !== 0 || d4 !== 0);
}

function ringsToSegments(rings) {
  const segs = [];
  for (const ring of rings) {
    for (let i = 0; i < ring.length; i++) {
      const a = ring[i], b = ring[(i + 1) % ring.length];
      if (a[0] === b[0] && a[1] === b[1]) continue;
      segs.push([a[0], a[1], b[0], b[1]]);
    }
  }
  return segs;
}

// Keep the projected boundary with the cached whole-country placement. Merged
// regions supply only their exterior edges so a logo can straddle internal seams.
// Edges of the nth hole carry n as a fifth value; there can be at most 31.
export function logoBoundary(rings, segments = ringsToSegments(rings), holes = []) {
  let left = Infinity, right = -Infinity, top = Infinity, bottom = -Infinity;
  for (const [ax,ay,bx,by] of segments) {
    left = Math.min(left,ax,bx);
    right = Math.max(right,ax,bx);
    top = Math.min(top,ay,by);
    bottom = Math.max(bottom,ay,by);
  }
  const avoid = holes.flatMap((hole, index) => ringsToSegments(hole).map(segment => [...segment, index + 1]));
  return {left,right,top,bottom,segments:avoid.length ? [...segments, ...avoid] : segments};
}

/** Search for a large fixed-aspect rectangle within both the boundary and the camera. */
export function visibleLogoPlacement(boundary, viewport, aspect, rotate = false, previous = null) {
  const left = Math.max(boundary.left,viewport.left), right = Math.min(boundary.right,viewport.right);
  const top = Math.max(boundary.top,viewport.top), bottom = Math.min(boundary.bottom,viewport.bottom);
  if (left >= right || top >= bottom) return null;
  const midX = (left+right)/2, midY = (top+bottom)/2;
  // Edges to the right are still needed for the even-odd containment test.
  const edges = boundary.segments.filter(([ax,ay,bx,by]) =>
    Math.max(ax,bx) >= left && Math.min(ay,by) <= bottom && Math.max(ay,by) >= top);
  function search(ratio, angle) {
    let best = null, bestRadius = 0, nearest = Infinity;
    const upper = Math.min((right-left)/ratio,bottom-top)/2;
    function consider(x,y) {
      let radius = Math.min((x-left)/ratio,(right-x)/ratio,y-top,bottom-y);
      if (radius <= 0 || radius < bestRadius) return;
      // One bit per ring set: a valid point is inside the territory and no hole.
      let inside = 0;
      for (let i=0; i<edges.length; i++) {
        const edge = edges[i];
        const ax=edge[0], ay=edge[1], bx=edge[2], by=edge[3];
        const dx=bx-ax, dy=by-ay;
        if ((ay>y)!==(by>y) && x < ax+(y-ay)*dx/dy) inside ^= 1<<(edge[4]||0);
        if (Math.min(ax,bx) >= x+radius*ratio || Math.max(ax,bx) <= x-radius*ratio ||
            Math.min(ay,by) >= y+radius || Math.max(ay,by) <= y-radius) continue;
        // Separating axes for the rectangle and segment: x, y and the edge normal.
        // The last axis catches diagonal coastlines even when all corners are inland.
        const distance = Math.max(
          (Math.min(ax,bx)-x)/ratio,(x-Math.max(ax,bx))/ratio,
          Math.min(ay,by)-y,y-Math.max(ay,by),
          Math.abs(dx*(y-ay)-dy*(x-ax))/(Math.abs(dx)+ratio*Math.abs(dy) || 1));
        radius = Math.min(radius,distance);
        if (radius <= 0 || radius < bestRadius) return;
      }
      if (inside !== 1) return;
      const offset = (x-midX)**2+(y-midY)**2;
      if (radius === bestRadius && offset >= nearest) return;
      bestRadius = radius;
      nearest = offset;
      best = {x,y,width:2*radius*ratio,height:2*radius};
    }
    consider(midX,midY);
    if (bestRadius === upper) return best;
    if (previous?.angle === angle) {
      consider(previous.x,previous.y);
      // Slide the last good rectangle inside a newly cropped viewport before
      // sampling. This keeps small changes in the search grid from losing it.
      const r = Math.min(upper,(angle ? previous.width : previous.height)/2);
      consider(Math.max(left+r*ratio,Math.min(right-r*ratio,previous.x)),
        Math.max(top+r,Math.min(bottom-r,previous.y)));
    }
    let sx=(right-left)/10, sy=(bottom-top)/10;
    for (let i=0;i<10;i++) for (let j=0;j<10;j++) consider(left+(i+.5)*sx,top+(j+.5)*sy);
    // Narrow islands and slivers may fall between samples.
    if (!best) {
      for (const [ax,ay,bx,by] of edges) {
        const dx=bx-ax, dy=by-ay;
        if ((!dx && (ax<=left || ax>=right)) || (!dy && (ay<=top || ay>=bottom))) continue;
        const start = Math.max(0, dx ? ((dx>0?left:right)-ax)/dx : 0, dy ? ((dy>0?top:bottom)-ay)/dy : 0);
        const end = Math.min(1, dx ? ((dx>0?right:left)-ax)/dx : 1, dy ? ((dy>0?bottom:top)-ay)/dy : 1);
        if (end<=start) continue;
        const t = (start+end)/2, x=ax+t*dx, y=ay+t*dy;
        const margin = Math.min(x-left,right-x,y-top,bottom-y);
        const step = margin/(Math.hypot(dx,dy) || 1);
        for (const k of [.5,-.5,.01,-.01]) consider(x+k*dy*step,y-k*dx*step);
        if (best) break;
      }
    }
    for (let pass=0; best && pass<6 && bestRadius<upper; pass++) {
      const {x,y} = best;
      sx/=2; sy/=2;
      for (let i=-1;i<=1;i++) for (let j=-1;j<=1;j++) if (i || j) consider(x+i*sx,y+j*sy);
    }
    return best;
  }
  const upright = search(aspect,0);
  const turned = rotate && search(1/aspect,-90);
  if (turned && (!upright || turned.width > upright.height)) {
    return {x:turned.x,y:turned.y,width:turned.height,height:turned.width,angle:-90};
  }
  return upright && {...upright,angle:0};
}

/**
 * Finds the largest inscribed rectangle of the given aspect ratio (width / height)
 * inside a territory or merged group polygon, rotating only when rotation yields
 * a meaningfully larger fit (>= 18% larger linear scale than upright 0°).
 */
export function interiorOrientedPlacement(memberRings, outerSegments, aspect, fallback, holes = []) {
  const validMembers = memberRings
    .map(rings => rings.filter(ring => ring.length >= 3))
    .filter(rings => rings.length);
  const safeAspect = Number.isFinite(aspect) && aspect > 0.1 && aspect < 10 ? aspect : 1;
  if (!validMembers.length) return { x: fallback[0], y: fallback[1], width: 8, height: 8, angle: 0 };
  const segments = [...(outerSegments?.length ? outerSegments : validMembers.flatMap(rings => ringsToSegments(rings))), ...holes.flatMap(ringsToSegments)];
  if (!segments.length) return { x: fallback[0], y: fallback[1], width: 8, height: 8, angle: 0 };

  const inside = (x, y) => validMembers.some(rings => pointInRings(x, y, rings)) && !holes.some(rings => pointInRings(x, y, rings));
  const mainPoints = validMembers.flatMap(rings => [...rings].sort((a, b) => area(b) - area(a))[0]);
  let left = Infinity, right = -Infinity, top = Infinity, bottom = -Infinity;
  for (const [x, y] of mainPoints) {
    if (x < left) left = x;
    if (x > right) right = x;
    if (y < top) top = y;
    if (y > bottom) bottom = y;
  }
  const span = Math.hypot(right - left, bottom - top);
  if (!span) return { x: fallback[0], y: fallback[1], width: 8, height: 8, angle: 0 };

  const fits = (cx, cy, w, h, cos, sin) => {
    const hw = w / 2, hh = h / 2;
    const ux = cos * hw, uy = sin * hw;
    const vx = -sin * hh, vy = cos * hh;
    const p0x = cx - ux - vx, p0y = cy - uy - vy;
    const p1x = cx + ux - vx, p1y = cy + uy - vy;
    const p2x = cx + ux + vx, p2y = cy + uy + vy;
    const p3x = cx - ux + vx, p3y = cy - uy + vy;
    if (!inside(p0x, p0y) || !inside(p1x, p1y) || !inside(p2x, p2y) || !inside(p3x, p3y)) return false;
    // Sample edge midpoints to prevent concave-boundary intrusions
    if (!inside((p0x + p1x) / 2, (p0y + p1y) / 2) || !inside((p1x + p2x) / 2, (p1y + p2y) / 2)
      || !inside((p2x + p3x) / 2, (p2y + p3y) / 2) || !inside((p3x + p0x) / 2, (p3y + p0y) / 2)) return false;
    const rMinX = Math.min(p0x, p1x, p2x, p3x), rMaxX = Math.max(p0x, p1x, p2x, p3x);
    const rMinY = Math.min(p0y, p1y, p2y, p3y), rMaxY = Math.max(p0y, p1y, p2y, p3y);
    const edges = [
      [p0x, p0y, p1x, p1y],
      [p1x, p1y, p2x, p2y],
      [p2x, p2y, p3x, p3y],
      [p3x, p3y, p0x, p0y],
    ];
    for (let i = 0; i < segments.length; i++) {
      const [ax, ay, bx, by] = segments[i];
      if ((ax < rMinX && bx < rMinX) || (ax > rMaxX && bx > rMaxX)
        || (ay < rMinY && by < rMinY) || (ay > rMaxY && by > rMaxY)) continue;
      for (let e = 0; e < 4; e++) {
        const [ex1, ey1, ex2, ey2] = edges[e];
        if (segmentsCross(ex1, ey1, ex2, ey2, ax, ay, bx, by)) return false;
      }
    }
    return true;
  };

  // Build candidate interior centers (pole of inaccessibility + 7x7 interior grid)
  const base = validMembers.length === 1
    ? interiorLogoPlacement(validMembers[0], fallback, holes)
    : interiorGroupPlacement(validMembers, segments, fallback);
  const centers = [];
  if (inside(base.x, base.y)) centers.push([base.x, base.y]);
  const grid = 7;
  for (let i = 1; i <= grid; i++) {
    for (let j = 1; j <= grid; j++) {
      const x = left + ((right - left) * i) / (grid + 1);
      const y = top + ((bottom - top) * j) / (grid + 1);
      if (inside(x, y)) centers.push([x, y]);
    }
  }
  if (!centers.length) {
    const side = base.radius * 1.38;
    return { x: base.x, y: base.y, width: side, height: side, angle: 0 };
  }

  const maxH = span / Math.max(1, safeAspect);
  const angles = [0, -90, -75, -60, -45, -30, -15, 15, 30, 45, 60, 75];
  let bestUpright = { x: base.x, y: base.y, height: 0, score: 0, angle: 0 };
  let bestRotated = { x: base.x, y: base.y, height: 0, score: 0, angle: 0 };

  for (const angle of angles) {
    const rad = angle * Math.PI / 180;
    const cos = Math.cos(rad), sin = Math.sin(rad);
    const weight = angle === -90 ? 1.06 : 1;
    for (const [cx, cy] of centers) {
      const activeBest = angle === 0 ? bestUpright : bestRotated;
      // Quick lower-bound check before binary searching
      const probe = Math.max((activeBest.score / weight) * 1.01, Math.min(0.5, maxH / 32));
      if (!fits(cx, cy, probe * safeAspect, probe, cos, sin)) continue;
      let lo = probe, hi = maxH;
      for (let step = 0; step < 9; step++) {
        const mid = (lo + hi) / 2;
        if (fits(cx, cy, mid * safeAspect, mid, cos, sin)) lo = mid;
        else hi = mid;
      }
      const sc = lo * weight;
      if (sc > activeBest.score) {
        if (angle === 0) bestUpright = { x: cx, y: cy, height: lo, score: sc, angle: 0 };
        else bestRotated = { x: cx, y: cy, height: lo, score: sc, angle };
      }
    }
  }

  // Only rotate when it yields at least an 18% linear size gain over upright 0°
  const chosen = bestRotated.height >= bestUpright.height * 1.18 ? bestRotated : bestUpright;
  if (!chosen.height) return null;
  const finalH = chosen.height * 0.94;
  return {
    x: chosen.x,
    y: chosen.y,
    width: finalH * safeAspect,
    height: finalH,
    angle: chosen.angle,
  };
}

/**
 * Shares out space between logos that would otherwise sit on top of each other:
 * filled layers and the territories beneath them. Units are {id, rings, label, size, layer}.
 * Returns id -> {x, y, holes}. A territory keeps the land its layers leave open; when they
 * leave too little, it competes with them. Competitors are split along straight lines
 * between their starting points, so logos stay apart when they are refitted or zoomed.
 */
export function shareLogoSpace(units) {
  const box = ({ rings }) => {
    const xs = rings.flatMap(ring => ring.map(point => point[0])), ys = rings.flatMap(ring => ring.map(point => point[1]));
    return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
  };
  const boxes = new Map(units.map(unit => [unit.id, box(unit)]));
  const near = (a, b) => {
    const [al, at, ar, ab] = boxes.get(a.id), [bl, bt, br, bb] = boxes.get(b.id);
    return al < br && bl < ar && at < bb && bt < ab;
  };
  const layers = units.filter(unit => unit.layer).sort((a, b) => a.size - b.size);
  const result = new Map(), rivals = [...layers];
  for (const unit of units.filter(unit => !unit.layer)) {
    const holes = layers.filter(layer => near(layer, unit)).map(layer => layer.rings);
    if (!holes.length) continue;
    const open = interiorLogoPlacement(unit.rings, unit.label, holes), full = interiorLogoPlacement(unit.rings, unit.label);
    if (clearance(open.x, open.y, unit.rings, holes) > full.radius * 0.3) result.set(unit.id, { x: open.x, y: open.y, holes });
    else rivals.push(unit);
  }
  const seeds = [];
  for (const unit of rivals) {
    const taken = seeds.filter(seed => near(seed.unit, unit)).map(({ x, y, radius }) =>
      [[[x - radius, y - radius], [x + radius, y - radius], [x + radius, y + radius], [x - radius, y + radius]]]);
    const { x, y, radius } = interiorLogoPlacement(unit.rings, unit.label, taken);
    // Leave room for the layers still to come on the same land.
    const later = rivals.slice(rivals.indexOf(unit) + 1).filter(other => near(other, unit)).length;
    seeds.push({ unit, x, y, radius: radius / Math.sqrt(1 + later) });
  }
  for (const seed of seeds) {
    const holes = [];
    for (const other of seeds) {
      const dx = other.x - seed.x, dy = other.y - seed.y, distance = Math.hypot(dx, dy);
      if (other === seed || !distance || !near(seed.unit, other.unit)) continue;
      const at = distance * seed.radius / (seed.radius + other.radius), nx = dx / distance, ny = dy / distance;
      const [left, top, right, bottom] = boxes.get(seed.unit.id), far = Math.hypot(right - left, bottom - top) * 2 + distance;
      const cx = seed.x + nx * at, cy = seed.y + ny * at;
      holes.push([[[cx - ny * far, cy + nx * far], [cx + ny * far, cy - nx * far],
        [cx + ny * far + nx * far, cy - nx * far + ny * far], [cx - ny * far + nx * far, cy + nx * far + ny * far]]]);
    }
    result.set(seed.unit.id, { x: seed.x, y: seed.y, holes });
  }
  return result;
}
