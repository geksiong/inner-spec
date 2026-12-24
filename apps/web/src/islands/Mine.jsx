/* Small marks that depend on the person, for pages that are otherwise the same for everyone */
import EnneagramFigure from '../components/EnneagramFigure.jsx';
import { useStoreAfterLoad } from '../lib/hooks.js';
import { personOf } from '../lib/person.js';

export const YourValue = ({ id }) =>
  personOf(useStoreAfterLoad()).values?.top.includes(id) ? (
    <span class="btn alt">One of your three</span>
  ) : null;

/* The figure for the person's type, or type nine as an example */
export function YourFigure() {
  const mine = personOf(useStoreAfterLoad()).results.ennea?.code;
  return (
    <div class="flow">
      <EnneagramFigure type={mine || 9} />
      <p class="small mute">
        Shown for type {mine || 9}
        {mine ? ', your result' : ' as an example'}. Tap a number to read about that type.
      </p>
    </div>
  );
}

/* Which wing the person's answers hint at, on the page of their own type */
export function YourWing({ type, wings: [a, b] }) {
  const result = personOf(useStoreAfterLoad()).results.ennea;
  const scores = result?.code === String(type) && result.measured?.scores;
  if (!scores) return null;
  if (scores[a] === scores[b])
    return (
      <p>
        Your answers for types {a} and {b} came out equal, so read both.
      </p>
    );
  const [more, less] = scores[a] > scores[b] ? [a, b] : [b, a];
  return (
    <p>
      Your answers were stronger for type {more} than for type {less}, which hints at {type}w{more}.
    </p>
  );
}
