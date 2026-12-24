import {
  connect,
  crowds,
  dims,
  guides,
  level,
  practiceForDay,
  pulls,
  split,
  suitedPractices,
  traditions,
  values,
} from '@inner-spec/core';
import JoyReading from '../components/JoyReading.jsx';
import { GuideList, PracticeList } from '../components/Lists.jsx';
import { useStore } from '../lib/hooks.js';
import { guideState, joysOf, personOf } from '../lib/person.js';
import { byId, capital, listOf, resultName, small, today, valueById, valueNames } from '../lib/words.js';
import { to } from '../lib/paths.js';

const history = ['close', 'parts', 'story'];

/* Putting it together: six questions, answered from everything the person has done */
export default function Together() {
  const s = useStore();
  const me = personOf(s);
  const joys = joysOf(s, me);
  const [best] = suitedPractices(me.profile);
  const practice = me.done.length && best.fit > 0.1 ? best.p : practiceForDay(me.profile, today()).p;
  const parts = { s, me, joys, practice, links: me.values && connect(me.profile, me.values.top) };
  const begun = [
    me.done.length,
    me.values,
    guideState(s, 'needs'),
    history.some((id) => guideState(s, id)),
    s.list('n-').length,
    joys.count,
  ].filter(Boolean).length;
  return (
    <>
      <section class="field types">
        <div class="pad">
          <h1>Putting it together</h1>
          <p class="lead">
            Six questions, one person. No single framework answers all of them. This page reads your answers
            side by side and shows where they meet.
          </p>
          <p>
            {begun
              ? `You have begun ${begun} of 6.`
              : 'Start anywhere. The first two make the biggest difference.'}
          </p>
        </div>
      </section>
      <section class="pad">
        <div class="path">
          <Act {...parts} />
          <StandFor {...parts} />
          <Need {...parts} />
          <GetHere {...parts} />
          <HoldLightly {...parts} />
          <WorthLiving {...parts} />
        </div>
        {(me.done.length > 0 || me.values) && <TwoThings {...parts} />}
        <div class="note">
          <h3>Read it as a draft</h3>
          <p>
            These links between frameworks are our own, and no study has tested them. You know things about
            yourself that none of this can see. Where the page is wrong, that is worth a thought too.
          </p>
        </div>
      </section>
    </>
  );
}

const Question = ({ n, colour, title, children }) => (
  <section>
    <div class={`who ${colour}`}>
      <span class="orb">{n}</span>
      <h2>{title}</h2>
    </div>
    {children}
  </section>
);

const Invite = ({ text, href, button }) => (
  <>
    <p>{text}</p>
    <a class="btn alt" href={href}>
      {button}
    </a>
  </>
);

function Act({ me: { done, results, combined } }) {
  const clearest = dims
    .filter((d) => combined[d.id])
    .sort((a, b) => Math.abs(combined[b.id].v) - Math.abs(combined[a.id].v))
    .slice(0, 2);
  const disagree = dims.filter((d) => combined[d.id]?.split).slice(0, 2);
  return (
    <Question n={1} colour="big5" title="How do I tend to act?">
      {done.length ? (
        <>
          <p>{clearest.map((d) => d.is[level(combined[d.id].v)]).join(' ')}</p>
          <p class="small mute">
            From {listOf(done.map((l) => (l.id === 'big5' ? 'the Big Five' : resultName(results[l.id]))))}.
          </p>
          {disagree.length > 0 && <h3>A contradiction worth keeping</h3>}
          {disagree.map((d) => (
            <p key={d.id}>
              Your lenses disagree about {d.name.toLowerCase()}. {split[d.id]}
            </p>
          ))}
          {disagree.length > 0 && (
            <div>
              <a class="link" href={to.topic('disagree')}>
                When your results disagree
              </a>
            </div>
          )}
          <a class="link" href={to.me}>
            See the detail in My spec
          </a>
        </>
      ) : (
        <Invite
          text="The personality frameworks answer this one. Any of the four will do to begin."
          href={to.questions('big5')}
          button="Begin with the Big Five, 3 min"
        />
      )}
    </Question>
  );
}

function StandFor({ me: { done, results, values: mine }, links }) {
  if (!mine)
    return (
      <Question n={2} colour="values" title="What do I want to stand for?">
        <Invite
          text="Two people of the same type can want very different lives."
          href={to.guide('values')}
          button="Find your top three, 3 min"
        />
      </Question>
    );
  const [tension] = pulls(mine.top);
  const code = results.types?.code || (results.ennea && `type ${results.ennea.code}`);
  const across = values[(values.findIndex((v) => v.id === mine.top[0]) + 5) % values.length];
  return (
    <Question n={2} colour="values" title="What do I want to stand for?">
      <p>{capital(valueNames(mine.top))}.</p>
      <Meetings title="Where it rubs against your nature" list={links.pulls} />
      <Meetings title="Where it comes naturally" list={links.helps} />
      {tension && (
        <>
          <h3>Where two of them pull apart</h3>
          <p>{tension.text}</p>
        </>
      )}
      {code && (
        <>
          <h3>Not every {code} is you</h3>
          <p>
            Another {code} might put {across.name.toLowerCase()} first. They would think much as you do and
            want something else: {small(across.gist)}
          </p>
        </>
      )}
      {!done.length && (
        <p class="mute">
          Look through a personality lens and this will show how your values and your nature get along.
        </p>
      )}
      <a class="link" href={to.guide('values')}>
        Your values
      </a>
    </Question>
  );
}

const Meetings = ({ title, list }) =>
  list.length > 0 && (
    <>
      <h3>{title}</h3>
      {list.map((x) => (
        <p key={x.v + x.d}>
          <b>{valueById(x.v).name}.</b> {x.text}
        </p>
      ))}
    </>
  );

/* The need most likely to be felt first, given a top value */
const early = {
  freedom: 'Since you put freedom first or near it, a lack of choice may hit you early.',
  care: 'Since care is among your three, a lack of belonging may hit you early.',
  achievement: 'Since achievement is among your three, a lack of skill may hit you early.',
};

function Need({ s, me }) {
  const hint = Object.keys(early).find((id) => me.values?.top.includes(id));
  return (
    <Question n={3} colour="needs" title="What do I need to do well?">
      <p>
        Choice, skill and belonging. When you feel flat, look here before you blame your personality.{' '}
        {early[hint]}
      </p>
      <a class="btn alt" href={to.guide('needs')}>
        {guideState(s, 'needs') ? 'Check again' : 'Check what is running low, 2 min'}
      </a>
    </Question>
  );
}

const GetHere = ({ s }) => (
  <Question n={4} colour="story" title="How did I get here, and with whom?">
    <p>
      A type can describe a habit. It cannot tell you where the habit came from. These three can help, and
      what you write in them stays there and is not used on this page.
    </p>
    <GuideList s={s} only={history.map((id) => byId(guides, id))} />
  </Question>
);

function HoldLightly({ me: { results }, links, practice }) {
  const tradition = byId(traditions, practice.way);
  const stress = results.ennea && crowds[results.ennea.code][1];
  const first = links?.stress?.hits || [];
  const many = first.length > 1;
  return (
    <Question n={5} colour={tradition.id} title="How do I hold this lightly?">
      {stress ? (
        <p>
          {stress}
          {first.length > 0 &&
            ` ${many ? 'The values that may suffer first are' : 'The value that may suffer first is'} ${valueNames(first)}. When you notice ${many ? 'them' : 'it'} slipping, take it as an early sign of strain and not as a change of heart.`}
        </p>
      ) : (
        <p>
          Everything above is a description, and you are the one reading it. Each tradition has a way of
          loosening the grip of a label.
        </p>
      )}
      <p>
        {tradition.name} asks: {tradition.asks}
      </p>
      <PracticeList only={[practice]} />
    </Question>
  );
}

const WorthLiving = ({ s, me, joys }) => (
  <Question n={6} colour="joys" title="What makes an ordinary day worth living?">
    {joys.enough ? (
      <>
        <JoyReading s={s} person={me} />
        <a class="link" href={to.guide('joys')}>
          Your small joys
        </a>
      </>
    ) : (
      <Invite
        text={
          joys.count
            ? `You have kept ${joys.count}. Mark what at least three of them touch, and this will show which of your values are alive in your week.`
            : 'This is where the rest gets tested. If something matters to you, does it show up on a Wednesday?'
        }
        href={to.guide('joys')}
        button={joys.count ? 'Carry on' : 'Collect a few small joys, 5 min'}
      />
    )}
  </Question>
);

function TwoThings({ s, me, joys, practice }) {
  return (
    <>
      <h2>If you do only two things</h2>
      <ol class="steps">
        <ValueStep room={s.get('v-room') || {}} top={me.values?.top} joys={joys} />
        <li>
          <a href={to.practice(practice.id)}>
            {practice.name}, {practice.mins} min.
          </a>{' '}
          <span class="mute">{me.done.length ? practice.why : practice.idea}</span>
        </li>
      </ol>
    </>
  );
}

/* A step for the value that has had the least room, or else for the first one */
function ValueStep({ room, top, joys }) {
  if (!top)
    return (
      <li>
        <a href={to.guide('values')}>Find your top three values.</a> It is the biggest gap in the picture so
        far.
      </li>
    );
  const [paper] = joys.paper;
  const starved = paper || top.find((id) => room[id] === 0);
  const value = valueById(starved || top[0]);
  const reason = paper
    ? 'which matters to you and has not turned up among your joys'
    : starved
      ? 'which matters to you and has had little room'
      : 'your first value';
  return (
    <li>
      {value.step}{' '}
      <span class="mute">
        For {value.name.toLowerCase()}, {reason}.
      </span>
    </li>
  );
}
