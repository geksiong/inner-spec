import test from 'node:test';
import assert from 'node:assert/strict';
import {
  allQuestions as Q,
  kinds,
  read,
  isDone,
  traits,
  combine,
  functionsOf,
  weakestOf,
} from '../src/index.js';
import { answersFor } from './people.js';

test('every one of the 16 types, 9 types and 4 styles can be reached', () => {
  assert.equal(Object.keys(kinds.types).length, 16);
  for (const c of Object.keys(kinds.types)) assert.equal(read('types', { a: answersFor.types(c) }).code, c);
  for (let t = 1; t <= 9; t++) assert.equal(read('ennea', { a: answersFor.ennea(t) }).code, String(t));
  for (const k of 'DISC') assert.equal(read('disc', { a: answersFor.disc(k) }).code, k);
});

test('scales are balanced', () => {
  const sizes = (lens, key) => {
    const n = {};
    for (const q of Q[lens]) n[q[key]] = (n[q[key]] || 0) + 1;
    return new Set(Object.values(n));
  };
  assert.deepEqual(sizes('big5', 't'), new Set([4]));
  assert.deepEqual(sizes('types', 'x'), new Set([6]));
  assert.deepEqual(sizes('ennea', 't'), new Set([3]));
});

test('big five: reversed questions and extremes', () => {
  const score = (a) => read('big5', { a }).measured.traits;
  assert.deepEqual(score(answersFor.big5('OCEAN')), { O: 1, C: 1, E: 1, A: 1, N: 1 });
  assert.deepEqual(score(answersFor.big5('E')), { O: -1, C: -1, E: 1, A: -1, N: -1 });
  assert.deepEqual(score(Q.big5.map(() => 2)), { O: 0, C: 0, E: 0, A: 0, N: 0 });
});

test('middle answers are flagged, with neighbouring types offered', () => {
  const r = read('types', { a: Q.types.map(() => 0) }).measured;
  assert.equal(r.near.length, 4);
  assert.equal(r.alts.length, 4);
  for (const a of r.alts) assert.ok(kinds.types[a]);
});

test('unfinished means no result, a pick alone is enough, and a pick beats the score', () => {
  assert.equal(read('types', { a: [1, 2] }), null);
  assert.equal(read('types', { a: [], pick: 'INFP' }).code, 'INFP');
  const r = read('types', { a: answersFor.types('ESTJ'), pick: 'ISTJ' });
  assert.equal(r.code, 'ISTJ');
  assert.ok(traits(r).energy < 0);
  assert.equal(
    isDone(
      'disc',
      Q.disc.map(() => [1, null]),
    ),
    false,
  );
});

test('trait values stay in range for every result', () => {
  const codes = { types: Object.keys(kinds.types), ennea: [1, 2, 3, 4, 5, 6, 7, 8, 9], disc: [...'DISC'] };
  for (const [lens, list] of Object.entries(codes))
    for (const c of list)
      for (const entry of [{ a: answersFor[lens](c) }, { pick: String(c) }])
        for (const v of Object.values(traits(read(lens, entry)))) assert.ok(v >= -1 && v <= 1);
  assert.ok(traits(read('disc', { a: answersFor.disc('D') })).drive > 0.9);
});

test('combining reports disagreement', () => {
  const c = combine({ types: { a: answersFor.types('ENFJ') }, disc: { a: answersFor.disc('C') } });
  assert.ok(c.energy.split);
  assert.equal(c.tide, undefined);
  assert.deepEqual(combine({}), {});
});

test('the leading and supporting functions follow type theory', () => {
  assert.deepEqual(functionsOf('INTP'), ['introverted thinking', 'extraverted intuition']);
  assert.deepEqual(functionsOf('ESFJ'), ['extraverted feeling', 'introverted sensing']);
  assert.equal(weakestOf('INTP'), 'extraverted feeling');
  assert.equal(weakestOf('ESFJ'), 'introverted thinking');
  assert.equal(weakestOf('ENFP'), 'introverted sensing');
});
