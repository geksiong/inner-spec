# Plans for later

Nothing here is built. This is where each part would go, and what to decide first.

## An MCP server

It would live in `apps/mcp` and use `@inner-spec/core`, which has no browser code. Tools could look up a type or topic, compare two styles, suggest how to raise something with someone, or read a profile.

The question to settle first is whose data it sees:

1. **None.** It answers from the articles and the model. It could be public and needs no privacy note.
2. **A file the person controls.** They copy their profile from My spec and give it to the server, which runs on their own computer. This fits the promise that nothing leaves the browser unless the person moves it. It is the preferred way to begin.
3. **Accounts.** The server reads saved answers from a database. It is the most convenient, and it needs sign-in, hosting, security and a new privacy note.

The profile format is made in `packages/core/src/engine/snapshot.js`. Its `schema` and `version` fields are there so that a server can tell what it has been given.

## A mobile app

Capacitor can wrap the built site:

1. Build with `BASE_PATH` left out, so that addresses start at `/`.
2. Point Capacitor at `apps/web/dist`.
3. Replace `apps/web/src/lib/storage.js` with native storage, because a phone may clear a web view's local storage when space is short. The store reads once when a page opens, so native storage has to be loaded before that.
4. Leave out the service worker, since the files are already on the phone.
