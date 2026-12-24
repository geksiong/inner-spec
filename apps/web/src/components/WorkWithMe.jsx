/* "How to work with me": a draft the person can rewrite and copy */
import { spec } from '@inner-spec/core';
import SavedText from './SavedText.jsx';
import { matterDraft, missingStressLines, specFields } from '../lib/person.js';
import { copy, toast } from '../lib/toast.js';
import { to } from '../lib/paths.js';

export default function WorkWithMe({ s, me, only }) {
  const draft = spec(me.profile);
  const text = (id) =>
    s.get(`spec-${id}`) ?? (id === 'matter' ? matterDraft(me.values) : (draft[id] || []).join('\n'));
  const fields = specFields.filter(([id]) => (only ? only.includes(id) : id !== 'matter' || me.values));
  const edited = specFields.some(([id]) => s.get(`spec-${id}`) != null);

  const copyPage = () => {
    const lines = (t) =>
      t
        .split('\n')
        .map((line) => `- ${line}`)
        .join('\n');
    const sections = fields
      .map(([id, title]) => [title, text(id).trim()])
      .filter(([, t]) => t)
      .map(([title, t]) => `${title}\n${lines(t)}`);
    copy(['How to work with me', ...sections].join('\n\n'), 'Copied, ready to paste');
  };
  const redraft = () => specFields.forEach(([id]) => s.set(`spec-${id}`, null));

  return (
    <>
      {!only && !me.values && (
        <div class="note">
          <h3>Add what matters to you</h3>
          <p>People can work with you better when they know what you are trying to protect.</p>
          <a class="link" href={to.guide('values')}>
            Find your top three values
          </a>
        </div>
      )}
      {fields.map(([id, title]) => (
        <SavedText key={id} s={s} k={`spec-${id}`} label={title} value={text(id)} />
      ))}
      {!only && <StressNote s={s} me={me} />}
      <div class="row">
        <button type="button" class="btn" onClick={copyPage}>
          Copy my page
        </button>
        {!only && edited && (
          <button type="button" class="btn alt" onClick={redraft}>
            Go back to the draft
          </button>
        )}
      </div>
    </>
  );
}

/* An edited page is never changed without asking */
function StressNote({ s, me: { results } }) {
  if (!results.ennea) return null;
  const { code } = results.ennea;
  const missing = missingStressLines(s, results);
  if (!missing.length)
    return (
      <p class="small mute">
        The last lines under "What helps me" and "Under strain" come from Enneagram type {code}.{' '}
        <a href={to.kind('ennea', code)}>See the full pattern</a>
      </p>
    );
  const add = () => {
    for (const [id, line] of missing) {
      const now = s.get(`spec-${id}`).trimEnd();
      s.set(`spec-${id}`, now ? `${now}\n${line}` : line);
    }
    toast('Added');
  };
  return (
    <div class="note">
      <h3>Add your stress pattern?</h3>
      <p>You have edited this page, so it was left alone. From Enneagram type {code}:</p>
      <ul>
        {missing.map(([id, line]) => (
          <li key={id}>{line}</li>
        ))}
      </ul>
      <button type="button" class="btn alt" onClick={add}>
        Add to my page
      </button>
    </div>
  );
}
