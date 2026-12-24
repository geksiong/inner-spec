import { practiceForDay } from '@inner-spec/core';
import { emptyStore } from '../lib/store.js';
import { useStoreAfterLoad } from '../lib/hooks.js';
import { personOf, progress } from '../lib/person.js';
import { today } from '../lib/words.js';
import { to } from '../lib/paths.js';

const Band = ({ colour, title, text, href, button }) => (
  <section class={`field band ${colour}`}>
    <div class="pad">
      <h2>{title}</h2>
      <p>{text}</p>
      <a class="btn" href={href}>
        {button}
      </a>
    </div>
  </section>
);

/* Home: the next thing to look at, and today's practice */
export default function HomeBands({ builtOn }) {
  const s = useStoreAfterLoad();
  const me = personOf(s);
  // The page is built once, so its HTML holds the practice of that day until the browser takes over
  const { p, fit } = practiceForDay(me.profile, s === emptyStore ? builtOn : today());
  return (
    <>
      <NextStep s={s} me={me} />
      <Band
        colour={p.way}
        title={`Today: ${p.name.toLowerCase()}`}
        text={fit > 0.1 ? p.why : p.idea}
        href={to.practice(p.id)}
        button={`Try it, ${p.mins} min`}
      />
    </>
  );
}

function NextStep({ s, me }) {
  const { next, done } = me;
  if (next)
    return (
      <Band
        colour={next.id}
        title={done.length ? 'Add another view of yourself' : 'Start with your own view'}
        text={
          done.length
            ? `You have looked through ${done.length} of 4 lenses. Next: ${next.name}. ${next.gist}`
            : `${next.gist} It takes about ${next.mins} minutes.`
        }
        href={to.questions(next.id)}
        button={`${progress(s, next.id).n ? 'Continue' : 'Begin'} ${next.name}`}
      />
    );
  if (!me.values)
    return (
      <Band
        colour="values"
        title="Now, what matters to you?"
        text="You have seen how you tend to act. This one is about what you want. It takes about 3 minutes."
        href={to.guide('values')}
        button="Look at your values"
      />
    );
  return (
    <Band
      colour="types"
      title="Putting it together"
      text="You know how you act and what you want. See where the two meet, and where they rub."
      href={to.together}
      button="Read your whole picture"
    />
  );
}
