import { useLayoutEffect, useRef, useState } from 'preact/hooks';
import { allQuestions, answered, isDone, lenses, likert } from '@inner-spec/core';
import { useStore } from '../lib/hooks.js';
import { answersKey } from '../lib/person.js';
import { to } from '../lib/paths.js';

const home = (lens) => (lens === 'values' ? to.guide('values') : to.framework(lens));
const kindOf = (lens) => (lens === 'values' ? 'rank' : lenses.find((l) => l.id === lens).kind);
const layouts = { likert: Likert, pair: Pair, rank: Rank };
const titles = {
  likert: (q) => q.q,
  pair: () => 'Which is closer to you?',
  rank: (q, lens) =>
    lens === 'values'
      ? 'Which matters most to you, and which matters least?'
      : 'Pick the one most like you, and the one least like you',
};

/* One question at a time. Every answer is saved at once, so leaving is always safe. */
export default function Quiz({ lens }) {
  const s = useStore();
  const questions = allQuestions[lens];
  const key = answersKey(lens);
  const answers = s.get(key) || [];
  const firstOpen = (a, after = -1) => questions.findIndex((_, i) => i > after && !answered(lens, a, i));
  const [step, setStep] = useState(() => Math.max(0, firstOpen(answers)));
  const heading = useRef();
  const shownAt = useRef(0);
  const waiting = useRef(false);

  useLayoutEffect(() => {
    if (shownAt.current) {
      scrollTo(0, 0);
      heading.current.focus({ preventScroll: true });
    }
    shownAt.current = Date.now();
  }, [step]);

  /* A slow double click must not answer the next question */
  const early = () => waiting.current || Date.now() - shownAt.current < 350;

  function answer(value) {
    if (early()) return;
    const a = Array.from({ length: Math.max(answers.length, step + 1) }, (_, i) => answers[i] ?? null);
    a[step] = value;
    s.set(key, a);
    if (!answered(lens, a, step)) return;
    waiting.current = true;
    setTimeout(() => {
      waiting.current = false;
      if (isDone(lens, a)) return location.replace(to.result(lens));
      const next = firstOpen(a, step);
      setStep(next < 0 ? firstOpen(a) : next);
    }, 170);
  }

  const question = questions[step];
  const Layout = layouts[kindOf(lens)];
  return (
    <section class={`field quiz ${lens}`}>
      <div class="head">
        {step ? (
          <button type="button" class="link" onClick={() => setStep(step - 1)}>
            Back
          </button>
        ) : (
          <a class="link" href={home(lens)}>
            Leave
          </a>
        )}
        <span>
          {step + 1} of {questions.length}
        </span>
        {step ? (
          <a class="link" href={home(lens)}>
            Save and leave
          </a>
        ) : (
          <span />
        )}
      </div>
      <div class="bar">
        <i style={{ width: `${(step / questions.length) * 100}%` }} />
      </div>
      <h1 ref={heading} tabIndex={-1}>
        {titles[kindOf(lens)](question, lens)}
      </h1>
      {!s.works() && (
        <p>
          This browser is not letting the site save, so your answers will be lost when you leave this page.
        </p>
      )}
      <div class="opts" key={step}>
        <Layout question={question} step={step} value={answers[step]} onAnswer={answer} />
      </div>
    </section>
  );
}

const Option = ({ value, chosen, onAnswer, big, children }) => (
  <button
    type="button"
    class={big ? 'end' : ''}
    aria-pressed={chosen === value}
    onClick={() => onAnswer(value)}
  >
    {children}
  </button>
);

/* Strongest agreement on top */
function Likert({ value, onAnswer }) {
  return likert
    .map((label, v) => (
      <Option key={v} value={v} chosen={value} onAnswer={onAnswer}>
        {label}
      </Option>
    ))
    .reverse();
}

function Pair({ question, value, onAnswer }) {
  const side = question.f ? 1 : -1;
  const [first, second] = question.f ? [question.hi, question.lo] : [question.lo, question.hi];
  const option = (v, label, big) => (
    <Option value={v} chosen={value} onAnswer={onAnswer} big={big}>
      {label}
    </Option>
  );
  return (
    <>
      {option(2 * side, first, true)}
      {option(side, 'More like the first')}
      {option(0, 'Right in between')}
      {option(-side, 'More like the second')}
      {option(-2 * side, second, true)}
    </>
  );
}

/* Most and least out of four. The order shifts with each question, so that no style is always on top. */
function Rank({ question, step, value, onAnswer }) {
  const chosen = value || [null, null];
  const choose = (which, i) => {
    const next = [...chosen];
    next[which] = chosen[which] === i ? null : i;
    if (next[1 - which] === i) next[1 - which] = null;
    onAnswer(next);
  };
  return (
    <div class="rank">
      {question
        .map((_, i) => (i + step) % 4)
        .map((i) => (
          <>
            <span id={`word-${i}`}>{question[i]}</span>
            {['Most', 'Least'].map((label, which) => (
              <button
                type="button"
                aria-describedby={`word-${i}`}
                aria-pressed={chosen[which] === i}
                onClick={() => choose(which, i)}
              >
                {label}
              </button>
            ))}
          </>
        ))}
    </div>
  );
}
