import { practices, suitedPractices } from '@inner-spec/core';
import Notes from '../components/Notes.jsx';
import SavedText from '../components/SavedText.jsx';
import { useStore } from '../lib/hooks.js';
import { newKey, personOf, recent } from '../lib/person.js';
import { byId } from '../lib/words.js';
import { toast } from '../lib/toast.js';

/* Why a practice suits the person, and a place to write afterwards */
export default function PracticeNotes({ id }) {
  const s = useStore();
  const practice = byId(practices, id);
  const { fit } = suitedPractices(personOf(s).profile).find((x) => x.p.id === id);
  const notes = recent(s, `n-${id}-`);
  const draft = `draft-${id}`;
  const keep = () => {
    const text = (s.get(draft) || '').trim();
    if (!text) return document.getElementById(draft).focus();
    s.set(newKey(`n-${id}-`), { t: Date.now(), p: id, text });
    s.set(draft, null);
    toast('Kept');
  };
  return (
    <div class="flow">
      {fit > 0.1 && (
        <div class="note">
          <h3>Why this one for you</h3>
          <p>{practice.why}</p>
        </div>
      )}
      <h2>Afterwards</h2>
      <SavedText s={s} k={draft} label={practice.reflect} />
      <button type="button" class="btn" onClick={keep}>
        Keep this note
      </button>
      {notes.length > 0 && <Notes s={s} notes={notes} />}
    </div>
  );
}
