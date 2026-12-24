import { useState } from 'preact/hooks';
import { guides, values, pulls } from '@inner-spec/core';
import { Chips, Choose } from '../components/Choices.jsx';
import Item from '../components/Item.jsx';
import ValueWheel from '../components/ValueWheel.jsx';
import { useStore } from '../lib/hooks.js';
import { personOf, progress } from '../lib/person.js';
import { byId, listOf, small, valueById } from '../lib/words.js';
import { toast } from '../lib/toast.js';
import { to } from '../lib/paths.js';

export default function ValuesGuide() {
  const s = useStore();
  const [choosing, setChoosing] = useState(false);
  const result = personOf(s).values;
  const show = (on) => {
    setChoosing(on);
    scrollTo(0, 0);
  };
  return result && !choosing ? (
    <Yours s={s} result={result} onChange={() => show(true)} />
  ) : (
    <Start s={s} result={result} onDone={() => show(false)} />
  );
}

/* Before there is a result, or while choosing three by hand */
function Start({ s, result, onDone }) {
  const [picked, setPicked] = useState([]);
  const guide = byId(guides, 'values');
  const choose = (id) => {
    const next = picked.includes(id) ? picked.filter((x) => x !== id) : [...picked, id];
    if (next.length < 3) return setPicked(next);
    s.set('pick-values', next);
    onDone();
    toast('Set as yours');
  };
  const begin = result?.measured ? 'Check my answers' : progress(s, 'values').n ? 'Continue' : 'Begin, 3 min';
  return (
    <>
      <section class="field values">
        <div class="pad">
          <h1>{guide.name}</h1>
          <p class="lead">{guide.gist}</p>
          <div class="row">
            <a class="btn" href={to.questions('values')}>
              {begin}
            </a>
          </div>
        </div>
      </section>
      <section class="pad">
        <h2>{result ? 'Choose your own three' : 'Or choose them yourself'}</h2>
        <p>Tap three. Choosing is hard because all ten are good things.</p>
        <Chips wrap options={values.map((v) => [v.id, v.name])} chosen={picked} onChoose={choose} />
        <p role="status" class="mute">
          {picked.length > 0 && `${picked.length} of 3: ${listOf(picked.map((x) => valueById(x).name))}`}
        </p>
        {result ? (
          <button type="button" class="link" onClick={onDone}>
            Keep what I had
          </button>
        ) : (
          <a class="link" href={to.values}>
            Read about all ten first
          </a>
        )}
      </section>
    </>
  );
}

function Yours({ s, result, onChange }) {
  const { measured, picked } = result;
  const top = result.top.map(valueById);
  const again = () => {
    s.set('a-values', null);
    s.set('pick-values', null);
    location.href = to.questions('values');
  };
  return (
    <>
      <section class="field values">
        <div class="pad">
          <p>{picked ? 'You chose' : 'Your choices put first'}</p>
          <h1>{listOf(top.map((v) => v.name))}</h1>
          <p>{top[0].looks}</p>
        </div>
      </section>
      <section class="pad values">
        <ValueWheel result={result} />
        <p class="small mute">
          {measured && 'Longer means you chose it more often. '}Neighbours on the circle get along, and
          opposites pull apart. Tap one to read about it.
        </p>
        {!picked && measured.tied.length > 0 && (
          <div class="note">
            <h3>Third place was close</h3>
            <p>
              {listOf(measured.tied.map((x) => valueById(x).name))} came out level with {top[2].name}. Swap{' '}
              {measured.tied.length > 1 ? 'one' : 'it'} in if it feels truer.
            </p>
          </div>
        )}
        <button type="button" class="btn alt" onClick={onChange}>
          Change my three
        </button>
        <Tensions top={top} />
        <Room s={s} top={top} />
        <h2>Read further</h2>
        <ul class="list">
          {top.map((v) => (
            <Item key={v.id} href={to.value(v.id)} title={v.name} note={v.gist} />
          ))}
        </ul>
        <div class="row">
          <a class="btn" href={to.me}>
            See it in My spec
          </a>
          <a class="btn alt" href={to.values}>
            All ten values
          </a>
        </div>
        {measured ? (
          <button type="button" class="link" onClick={again}>
            Start this exercise again
          </button>
        ) : (
          <a class="link" href={to.questions('values')}>
            Try the 3 minute exercise
          </a>
        )}
      </section>
    </>
  );
}

function Tensions({ top }) {
  const found = pulls(top.map((v) => v.id));
  const across = values[(values.indexOf(top[0]) + 5) % values.length];
  return (
    <>
      <h2>{found.length ? 'Where they pull' : 'What you may overlook'}</h2>
      {found.map((p) => (
        <>
          <h3>
            {valueById(p.a).name} and {valueById(p.b).name.toLowerCase()}
          </h3>
          <p>{p.text}</p>
        </>
      ))}
      {!found.length && (
        <p>
          Your three get along, so they seldom pull you in two directions. {across.name} sits across from{' '}
          {top[0].name.toLowerCase()}. Somebody who puts it first is not working against you. They are
          protecting something else that is good.
        </p>
      )}
    </>
  );
}

/* How much of each value there was in the last two weeks */
function Room({ s, top }) {
  const room = s.get('v-room') || {};
  const low = top.find((v) => room[v.id] === 0);
  return (
    <>
      <h2>Is there room for them?</h2>
      <p>
        Think of the last two weeks, as they really went. For a closer look,{' '}
        <a href={to.guide('joys')}>collect a few small joys</a>.
      </p>
      {top.map((v) => (
        <Choose
          key={v.id}
          three
          legend={v.name}
          options={[
            [0, 'Hardly any'],
            [1, 'Some'],
            [2, 'Plenty'],
          ]}
          chosen={room[v.id]}
          onChoose={(amount) => s.set('v-room', { ...room, [v.id]: amount })}
        />
      ))}
      {low ? (
        <div class="note">
          <h3>{low.name} matters to you and has little room</h3>
          <p>One small step: {small(low.step)}</p>
        </div>
      ) : (
        top.every((v) => room[v.id] != null) && (
          <div class="note">
            <h3>You are living close to what matters</h3>
            <p>Worth noticing. Come back when something changes.</p>
          </div>
        )
      )}
    </>
  );
}
