import { lenses } from '@inner-spec/core';
import { FRAMEWORKS } from './paths.js';

/* One page per framework: /frameworks/<slug>/ */
export const frameworkPaths = () =>
  lenses.map((lens) => ({ params: { slug: FRAMEWORKS[lens.id] }, props: { lens } }));
