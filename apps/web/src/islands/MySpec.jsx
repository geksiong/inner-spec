import { dims, lenses, level } from '@inner-spec/core';
import DataPanel from '../components/DataPanel.jsx';
import DimensionMap from '../components/DimensionMap.jsx';
import { GuideList, LensList } from '../components/Lists.jsx';
import Notes from '../components/Notes.jsx';
import WorkWithMe from '../components/WorkWithMe.jsx';
import { useStore } from '../lib/hooks.js';
import { personOf, recent } from '../lib/person.js';
import { resultName } from '../lib/words.js';
import { to } from '../lib/paths.js';

export default function MySpec() {
  const s = useStore();
  const me = personOf(s);
  return me.done.length ? <Full s={s} me={me} /> : <Empty s={s} me={me} />;
}

function Empty({ s, me }) {
  return (
    <>
      <section class="field types">
        <div class="pad">
          <h1>Your spec is empty, for now</h1>
          <p>
            Look through one lens and this page starts filling in: where you lean, what you bring, and how to
            work with you. Add more lenses to see where they disagree.
          </p>
          <a class="btn" href={to.questions('big5')}>
            Begin with the Big Five, 3 min
          </a>
        </div>
      </section>
      <section class="pad">
        <h2>Know your type already?</h2>
        <p>Set it directly and skip the questions.</p>
        <div class="row">
          {['types', 'ennea', 'disc'].map((id) => (
            <a key={id} class="btn alt" href={to.kinds(id)}>
              {lenses.find((l) => l.id === id).name}
            </a>
          ))}
        </div>
        {me.values && (
          <>
            <h2>Your page so far</h2>
            <WorkWithMe s={s} me={me} only={['matter']} />
          </>
        )}
        <h2>Beyond personality</h2>
        <GuideList s={s} />
        <a class="link" href={to.together}>
          How it all fits together
        </a>
        <AllNotes s={s} />
        <DataPanel s={s} me={me} />
      </section>
    </>
  );
}

function Full({ s, me }) {
  const { done, results, combined } = me;
  const [clearest] = dims
    .filter((d) => combined[d.id])
    .sort((a, b) => Math.abs(combined[b.id].v) - Math.abs(combined[a.id].v));
  const left = lenses.filter((l) => !results[l.id]);
  return (
    <section class="pad">
      <h1>Your spec</h1>
      <div class="note">
        <h3>Putting it together</h3>
        <p>
          This page is for working with other people. For yourself, there is one that reads all your answers
          side by side.
        </p>
        <a class="link" href={to.together}>
          Read your whole picture
        </a>
      </div>
      <p class="lead">
        {clearest.is[level(combined[clearest.id].v)]} That is the clearest thing{' '}
        {done.length > 1 ? 'your lenses say together' : 'this lens says'}.
      </p>
      <div class="row">
        {done.map((l) => (
          <a key={l.id} class={`btn field ${l.id}`} href={to.result(l.id)}>
            {l.id === 'big5' ? 'Big Five' : resultName(results[l.id])}
          </a>
        ))}
      </div>
      <h2>Where the lenses place you</h2>
      <DimensionMap me={me} />
      <h2>How to work with me</h2>
      <p>A draft from your leanings. Rewrite it until it sounds like you, then share it.</p>
      <WorkWithMe s={s} me={me} />
      {left.length > 0 && (
        <>
          <h2>Still to look through</h2>
          <LensList s={s} only={left} />
        </>
      )}
      <h2>Beyond personality</h2>
      <GuideList s={s} />
      <AllNotes s={s} />
      <DataPanel s={s} me={me} />
    </section>
  );
}

function AllNotes({ s }) {
  const notes = recent(s, 'n-');
  return (
    notes.length > 0 && (
      <>
        <h2>Notes to yourself</h2>
        <Notes s={s} notes={notes} />
      </>
    )
  );
}
