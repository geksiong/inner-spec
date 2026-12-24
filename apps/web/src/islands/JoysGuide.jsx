import { useState } from 'preact/hooks';
import { joyNeeds, values } from '@inner-spec/core';
import { Chips } from '../components/Choices.jsx';
import JoyReading from '../components/JoyReading.jsx';
import SavedText from '../components/SavedText.jsx';
import { useStore } from '../lib/hooks.js';
import { joysOf, newKey, personOf, recent } from '../lib/person.js';
import { date, valueById } from '../lib/words.js';
import { toast } from '../lib/toast.js';
import { to } from '../lib/paths.js';

export default function JoysGuide() {
  const s = useStore();
  const [open, setOpen] = useState(null);
  const me = personOf(s);
  const kept = recent(s, 'j-');
  const { marked, enough } = joysOf(s, me);
  const keep = () => {
    const text = (s.get('w-joy') || '').trim();
    if (!text) {
      document.getElementById('w-joy').focus();
      return toast('Write a few words first');
    }
    const key = newKey('j-');
    s.set(key, { t: Date.now(), text, v: [], n: [] });
    s.set('w-joy', null);
    setOpen(key);
    toast('Kept');
  };
  return (
    <section class="pad joys">
      <SavedText
        s={s}
        k="w-joy"
        line
        max={160}
        label="Something from the past week that made you a little glad to be alive"
        help="It does not have to be important. A cup of tea counts."
      />
      <button type="button" class="btn" onClick={keep}>
        Keep it
      </button>
      {kept.length > 0 && (
        <>
          <h2>Your small joys</h2>
          {kept.map(({ k, v }) => (
            <Joy
              key={k}
              s={s}
              k={k}
              joy={v}
              mine={me.values?.top || []}
              open={open === k}
              onToggle={() => setOpen(open === k ? null : k)}
            />
          ))}
          <h2>What they say</h2>
          {enough ? (
            <>
              <JoyReading s={s} person={me} />
              <a class="btn" href={to.together}>
                See how it fits together
              </a>
            </>
          ) : (
            <p>Mark {3 - marked} more and this will compare them with your values.</p>
          )}
        </>
      )}
      <p class="small mute">
        Your joys are used here and on the page called Putting it together. They are not added to My spec or
        to your copied profile. Only a full backup includes them.
      </p>
    </section>
  );
}

function Joy({ s, k, joy, mine, open, onToggle }) {
  const order = [...mine.map(valueById), ...values.filter((v) => !mine.includes(v.id))];
  const touches = [
    ...(joy.v || []).map((id) => valueById(id).name),
    ...joyNeeds.filter(([id]) => joy.n?.includes(id)).map(([, label]) => label),
  ];
  const mark = (field) => (id) => {
    const now = joy[field] || [];
    s.set(k, { ...joy, [field]: now.includes(id) ? now.filter((x) => x !== id) : [...now, id] });
  };
  const remove = () => {
    s.set(k, null);
    toast('Deleted');
  };
  return (
    <div class="voice">
      <h3>{joy.text}</h3>
      {open ? (
        <>
          <p class="small mute">What does it touch?{mine.length > 0 && ' Your own three come first.'}</p>
          <Chips
            wrap
            tag
            options={order.map((v) => [v.id, v.name])}
            chosen={joy.v || []}
            onChoose={mark('v')}
          />
          <p class="small mute">And was any of this true?</p>
          <Chips wrap tag options={joyNeeds} chosen={joy.n || []} onChoose={mark('n')} />
        </>
      ) : (
        <p class="mute">
          {date(joy.t)}
          {touches.length > 0 && `: ${touches.join(', ')}`}
        </p>
      )}
      <div class="row">
        <button type="button" class="link" onClick={onToggle}>
          {open ? 'Done' : touches.length ? 'Change' : 'Mark what it touches'}
        </button>
        <button type="button" class="link" onClick={remove}>
          Delete
        </button>
      </div>
    </div>
  );
}
