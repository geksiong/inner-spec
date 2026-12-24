import { dims, lenses, level } from '@inner-spec/core';
import { byId } from '../lib/words.js';
import { to } from '../lib/paths.js';

const place = (v) => `${50 + v * 45}%`;

/* Where each lens puts the person on the six shared dimensions, and the combined place */
export default function DimensionMap({ me: { done, combined } }) {
  const known = dims.filter((d) => combined[d.id]);
  const disagree = known.filter((d) => combined[d.id].split);
  return (
    <>
      <div class="key">
        {done.map((l) => (
          <span key={l.id} class={l.id}>
            <i>{l.glyph}</i>
            {l.short}
          </span>
        ))}
        <span>
          <i class="me">&nbsp;</i>Combined
        </span>
      </div>
      <div class="tracks multi">
        {known.map((d) => (
          <Dimension key={d.id} d={d} result={combined[d.id]} />
        ))}
      </div>
      {disagree.length > 0 && (
        <div class="note">
          <h3>Your lenses disagree on {disagree.map((d) => d.name.toLowerCase()).join(' and ')}</h3>
          <p>
            That is worth more attention than the agreements. You may act one way and want another, or differ
            between work and home. When does each side show up?
          </p>
          <a class="link" href={to.topic('disagree')}>
            When your results disagree
          </a>
        </div>
      )}
      <p class="small mute">
        Putting four frameworks on one map is our own interpretation. It is a prompt for thinking, not a
        measurement.
      </p>
    </>
  );
}

function Dimension({ d, result: { v, by } }) {
  const side = (x) => (level(x) === 'mid' ? 'middle' : d[level(x)].toLowerCase());
  const spoken = Object.entries(by).map(([id, x]) => `${byId(lenses, id).short} ${side(x)}`);
  return (
    <div class="track">
      <h3>{d.name}</h3>
      <div class="ends">
        <span>{d.lo}</span>
        <span>{d.hi}</span>
      </div>
      <div class="rail" role="img" aria-label={`${d.name}: ${spoken.join(', ')}`}>
        <u style={{ left: place(v) }} />
        {lenses.map(
          (l, i) =>
            by[l.id] != null && (
              <span key={l.id} class={l.id} style={{ left: place(by[l.id]), top: `${i * 11 + 1.5}px` }}>
                {l.glyph}
              </span>
            ),
        )}
      </div>
      <p>{d.is[level(v)]}</p>
    </div>
  );
}
