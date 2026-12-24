/* Lists that show how far the person is. `s` is the store. */
import { lenses, guides, traditions, practices } from '@inner-spec/core';
import Item from './Item.jsx';
import { to } from '../lib/paths.js';
import { byId, resultName } from '../lib/words.js';
import { guideState, personOf, progress } from '../lib/person.js';

export function LensList({ s, only = lenses }) {
  const { results } = personOf(s);
  return (
    <ul class="list">
      {only.map((l) => {
        const { n, of } = progress(s, l.id);
        const r = results[l.id];
        return (
          <Item
            key={l.id}
            href={to.framework(l.id)}
            colour={l.id}
            icon={l.id}
            title={l.name}
            text={l.asks}
            aside={r ? resultName(r) : n ? `${n} of ${of}` : `${l.mins} min`}
          />
        );
      })}
    </ul>
  );
}

export const GuideList = ({ s, only = guides }) => (
  <ul class="list">
    {only.map((g) => (
      <Item
        key={g.id}
        href={to.guide(g.id)}
        colour={g.id}
        icon={g.id}
        title={g.name}
        text={g.asks}
        aside={guideState(s, g.id) || `${g.mins} min`}
      />
    ))}
  </ul>
);

export const PracticeList = ({ only = practices }) => (
  <ul class="list">
    {only.map((p) => (
      <Item
        key={p.id}
        href={to.practice(p.id)}
        colour={p.way}
        icon={p.way}
        title={p.name}
        text={byId(traditions, p.way).name}
        aside={`${p.mins} min`}
      />
    ))}
  </ul>
);
