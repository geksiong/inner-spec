import { voices, partFields } from '@inner-spec/core';
import { Chips } from '../components/Choices.jsx';
import SavedText from '../components/SavedText.jsx';
import { useStore } from '../lib/hooks.js';
import { newKey, recent } from '../lib/person.js';
import { toast } from '../lib/toast.js';

export default function PartsGuide() {
  const s = useStore();
  const drafted = s.get('w-name');
  const startFrom = (name) => {
    const [, says, guards] = voices.find((v) => v[0] === name);
    s.set('w-name', name);
    s.set('w-says', says);
    s.set('w-guards', guards);
  };
  const keep = () => {
    const voice = Object.fromEntries(partFields.map(([id]) => [id, (s.get(`w-${id}`) || '').trim()]));
    if (!voice.name) {
      document.getElementById('w-name').focus();
      return toast('Give it a name first');
    }
    s.set(newKey('q-'), voice);
    partFields.forEach(([id]) => s.set(`w-${id}`, null));
    toast('Kept');
  };
  return (
    <section class="pad">
      <div class="note">
        <p>
          This is for everyday mixed feelings. If you live with psychosis, dissociation or serious trauma,
          please do this kind of work with a trained professional.
        </p>
      </div>
      <h2>Meet one of them</h2>
      <p>
        Think of something you keep going back and forth on. Whose voice is loudest? Tap one to start from, or
        write your own.
      </p>
      <Chips wrap options={voices.map(([name]) => [name, name])} chosen={drafted} onChoose={startFrom} />
      {partFields.map(([id, question, help]) => (
        <SavedText
          key={id}
          s={s}
          k={`w-${id}`}
          label={question}
          help={help}
          line={id === 'name'}
          max={60}
          short
        />
      ))}
      <button type="button" class="btn" onClick={keep}>
        Keep this one
      </button>
      <Met s={s} />
      <p class="small mute">
        What you write stays on this page. It is not added to My spec or to your copied profile. Only a full
        backup includes it.
      </p>
    </section>
  );
}

function Met({ s }) {
  const met = recent(s, 'q-');
  if (!met.length) return null;
  const remove = (k) => {
    s.set(k, null);
    toast('Deleted');
  };
  return (
    <>
      <h2>The ones you have met</h2>
      {met.map(({ k, v }) => (
        <div key={k} class="voice">
          <h3>{v.name}</h3>
          {v.says && <p class="typed">"{v.says}"</p>}
          {v.guards && (
            <p class="typed">
              <b>May be guarding against:</b> {v.guards}
            </p>
          )}
          {v.wants && (
            <p class="typed">
              <b>Would relax with:</b> {v.wants}
            </p>
          )}
          <button type="button" class="link" onClick={() => remove(k)}>
            Delete
          </button>
        </div>
      ))}
      <div class="note">
        <h3>Something to say to them</h3>
        <p class="say">"I can see that you are trying to help. Thank you. You do not have to do it alone."</p>
        <p>It can feel silly. Notice what happens in your shoulders anyway.</p>
      </div>
    </>
  );
}
