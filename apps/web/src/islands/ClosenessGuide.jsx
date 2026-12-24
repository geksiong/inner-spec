import { pairs, patterns, who } from '@inner-spec/core';
import { Chips, Choose } from '../components/Choices.jsx';
import Track from '../components/Track.jsx';
import { useSession, useStore } from '../lib/hooks.js';
import { closenessWith } from '../lib/person.js';
import { toast } from '../lib/toast.js';

/* Questions that show the "more" side first, so that neither side is always on the left */
const flipped = [1, 3, 4];

export default function ClosenessGuide() {
  const s = useStore();
  const [person, setPerson] = useSession('closeness-with', who[0][0]);
  const key = `c-${person}`;
  const answers = s.get(key) || {};
  const answer = (i, value) => {
    const next = { ...answers, [i]: value };
    if (answers[i] === value) delete next[i];
    s.set(key, next);
  };
  const clear = () => {
    s.set(key, null);
    toast('Cleared');
  };
  const n = Object.keys(answers).length;
  return (
    <section class="pad close">
      <h2>Think of one person</h2>
      <p>Your answers may differ from one relationship to the next, so choose one at a time.</p>
      <Chips wrap options={who} chosen={person} onChoose={setPerson} />
      {pairs.map((p, i) => {
        const options = [
          [-1, p.lo],
          [1, p.hi],
        ];
        return (
          <Choose
            key={i}
            quiet
            legend={`${i + 1} of ${pairs.length}`}
            options={flipped.includes(i) ? options.reverse() : options}
            chosen={answers[i]}
            onChoose={(v) => answer(i, v)}
          />
        );
      })}
      {closenessWith(s, person) ? (
        <>
          <Pattern s={s} person={person} />
          <button type="button" class="link" onClick={clear}>
            Clear these answers
          </button>
        </>
      ) : (
        <p class="mute" role="status">
          {n
            ? `${n} of ${pairs.length} answered.`
            : 'Tap whichever is closer. Your reflection appears here once all six are answered.'}
        </p>
      )}
      <p class="small mute">
        These answers stay on this page. They are not added to My spec or to your copied profile. Only a full
        backup includes them.
      </p>
    </section>
  );
}

function Pattern({ s, person }) {
  const { code, worry, away } = closenessWith(s, person);
  const p = patterns[code];
  const name = who
    .find(([id]) => id === person)[1]
    .toLowerCase()
    .replace('my', 'your');
  return (
    <>
      <h2>
        With {name}: {p.name.toLowerCase()}
      </h2>
      <p>{p.text}</p>
      <div class="tracks">
        {[
          ['Worry about losing them', worry],
          ['Holding them at a distance', away],
        ].map(([label, n]) => (
          <div key={label}>
            <h3>{label}</h3>
            <Track value={n / 1.5 - 1} colour="close" />
          </div>
        ))}
      </div>
      <div class="write">
        <h3>What it gives you</h3>
        <p>{p.good}</p>
        <h3>What to look after</h3>
        <p>{p.care}</p>
      </div>
      <div class="note">
        <h3>Something you could say</h3>
        <p class="say">"{p.say}"</p>
      </div>
      <Across s={s} />
      <p class="small mute">
        Six quick questions of our own are a prompt for thinking, not a measure. This is a pattern in one
        relationship and not a type.
      </p>
    </>
  );
}

function Across({ s }) {
  const known = who.map(([id, name]) => ({ id, name, result: closenessWith(s, id) })).filter((x) => x.result);
  if (known.length < 2) return null;
  const differs = new Set(known.map((x) => x.result.code)).size > 1;
  return (
    <div class="note">
      <h3>Across your relationships</h3>
      <ul>
        {known.map((x) => (
          <li key={x.id}>
            {x.name}: {patterns[x.result.code].name.toLowerCase()}
          </li>
        ))}
      </ul>
      <p>
        {differs
          ? 'It is not the same everywhere, so it is not simply "how you are". What is different about the easier one?'
          : 'The same pattern shows up more than once. It may be a habit you bring with you.'}
      </p>
    </div>
  );
}
