import { prompts } from '@inner-spec/core';
import SavedText from '../components/SavedText.jsx';
import { useStore } from '../lib/hooks.js';

export default function StoryPrompts() {
  const s = useStore();
  return (
    <div class="flow">
      {prompts.map((p) => (
        <SavedText key={p.id} s={s} k={`s-${p.id}`} label={p.q} help={p.help} />
      ))}
    </div>
  );
}
