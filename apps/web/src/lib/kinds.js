import { kinds } from '@inner-spec/core';
import { TRAITS, to } from './paths.js';
import { kindLabel } from './words.js';

const codesOf = (lens) => (lens === 'big5' ? [...'OCEAN'] : Object.keys(kinds[lens]));
const slugOf = (lens, code) => (lens === 'big5' ? TRAITS[code] : code.toLowerCase());

/* One page per type, style or trait */
export const kindPaths = (lens) => () =>
  codesOf(lens).map((code) => ({ params: { slug: slugOf(lens, code) }, props: { code } }));

/* For the Pager */
export const siblings = (lens) =>
  codesOf(lens).map((code) => ({ id: code, label: kindLabel(lens, code), href: to.kind(lens, code) }));
