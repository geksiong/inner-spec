/* Reads the store into something the screens can use. `s` is the store, or the empty one. */
import {
  lenses,
  guides,
  who,
  settings,
  prompts,
  strainOf,
  allQuestions,
  read,
  count,
  combine,
  readValues,
  readCloseness,
  readJoys,
  valueLines,
} from '@inner-spec/core';
import { valueById } from './words.js';

/* The sixteen types questions were revised once, so their answers have their own key. */
export const answersKey = (lens) => (lens === 'types' ? 'a-types2' : `a-${lens}`);
export const answersTo = (s, lens) => s.get(answersKey(lens)) || [];
export const progress = (s, lens) => ({ n: count(lens, answersTo(s, lens)), of: allQuestions[lens].length });

export function personOf(s) {
  const profile = Object.fromEntries(
    lenses.map((l) => [l.id, { a: answersTo(s, l.id), pick: s.get(`pick-${l.id}`) || undefined }]),
  );
  const results = Object.fromEntries(lenses.map((l) => [l.id, read(l.id, profile[l.id])]));
  return {
    profile,
    results,
    done: lenses.filter((l) => results[l.id]),
    next: lenses.find((l) => !results[l.id]),
    combined: combine(profile),
    values: readValues(s.get('a-values'), s.get('pick-values')),
  };
}

export const closenessWith = (s, person) => readCloseness(s.get(`c-${person}`));

/* Newest first */
export const recent = (s, prefix) => s.list(prefix).sort((a, b) => (b.v.t || b.at) - (a.v.t || a.at));
export const joysOf = (s, person) =>
  readJoys(
    recent(s, 'j-')
      .slice(0, 14)
      .map((x) => x.v),
    person.values?.top || [],
  );

/* How far someone is with a guide, in a word or two, or '' */
export function guideState(s, id) {
  const some = (n, word) => (n ? `${n} ${word}` : '');
  const states = {
    values() {
      const v = personOf(s).values;
      const { n, of } = progress(s, 'values');
      return v ? valueById(v.top[0]).name : n ? `${n} of ${of}` : '';
    },
    needs: () => (settings.some(([w]) => s.get(`k-${w}`)) ? 'Begun' : ''),
    close: () => (who.some(([w]) => closenessWith(s, w)) ? 'Begun' : ''),
    parts: () => some(s.list('q-').length, 'met'),
    joys: () => some(s.list('j-').length, 'kept'),
    story: () => some(prompts.filter((p) => s.get(`s-${p.id}`)?.trim()).length, `of ${prompts.length}`),
  };
  return states[id]();
}
export const nextGuides = (s) => guides.filter((g) => !guideState(s, g.id)).slice(0, 2);

/* The sections of "How to work with me" */
export const specFields = [
  ['matter', 'What matters to me'],
  ['bring', 'What I bring'],
  ['need', 'What helps me'],
  ['strain', 'Under strain'],
  ['add', 'Also good to know'],
];
export const matterDraft = (values) => (values ? valueLines(values.top).join('\n') : '');

/* Enneagram stress lines missing from sections the person has rewritten: [[section, line]] */
export function missingStressLines(s, results) {
  if (!results.ennea) return [];
  const [strain, help] = strainOf[results.ennea.code];
  return [
    ['strain', strain],
    ['need', help],
  ].filter(([k, line]) => {
    const text = s.get(`spec-${k}`);
    return text != null && !text.includes(line);
  });
}

export const newKey = (prefix) => prefix + Date.now().toString(36);
