import { useRef } from 'preact/hooks';
import { bridge, dims, kinds, situations, styleOf } from '@inner-spec/core';
import { Chips, Choose } from '../components/Choices.jsx';
import { useSession, useStore } from '../lib/hooks.js';
import { newKey, personOf } from '../lib/person.js';
import { byId } from '../lib/words.js';
import { toast } from '../lib/toast.js';
import { to } from '../lib/paths.js';

const questions = [
  ['drive', 'Pace'],
  ['warmth', 'Focus'],
  ['energy', 'Thinking'],
  ['ideas', 'Starting point'],
  ['order', 'Decisions'],
];
const nobody = { key: null, name: '', see: {} };

export default function Others() {
  const s = useStore();
  const [other, setOther] = useSession('others', nobody);
  const nameField = useRef();
  const me = personOf(s);
  const saved = s.list('p-').sort((a, b) => b.at - a.at);
  const tips = bridge(me.profile, other.see);
  const name = other.name.trim();

  const see = (dim, side) => {
    const next = { ...other.see, [dim]: side };
    if (other.see[dim] === side) delete next[dim];
    setOther({ ...other, see: next });
  };
  const load = (key) => setOther({ key, ...s.get(key) });
  const save = () => {
    if (!name) {
      nameField.current.focus();
      return toast('Add a name first');
    }
    const key = other.key || newKey('p-');
    s.set(key, { name, see: other.see });
    setOther({ ...other, key });
    toast('Saved');
  };
  const forget = () => {
    s.set(other.key, null);
    setOther(nobody);
    toast('Deleted');
  };

  return (
    <div class="flow types">
      {saved.length > 0 && (
        <Chips options={saved.map(({ k, v }) => [k, v.name])} chosen={other.key} onChoose={load}>
          <button type="button" onClick={() => setOther(nobody)}>
            New person
          </button>
        </Chips>
      )}
      {questions.map(([id, legend]) => {
        const d = byId(dims, id);
        return (
          <Choose
            key={id}
            legend={legend}
            options={[
              [1, d.see.hi],
              [-1, d.see.lo],
            ]}
            chosen={other.see[id]}
            onChoose={(side) => see(id, side)}
          />
        );
      })}
      {tips.length ? (
        <Tips tips={tips} who={name || 'them'} alone={!me.done.length} />
      ) : (
        <div class="note">
          <h3>Your tips will appear here</h3>
          <p>One tap is enough to begin. You are describing behaviour, not deciding who they are.</p>
        </div>
      )}
      <Moment style={styleOf(other.see)} />
      {tips.length > 0 && (
        <>
          <h2>Keep this</h2>
          <div>
            <label for="who">A name or nickname</label>
            <input
              ref={nameField}
              type="text"
              id="who"
              maxLength={40}
              autocomplete="off"
              value={other.name}
              onInput={(e) => setOther({ ...other, name: e.currentTarget.value })}
            />
          </div>
          <div class="row">
            <button type="button" class="btn" onClick={save}>
              Save
            </button>
            {other.key && (
              <button type="button" class="btn alt" onClick={forget}>
                Delete this person
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
}

function Tips({ tips, who, alone }) {
  const title = (t) => {
    const d = byId(dims, t.dim);
    if (t.same === null) return d.see[t.them];
    if (t.same) return `You are both on the ${d[t.me].toLowerCase()} side`;
    return `You lean ${d[t.me].toLowerCase()}, they lean ${d[t.them].toLowerCase()}`;
  };
  return (
    <>
      <h2>Meeting {who} halfway</h2>
      {alone && (
        <p class="mute">
          Look through a lens yourself and these tips will compare the two of you.{' '}
          <a href={to.framework('big5')}>Start with the Big Five</a>
        </p>
      )}
      <div class="facts">
        {tips.map((t) => (
          <div key={t.dim}>
            <h3>{title(t)}</h3>
            <p>{t.text}</p>
          </div>
        ))}
      </div>
    </>
  );
}

/* Advice for feedback, disagreement and so on, once pace and focus are known */
function Moment({ style }) {
  const [id, setId] = useSession('situation', situations[0].id);
  return (
    <>
      <h2>In a specific moment</h2>
      {style ? (
        <>
          <Chips options={situations.map((x) => [x.id, x.name])} chosen={id} onChoose={setId} />
          <p class="lead">{byId(situations, id)[style]}</p>
          <p class="small mute">Based on pace and focus, which DISC would call {kinds.disc[style].name}.</p>
        </>
      ) : (
        <p>
          Choose a pace and a focus above to see advice for feedback, disagreement, requests and pressure.
        </p>
      )}
    </>
  );
}
