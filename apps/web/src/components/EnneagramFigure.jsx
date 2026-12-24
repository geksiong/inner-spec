import { kinds, lines } from '@inner-spec/core';
import { to } from '../lib/paths.js';
import { inline } from '../lib/words.js';

const TYPES = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const angle = (n) => (n * 40 * Math.PI) / 180;
const at = (n, r) => [180 + r * Math.sin(angle(n)), 168 - r * Math.cos(angle(n))].map((v) => v.toFixed(1));
const path = (a, b) => `M${at(a, 116).join(' ')}L${at(b, 116).join(' ')}`;

/* The nine points. With a type: its wings, stress and growth points are labelled. Every number is a link. */
export default function EnneagramFigure({ type }) {
  const k = type ? +type : 0;
  const [stress, growth] = lines[k] || [];
  const wings = k ? [k === 1 ? 9 : k - 1, k === 9 ? 1 : k + 1] : [];
  const role = (n) => (n === stress ? 'stress' : n === growth ? 'at ease' : wings.includes(n) ? 'wing' : '');
  return (
    <svg
      class="figure ennea"
      viewBox="-28 0 416 336"
      role="group"
      aria-label={k ? `Enneagram figure for type ${k}` : 'Enneagram figure'}
    >
      <circle class="ring" cx="180" cy="168" r="116" />
      {TYPES.map((n) => (
        <path key={n} class="thin" d={path(n, lines[n][0])} />
      ))}
      {k > 0 && <path class="press" d={path(k, stress)} />}
      {k > 0 && <path class="ease" d={path(k, growth)} />}
      {TYPES.map((n) => (
        <Point key={n} n={n} role={role(n)} me={n === k} plain={!k} />
      ))}
    </svg>
  );
}

function Point({ n, role, me, plain }) {
  const [x, y] = at(n, 116);
  const [u, v] = at(n, n === 9 ? 146 : 150);
  const side = Math.sin(angle(n));
  const drop = n === 9 ? 2 : n === 4 || n === 5 ? 10 : 5;
  return (
    <a
      href={to.kind('ennea', n)}
      aria-label={`Type ${n}, ${inline(kinds.ennea[n].name)}${role ? `, ${role}` : ''}`}
    >
      <circle class="hit" cx={x} cy={y} r="24" />
      <circle class={`dot${me || plain ? ' me' : role ? ' on' : ''}`} cx={x} cy={y} r={me ? 23 : 18} />
      <text class={`num${me || plain ? ' me' : ''}`} x={x} y={+y + 6}>
        {n}
      </text>
      {role && (
        <text class="role" x={u} y={+v + drop} text-anchor={n === 9 ? 'middle' : side > 0 ? 'start' : 'end'}>
          {role}
        </text>
      )}
    </a>
  );
}
