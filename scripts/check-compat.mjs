import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { parseSync, transformWithOxc } from 'vite';

// Vite lowers syntax, but does not polyfill runtime APIs. Keep common newer APIs
// out of the deployed files as well. This is a guard, not a browser emulator.
const newerGlobals = new Set(['structuredClone', 'Iterator', 'Temporal']);
const newerStatics = new Set([
  'Object.hasOwn',
  'Object.groupBy',
  'Map.groupBy',
  'Promise.withResolvers',
  'Promise.try',
  'RegExp.escape',
  'Intl.Segmenter',
]);
const newerMethods = new Set([
  'at',
  'findLast',
  'findLastIndex',
  'toReversed',
  'toSorted',
  'toSpliced',
]);

function runtimeIssues(filename, code) {
  const { program, errors } = parseSync(filename, code);
  assert.deepEqual(errors, [], filename + ': parse errors');
  const issues = new Set();
  function visit(node) {
    if (!node || typeof node !== 'object') return;
    if (node.type === 'Identifier' && newerGlobals.has(node.name)) issues.add(node.name);
    if (node.type === 'MemberExpression') {
      const name = node.computed ? node.property.value : node.property.name;
      const owner = node.object.type === 'Identifier' ? node.object.name : '';
      const api = owner + '.' + name;
      if (newerStatics.has(api)) issues.add(api);
      if (newerMethods.has(name)) issues.add('.' + name);
    }
    for (const value of Object.values(node)) {
      if (Array.isArray(value)) value.forEach(visit);
      else if (value && typeof value === 'object') visit(value);
    }
  }
  visit(program);
  return [...issues].sort();
}

async function normalized(filename, code, target) {
  return (await transformWithOxc(code, filename, { target })).code;
}

// Prove that the audit can detect syntax that needs lowering and an API that
// syntax transpilation alone cannot make compatible.
const probe = 'class Example { static { this.ready = true; } }';
assert.notEqual(
  await normalized('probe.js', probe, 'esnext'),
  await normalized('probe.js', probe, 'chrome86'),
);
assert.deepEqual(runtimeIssues('probe.js', 'Object.hasOwn({}, key); values.at(-1);'), [
  '.at',
  'Object.hasOwn',
]);

async function files(directory) {
  const result = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const filename = directory + '/' + entry.name;
    if (entry.isDirectory()) result.push(...(await files(filename)));
    else if (filename.endsWith('.js')) result.push(filename);
  }
  return result;
}

const outputs = await files('dist');
assert.ok(outputs.length >= 5, 'Build the library and examples before checking compatibility');
for (const filename of outputs) {
  const code = await readFile(filename, 'utf8');
  assert.ok(
    (await normalized(filename, code, 'chrome86')) === (await normalized(filename, code, 'esnext')),
    filename + ': syntax still needs lowering for Chrome 86',
  );
  assert.deepEqual(runtimeIssues(filename, code), [], filename + ': newer runtime API');
}
console.log(
  'PASS Chrome 86 syntax target and runtime API guard: ' + outputs.length + ' JS outputs',
);
