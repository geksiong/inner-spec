import { values } from '@inner-spec/core';
import { to } from '../lib/paths.js';

const rad = (degrees) => (degrees * Math.PI) / 180;
const point = (degrees, r) =>
  [250 + r * Math.sin(rad(degrees)), 180 - r * Math.cos(rad(degrees))].map((v) => v.toFixed(1));

/* Ten petals in Schwartz's order. A longer petal was chosen more often. */
export default function ValueWheel({ result }) {
  const { measured, top } = result;
  const length = (id) =>
    measured
      ? 34 + ((measured.scores[id] + measured.max) / (2 * measured.max)) * 90
      : top.includes(id)
        ? 124
        : 48;
  return (
    <svg class="wheel" viewBox="-20 0 540 360" role="group" aria-label="Your values on the circle">
      <circle cx="250" cy="180" r="124" />
      {values.map((v, i) => {
        const on = top.includes(v.id);
        const a = i * 36;
        const r = length(v.id);
        const [x, y] = point(a, 140);
        const side = Math.sin(rad(a));
        return (
          <a
            key={v.id}
            class={on ? 'on' : ''}
            href={to.value(v.id)}
            aria-label={v.name + (on ? ', one of your top values' : '')}
          >
            <path
              d={`M250 180L${point(a - 16.5, r).join(' ')}A${r} ${r} 0 0 1 ${point(a + 16.5, r).join(' ')}Z`}
            />
            <text x={x} y={+y + 6} text-anchor={Math.abs(side) < 0.1 ? 'middle' : side > 0 ? 'start' : 'end'}>
              {v.name}
            </text>
          </a>
        );
      })}
    </svg>
  );
}
