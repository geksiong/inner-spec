import { axes, allQuestions, kinds, level } from '@inner-spec/core';
import Facts from '../components/Facts.jsx';
import Track from '../components/Track.jsx';
import { useStore } from '../lib/hooks.js';
import { answersKey, answersTo, personOf } from '../lib/person.js';
import { kindLabel, small } from '../lib/words.js';
import { to } from '../lib/paths.js';

/* A result for one framework. Without one, the visitor goes to the page about the framework. */
export default function Result({ lens, mins, limits }) {
  const s = useStore();
  const me = personOf(s);
  const result = me.results[lens];
  if (!result) {
    location.replace(to.framework(lens));
    return null;
  }
  const startAgain = () => {
    s.set(answersKey(lens), null);
    s.set(`pick-${lens}`, null);
    location.href = to.questions(lens);
  };
  return (
    <>
      <section class={`field ${lens}`}>
        <div class="pad">
          {lens === 'big5' ? <TraitHeadline result={result} /> : <Headline result={result} />}
        </div>
      </section>
      <section class="pad">
        {lens === 'big5' ? (
          <Traits result={result} />
        ) : (
          <Kind result={result} answers={answersTo(s, lens)} mins={mins} />
        )}
        <h2>What this lens cannot see</h2>
        <ul>
          {limits.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
        <div class="row">
          {me.next && (
            <a class="btn" href={to.framework(me.next.id)}>
              Next lens: {me.next.name}
            </a>
          )}
          <a class={me.next ? 'btn alt' : 'btn'} href={to.me}>
            Open your spec
          </a>
        </div>
        {result.measured && (
          <button type="button" class="link" onClick={startAgain}>
            Start this lens again
          </button>
        )}
      </section>
    </>
  );
}

function Headline({ result }) {
  const kind = kinds[result.lens][result.code];
  return (
    <>
      <p>{result.picked ? 'You chose' : 'Your answers lean toward'}</p>
      <p class="code">{result.code}</p>
      <h1>{kind.name}</h1>
      <p>{kind.gist}</p>
    </>
  );
}

/* ---- Big Five ---- */

function TraitHeadline({ result }) {
  const scores = result.measured.traits;
  const [clearest] = [...'OCEAN'].sort((a, b) => Math.abs(scores[b]) - Math.abs(scores[a]));
  const trait = kinds.big5[clearest];
  const where = level(scores[clearest]);
  return (
    <>
      <h1>
        {where === 'mid'
          ? 'You sit near the middle on every scale'
          : `Your clearest signal is ${where === 'hi' ? 'high' : 'low'} ${trait.name.toLowerCase()}`}
      </h1>
      <p>{trait[where]}</p>
    </>
  );
}

function Traits({ result }) {
  const scores = result.measured.traits;
  return (
    <>
      <h2>Your five scales</h2>
      <p class="mute">The centre is the midpoint of the answers, not the average person.</p>
      <div class="tracks">
        {[...'OCEAN'].map((k) => (
          <div key={k}>
            <h3>
              <a href={to.kind('big5', k)}>{kinds.big5[k].name}</a>
            </h3>
            <Track value={scores[k]} colour="big5">
              <p>{kinds.big5[k][level(scores[k])]}</p>
            </Track>
          </div>
        ))}
      </div>
    </>
  );
}

/* ---- Types and styles ---- */

function Kind({ result, answers, mins }) {
  const { lens, code, measured } = result;
  return (
    <>
      {measured && <Alternatives result={result} />}
      <Facts kind={kinds[lens][code]} />
      <a class="btn alt" href={to.kind(lens, code)}>
        Read the full write-up
      </a>
      {!measured && (
        <>
          <h2>Curious what the questions say?</h2>
          <a class="btn" href={to.questions(lens)}>
            Answer them, {mins} min
          </a>
        </>
      )}
      {measured && lens === 'types' && <Preferences measured={measured} answers={answers} />}
      {measured && lens !== 'types' && <Scores result={result} />}
    </>
  );
}

function Alternatives({ result }) {
  const { lens, code, measured } = result;
  const others = [...new Set(code !== measured.code ? [measured.code, ...measured.alts] : measured.alts)]
    .filter((x) => x !== code)
    .slice(0, 4);
  if (!others.length) return null;
  return (
    <div class="note">
      <h3>{lens === 'types' && measured.near.length ? 'Some letters were close' : 'Does it ring true?'}</h3>
      <p>
        {lens === 'ennea'
          ? 'Your score is only a hint. Read these too, and go with the fear and longing you recognise.'
          : 'You are the judge here. If one of these fits better, open it and make it yours.'}
      </p>
      <div class="row">
        {others.map((x) => (
          <a key={x} class="btn alt" href={to.kind(lens, x)}>
            {lens === 'types' ? x : `${x}, ${kinds[lens][x].name.toLowerCase()}`}
          </a>
        ))}
      </div>
    </div>
  );
}

const articles = { E: 'energy', N: 'sensing', F: 'thinking', J: 'judging' };
const clarity = (v) => {
  const a = Math.abs(v);
  return a >= 0.7 ? 'very clear' : a >= 0.45 ? 'clear' : a > 0.2 ? 'moderate' : 'close to the middle';
};

function Preferences({ measured, answers }) {
  return (
    <>
      <h2>How clear each preference was</h2>
      <div class="tracks">
        {[...'ENFJ'].map((x) => {
          const [high, , low] = axes[x];
          const v = measured.axes[x];
          const near = measured.near.includes(x);
          return (
            <Track key={x} low={low} high={high} value={v} colour="types">
              <p>
                <b>{near ? 'Close to the middle' : `${v > 0 ? high : low}, ${clarity(v)}`}</b>
                {near && '. Do not lean on this letter.'}
              </p>
              <a class="link small" href={to.topic(articles[x])}>
                What this pair really means
              </a>
              <Reasons axis={x} answers={answers} />
            </Track>
          );
        })}
      </div>
    </>
  );
}

const midSentence = (s) => small(s).replace(/^i /, 'I ');

function Reasons({ axis, answers }) {
  return (
    <details>
      <summary>Your answers behind this</summary>
      <ul>
        {allQuestions.types.map((q, i) => {
          if (q.x !== axis) return null;
          const v = answers[i];
          return (
            <li key={i}>
              {v
                ? `${v > 0 ? q.hi : q.lo}${Math.abs(v) === 1 ? ' (leaning)' : ''}`
                : `In between: ${midSentence(q.hi)} / ${midSentence(q.lo)}`}
            </li>
          );
        })}
      </ul>
    </details>
  );
}

function Scores({ result }) {
  const { lens, code, measured } = result;
  const { scores, max, second } = measured;
  const disc = lens === 'disc';
  const codes = Object.keys(kinds[lens]);
  if (!disc) codes.sort((a, b) => scores[b] - scores[a] || a - b);
  const width = (k) => (disc ? (scores[k] + max) / (2 * max) : scores[k] / max) * 100;
  const { name } = kinds[lens][measured.code];
  return (
    <>
      <h2>{disc ? 'Your style blend' : 'All nine patterns'}</h2>
      {disc && (
        <p>
          {second
            ? `Your answers combine ${name} with some ${kinds.disc[second].name}.`
            : `${name} stood out on its own.`}{' '}
          Most people use all four.
        </p>
      )}
      <div class={`bars ${lens}`}>
        {codes.map((k) => (
          <a key={k} class={k === code ? 'on' : ''} href={to.kind(lens, k)}>
            {disc ? kindLabel(lens, k) : `${k} ${kinds.ennea[k].name.replace('The ', '')}`}
            <span>
              <i style={{ width: `${width(k)}%` }} />
            </span>
          </a>
        ))}
      </div>
    </>
  );
}
