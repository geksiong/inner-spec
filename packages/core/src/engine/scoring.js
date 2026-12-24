/* From answers to a result, one scorer per lens.
   Answers: likert 0..4; pair -2..2 (positive = the 'hi' statement); rank [mostIndex, leastIndex]. */
import { questions } from '../data/questions.js';
import { values, blocks } from '../data/values.js';
import { axes } from '../data/mapping.js';
import { round, mean, NEAR } from './math.js';

export const allQuestions = { ...questions, values: blocks.map((b) => b.map((i) => values[i].item)) };

export const answered = (id, a, i) =>
  allQuestions[id][i].length ? !!a?.[i] && a[i][0] != null && a[i][1] != null : a?.[i] != null;
export const count = (id, a) => allQuestions[id].filter((_, i) => answered(id, a, i)).length;
export const isDone = (id, a) => count(id, a) === allQuestions[id].length;

const scorers = {
  big5(a) {
    const Q = questions.big5;
    const value = (q, i) => (q.r ? 4 - a[i] : a[i]) / 2 - 1;
    const average = (keep) => round(mean(Q.flatMap((q, i) => (keep(q) ? [value(q, i)] : []))));
    return {
      traits: Object.fromEntries([...'OCEAN'].map((t) => [t, average((q) => q.t === t)])),
      sub: { energy: average((q) => q.f === 'energy'), drive: average((q) => q.f === 'drive') },
    };
  },
  types(a) {
    const scores = {};
    const near = [];
    let code = '';
    for (const x of 'ENFJ') {
      const v = round(mean(questions.types.flatMap((q, i) => (q.x === x ? [a[i] / 2] : []))));
      scores[x] = v;
      code += axes[x][v > 0 ? 1 : 3];
      if (Math.abs(v) <= NEAR) near.push(x);
    }
    const alts = near.map((x) => {
      const i = 'ENFJ'.indexOf(x);
      return code.slice(0, i) + axes[x][scores[x] > 0 ? 3 : 1] + code.slice(i + 1);
    });
    return { axes: scores, code, near, alts };
  },
  ennea(a) {
    const scores = Object.fromEntries([1, 2, 3, 4, 5, 6, 7, 8, 9].map((t) => [t, 0]));
    questions.ennea.forEach((q, i) => (scores[q.t] += a[i]));
    const rank = Object.keys(scores).sort((x, y) => scores[y] - scores[x] || x - y);
    const alts = rank.slice(1).filter((t, i) => i < 2 || scores[t] === scores[rank[0]]);
    return { scores, max: 12, rank, code: rank[0], alts };
  },
  disc(a) {
    const letters = 'DISC';
    const scores = { D: 0, I: 0, S: 0, C: 0 };
    for (const [most, least] of a) {
      scores[letters[most]]++;
      scores[letters[least]]--;
    }
    const rank = [...letters].sort(
      (x, y) => scores[y] - scores[x] || letters.indexOf(x) - letters.indexOf(y),
    );
    return {
      scores,
      max: 12,
      rank,
      code: rank[0],
      second: scores[rank[1]] > 0 ? rank[1] : null,
      alts: rank.slice(1).filter((t) => scores[rank[0]] - scores[t] <= 2),
    };
  },
};

/* Result for one lens, or null. `code` is the person's own pick when they made one. */
export function read(id, entry) {
  if (!entry) return null;
  const measured = isDone(id, entry.a) ? scorers[id](entry.a) : null;
  if (!measured && !entry.pick) return null;
  return { lens: id, measured, code: entry.pick || measured.code || null, picked: !!entry.pick };
}

/* The leading and supporting function of a four-letter code, in Myers's version of the theory. */
export function functionsOf(code) {
  const [e, perceiving, judging, last] = code;
  const name = { S: 'sensing', N: 'intuition', T: 'thinking', F: 'feeling' };
  const outer = name[last === 'J' ? judging : perceiving];
  const inner = name[last === 'J' ? perceiving : judging];
  return e === 'E'
    ? [`extraverted ${outer}`, `introverted ${inner}`]
    : [`introverted ${inner}`, `extraverted ${outer}`];
}

/* The least-used function, in the same theory: the opposite of the leading one, facing the other way. */
export function weakestOf(code) {
  const [facing, lead] = functionsOf(code)[0].split(' ');
  const opposite = { sensing: 'intuition', intuition: 'sensing', thinking: 'feeling', feeling: 'thinking' };
  return `${facing === 'extraverted' ? 'introverted' : 'extraverted'} ${opposite[lead]}`;
}
