/* Every type, style and trait, by lens id. */
import { types } from './kinds-types.js';
import { enneagram } from './kinds-enneagram.js';
import { disc } from './kinds-disc.js';
import { big5 } from './kinds-big5.js';

export const kinds = { big5, types, ennea: enneagram, disc };
