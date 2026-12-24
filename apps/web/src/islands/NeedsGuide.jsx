import { needs, settings, whys, whyText } from '@inner-spec/core';
import { Chips, Choose } from '../components/Choices.jsx';
import { useSession, useStore } from '../lib/hooks.js';
import { listOf } from '../lib/words.js';

const amounts = [
  [0, 'Hardly'],
  [1, 'Some'],
  [2, 'Plenty'],
];

export default function NeedsGuide() {
  const s = useStore();
  const [setting, setSetting] = useSession('needs-setting', settings[0][0]);
  const key = `k-${setting}`;
  const answers = s.get(key) || {};
  /* Tapping the same answer again takes it back */
  const answer = (id, value) => {
    const next = { ...answers, [id]: value };
    if (answers[id] === value) delete next[id];
    s.set(key, Object.keys(next).length ? next : null);
  };
  return (
    <section class="pad needs">
      <h2>Check one part of your life</h2>
      <p>Think of the last two weeks.</p>
      <Chips wrap options={settings} chosen={setting} onChoose={setSetting} />
      {needs.map((n) => (
        <Choose
          key={n.id}
          three
          legend={n.q}
          options={amounts}
          chosen={answers[n.id]}
          onChoose={(v) => answer(n.id, v)}
        />
      ))}
      <Choose
        legend="Why do you do it, mostly?"
        options={whys}
        chosen={answers.why}
        onChoose={(v) => answer('why', v)}
      />
      <RunningLow answers={answers} />
      {answers.why && (
        <>
          <h3>About your reason</h3>
          <p>{whyText[answers.why]}</p>
        </>
      )}
      <p class="small mute">A quick check in our own words, not a measure. The answers stay on this page.</p>
    </section>
  );
}

function RunningLow({ answers }) {
  if (needs.some((n) => answers[n.id] == null))
    return (
      <p class="mute" role="status">
        Answer the first three to see what may be running low.
      </p>
    );
  const least = Math.min(...needs.map((n) => answers[n.id]));
  if (least === 2)
    return (
      <>
        <h2>You have what you need here</h2>
        <p>
          All three are well supplied. It is worth noticing what makes that true, so that you can protect it.
        </p>
      </>
    );
  const low = needs.filter((n) => answers[n.id] === least);
  const all = low.length === needs.length;
  return (
    <>
      <h2>
        {all ? 'All three are running low' : `Running low: ${listOf(low.map((n) => n.name.toLowerCase()))}`}
      </h2>
      {all && (
        <p>
          That is a lot to be without. It may be the situation and not you. Start with whichever would be
          easiest to change.
        </p>
      )}
      {low.map((n) => (
        <div key={n.id} class="note">
          <h3>{n.name}</h3>
          <p>{n.low}</p>
          <p>
            <b>With others:</b> {n.ask}
          </p>
          <p>
            <b>Try:</b> {n.step}
          </p>
        </div>
      ))}
    </>
  );
}
