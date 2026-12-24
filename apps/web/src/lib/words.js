/* Small helpers for turning results into words. */
import { kinds, values, listOf } from '@inner-spec/core';

export { listOf };
export const byId = (list, id) => list.find((x) => x.id === id);
export const capital = (s) => s.charAt(0).toUpperCase() + s.slice(1);
export const small = (s) => s.charAt(0).toLowerCase() + s.slice(1);
export const inline = (name) => name.replace('The ', 'the ');

export const valueById = (id) => byId(values, id);
export const valueNames = (ids) => listOf(ids.map((id) => valueById(id).name.toLowerCase()));

/* How a result is called in a list */
export const resultName = (r) =>
  ({
    big5: () => 'Your five scales',
    types: () => r.code,
    ennea: () => `Type ${r.code}`,
    disc: () => kinds.disc[r.code].name,
  })[r.lens]();

export const kindLabel = (lens, code) =>
  lens === 'types' ? code : lens === 'ennea' ? `Type ${code}` : kinds[lens][code].name;

export const date = (t) =>
  new Date(t).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });

export const today = () => {
  const d = new Date();
  return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
};

export const whereItIsSaved =
  'Your answers and notes are saved in this browser, on this device only. There is no account, and nothing you write is sent anywhere. Clearing your browsing data deletes it.';
