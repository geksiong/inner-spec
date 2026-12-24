import test from 'node:test';
import assert from 'node:assert/strict';
import {
  practices,
  traditions,
  strainOf,
  lines,
  spec,
  bridge,
  styleOf,
  practiceForDay,
  snapshot,
  readValues,
} from '../src/index.js';
import { answersFor } from './people.js';

const person = { big5: { a: answersFor.big5('E') }, types: { a: answersFor.types('ENTP') } };
const enneagram = (k) => ({ ennea: { a: [], pick: String(k) } });

test('the shareable page works for empty and full profiles', () => {
  assert.equal(spec(person).bring.length, 3);
  assert.equal(spec({}).bring.length, 0);
});

test('the enneagram stress line is added for all nine types, and only then', () => {
  for (let k = 1; k <= 9; k++) {
    assert.equal(spec(enneagram(k)).strain.at(-1), strainOf[k][0]);
    assert.equal(spec(enneagram(k)).need.at(-1), strainOf[k][1]);
  }
  assert.equal(spec({ types: { a: [], pick: 'INTP' } }).strain.length, 3);
});

test('enneagram stress and growth lines mirror each other', () => {
  for (let k = 1; k <= 9; k++) {
    const [stress, growth] = lines[k];
    assert.equal(lines[stress][1], k);
    assert.equal(lines[growth][0], k);
  }
});

test('there is a tip for every combination of two people', () => {
  for (const s of [1, -1])
    for (const p of [{}, person]) {
      const tips = bridge(p, { energy: s, drive: s, warmth: s, ideas: s, order: s });
      assert.equal(tips.length, 5);
      for (const t of tips) assert.ok(t.text);
    }
  assert.equal(styleOf({ drive: -1, warmth: 1 }), 'S');
  assert.equal(styleOf({ drive: 1 }), null);
});

test('daily practices cycle through all of them, or through the eight best fits', () => {
  const days = (profile, from, n) =>
    new Set(Array.from({ length: n }, (_, i) => practiceForDay(profile, from + i).p.id)).size;
  assert.equal(days({}, 20000, practices.length), practices.length);
  assert.equal(days(person, 0, 8), 8);
  for (const t of traditions) assert.ok(practices.filter((p) => p.way === t.id).length >= 3, t.id);
});

test('the profile for other programs leaves out private pages', () => {
  const text = JSON.stringify(snapshot(person, readValues(null, ['care', 'freedom', 'security'])));
  assert.ok(text.includes('care'));
  assert.ok(!/worry|chapters|joys/.test(text));
});
