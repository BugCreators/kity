import assert from 'node:assert/strict';
import { test } from 'node:test';
import EventHandler from '../src/graphic/eventhandler.js';

test('on and once retain independent registration lifetimes', () => {
  for (const onceFirst of [false, true]) {
    const target = new EventHandler();
    let regular = 0,
      once = 0;
    const addRegular = () => target.on('change', () => regular++);
    const addOnce = () => target.once('change', () => once++);
    if (onceFirst) {
      addOnce();
      addRegular();
    } else {
      addRegular();
      addOnce();
    }
    target.fire('change');
    target.fire('change');
    assert.deepEqual({ regular, once }, { regular: 2, once: 1 });
  }
});

test('once removes itself before recursive dispatch', () => {
  const target = new EventHandler();
  let count = 0;
  target.once('change', () => {
    count++;
    target.fire('change');
  });
  target.fire('change');
  assert.equal(count, 1);
});

test('off is safe before registration and detaches the requested function', () => {
  const target = new EventHandler();
  const calls = [];
  const handler = () => calls.push('removed');
  target.off('missing');
  target.on('change', handler).on('change', () => calls.push('retained'));
  target.off('change', handler).fire('change');
  target.off('change').fire('change');
  assert.deepEqual(calls, ['retained']);
});
