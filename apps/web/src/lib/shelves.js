/* What the library holds, for the front page and for browsing */
import { guides } from '@inner-spec/core';
import { references } from '@inner-spec/core/references';
import { to } from './paths.js';

export const shelves = (topics) => [
  { colour: 'types', name: 'Sixteen types', size: '16 types', href: to.kinds('types') },
  { colour: 'ennea', name: 'Enneagram', size: '9 types', href: to.kinds('ennea') },
  { colour: 'disc', name: 'DISC', size: '4 styles', href: to.kinds('disc') },
  { colour: 'big5', name: 'Big Five', size: '5 traits', href: to.kinds('big5') },
  { colour: 'values', name: 'Values', size: '10 values', href: to.values },
  { colour: 'close', name: 'Beyond personality', size: `${guides.length} guides`, href: to.shelf('guides') },
  { colour: 'mindful', name: 'Traditions', size: '6 articles', href: to.shelf('traditions') },
  { colour: 'stoic', name: 'Topics', size: `${topics} articles`, href: to.shelf('topics') },
  { colour: 'tao', name: 'Frameworks', size: '4 articles', href: to.shelf('frameworks') },
  {
    colour: 'zen',
    name: 'References',
    size: `${Object.keys(references).length} sources`,
    href: to.references,
  },
];
