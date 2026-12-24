/* Inner voices. voices: [name, what it says, what it may be guarding against]. */
export const voices = [
  ['The critic', 'You should have done better than that.', 'Being caught out by someone else first'],
  ['The pleaser', 'Say yes. It is not worth upsetting them.', 'Being left or disliked'],
  ['The pusher', 'You can rest when it is finished.', 'Being ordinary, or falling behind'],
  ['The worrier', 'What if it goes wrong?', 'Being taken by surprise'],
  ['The joker', 'Quick, say something funny.', 'A silence in which something sad could be felt'],
  ['The one who leaves', 'You do not need this. Go.', 'Being hurt after getting close'],
];

export const partFields = [
  ['name', 'What would you call it?', 'A name or a nickname, such as "the critic".'],
  ['says', 'What does it usually say?', 'In its own words.'],
  [
    'guards',
    'What might it be protecting you from?',
    'Guess kindly. Most of these voices began as an attempt to help.',
  ],
  ['wants', 'What would it need in order to relax a little?', 'Skip this if you do not know yet.'],
];
