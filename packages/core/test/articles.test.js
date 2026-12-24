import test from 'node:test';
import assert from 'node:assert/strict';
import { articles } from './articles.js';
import { references, kindRefs } from '../src/data/references.js';
import { kinds, lookalikes, lookalikesOf, lenses, traditions, guides, practices } from '../src/index.js';

const all = Object.entries(articles).flatMap(([folder, files]) =>
  Object.entries(files).map(([slug, a]) => ({ at: `${folder}/${slug}`, ...a })),
);

test('nothing is missing', () => {
  const slugs = (folder) => Object.keys(articles[folder]).sort();
  assert.deepEqual(
    slugs('types'),
    Object.keys(kinds.types)
      .map((c) => c.toLowerCase())
      .sort(),
  );
  assert.deepEqual(slugs('enneagram'), Object.keys(kinds.ennea));
  assert.deepEqual(slugs('disc'), ['c', 'd', 'i', 's']);
  assert.equal(slugs('big-five').length, 5);
  assert.equal(slugs('frameworks').length, lenses.length);
  assert.equal(slugs('traditions').length, traditions.length);
  assert.deepEqual(slugs('guides'), guides.map((g) => g.id).sort());
});

test('every article has headed sections', () => {
  for (const a of all) {
    assert.match(a.body.trim(), /^### /, a.at);
    for (const s of a.body
      .trim()
      .split(/^### .*$/m)
      .slice(1))
      assert.ok(s.trim(), a.at);
  }
});

test('misreadings come with an answer', () => {
  for (const a of all) for (const m of a.data.misread || []) assert.ok(m.claim && m.answer, a.at);
});

test('every reference resolves, and none is unused', () => {
  const used = new Set([
    ...all.flatMap((a) => a.data.refs || []),
    ...Object.values(kindRefs).flat(),
    ...practices.flatMap((p) => p.refs || []),
    'schwartz', // named by the page for each value
  ]);
  for (const id of used) assert.ok(references[id], id);
  for (const id of Object.keys(references)) assert.ok(used.has(id), `unused: ${id}`);
});

test('types and patterns are compared with another of their kind', () => {
  for (const [slug, a] of Object.entries(articles.types))
    assert.ok(kinds.types[a.data.compare] && a.data.compare.toLowerCase() !== slug, slug);
  for (const [slug, a] of Object.entries(articles.enneagram))
    assert.ok(kinds.ennea[a.data.compare] && a.data.compare !== slug, slug);
});

test('lookalikes: real types, no pair twice, and something for every type', () => {
  for (const [lens, folder] of [
    ['types', 'types'],
    ['ennea', 'enneagram'],
  ]) {
    const seen = lookalikes[lens].map(({ pair }) => [...pair].sort().join(' '));
    assert.equal(new Set(seen).size, seen.length);
    for (const { pair } of lookalikes[lens])
      assert.ok(pair[0] !== pair[1] && pair.every((k) => kinds[lens][k]));
    for (const code of Object.keys(kinds[lens])) {
      const { compare } = articles[folder][code.toLowerCase()].data;
      assert.ok(lookalikesOf(lens, code, compare).length, code);
    }
  }
});

test('enneagram: wings are the neighbours, and every part is there', () => {
  for (const [slug, { data }] of Object.entries(articles.enneagram)) {
    const k = +slug;
    assert.deepEqual(
      Object.keys(data.wings).sort(),
      [k === 1 ? 9 : k - 1, k === 9 ? 1 : k + 1].map((w) => `w${w}`).sort(),
    );
    assert.ok(
      data.misread.length &&
        data.origin &&
        data.heard &&
        data.centre &&
        data.stress.looks &&
        data.stress.helps &&
        data.growth.looks &&
        data.growth.try,
    );
  }
});

test('every framework has topics', () => {
  for (const l of lenses)
    assert.ok(
      Object.values(articles.topics).some((t) => t.data.framework === l.id),
      l.id,
    );
});
