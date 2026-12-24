import { lenses } from '@inner-spec/core';
import { useStoreAfterLoad } from '../lib/hooks.js';
import { personOf, progress } from '../lib/person.js';
import { byId } from '../lib/words.js';
import { to } from '../lib/paths.js';

/* The buttons at the top of a framework page */
export default function LensActions({ lens }) {
  const s = useStoreAfterLoad();
  const result = personOf(s).results[lens];
  return (
    <div class="row">
      {result ? (
        <a class="btn" href={to.result(lens)}>
          See your result
        </a>
      ) : (
        <a class="btn" href={to.questions(lens)}>
          {progress(s, lens).n ? 'Continue' : `Begin, ${byId(lenses, lens).mins} min`}
        </a>
      )}
      {lens !== 'big5' && (
        <a class="btn alt" href={to.kinds(lens)}>
          {result ? 'Browse all' : 'I know mine already'}
        </a>
      )}
    </div>
  );
}
