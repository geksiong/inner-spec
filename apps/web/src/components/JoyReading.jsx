/* What the small joys say about someone's values. Nothing until three are marked. */
import { joyNeeds } from '@inner-spec/core';
import { joysOf } from '../lib/person.js';
import { capital, valueById, valueNames } from '../lib/words.js';
import { to } from '../lib/paths.js';

const missing = {
  choice:
    'None of these was something you chose. Joy that simply happens is lovely. Some of it can also be arranged.',
  skill: 'None of these used something you are good at. That may be restful, or you may be missing it.',
  belong:
    'None of these had other people in it. If that suits you, good. If not, share one of them with somebody next week.',
};

export default function JoyReading({ s, person }) {
  const joys = joysOf(s, person);
  if (!joys.enough) return null;
  const absent = joyNeeds.map(([id]) => id).filter((id) => !joys.needs[id]);
  return (
    <div class="reading">
      {person.values ? <AgainstValues joys={joys} /> : <MostMarked joys={joys} />}
      {absent.length === 1 && (
        <>
          <h3>One thing missing</h3>
          <p>{missing[absent[0]]}</p>
        </>
      )}
    </div>
  );
}

function AgainstValues({ joys: { alive, paper, surprise } }) {
  const many = (list, some, one) => (list.length > 1 ? some : one);
  return (
    <>
      {alive.length > 0 && (
        <>
          <h3>Alive in your days</h3>
          <p>
            {capital(valueNames(alive))} {many(alive, 'are', 'is')} among your three, and{' '}
            {many(alive, 'they show', 'it shows')} up here.
          </p>
        </>
      )}
      {paper.length > 0 && (
        <>
          <h3>Perhaps only on paper</h3>
          <p>
            You put {valueNames(paper)} near the top, and {many(paper, 'they do', 'it does')} not appear yet.
            Did you live {many(paper, 'them', 'it')} in some less joyful way, or do you miss{' '}
            {many(paper, 'them', 'it')}?
          </p>
          <p>
            <b>One small step:</b> {valueById(paper[0]).step}
          </p>
        </>
      )}
      {surprise.length > 0 && (
        <>
          <h3>More than you said</h3>
          <p>
            {capital(valueNames(surprise.slice(0, 2)))} {many(surprise, 'keep', 'keeps')} turning up, although
            you did not choose {many(surprise, 'them', 'it')}. {many(surprise, 'They', 'It')} may matter to
            you more than you thought.
          </p>
        </>
      )}
    </>
  );
}

function MostMarked({ joys }) {
  const most = Object.entries(joys.values)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([id]) => id);
  return (
    <>
      <h3>What keeps turning up</h3>
      <p>
        {capital(valueNames(most))}. Now <a href={to.guide('values')}>find your top three values</a> and see
        if they match.
      </p>
    </>
  );
}
