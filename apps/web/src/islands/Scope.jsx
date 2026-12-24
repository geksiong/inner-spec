import { useState } from 'preact/hooks';
import { moments, lenses, traditions } from '@inner-spec/core';
import { Chips } from '../components/Choices.jsx';
import Icon from '../components/Icon.jsx';
import { to } from '../lib/paths.js';

const views = [...lenses, ...traditions];

/* Home: one everyday moment, seen through any of the ten lenses */
export default function Scope() {
  const [moment, setMoment] = useState(moments[0].id);
  const [lens, setLens] = useState('ennea');
  const view = views.find((v) => v.id === lens);
  return (
    <section class="scope">
      <h1>One moment, many lenses</h1>
      <Chips options={moments.map((m) => [m.id, m.name])} chosen={moment} onChoose={setMoment} />
      <div class={`glass ${lens}`} aria-live="polite">
        <div class="big">{view.name}</div>
        <p>{moments.find((m) => m.id === moment).views[lens]}</p>
        <a class="link" href={lenses.includes(view) ? to.framework(lens) : to.tradition(lens)}>
          About this lens
        </a>
      </div>
      <div class="dots">
        {views.map((v) => (
          <button
            key={v.id}
            type="button"
            class={v.id}
            aria-pressed={v.id === lens}
            aria-label={v.name}
            onClick={() => setLens(v.id)}
          >
            <Icon id={v.id} />
          </button>
        ))}
      </div>
    </section>
  );
}
