/* Everything the person has written: a flat map of key -> { at, v }, kept on this device only.
   docs/saved-data.md lists the keys. */
import { storage } from './storage.js';

let entries = {};
let working = true;
const listeners = new Set();

function load() {
  try {
    entries = JSON.parse(storage.read()) || {};
  } catch (error) {
    if (!(error instanceof SyntaxError)) working = false;
  }
}

function save() {
  try {
    storage.write(JSON.stringify(entries));
    working = true;
  } catch {
    working = false;
  }
}

const tell = () => listeners.forEach((f) => f());

export const store = {
  get: (key) => entries[key]?.v ?? null,

  /* Setting null deletes. Reads first, so that two open tabs do not undo each other. */
  set(key, v) {
    if (working) load();
    if (v == null) delete entries[key];
    else entries[key] = { at: Date.now(), v };
    save();
    tell();
  },

  /* [{ k, at, v }] for keys that start with `prefix` */
  list: (prefix = '') =>
    Object.keys(entries)
      .filter((k) => k.startsWith(prefix) && entries[k].v != null)
      .map((k) => ({ k, ...entries[k] })),

  clear() {
    entries = {};
    try {
      storage.remove();
    } catch {
      working = false;
    }
    tell();
  },

  /* false when the browser refuses to save */
  works: () => working,

  subscribe(f) {
    listeners.add(f);
    return () => listeners.delete(f);
  },
};

/* What the server renders with, before anything is known about the person. */
export const emptyStore = { get: () => null, list: () => [], works: () => true };

if (!import.meta.env.SSR) {
  load();
  storage.watch(() => {
    load();
    tell();
  });
}
