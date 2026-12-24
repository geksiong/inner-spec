import { centreText, centres, kinds } from '@inner-spec/core';
import { Choose } from '../components/Choices.jsx';
import Item from '../components/Item.jsx';
import { useSession, useStoreAfterLoad } from '../lib/hooks.js';
import { personOf } from '../lib/person.js';
import { to } from '../lib/paths.js';

const inCentre = (name) => Object.keys(centres).filter((k) => centres[k] === name);

const groups = {
  types: [
    ['Patterns and logic', 'Drawn to ideas, and decide by what makes sense.', 'NT'],
    ['Patterns and people', 'Drawn to ideas, and decide by what matters to people.', 'NF'],
    ['Facts and logic', 'Trust what is concrete, and decide by what makes sense.', 'ST'],
    ['Facts and people', 'Trust what is concrete, and decide by what matters to people.', 'SF'],
  ].map(([title, text, middle]) => ({
    title,
    text,
    codes: Object.keys(kinds.types).filter((c) => c.slice(1, 3) === middle),
  })),
  ennea: [
    // Eight, nine and one belong together, so the body group starts at eight
    { title: 'Body types', text: centreText.body, codes: ['8', '9', '1'] },
    { title: 'Heart types', text: centreText.heart, codes: inCentre('heart') },
    { title: 'Head types', text: centreText.head, codes: inCentre('head') },
  ],
  disc: [
    { title: 'Fast-paced', text: 'Quick to speak, decide and act.', codes: ['D', 'I'] },
    { title: 'Measured', text: 'Prefer to listen, think and prepare first.', codes: ['S', 'C'] },
  ],
};

const letters = [
  [
    ['E', 'Energised by company'],
    ['I', 'Energised by quiet'],
  ],
  [
    ['S', 'Notices facts'],
    ['N', 'Notices patterns'],
  ],
  [
    ['T', 'Decides by logic'],
    ['F', 'Decides by people'],
  ],
  [
    ['J', 'Likes it settled'],
    ['P', 'Likes it open'],
  ],
];
const anyLetter = [null, null, null, null];

/* Every type or style of one framework, in groups, with the person's own marked */
export default function KindBrowser({ lens }) {
  const mine = personOf(useStoreAfterLoad()).results[lens]?.code;
  const [wanted, setWanted] = useSession('type-letters', anyLetter);
  const fits = (code) => lens !== 'types' || wanted.every((x, i) => !x || x === code[i]);
  return (
    <div class="flow">
      {lens === 'types' && (
        <Finder wanted={wanted} count={Object.keys(kinds.types).filter(fits).length} onChange={setWanted} />
      )}
      {groups[lens]
        .map((g) => ({ ...g, codes: g.codes.filter(fits) }))
        .filter((g) => g.codes.length)
        .map((g) => (
          <>
            <h2>{g.title}</h2>
            <p>{g.text}</p>
            <ul class="list">
              {g.codes.map((code) => (
                <Kind key={code} lens={lens} code={code} mine={mine === code} />
              ))}
            </ul>
          </>
        ))}
    </div>
  );
}

function Kind({ lens, code, mine }) {
  const { name, gist, want, fear } = kinds[lens][code];
  return (
    <Item
      href={to.kind(lens, code)}
      colour={lens}
      icon={code}
      wide={lens === 'types'}
      title={mine ? `${name} (yours)` : name}
      note={gist}
    >
      {want && (
        <small>
          <strong>Longs for:</strong> {want.toLowerCase()}
          <br />
          <strong>Fears:</strong> {fear.toLowerCase()}
        </small>
      )}
    </Item>
  );
}

function Finder({ wanted, count, onChange }) {
  const any = wanted.some(Boolean);
  return (
    <div class="note types">
      <h3>Not sure where to look?</h3>
      <p>Tap whichever side sounds more like the person you have in mind. Skip any you are unsure about.</p>
      {letters.map((pair, i) => (
        <Choose
          key={i}
          options={pair.map(([c, text]) => [c, `${text} (${c})`])}
          chosen={wanted[i]}
          onChoose={(c) => onChange(wanted.map((x, j) => (j !== i ? x : x === c ? null : c)))}
        />
      ))}
      <p role="status">{any && `${count} of 16 types match.`}</p>
      {any && (
        <button type="button" class="link" onClick={() => onChange(anyLetter)}>
          Show all sixteen
        </button>
      )}
    </div>
  );
}
