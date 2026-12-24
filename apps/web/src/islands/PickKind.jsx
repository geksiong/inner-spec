import { useStoreAfterLoad } from '../lib/hooks.js';
import { personOf } from '../lib/person.js';
import { leaveFor } from '../lib/toast.js';
import { to } from '../lib/paths.js';

/* "This fits me", or a badge when it is already theirs */
export default function PickKind({ lens, code }) {
  const s = useStoreAfterLoad();
  const pick = () => {
    s.set(`pick-${lens}`, code);
    leaveFor(to.result(lens), 'Set as yours');
  };
  return (
    <div class="row">
      {personOf(s).results[lens]?.code === code ? (
        <span class="btn alt">This is yours</span>
      ) : (
        <button type="button" class="btn" onClick={pick}>
          This fits me
        </button>
      )}
      <a class="btn alt" href={to.kinds(lens)}>
        See the others
      </a>
    </div>
  );
}
