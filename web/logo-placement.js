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
function clearance(x,y,rings) {
  let inside=false, nearest=Infinity;
  for(const ring of rings)for(let i=0,j=ring.length-1;i<ring.length;j=i++) {
    const [ax,ay]=ring[j],[bx,by]=ring[i];
    if((ay>y)!==(by>y)&&x<(bx-ax)*(y-ay)/(by-ay)+ax)inside=!inside;
    nearest=Math.min(nearest,segmentDistance(x,y,ax,ay,bx,by));
  }
  return inside?nearest:-nearest;
}

/** Independent bounded grid search for a roomy point on the principal landmass. */
export function interiorLogoPlacement(rings,fallback) {
  const valid=rings.filter(ring=>ring.length>=3);
  const main=[...valid].sort((a,b)=>area(b)-area(a))[0];
  if(!main)return {x:fallback[0],y:fallback[1],radius:4};
  const xs=main.map(point=>point[0]),ys=main.map(point=>point[1]);
  let left=Math.min(...xs),right=Math.max(...xs),top=Math.min(...ys),bottom=Math.max(...ys);
  const center=[(left+right)/2,(top+bottom)/2];
  let best={x:center[0],y:center[1],radius:Math.max(0,clearance(...center,valid))};
  let score=-Infinity;
  for(let pass=0;pass<4;pass++) {
    const sx=(right-left)/12,sy=(bottom-top)/12;
    if(!sx||!sy)break;
    for(let i=0;i<=12;i++)for(let j=0;j<=12;j++) {
      const x=left+i*sx,y=top+j*sy,distance=clearance(x,y,valid);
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

/**
 * Finds the largest inscribed rectangle of the given aspect ratio (width / height)
 * inside a territory or merged group polygon, rotating only when rotation yields
 * a meaningfully larger fit (>= 18% larger linear scale than upright 0°).
 */
export function interiorOrientedPlacement(memberRings, outerSegments, aspect, fallback) {
  const validMembers = memberRings
    .map(rings => rings.filter(ring => ring.length >= 3))
    .filter(rings => rings.length);
  const safeAspect = Number.isFinite(aspect) && aspect > 0.1 && aspect < 10 ? aspect : 1;
  if (!validMembers.length) return { x: fallback[0], y: fallback[1], width: 8, height: 8, angle: 0 };
  const segments = outerSegments?.length ? outerSegments : validMembers.flatMap(rings => ringsToSegments(rings));
  if (!segments.length) return { x: fallback[0], y: fallback[1], width: 8, height: 8, angle: 0 };

  const inside = (x, y) => validMembers.some(rings => pointInRings(x, y, rings));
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
    ? interiorLogoPlacement(validMembers[0], fallback)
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
