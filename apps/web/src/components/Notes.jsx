import { practices } from '@inner-spec/core';
import { byId, date } from '../lib/words.js';
import { toast } from '../lib/toast.js';

/* Notes kept after a practice. notes: [{ k, v }] */
export default function Notes({ s, notes }) {
  const remove = (k) => {
    s.set(k, null);
    toast('Deleted');
  };
  return (
    <ul class="list">
      {notes.map(({ k, v }) => (
        <li key={k} class="item">
          <span class="words">
            <span class="small mute">
              {date(v.t)}, {byId(practices, v.p)?.name}
            </span>
            <br />
            <span class="typed">{v.text}</span>
          </span>
          <button type="button" class="link" onClick={() => remove(k)}>
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}
