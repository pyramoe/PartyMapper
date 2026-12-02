import assert from 'node:assert/strict';
import test from 'node:test';
import { placeLabels } from '../web/label-layout.js';

const frame = { x: 0, y: 0, w: 200, h: 120 };
const view = { x: 0, y: 0, zoom: 1 };
const label = (key, x, priority = 0, extra = {}) => ({
  key, x, y: 50, priority, bounds: { x: -15, y: -7, width: 30, height: 14 }, ...extra,
});

test('colliding markers favor explicit choices and active labels regardless of input order', () => {
  const labels = [label('inherited', 50, 300), label('override', 60, 600), label('active', 65, 1000), label('distant', 150, 300)];
  assert.deepEqual([...placeLabels(labels, view, frame)].sort(), ['active', 'distant']);
  assert.deepEqual(placeLabels([...labels].reverse(), view, frame), placeLabels(labels, view, frame));
});

test('zoom separates constant-size markers and reset restores a deterministic layout', () => {
  const labels = [label('a', 30), label('b', 50)];
  assert.equal(placeLabels(labels, view, frame).size, 1);
  assert.equal(placeLabels(labels, { ...view, zoom: 2 }, frame).size, 2);
  assert.equal(placeLabels(labels, view, frame).size, 1);
});

test('viewport and minimum zoom filtering avoid off-screen collisions while fixed insets stay fixed', () => {
  const labels = [label('offscreen', -30, 1000), label('near-edge', 10),
    label('inset', 150, 0, { fixed: true, y: 90 }), label('detail', 80, 100, { minZoom: 2.8 })];
  assert.deepEqual([...placeLabels(labels, view, frame)].sort(), ['inset', 'near-edge']);
  const zoomed = placeLabels(labels, { zoom: 3, x: -100, y: -100 }, frame);
  assert.ok(zoomed.has('inset'));
  assert.ok(zoomed.has('detail'));
});

test('actual logo offsets and dimensions determine overlap, with a gap around marker bounds', () => {
  const logo = label('logo', 20, 600, { bounds: { x: 0, y: -20, width: 70, height: 40 } });
  assert.deepEqual([...placeLabels([logo, label('text', 100)], view, frame)], ['logo']);
  assert.equal(placeLabels([label('a', 30), label('b', 62)], view, frame).size, 1);
  assert.equal(placeLabels([label('a', 30), label('b', 64)], view, frame).size, 2);
  assert.equal(placeLabels([label('a', 30), label('b', 30)], view, frame, { avoidOverlap: false }).size, 2);
});
