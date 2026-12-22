import test from 'node:test';
import assert from 'node:assert/strict';
import { EX, HOW } from './data.js';

test('jede Übung hat eine vollständige Erklärung in beiden Sprachen', () => {
  assert.deepEqual(Object.keys(HOW), Object.keys(EX));
  for (const [id, h] of Object.entries(HOW)) for (const l of ['de', 'es']) assert.ok(h[l].length === 3 && h[l].every(s => s?.trim()), `${id} ${l}`);
});
