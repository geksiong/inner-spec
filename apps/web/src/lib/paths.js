/* Every address in the site, in one place. */
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
const page = (...parts) => `${base}/${parts.map((p) => `${p}/`).join('')}`;

export const file = (path) => `${base}/${path}`;

/* Folder names, by id in the core. */
export const FRAMEWORKS = { big5: 'big-five', types: 'sixteen-types', ennea: 'enneagram', disc: 'disc' };
const KINDS = { ...FRAMEWORKS, types: 'types' };
export const TRAITS = {
  O: 'openness',
  C: 'conscientiousness',
  E: 'extraversion',
  A: 'agreeableness',
  N: 'sensitivity',
};
export const TRADITIONS = {
  mindful: 'mindfulness',
  stoic: 'stoicism',
  zen: 'zen',
  tao: 'taoism',
  ru: 'confucian-thought',
  exist: 'existentialism',
};
export const idOf = (table, slug) => Object.keys(table).find((id) => table[id] === slug);

export const to = {
  home: page(),
  lenses: page('lenses'),
  library: page('library'),
  others: page('others'),
  practices: page('practice'),
  me: page('me'),
  together: page('together'),
  references: page('references'),
  about: page('about'),
  privacy: page('privacy'),

  framework: (id) => page('frameworks', FRAMEWORKS[id]),
  questions: (id) =>
    (id === 'values' ? page('guides', id) : page('frameworks', FRAMEWORKS[id])) + 'questions/',
  result: (id) => (id === 'values' ? page('guides', id) : `${page('frameworks', FRAMEWORKS[id])}result/`),
  kinds: (id) => page(KINDS[id]),
  kind: (id, code) => page(KINDS[id], id === 'big5' ? TRAITS[code] : String(code).toLowerCase()),
  values: page('values'),
  value: (id) => page('values', id),
  tradition: (id) => page('traditions', TRADITIONS[id]),
  topic: (id) => page('topics', id),
  guide: (id) => page('guides', id),
  practice: (id) => page('practice', id),
  shelf: (id) => page(id),
};
