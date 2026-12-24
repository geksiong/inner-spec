/* How each framework translates into the shared dimensions. Our interpretation, not research. */
export const axes = {
  E: ['Extraversion', 'E', 'Introversion', 'I', 'energy'],
  N: ['Intuition', 'N', 'Sensing', 'S', 'ideas'],
  F: ['Feeling', 'F', 'Thinking', 'T', 'warmth'],
  J: ['Judging', 'J', 'Perceiving', 'P', 'order'],
};

export const map = {
  ennea: {
    1: {
      energy: 0,
      drive: 0.3,
      warmth: -0.1,
      ideas: 0,
      order: 0.9,
      tide: 0.4,
    },
    2: {
      energy: 0.5,
      drive: 0.1,
      warmth: 0.9,
      ideas: 0,
      order: 0,
      tide: 0.4,
    },
    3: {
      energy: 0.6,
      drive: 0.8,
      warmth: 0.1,
      ideas: 0,
      order: 0.6,
      tide: -0.1,
    },
    4: {
      energy: -0.4,
      drive: -0.1,
      warmth: 0.3,
      ideas: 0.8,
      order: -0.4,
      tide: 0.8,
    },
    5: {
      energy: -0.9,
      drive: -0.3,
      warmth: -0.5,
      ideas: 0.8,
      order: 0.1,
      tide: 0,
    },
    6: {
      energy: -0.1,
      drive: -0.2,
      warmth: 0.2,
      ideas: -0.1,
      order: 0.5,
      tide: 0.7,
    },
    7: {
      energy: 0.8,
      drive: 0.5,
      warmth: 0.2,
      ideas: 0.8,
      order: -0.6,
      tide: -0.3,
    },
    8: {
      energy: 0.4,
      drive: 1,
      warmth: -0.5,
      ideas: 0.1,
      order: 0,
      tide: -0.2,
    },
    9: {
      energy: -0.2,
      drive: -0.8,
      warmth: 0.7,
      ideas: 0,
      order: -0.2,
      tide: -0.3,
    },
  },
  disc: {
    D: {
      energy: 0.3,
      drive: 1,
      warmth: -0.6,
      order: 0,
    },
    I: {
      energy: 0.9,
      drive: 0.5,
      warmth: 0.6,
      order: -0.4,
    },
    S: {
      energy: -0.2,
      drive: -0.7,
      warmth: 0.7,
      order: 0.3,
    },
    C: {
      energy: -0.7,
      drive: -0.3,
      warmth: -0.5,
      order: 0.8,
    },
  },
};

export const weights = {
  big5: 1.5,
  types: 1,
  disc: 1,
  ennea: 0.7,
};
