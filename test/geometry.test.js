import assert from 'node:assert/strict';
import { test } from 'node:test';
import Matrix from '../src/graphic/matrix.js';
import Point from '../src/graphic/point.js';
import Box from '../src/graphic/box.js';
import Color from '../src/graphic/color.js';
import geometry from '../src/graphic/geometry.js';

test('matrix transforms and inverse preserve point coordinates', () => {
  const matrix = new Matrix().translate(10, 20).rotate(30).scale(2, 3);
  const transformed = matrix.transformPoint(new Point(5, 8));
  const restored = matrix.inverse().transformPoint(transformed);
  assert.ok(Math.abs(restored.x - 5) < 1e-10);
  assert.ok(Math.abs(restored.y - 8) < 1e-10);
});

test('matrix transforms all four corners of a box', () => {
  const box = new Matrix().translate(10, 20).transformBox(new Box(0, 0, 30, 40));
  assert.deepEqual([box.x, box.y, box.width, box.height], [10, 20, 30, 40]);
});

test('box intersections accept boxes and coordinate records', () => {
  const box = new Box(10, 10, 50, 50).intersect({ x: 30, y: 30, width: 50, height: 50 });
  assert.deepEqual([box.x, box.y, box.width, box.height], [30, 30, 30, 30]);
});

test('color channels roundtrip RGB, HSL and alpha values', () => {
  const red = Color.parse('#ff0000');
  assert.equal(red.get('r'), 255);
  assert.equal(red.get('h'), 0);
  assert.equal(red.get('s'), 100);
  assert.equal(red.get('l'), 50);
  assert.equal(Color.parse('rgba(10,20,30,0.5)').get('a'), 0.5);
});

test('path normalization supports relative commands and cubic conversion', () => {
  const absolute = geometry.pathToAbsolute('M10 20 l30 40 h10 v-5 z');
  assert.equal(absolute[0][0], 'M');
  assert.deepEqual(absolute[1], ['L', 40, 60]);
  const curve = geometry.pathToCurve('M0 0 Q20 30 40 0');
  assert.equal(curve[1][0], 'C');
  assert.ok(
    curve
      .flat()
      .filter((value) => typeof value === 'number')
      .every(Number.isFinite),
  );
});
