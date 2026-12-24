import test from 'node:test';
import assert from 'node:assert/strict';
import { blocks } from '../src/data/values.js';
import { values, dims, meet, crowds, split, readValues, pulls, connect, readJoys } from '../src/index.js';

const mine = ['care', 'freedom', 'security'];

test('the exercise is balanced: each value six times, each pair twice', () => {
  const each = Array(10).fill(0);
  const pair = {};
  for (const b of blocks) {
    assert.equal(new Set(b).size, 4);
    for (const x of b) {
      each[x]++;
      for (const y of b) if (x < y) pair[`${x}-${y}`] = (pair[`${x}-${y}`] || 0) + 1;
    }
  }
  assert.ok(each.every((n) => n === 6));
  assert.equal(Object.keys(pair).length, 45);
  assert.ok(Object.values(pair).every((n) => n === 2));
});

test('scoring finds what was favoured, and a pick wins', () => {
  for (let first = 0; first < 10; first++) {
    const place = (i) => (i - first + 10) % 10;
    const a = blocks.map((b) => {
      const o = [0, 1, 2, 3].sort((x, y) => place(b[x]) - place(b[y]));
      return [o[0], o[3]];
    });
    const r = readValues(a);
    assert.equal(r.top[0], values[first].id);
    assert.equal(r.measured.scores[r.top[0]], 6);
    assert.equal(
      Object.values(r.measured.scores).reduce((x, y) => x + y),
      0,
    );
    assert.deepEqual(readValues(a, mine).top, mine);
  }
  assert.equal(readValues([]), null);
  assert.equal(readValues(null, null), null);
  assert.equal(readValues(null, mine).measured, null);
});

test('opposite values pull, neighbours do not, and every text exists', () => {
  values.forEach((v, i) => {
    for (const k of ['gist', 'looks', 'over', 'others', 'me', 'step', 'ask', 'formal'])
      assert.ok(v[k], v.id + k);
    assert.equal(pulls([v.id, values[(i + 5) % 10].id]).length, 1, v.id);
    assert.equal(pulls([v.id, values[(i + 1) % 10].id]).length, 0, v.id);
  });
});

test('every link between values and personality is complete', () => {
  const ids = values.map((v) => v.id);
  for (const m of meet) {
    assert.ok(ids.includes(m.v) && dims.some((d) => d.id === m.d) && m.text);
    assert.ok(['hi', 'lo'].includes(m.side) && ['pull', 'help'].includes(m.kind));
  }
  for (const v of ids)
    for (const kind of ['pull', 'help'])
      assert.ok(
        meet.some((m) => m.v === v && m.kind === kind),
        v + kind,
      );
  for (const d of dims) assert.ok(split[d.id], d.id);
  for (let k = 1; k <= 9; k++) for (const v of crowds[k][0]) assert.ok(ids.includes(v), v);
});

test('values meet the person', () => {
  const p = { types: { a: [], pick: 'INTP' }, ennea: { a: [], pick: '5' } };
  const r = connect(p, ['care', 'freedom', 'fairness']);
  assert.ok(r.pulls.length && r.pulls.length <= 2 && r.helps.length);
  assert.equal(r.stress.code, '5');
  assert.deepEqual(r.stress.hits, ['freedom']);
});

test('small joys show values that are alive, only on paper, or surprising', () => {
  const top = ['freedom', 'care', 'security'];
  const j = readJoys(
    [
      { v: ['care', 'enjoyment'], n: ['belong'] },
      { v: ['enjoyment'] },
      { v: ['freedom'], n: ['choice'] },
      { v: [] },
    ],
    top,
  );
  assert.deepEqual(
    [j.alive, j.paper, j.surprise, j.marked],
    [['freedom', 'care'], ['security'], ['enjoyment'], 3],
  );
  assert.equal(readJoys([{ v: ['care'] }], top).enough, false);
  assert.deepEqual(readJoys([{ v: ['care'] }], top).paper, []);
});
