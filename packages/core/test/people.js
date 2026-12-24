/* Made-up answer sheets that lean clearly one way. */
import { allQuestions as Q } from '../src/index.js';

const letters = 'DISC';
export const answersFor = {
  types: (code) => Q.types.map((q) => (code['ENFJ'.indexOf(q.x)] === q.x ? 2 : -2)),
  ennea: (type) => Q.ennea.map((q) => (q.t === type ? 4 : 1)),
  disc: (k) => Q.disc.map(() => [letters.indexOf(k), (letters.indexOf(k) + 2) % 4]),
  big5: (high) => Q.big5.map((q) => (high.includes(q.t) !== !!q.r ? 4 : 0)),
};
