/* Where the saved text lives. A mobile app can swap this file for native storage. */
const KEY = 'inner-spec-v1';

export const storage = {
  read: () => localStorage.getItem(KEY),
  write: (text) => localStorage.setItem(KEY, text),
  remove: () => localStorage.removeItem(KEY),
  /* Calls back when another tab saved something, or when the browser brings back a page it had put to sleep. */
  watch(callback) {
    addEventListener('storage', (e) => (e.key === KEY || e.key === null) && callback());
    addEventListener('pageshow', (e) => e.persisted && callback());
  },
};
