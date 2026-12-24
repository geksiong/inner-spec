/* Results from any lens, translated into the six shared dimensions and combined. */
import { dims } from '../data/dimensions.js';
import { lenses } from '../data/lenses.js';
import { axes, map, weights } from '../data/mapping.js';
import { kinds } from '../data/kinds.js';
import { read } from './scoring.js';
import { clamp, round, NEAR, FAR } from './math.js';

export function traits(result) {
  const m = result.measured;
  const out = {};
  if (result.lens === 'big5') {
    Object.assign(out, m.sub);
    for (const t of 'OCAN') out[kinds.big5[t].dim] = m.traits[t];
  } else if (result.lens === 'types') {
    [...'ENFJ'].forEach((x, i) => {
      const sign = result.code[i] === axes[x][1] ? 1 : -1;
      const v = m ? m.axes[x] : sign * 0.6;
      out[axes[x][4]] = v * sign < 0 || (v === 0 && result.picked) ? sign * 0.3 : v; // the person's own pick wins
    });
  } else if (result.lens === 'ennea') {
    Object.assign(out, map.ennea[result.code]);
  } else {
    const blend = (d) => [...'DISC'].reduce((s, k) => s + (m.scores[k] / 12) * map.disc[k][d], 0);
    for (const d of ['energy', 'drive', 'warmth', 'order'])
      out[d] = m && result.code === m.code ? round(clamp(blend(d))) : map.disc[result.code][d];
  }
  return out;
}

/* { dimId: { v, by: { lens: v }, spread, split } } */
export function combine(profile) {
  const out = {};
  const each = lenses
    .map((l) => read(l.id, profile[l.id]))
    .filter(Boolean)
    .map((r) => [r.lens, traits(r)]);
  for (const d of dims) {
    const by = {};
    let sum = 0;
    let weight = 0;
    for (const [id, t] of each)
      if (t[d.id] != null) {
        by[id] = t[d.id];
        sum += t[d.id] * weights[id];
        weight += weights[id];
      }
    if (!weight) continue;
    const vs = Object.values(by);
    const [min, max] = [Math.min(...vs), Math.max(...vs)];
    out[d.id] = {
      v: round(sum / weight),
      by,
      spread: round(max - min),
      split: vs.length > 1 && max - min >= FAR && min < 0 && max > 0,
    };
  }
  return out;
}

export const level = (v) => (v > NEAR ? 'hi' : v < -NEAR ? 'lo' : 'mid');
