import test from 'node:test';
import assert from 'node:assert/strict';
import { makeBackup, parseBackup } from '../src/index.js';

const everything = {
  'a-big5': [0, 4, null],
  'a-types2': [-2, 2, null],
  'a-ennea': [0, 4],
  'a-disc': [
    [0, 1],
    [null, 2],
  ],
  'a-values': [[3, 0]],
  'pick-types': 'INTP',
  'pick-ennea': '5',
  'pick-disc': 'C',
  'pick-values': ['care', 'freedom', 'security'],
  'spec-bring': '<b>x</b>',
  'spec-matter': 'y',
  'draft-boat': 'z',
  's-high': 'a',
  'w-joy': 'b',
  'w-name': 'c',
  'v-room': { care: 0 },
  'c-friend': { 0: 1, 5: -1 },
  'k-work': { choice: 0, why: 'joy' },
  'q-abc1': { name: 'critic', says: '', guards: '', wants: '' },
  'j-abc1': { t: 1, text: 'tea', v: ['care'], n: ['skill'] },
  'n-boat-abc1': { t: 1, p: 'boat', text: 'ok' },
  'p-abc1': { name: 'Sam', see: { drive: 1 } },
};

const neverWritten = {
  'pick-types': '<img onerror=1>',
  'pick-ennea': 'constructor',
  'pick-values': ['care', 'care', 'nope'],
  'pick-big5': 'O',
  'a-big5': ['<b>'],
  'a-constructor': [1],
  'a-<b>': [1],
  'n-boat-1': { t: 1, p: '<x>', text: 'a' },
  'j-1': { t: '<b>', text: 'a' },
  'p-1': { name: 'a' },
  'q-1': { name: 'a', html: 'b' },
  'v-room': { x: 1 },
  'c-x': {},
  'zz-1': 1,
  __proto__x: 1,
};

test('a round trip keeps everything the app writes', () => {
  const b = parseBackup(JSON.stringify(makeBackup(Object.entries(everything))));
  assert.equal(b.skipped, 0);
  assert.deepEqual(Object.fromEntries(b.ok), everything);
});

test('anything the app could not have written is dropped', () => {
  const b = parseBackup(JSON.stringify({ schema: 'inner-spec/backup', entries: neverWritten }));
  assert.deepEqual(b.ok, []);
  assert.equal(b.skipped, Object.keys(neverWritten).length);
});

test('other files are refused', () => {
  for (const x of ['', 'x', '[]', 'null', '{}', '{"schema":"inner-spec/profile"}'])
    assert.equal(parseBackup(x), null);
});
