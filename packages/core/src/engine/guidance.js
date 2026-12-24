/* From leanings to something useful: a page to share, tips for two people, and practices. */
import { dims } from '../data/dimensions.js';
import { strainOf } from '../data/kinds-enneagram.js';
import { practices } from '../data/practices.js';
import { read } from './scoring.js';
import { combine, level } from './combine.js';
import { round } from './math.js';

/* First-person "how to work with me", from the strongest leanings. */
export function spec(profile, n = 3) {
  const c = combine(profile);
  const top = dims
    .filter((d) => c[d.id] && level(c[d.id].v) !== 'mid')
    .sort((a, b) => Math.abs(c[b.id].v) - Math.abs(c[a.id].v))
    .slice(0, n);
  const line = (i) => top.map((d) => d.spec[level(c[d.id].v)][i]);
  const e = read('ennea', profile.ennea);
  const [strain, help] = e ? strainOf[e.code] : [];
  return {
    bring: line(0),
    need: help ? [...line(1), help] : line(1),
    strain: strain ? [...line(2), strain] : line(2),
  };
}

/* Tips for working with someone. other: { dimId: 1 | -1 } from observed behaviour. */
export function bridge(profile, other) {
  const c = combine(profile);
  const side = (v) => (v > 0 ? 'hi' : 'lo');
  return dims
    .filter((d) => d.bridge && other[d.id])
    .map((d) => {
      const mine = c[d.id] && level(c[d.id].v) !== 'mid' ? c[d.id].v : 0;
      const them = side(other[d.id]);
      if (!mine) return { dim: d.id, same: null, them, text: d.meet[them] };
      const me = side(mine);
      return { dim: d.id, same: me === them, me, them, text: d.bridge[me + them] };
    })
    .sort((a, b) => (a.same === true) - (b.same === true));
}

export const styleOf = (o) =>
  o.drive && o.warmth ? (o.drive > 0 ? (o.warmth > 0 ? 'I' : 'D') : o.warmth > 0 ? 'S' : 'C') : null;

/* Practices ordered by how well they balance the person: [{ p, fit }]. */
export function suitedPractices(profile) {
  const c = combine(profile);
  return practices
    .map((p, i) => {
      const suits = Object.entries(p.suits);
      const total = suits.reduce((s, [, w]) => s + Math.abs(w), 0);
      return { p, i, fit: round(suits.reduce((s, [d, w]) => s + (c[d] ? c[d].v * w : 0), 0) / total) };
    })
    .sort((a, b) => b.fit - a.fit || a.i - b.i);
}

/* One a day, cycling through the eight best fits. day = whole-day number. */
export function practiceForDay(profile, day) {
  const l = suitedPractices(profile);
  const pool = l[0].fit === l[l.length - 1].fit ? l : l.slice(0, 8);
  return pool[(day * 5) % pool.length];
}
