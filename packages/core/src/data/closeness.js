/* Attachment. pairs: hi means more worry, or more distance. patterns: keyed by worry then distance, 1 = higher. */
export const who = [
  ['partner', 'A partner'],
  ['friend', 'A close friend'],
  ['family', 'Someone in my family'],
];

export const pairs = [
  {
    x: 'worry',
    hi: 'A slow reply makes me wonder what I did',
    lo: 'A slow reply probably means they are busy',
  },
  {
    x: 'away',
    hi: 'When something hurts, I keep it to myself',
    lo: 'When something hurts, I tell them',
  },
  {
    x: 'worry',
    hi: 'I often check whether we are all right',
    lo: 'I mostly assume that we are all right',
  },
  {
    x: 'away',
    hi: 'Needing them makes me uneasy',
    lo: 'Needing them feels natural',
  },
  {
    x: 'worry',
    hi: 'After an argument I fear for us',
    lo: 'After an argument I trust we will mend it',
  },
  {
    x: 'away',
    hi: 'When we get very close, I start to pull back',
    lo: 'When we get very close, I settle',
  },
];

export const patterns = {
  10: {
    name: 'Reaching for reassurance',
    text: 'This person matters a great deal, and part of you keeps watch for signs that they are leaving. When you are unsure, you move closer.',
    good: 'You notice small changes in people, and you do not let a distance grow unspoken.',
    care: 'The checking can bring about the distance you fear. Try naming the worry once, plainly, in place of testing for it.',
    say: 'I am feeling unsure about us today. Could you tell me where we stand?',
  },
  11: {
    name: 'Wanting both',
    text: 'You want to be close and you do not quite trust it. You may reach out and then pull back, which can confuse you as much as them.',
    good: 'You understand mixed feelings from the inside, and seldom judge others for theirs.',
    care: 'Slow things down. Choose one safe person and one small thing to share, and see what they do with it. If this is an old and painful pattern, a counsellor can help.',
    say: 'I want to talk about this, and it is hard for me. Can we go slowly?',
  },
  '00': {
    name: 'Mostly at ease',
    text: 'You can lean on this person and let them lean on you. Trouble between you feels like trouble, not like the end.',
    good: 'You are free to be honest, because the relationship does not feel at stake each time.',
    care: 'You may not notice when the other person is less at ease than you are. A quick "we are fine" can be worth more to them than you would guess.',
    say: 'We are fine. I am only tired.',
  },
  '01': {
    name: 'Keeping some distance',
    text: 'You care, and closeness also costs you something. When you are hurt or crowded, you move away and deal with it alone.',
    good: 'You are steady and self-reliant, and you give people plenty of room.',
    care: 'From the outside, handling it alone can look like not caring. Say that you are going and when you will be back.',
    say: 'I need an hour to myself. It is not about you, and I will come back to this tonight.',
  },
};
