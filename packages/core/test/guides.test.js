import test from 'node:test';
import assert from 'node:assert/strict';
import { pairs, patterns, readCloseness, needs, whys, whyText, voices } from '../src/index.js';

test('closeness: four patterns, only when all six are answered', () => {
  const all = (worry, away) => Object.fromEntries(pairs.map((p, i) => [i, p.x === 'worry' ? worry : away]));
  for (const [worry, away, code] of [
    [-1, -1, '00'],
    [1, -1, '10'],
    [-1, 1, '01'],
    [1, 1, '11'],
  ]) {
    assert.equal(readCloseness(all(worry, away)).code, code);
    assert.ok(patterns[code].say);
  }
  assert.equal(readCloseness({ 0: 1 }), null);
  assert.equal(readCloseness(null), null);
});

test('needs and inner voices: every option has its text', () => {
  for (const n of needs) assert.ok(n.q && n.low && n.ask && n.step);
  for (const [k] of whys) assert.ok(whyText[k]);
  for (const v of voices) assert.equal(v.length, 3);
});
