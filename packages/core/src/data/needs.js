/* The three needs of self-determination theory, and reasons for doing things. */
export const settings = [
  ['work', 'My work'],
  ['home', 'Home life'],
  ['own', 'Something I do for myself'],
];

export const needs = [
  {
    id: 'choice',
    name: 'Choice',
    formal: 'autonomy',
    q: 'How much of it feels like your own choice?',
    low: 'You may be dragging your feet, or quietly doing the minimum. That is often a lack of say, not a lack of character.',
    ask: 'Ask for a say in one thing: the order, the method or the hours. If the task cannot move, ask for the reason behind it.',
    step: 'Find one part of it that you can do your own way, starting tomorrow.',
  },
  {
    id: 'skill',
    name: 'Skill',
    formal: 'competence',
    q: 'How often do you feel capable, and stretched just enough?',
    low: 'You may be bored because it is too easy, or tense because it is too hard. From the inside, both can look like not caring.',
    ask: 'Ask for feedback that is specific and soon. Or ask for something a little harder, or for the task to be cut into smaller pieces.',
    step: 'Choose one thing to get slightly better at, and find a way to see that you did.',
  },
  {
    id: 'belong',
    name: 'Belonging',
    formal: 'relatedness',
    q: 'How much do you feel that people there know you and care about you?',
    low: 'You may feel invisible even in company. This has little to do with being introverted. Quiet people need to be known too, often by fewer people.',
    ask: 'Ask one person how they are really doing, and answer honestly when they ask you back.',
    step: 'Tell someone about a small thing they did that helped you.',
  },
];

export const whys = [
  ['must', 'I would be in trouble if I did not'],
  ['ought', 'I would feel guilty if I did not'],
  ['matters', 'It matters to me'],
  ['joy', 'I enjoy the thing itself'],
];

export const whyText = {
  must: 'Pressure from outside works while somebody is watching. It is tiring, and it rarely lasts. Is there any reason of your own that you could put next to it?',
  ought:
    'This is pressure too, moved inside. It can look like discipline and feel like never being allowed to stop. Ask whose voice the "should" is in.',
  matters:
    'You have made the reason your own. This kind of motivation tends to hold up on the dull days, even when the thing itself is not much fun.',
  joy: 'This is the kind that children have when they play. Protect it. Adding rewards and targets to something you already love can take some of the love away.',
};

export const joyNeeds = [
  ['choice', 'I chose it'],
  ['skill', 'I was good at it'],
  ['belong', 'I was with people'],
];
