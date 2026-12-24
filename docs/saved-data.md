# Saved data

The site keeps one text in the browser's local storage, under `inner-spec-v1`. It is a flat map:

```json
{ "pick-types": { "at": 1766500000000, "v": "INTP" } }
```

`at` is when it was saved and `v` is the value. These are the keys:

| Key | Holds |
| --- | --- |
| `a-big5`, `a-types2`, `a-ennea`, `a-disc`, `a-values` | Answers, in the order of the questions |
| `pick-types`, `pick-ennea`, `pick-disc`, `pick-values` | What the person chose for themselves. It wins over the score |
| `spec-matter`, `spec-bring`, `spec-need`, `spec-strain`, `spec-add` | Rewritten parts of "How to work with me" |
| `v-room` | How much room each top value has had |
| `k-work`, `k-home`, `k-own` | Needs, per part of life |
| `c-partner`, `c-friend`, `c-family` | Closeness, per relationship |
| `q-<time>` | An inner voice |
| `j-<time>` | A small joy, with the values and needs it touches |
| `s-<prompt>` | Life story |
| `n-<practice>-<time>` | A note after a practice |
| `p-<time>` | A saved person from "Working with someone" |
| `w-<field>`, `draft-<practice>` | Text that is still being written |

## Backups

A backup is `{ "schema": "inner-spec/backup", "version": 1, "made", "entries" }`, with the same keys and only the values. `packages/core/src/engine/backup.js` checks every entry when one is restored and drops anything the app could not have written. **A new kind of key has to be added there too**, or it will be lost when someone restores a backup.

## Changing questions

Answers are saved by position. If you reword a question without changing what it measures, nothing else is needed. If you add, remove, reorder or replace questions, give the answers a new key, as was done for `a-types2`, so that old answers are not read as answers to new questions.

## What is private

The guides on needs, closeness, inner voices, life story and joys promise that their answers are not added to My spec or to the copied profile. `packages/core/src/engine/snapshot.js` makes that profile. Keep the promise when you change it.
