/* A backup is every saved entry. Files can come from anywhere, so each entry is checked:
   only what the app itself could have written is accepted. */
import { questions } from '../data/questions.js';
import { kinds } from '../data/kinds.js';
import { dims } from '../data/dimensions.js';
import { practices } from '../data/practices.js';
import { values, blocks } from '../data/values.js';
import { settings, whys, joyNeeds } from '../data/needs.js';
import { who } from '../data/closeness.js';
import { partFields } from '../data/parts.js';
import { prompts } from '../data/story.js';

const text = (v) => typeof v === 'string' && v.length <= 20000;
const object = (v) => !!v && typeof v === 'object' && !Array.isArray(v);
const oneOf = (list) => (v) => list.includes(v);
const listOf = (list) => (v) => Array.isArray(v) && v.every(oneOf(list));
const record = (key, value) => (v) => object(v) && Object.keys(v).every((k) => key(k) && value(v[k]));
const shape =
  (fields, required = []) =>
  (v) =>
    object(v) &&
    Object.keys(v).every((k) => Object.hasOwn(fields, k) && fields[k](v[k])) &&
    required.every((k) => v[k]);

const VALUES = values.map((v) => v.id);
const PRACTICES = practices.map((p) => p.id);
const DIMS = dims.map((d) => d.id);
const side = oneOf([1, -1]);
const amount = oneOf([0, 1, 2]);
const slot = oneOf([null, 0, 1, 2, 3]);

const answers = (length, ok) => (v) =>
  Array.isArray(v) && v.length <= length && v.every((x) => x === null || ok(x));
const ranked = (x) => Array.isArray(x) && x.length === 2 && x.every(slot);
const within = (min, max) => (x) => Number.isInteger(x) && x >= min && x <= max;

const ANSWERS = {
  big5: answers(questions.big5.length, within(0, 4)),
  types2: answers(questions.types.length, within(-2, 2)),
  ennea: answers(questions.ennea.length, within(0, 4)),
  disc: answers(questions.disc.length, ranked),
  values: answers(blocks.length, ranked),
};
const named = (list, ok) => (id, v) => list.includes(id) && ok(v);

/* key = head-id. See docs/saved-data.md for what each head holds. */
const HEADS = {
  a: (id, v) => Object.hasOwn(ANSWERS, id) && ANSWERS[id](v),
  pick: (id, v) =>
    id === 'values'
      ? listOf(VALUES)(v) && v.length === 3 && new Set(v).size === 3
      : ['types', 'ennea', 'disc'].includes(id) && typeof v === 'string' && Object.hasOwn(kinds[id], v),
  spec: named(['matter', 'bring', 'need', 'strain', 'add'], text),
  draft: named(PRACTICES, text),
  s: named(
    prompts.map((p) => p.id),
    text,
  ),
  w: named(['joy', ...partFields.map((f) => f[0])], text),
  v: named(['room'], record(oneOf(VALUES), amount)),
  c: named(
    who.map((w) => w[0]),
    record((k) => /^[0-5]$/.test(k), side),
  ),
  k: named(
    settings.map((w) => w[0]),
    shape({ choice: amount, skill: amount, belong: amount, why: oneOf(whys.map((w) => w[0])) }),
  ),
  q: (id, v) => shape({ name: text, says: text, guards: text, wants: text }, ['name'])(v),
  j: (id, v) =>
    shape({ t: Number.isFinite, text, v: listOf(VALUES), n: listOf(joyNeeds.map((n) => n[0])) }, [
      't',
      'text',
    ])(v),
  n: (id, v) => shape({ t: Number.isFinite, p: oneOf(PRACTICES), text }, ['t', 'p', 'text'])(v),
  p: (id, v) => shape({ name: text, see: record(oneOf(DIMS), side) }, ['name', 'see'])(v),
};

export function isValidEntry(key, value) {
  if (typeof key !== 'string' || !/^[a-z0-9-]{3,60}$/.test(key)) return false;
  const i = key.indexOf('-');
  const head = key.slice(0, i);
  return i > 0 && Object.hasOwn(HEADS, head) && HEADS[head](key.slice(i + 1), value);
}

/* entries: [[key, value]] */
export const makeBackup = (entries) => ({
  schema: 'inner-spec/backup',
  version: 1,
  made: new Date().toISOString(),
  entries: Object.fromEntries(entries),
});

/* { ok: [[key, value]], skipped }, or null when the text is not a backup. */
export function parseBackup(source) {
  let b;
  try {
    b = JSON.parse(source);
  } catch {
    return null;
  }
  if (!object(b) || b.schema !== 'inner-spec/backup' || !object(b.entries)) return null;
  const all = Object.entries(b.entries);
  const ok = all.filter(([k, v]) => isValidEntry(k, v));
  return { ok, skipped: all.length - ok.length };
}
