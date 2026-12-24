export const clamp = (v) => Math.max(-1, Math.min(1, v));
export const round = (v) => Math.round(v * 100) / 100;
export const mean = (a) => a.reduce((s, x) => s + x, 0) / a.length;
/* Within NEAR of zero counts as the middle. Lenses this FAR apart disagree. */
export const NEAR = 0.2;
export const FAR = 0.7;
