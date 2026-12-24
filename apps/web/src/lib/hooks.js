import { useEffect, useLayoutEffect, useState } from 'preact/hooks';
import { store, emptyStore } from './store.js';

function useChanges() {
  const [, redraw] = useState(0);
  useEffect(() => store.subscribe(() => redraw((n) => n + 1)), []);
}

/* For islands that only run in the browser (client:only). */
export function useStore() {
  useChanges();
  return store;
}

/* For islands that are also in the page's HTML (client:load): empty at first, so that it matches the HTML. */
export function useStoreAfterLoad() {
  const [ready, setReady] = useState(false);
  useLayoutEffect(() => setReady(true), []);
  useChanges();
  return ready ? store : emptyStore;
}

const recall = (key) => {
  try {
    return JSON.parse(sessionStorage.getItem(key));
  } catch {
    return null;
  }
};

/* State that survives moving between pages, until the tab is closed. */
export function useSession(key, initial) {
  const name = `inner-spec:${key}`;
  const [value, setValue] = useState(initial);
  useLayoutEffect(() => {
    const kept = recall(name);
    if (kept != null) setValue(kept);
  }, []);
  const set = (next) => {
    setValue(next);
    try {
      sessionStorage.setItem(name, JSON.stringify(next));
    } catch {
      /* it is only a convenience */
    }
  };
  return [value, set];
}

export function forgetSession() {
  try {
    for (const key of Object.keys(sessionStorage))
      if (key.startsWith('inner-spec:')) sessionStorage.removeItem(key);
  } catch {
    /* nothing was kept */
  }
}
