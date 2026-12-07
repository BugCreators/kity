import assert from 'node:assert/strict';
import { test } from 'node:test';
import utils from '../src/core/utils.js';

test('object merging preserves source order and the optional coverage flag', () => {
  const first = { a: 1, nested: { first: true } };
  const second = { a: 2, b: 3, nested: { second: true } };
  assert.deepEqual(utils.extend({}, first, second), second);
  assert.deepEqual(utils.extend({}, first, second, false), second);
  assert.deepEqual(utils.extend({}, first, second, true), { ...first, b: 3 });
  assert.deepEqual(utils.deepExtend({}, first, second), {
    a: 2,
    b: 3,
    nested: { first: true, second: true },
  });
  const target = { a: 1, nested: { first: true } };
  assert.equal(utils.deepExtend(target, second, true), target);
  assert.deepEqual(target, { a: 1, b: 3, nested: { first: true } });
  assert.equal(utils.extend(target), target);
  assert.equal(utils.deepExtend(target), target);
});
