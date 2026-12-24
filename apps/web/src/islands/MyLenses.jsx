import { guides } from '@inner-spec/core';
import { LensList, GuideList } from '../components/Lists.jsx';
import { useStoreAfterLoad } from '../lib/hooks.js';
import { nextGuides } from '../lib/person.js';
import { to } from '../lib/paths.js';

/* The lists of lenses and guides, with how far the person is */
export const Lenses = () => <LensList s={useStoreAfterLoad()} />;
export const Guides = () => <GuideList s={useStoreAfterLoad()} />;

export function GuidesToTry() {
  const s = useStoreAfterLoad();
  const some = nextGuides(s);
  return (
    <div class="flow">
      {some.length > 0 && <GuideList s={s} only={some} />}
      <a class="link" href={to.shelf('guides')}>
        All {guides.length} guides beyond personality
      </a>
    </div>
  );
}
