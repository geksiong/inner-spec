/* The public face of the core. Everything here is plain data or a pure function,
   so the website, a script or a future MCP server can all use it the same way. */
export { dims } from './data/dimensions.js';
export { lenses } from './data/lenses.js';
export { likert } from './data/questions.js';
export { axes, map, weights } from './data/mapping.js';
export { kinds } from './data/kinds.js';
export { lookalikes, lookalikesOf } from './data/lookalikes.js';
export { centres, centreText, lines, strainOf } from './data/kinds-enneagram.js';
export { traditions } from './data/traditions.js';
export { practices } from './data/practices.js';
export { moments } from './data/moments.js';
export { situations } from './data/situations.js';
export { guides } from './data/guides.js';
export { values, pull } from './data/values.js';
export { settings, needs, whys, whyText, joyNeeds } from './data/needs.js';
export { who, pairs, patterns } from './data/closeness.js';
export { voices, partFields } from './data/parts.js';
export { prompts, second } from './data/story.js';
export { meet, crowds, split } from './data/connections.js';

export { allQuestions, answered, count, isDone, read, functionsOf, weakestOf } from './engine/scoring.js';
export { traits, combine, level } from './engine/combine.js';
export { spec, bridge, styleOf, suitedPractices, practiceForDay } from './engine/guidance.js';
export { readValues, pulls, valueLines, listOf } from './engine/values.js';
export { readCloseness, readJoys, connect } from './engine/together.js';
export { isValidEntry, makeBackup, parseBackup } from './engine/backup.js';
export { snapshot } from './engine/snapshot.js';
