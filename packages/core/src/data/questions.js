/* Questions for each lens. Saved answers are stored by position: add to the end, never reorder. */
export const likert = [
  'Not like me at all',
  'A little like me',
  'Somewhat like me',
  'Mostly like me',
  'Very much like me',
];

export const questions = {
  big5: [
    {
      t: 'E',
      f: 'energy',
      q: 'I leave a good gathering with more energy than I arrived with.',
    },
    {
      t: 'A',
      q: 'I notice when someone in the room is uncomfortable.',
    },
    {
      t: 'C',
      q: 'I finish what I start, even when it stops being fun.',
    },
    {
      t: 'N',
      q: 'Small worries can follow me around all day.',
    },
    {
      t: 'O',
      q: 'I get absorbed in ideas that have no practical use.',
    },
    {
      t: 'E',
      f: 'drive',
      q: 'When a group is stuck, I am the one who takes charge.',
    },
    {
      t: 'A',
      r: 1,
      q: "I find it hard to be patient with other people's problems.",
    },
    {
      t: 'C',
      r: 1,
      q: 'I tend to leave things until the last moment.',
    },
    {
      t: 'N',
      r: 1,
      q: 'I stay calm when plans fall apart.',
    },
    {
      t: 'O',
      r: 1,
      q: 'I would rather stick with what I know than try something unfamiliar.',
    },
    {
      t: 'E',
      r: 1,
      f: 'energy',
      q: 'I need time alone after being with people.',
    },
    {
      t: 'A',
      q: 'I assume people mean well until they show me otherwise.',
    },
    {
      t: 'C',
      q: 'I keep my things and my commitments in order.',
    },
    {
      t: 'N',
      q: 'My mood can shift quickly.',
    },
    {
      t: 'O',
      q: 'Art, music or nature can move me deeply.',
    },
    {
      t: 'E',
      r: 1,
      f: 'drive',
      q: 'I keep my opinion to myself unless someone asks.',
    },
    {
      t: 'A',
      r: 1,
      q: 'I would rather win the argument than keep the peace.',
    },
    {
      t: 'C',
      r: 1,
      q: 'I often lose track of details.',
    },
    {
      t: 'N',
      r: 1,
      q: 'I recover quickly after a setback.',
    },
    {
      t: 'O',
      q: 'I like questions that have no clear answer.',
    },
  ],
  types: [
    {
      x: 'E',
      hi: 'I work out what I think by talking',
      lo: 'I work out what I think, then talk',
      f: 1,
    },
    {
      x: 'N',
      hi: 'I look for what it could mean',
      lo: 'I look at what is actually there',
    },
    {
      x: 'F',
      hi: 'A good decision is one people can live with',
      lo: 'A good decision is one that holds up to logic',
      f: 1,
    },
    {
      x: 'J',
      hi: 'I relax once it is decided',
      lo: 'I relax while it is still open',
    },
    {
      x: 'E',
      hi: 'After a long week I want to see people',
      lo: 'After a long week I want to be left alone',
    },
    {
      x: 'N',
      hi: 'To explain something, I start with the principle',
      lo: 'To explain something, I start with an example',
      f: 1,
    },
    {
      x: 'F',
      hi: 'I would soften the truth to be kind',
      lo: 'I would be frank, because it is kinder in the end',
    },
    {
      x: 'J',
      hi: 'I like to settle on a view and move on',
      lo: 'I like to keep questioning my view',
      f: 1,
    },
    {
      x: 'E',
      hi: 'I know a lot of people',
      lo: 'I know a few people very well',
      f: 1,
    },
    {
      x: 'N',
      hi: 'I am drawn to theories and how things connect',
      lo: 'I am drawn to facts and how things are used',
    },
    {
      x: 'F',
      hi: 'In an argument I notice the feelings first',
      lo: 'In an argument I notice the flaws in reasoning first',
      f: 1,
    },
    {
      x: 'J',
      hi: 'New information after a decision is mostly a nuisance',
      lo: 'New information after a decision is a good reason to rethink',
    },
    {
      x: 'E',
      hi: 'In a new group I start conversations',
      lo: 'In a new group I wait and watch',
    },
    {
      x: 'N',
      hi: 'I can enjoy an idea that has no use at all',
      lo: 'An idea interests me once I can see its use',
      f: 1,
    },
    {
      x: 'F',
      hi: 'I would rather be seen as warm',
      lo: 'I would rather be seen as competent',
    },
    {
      x: 'J',
      hi: 'A free day needs a loose plan',
      lo: 'A free day should stay free',
      f: 1,
    },
    {
      x: 'E',
      hi: 'Interruptions are often welcome',
      lo: 'Interruptions cost me a lot',
      f: 1,
    },
    {
      x: 'N',
      hi: 'Afterwards I remember what it meant',
      lo: 'Afterwards I remember what happened',
    },
    {
      x: 'F',
      hi: 'Rules should bend for the person',
      lo: 'Rules should be the same for everyone',
      f: 1,
    },
    {
      x: 'J',
      hi: 'I like to finish one thing before the next',
      lo: 'I like several things on the go',
    },
    {
      x: 'E',
      hi: 'Silence in a group makes me want to fill it',
      lo: 'Silence in a group is comfortable',
    },
    {
      x: 'N',
      hi: 'Lost in thought, I miss what is around me',
      lo: 'I quickly notice when something around me changes',
      f: 1,
    },
    {
      x: 'F',
      hi: 'When a friend has a problem, I ask how they feel',
      lo: 'When a friend has a problem, I look for what would fix it',
    },
    {
      x: 'J',
      hi: 'I work best with a routine',
      lo: 'I work best when my interest catches',
      f: 1,
    },
  ],
  ennea: [
    {
      t: 1,
      q: 'I notice what is wrong or out of place before I notice what is right.',
    },
    {
      t: 2,
      q: 'I often know what others need before I know what I need.',
    },
    {
      t: 3,
      q: 'I feel most worthwhile when I am achieving something.',
    },
    {
      t: 4,
      q: 'I often feel that something essential is missing, and that others have it.',
    },
    {
      t: 5,
      q: 'I step back to observe before I am willing to take part.',
    },
    {
      t: 6,
      q: 'I run through what could go wrong so I am not caught out.',
    },
    {
      t: 7,
      q: 'I keep several exciting plans open so I never feel trapped.',
    },
    {
      t: 8,
      q: 'I would rather be respected than liked.',
    },
    {
      t: 9,
      q: 'I go along with others and only later realise what I wanted.',
    },
    {
      t: 1,
      q: 'There is a critic in my head that rarely takes a day off.',
    },
    {
      t: 2,
      q: 'It hurts when my care for people goes unnoticed.',
    },
    {
      t: 3,
      q: 'I adjust how I present myself to succeed with whoever I am with.',
    },
    {
      t: 4,
      q: 'I would rather feel something painful and real than something pleasant and shallow.',
    },
    {
      t: 5,
      q: "People's demands can feel like they are draining a limited supply.",
    },
    {
      t: 6,
      q: 'I look for people and systems I can trust, and then I test them.',
    },
    {
      t: 7,
      q: 'When a feeling gets heavy, my mind jumps to something better.',
    },
    {
      t: 8,
      q: 'I do not let people see me when I am vulnerable.',
    },
    {
      t: 9,
      q: 'I will put up with a lot to avoid a conflict.',
    },
    {
      t: 1,
      q: 'I hold back anger because I feel I should not have it.',
    },
    {
      t: 2,
      q: 'I find it easier to give help than to ask for it.',
    },
    {
      t: 3,
      q: 'Slowing down makes me uneasy, because I might fall behind.',
    },
    {
      t: 4,
      q: 'Being ordinary is one of my quiet fears.',
    },
    {
      t: 5,
      q: 'I want to understand something fully before I act on it.',
    },
    {
      t: 6,
      q: 'I find it hard to settle on a decision without checking it with someone I trust.',
    },
    {
      t: 7,
      q: 'I worry about missing out on what life has to offer.',
    },
    {
      t: 8,
      q: 'I step in quickly when someone is being treated unfairly.',
    },
    {
      t: 9,
      q: 'I can see every side of an issue, which makes it hard to take one.',
    },
  ],
  disc: [
    ['Direct', 'Lively', 'Patient', 'Precise'],
    ['Decisive', 'Persuasive', 'Loyal', 'Careful'],
    ['Competitive', 'Playful', 'Gentle', 'Analytical'],
    ['Bold', 'Outgoing', 'Dependable', 'Thorough'],
    ['Strong-willed', 'Optimistic', 'Easy-going', 'Reserved'],
    ['Results first', 'People first', 'Harmony first', 'Accuracy first'],
    ['Impatient', 'Scattered', 'Hesitant', 'Critical'],
    ['Takes charge', 'Cheers people on', 'Steps in to help', 'Checks the facts'],
    ['Daring', 'Expressive', 'Consistent', 'Systematic'],
    ['Blunt', 'Talkative', 'Accommodating', 'Private'],
    ['Wants to win', 'Wants to connect', 'Wants calm', 'Wants it right'],
    ['Pushes the pace', 'Lifts the mood', 'Keeps the peace', 'Holds the standard'],
  ],
};
