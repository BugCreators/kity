import assert from 'node:assert/strict';
import { test } from 'node:test';

globalThis.document = {
  createElementNS() {
    return {};
  },
};

const { default: formula } = await import('../src/formula.js');

test('formula entry exposes only the Kity primitives used by formula rendering', () => {
  assert.deepEqual(Object.keys(formula).sort(), [
    'Circle',
    'Group',
    'Matrix',
    'Paper',
    'Path',
    'Rect',
    'Shape',
    'Text',
    'Use',
    'Utils',
    'createClass',
    'extendClass',
  ]);
  for (const name of [
    'Circle',
    'Group',
    'Matrix',
    'Paper',
    'Path',
    'Rect',
    'Shape',
    'Text',
    'Use',
    'createClass',
    'extendClass',
  ]) {
    assert.equal(typeof formula[name], 'function', name);
  }
  assert.equal(typeof formula.Utils, 'object');
});
