/* What matters to the person, and where two of those things pull apart. */
import { values, blocks, pull } from '../data/values.js';
import { isDone } from './scoring.js';

const byId = (id) => values.find((v) => v.id === id);

/* top = ids in order; tied = also level with third place. The person's own three win. */
export function readValues(a, pick) {
  const done = isDone('values', a);
  const picked = !!pick?.length;
  if (!done && !picked) return null;
  const n = values.map(() => 0);
  if (done)
    a.forEach(([most, least], i) => {
      n[blocks[i][most]]++;
      n[blocks[i][least]]--;
    });
  const rank = values.map((_, i) => i).sort((x, y) => n[y] - n[x] || x - y);
  const id = (i) => values[i].id;
  const measured = done
    ? {
        scores: Object.fromEntries(n.map((s, i) => [id(i), s])),
        max: 6,
        rank: rank.map(id),
        tied: rank
          .slice(3)
          .filter((i) => n[i] === n[rank[2]])
          .map(id),
      }
    : null;
  return { measured, picked, top: picked ? pick : rank.slice(0, 3).map(id) };
}

/* Pairs from opposite sides of the circle: [{ a, b, text }] */
export function pulls(top) {
  const place = (id) => values.findIndex((v) => v.id === id);
  const out = [];
  top.forEach((x, i) =>
    top.slice(i + 1).forEach((y) => {
      const [a, b] = [place(x), place(y)].sort((p, q) => p - q).map((k) => values[k]);
      const poles = [a.pole, b.pole].sort().join(' ');
      const general =
        poles === 'keep open'
          ? pull.open
          : poles === 'beyond self' && a.id !== 'enjoyment'
            ? pull.self
            : null;
      const text = pull[`${a.id} ${b.id}`] || general;
      if (text) out.push({ a: a.id, b: b.id, text });
    }),
  );
  return out;
}

export const listOf = (a) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a.at(-1)}`);

/* First-person lines for "What matters to me". */
export const valueLines = (top) => [
  `I care most about ${listOf(top.map((x) => byId(x).name.toLowerCase()))}.`,
  ...top.map((x) => byId(x).me),
];
