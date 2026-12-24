/* Closeness, small joys, and where values meet personality. */
import { pairs } from '../data/closeness.js';
import { meet, crowds } from '../data/connections.js';
import { read } from './scoring.js';
import { combine, level } from './combine.js';

/* One relationship, from { index: 1 | -1 }: null until all six are answered. */
export function readCloseness(answers) {
  if (!answers || pairs.some((_, i) => !answers[i])) return null;
  const high = (x) => pairs.filter((p, i) => p.x === x && answers[i] > 0).length;
  const worry = high('worry');
  const away = high('away');
  return { worry, away, code: `${+(worry > 1)}${+(away > 1)}` };
}

/* items: [{ v: [valueIds], n: [needIds] }]. paper = top values that never appear;
   surprise = other values that appear twice or more. */
export function readJoys(items, top = []) {
  const tally = (k) =>
    items.reduce((o, x) => {
      for (const i of x[k] || []) o[i] = (o[i] || 0) + 1;
      return o;
    }, {});
  const v = tally('v');
  const marked = items.filter((x) => x.v?.length).length;
  const enough = marked >= 3;
  return {
    count: items.length,
    marked,
    enough,
    values: v,
    needs: tally('n'),
    alive: top.filter((i) => v[i]),
    paper: enough ? top.filter((i) => !v[i]) : [],
    surprise: enough
      ? Object.keys(v)
          .filter((i) => !top.includes(i) && v[i] > 1)
          .sort((a, b) => v[b] - v[a])
      : [],
  };
}

/* Where the person's values meet their personality, strongest leanings first. */
export function connect(profile, top) {
  const c = combine(profile);
  const strength = (m) => Math.abs(c[m.d].v);
  const hits = meet
    .filter((m) => top.includes(m.v) && c[m.d] && level(c[m.d].v) === m.side)
    .sort((a, b) => strength(b) - strength(a) || top.indexOf(a.v) - top.indexOf(b.v));
  const pick = (kind) => {
    const seen = new Set();
    return hits.filter((m) => m.kind === kind && !seen.has(m.v) && seen.add(m.v)).slice(0, 2);
  };
  const e = read('ennea', profile.ennea);
  const crowd = e && crowds[e.code];
  return {
    pulls: pick('pull'),
    helps: pick('help'),
    stress: crowd ? { code: e.code, text: crowd[1], hits: top.filter((i) => crowd[0].includes(i)) } : null,
  };
}
