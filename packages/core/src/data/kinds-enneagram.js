/* The nine Enneagram types in brief, the lines between them, and first-person stress lines for My spec. */
export const enneagram = {
  1: {
    name: 'The improver',
    gist: 'You want to be good and do things right, and you live with a strong inner critic.',
    gifts: 'Integrity, care for quality, fairness.',
    watch: 'Resentment that builds when others seem not to try.',
    others: 'Say "I would like" in place of "you should". Notice what is already good, out loud.',
    want: 'To be good and have integrity',
    fear: 'Being wrong, bad or corrupt',
    ask: 'What if this is already good enough?',
  },
  2: {
    name: 'The helper',
    gist: 'You move toward people, sense what they need and offer it.',
    gifts: 'Generosity, warmth, emotional attunement.',
    watch: 'Giving with an unspoken bill attached.',
    others: 'Ask for something directly this week. Check whether your help is wanted before you give it.',
    want: 'To be loved and needed',
    fear: 'Being unwanted',
    ask: 'What do I need right now?',
  },
  3: {
    name: 'The achiever',
    gist: 'You set goals, reach them and become what success seems to require.',
    gifts: 'Drive, adaptability, getting things over the line.',
    watch: 'Losing track of what you feel behind what you do.',
    others: 'Tell someone about a thing that did not work. People connect with you, not with your results.',
    want: 'To feel valuable',
    fear: 'Being worthless without success',
    ask: 'Who am I when I am not achieving?',
  },
  4: {
    name: 'The individualist',
    gist: 'You search for what is authentic and are not afraid of deep feeling.',
    gifts: 'Depth, creativity, honesty about pain.',
    watch: 'Longing for what is missing and overlooking what is here.',
    others: 'Balance a heavy feeling with one concrete action. Let people care for you in ordinary ways.',
    want: 'To be authentically yourself',
    fear: 'Having no identity or significance',
    ask: 'What is present that I have overlooked?',
  },
  5: {
    name: 'The observer',
    gist: 'You protect your energy and want to understand before you engage.',
    gifts: 'Insight, independence, calm objectivity.',
    watch: 'Preparing forever and taking part never.',
    others: 'Tell people when you will return from your cave. Share a thought before it is finished.',
    want: 'To be capable and to understand',
    fear: 'Being helpless or overwhelmed',
    ask: 'What would I do if I already knew enough?',
  },
  6: {
    name: 'The loyal sceptic',
    gist: 'You scan for risk and stand by the people who have earned your trust.',
    gifts: 'Preparedness, loyalty, asking the necessary question.',
    watch: 'Reading danger into something neutral.',
    others: 'Offer a next step with each worry. Check a suspicion by asking about it.',
    want: 'Security and support',
    fear: 'Being without guidance or backing',
    ask: 'What do I actually know, and what am I predicting?',
  },
  7: {
    name: 'The enthusiast',
    gist: 'You reach for the next good thing and lift others with you.',
    gifts: 'Optimism, ideas, resilience.',
    watch: 'Using the next plan to outrun an unwelcome feeling.',
    others:
      "Stay with someone's sadness without brightening it. Finish one thing before announcing the next.",
    want: 'To be satisfied and free',
    fear: 'Being trapped in pain or missing out',
    ask: 'What am I moving away from?',
  },
  8: {
    name: 'The protector',
    gist: 'You meet life head-on and shield the people you care about.',
    gifts: 'Courage, directness, defending others.',
    watch: 'Treating softness, yours or theirs, as danger.',
    others: 'Lower the volume by a third. Let one trusted person see you uncertain.',
    want: 'To protect yourself and stay in control of your life',
    fear: 'Being controlled or harmed',
    ask: 'What would I do here if I felt safe?',
  },
  9: {
    name: 'The peacemaker',
    gist: 'You see every side and create calm around you.',
    gifts: 'Acceptance, patience, bringing people together.',
    watch: 'Falling asleep to your own wishes.',
    others: 'Say your preference first, once a day. A small conflict now is kinder than distance later.',
    want: 'Inner stability and peace',
    fear: 'Loss, separation and conflict',
    ask: 'What do I want, before I hear what they want?',
  },
};

export const centres = {
  1: 'body',
  2: 'heart',
  3: 'heart',
  4: 'heart',
  5: 'head',
  6: 'head',
  7: 'head',
  8: 'body',
  9: 'body',
};

export const centreText = {
  body: 'The body group (8, 9 and 1) is organised around anger and control.',
  heart: 'The heart group (2, 3 and 4) is organised around shame and self-image.',
  head: 'The head group (5, 6 and 7) is organised around fear and security.',
};

export const lines = {
  1: [4, 7],
  2: [8, 4],
  3: [9, 6],
  4: [2, 1],
  5: [7, 8],
  6: [3, 9],
  7: [1, 5],
  8: [5, 2],
  9: [6, 3],
};

export const strainOf = {
  1: [
    'When stressed, I may turn moody and feel that nobody sees how hard I am trying.',
    'When I seem gloomy, remind me what is already good enough.',
  ],
  2: [
    'When stressed, I may become blunt or controlling about everything I have done for people.',
    'When I snap, ask me what I need.',
  ],
  3: [
    'When stressed, I may go numb and hide in busywork while looking fine.',
    'When I go flat, ask how I am, not how the work is going.',
  ],
  4: [
    'When stressed, I may become clingy and look for proof that I matter.',
    'When I need reassurance, give it plainly.',
  ],
  5: [
    'When stressed, I may become scattered and start too many things at once.',
    'When I am scattered, help me close things and choose one.',
  ],
  6: [
    'When stressed, I may become competitive and hide my doubt behind a confident front.',
    'When I seem driven, ask me what I am worried about.',
  ],
  7: [
    'When stressed, I may become critical and rigid, and the fun drains out.',
    'When I turn picky, help me cancel something.',
  ],
  8: [
    'When stressed, I may go silent, withdraw and trust nobody.',
    'When I go quiet, be straight with me and do not work around me.',
  ],
  9: [
    'When stressed, I may become anxious and stubborn, and expect the worst.',
    'When I stall, help me name the one thing I am avoiding.',
  ],
};
