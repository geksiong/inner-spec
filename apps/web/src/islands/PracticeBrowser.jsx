import { suitedPractices, traditions } from '@inner-spec/core';
import { Chips } from '../components/Choices.jsx';
import { PracticeList } from '../components/Lists.jsx';
import { useSession, useStoreAfterLoad } from '../lib/hooks.js';
import { personOf } from '../lib/person.js';

const ways = [['all', 'All'], ...traditions.map((t) => [t.id, t.name])];

/* All practices, best fit first */
export default function PracticeBrowser() {
  const s = useStoreAfterLoad();
  const [way, setWay] = useSession('practice-way', 'all');
  const list = suitedPractices(personOf(s).profile).filter((x) => way === 'all' || x.p.way === way);
  return (
    <div class="flow">
      <p>
        {list.some((x) => x.fit)
          ? 'Ordered for you: the ones that balance your leanings come first.'
          : 'Small experiments for loosening the grip of any label.'}
      </p>
      <Chips options={ways} chosen={way} onChoose={setWay} />
      <PracticeList only={list.map((x) => x.p)} />
    </div>
  );
}
