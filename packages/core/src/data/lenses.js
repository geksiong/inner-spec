/* The four personality frameworks. */
export const lenses = [
  {
    id: 'big5',
    name: 'Big Five',
    short: 'Big Five',
    glyph: '5',
    mins: 3,
    kind: 'likert',
    asks: 'How much of each trait?',
    gist: 'Five sliding scales instead of types. This is the model most personality researchers use.',
    origin:
      'Built from the 1960s onward by studying the words people use to describe each other. Researchers kept finding the same five clusters.',
    self: 'You are a mix of amounts. Nobody is a "type", and most people sit near the middle of most scales.',
    good: [
      'Seeing yourself in degrees, not boxes',
      'Checking what other frameworks tell you',
      'Noticing which situations cost you effort',
    ],
    limits: [
      'It describes and does not explain why',
      'Trait names carry judgement: "low agreeableness" can also mean honest and hard to push around',
      'This app has no population norms, so it cannot say how you compare with others',
    ],
    evidence: 'Strongest of the four',
    evidenceText:
      'The five factors have been found again and again in research. Even so, short questionnaires like this one are rough. A published 20-item version exists for research, and the questions here are our own and have not been validated.',
  },
  {
    id: 'types',
    name: 'Sixteen types',
    short: '16 types',
    glyph: 'T',
    mins: 3,
    kind: 'pair',
    asks: 'Which way do you naturally lean?',
    gist: 'The Myers-Briggs tradition. Four preferences combine into sixteen four-letter types.',
    origin:
      'Carl Jung described psychological types in 1921. Katharine Briggs and Isabel Briggs Myers turned the idea into a questionnaire in the 1940s.',
    self: 'You have natural preferences, like being left- or right-handed. You can use both sides, but one takes less effort.',
    good: [
      'Finding neutral words for real differences',
      'Explaining how you like to take in information and decide',
      'Starting a conversation in a team',
    ],
    limits: [
      'Preference is not skill. A thinking type can be kind, and a feeling type can be logical',
      'It is not meant for hiring, and its own publisher says so',
      'If you score near the middle, the letter tells you little',
    ],
    evidence: 'Useful language, weak boxes',
    evidenceText:
      'The four scales overlap with four of the Big Five. The sharp split into types holds up less well: most people score near the middle, and studies have found 39% to 76% of people get a different type when they retake the test five weeks later.',
  },
  {
    id: 'ennea',
    name: 'Enneagram',
    short: 'Enneagram',
    glyph: '9',
    mins: 4,
    kind: 'likert',
    asks: 'What are you protecting?',
    gist: 'Nine patterns of motivation, each built around something longed for and something feared.',
    origin:
      'The modern nine types come from Oscar Ichazo and Claudio Naranjo in the 1960s and 70s, drawing on several spiritual traditions.',
    self: 'Your personality is a strategy you learned early to stay safe and loved. Seeing the strategy loosens it.',
    good: [
      'Asking why you do something, not only what you do',
      'Finding the fear underneath a repeated argument',
      'Reflection, journalling and coaching',
    ],
    limits: [
      'Two people can behave alike for different reasons, so only you can confirm your type',
      'It is easy to use as an excuse: "I am an Eight, that is how I am"',
      "Never announce someone else's type to them",
    ],
    evidence: 'Rich for reflection, mixed research',
    evidenceText:
      'A 2021 review of 104 samples found mixed evidence. Analyses usually find fewer than nine factors, and there is little support for finer details such as wings. Several studies did report that people found it helpful for growth.',
  },
  {
    id: 'disc',
    name: 'DISC',
    short: 'DISC',
    glyph: 'D',
    mins: 2,
    kind: 'rank',
    asks: 'How do you come across?',
    gist: 'Four styles of visible behaviour, mostly used at work: Dominance, Influence, Steadiness, Conscientiousness.',
    origin:
      'William Moulton Marston described four emotional responses in 1928. Others turned them into workplace questionnaires from the 1950s onward.',
    self: 'You are what others can observe: your pace, and whether you lead with the task or the people. It can change with the setting.',
    good: [
      'Adjusting how you communicate with a particular person',
      'Reading the pace of a meeting',
      'Talking about style without talking about character',
    ],
    limits: [
      'It covers behaviour only, not motives, values or ability',
      'Your style at work may differ from your style at home',
      'It has not been shown to predict job performance',
    ],
    evidence: 'Practical, thinly validated',
    evidenceText:
      'Scores can be fairly consistent over short periods, but validity has not been well demonstrated, and one study found the Big Five explained its dimensions better. Treat it as a communication aid.',
  },
];
