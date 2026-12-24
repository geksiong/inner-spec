import { lenses } from '../data/lenses.js';
import { read } from './scoring.js';
import { combine } from './combine.js';
import { spec } from './guidance.js';

/* Self-contained summary another program could read. Leaves out everything written in the private guides. */
export function snapshot(profile, values) {
  return {
    schema: 'inner-spec/profile',
    version: 1,
    note: 'Self-reflection estimates, not a validated assessment.',
    lenses: lenses.map((l) => read(l.id, profile[l.id])).filter(Boolean),
    dimensions: combine(profile),
    workingWithMe: spec(profile),
    ...(values ? { values } : {}),
  };
}
