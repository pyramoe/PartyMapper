const intersects = (a, b, gap = 0) => a.x < b.x + b.width + gap && a.x + a.width + gap > b.x
  && a.y < b.y + b.height + gap && a.y + a.height + gap > b.y;

/** Local SVG bounds become constant-size labels at camera-transformed anchors. */
export function placeLabels(labels, view, frame, { gap = 3, avoidOverlap = true } = {}) {
  const visible = new Set();
  const occupied = [];
  const viewport = { x: frame.x, y: frame.y, width: frame.w, height: frame.h };
  const ranked = [...labels].sort((a, b) => (b.priority ?? 0) - (a.priority ?? 0)
    || a.key.localeCompare(b.key, 'en'));
  for (const label of ranked) {
    if (view.zoom < (label.minZoom ?? 1)) continue;
    const bounds = label.bounds;
    if (!bounds || ![label.x, label.y, bounds.x, bounds.y, bounds.width, bounds.height].every(Number.isFinite)
      || bounds.width <= 0 || bounds.height <= 0) continue;
    const box = {
      x: (label.fixed ? label.x : view.x + label.x * view.zoom) + bounds.x*(label.scalable&&!label.fixed?view.zoom:1),
      y: (label.fixed ? label.y : view.y + label.y * view.zoom) + bounds.y*(label.scalable&&!label.fixed?view.zoom:1),
      width: bounds.width*(label.scalable&&!label.fixed?view.zoom:1), height: bounds.height*(label.scalable&&!label.fixed?view.zoom:1),
    };
    if (!intersects(box, viewport)) continue;
    // Only the visible part can collide; the map's clip path handles the rest.
    const clipped = {
      x: Math.max(box.x, viewport.x), y: Math.max(box.y, viewport.y),
      width: Math.min(box.x + box.width, viewport.x + viewport.width) - Math.max(box.x, viewport.x),
      height: Math.min(box.y + box.height, viewport.y + viewport.height) - Math.max(box.y, viewport.y),
    };
    if (avoidOverlap && occupied.some(other => intersects(clipped, other, gap))) continue;
    visible.add(label.key);
    occupied.push(clipped);
  }
  return visible;
}
