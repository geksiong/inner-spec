# Inner spec

A mobile-first site for looking at yourself through several popular frameworks (Big Five, sixteen types, Enneagram, DISC), your values, needs and life story, and six traditions. It also helps you understand and work with other people. It is for reflection and does not replace a proper assessment.

Made by Gek Siong, with much of the writing and code done with the help of Claude, an AI model by Anthropic.

Everything a visitor writes stays in their own browser. There are no accounts, no analytics and no server.

## How it is organised

```
packages/core     The model. No browser, storage or network code, so anything can use it.
  articles/         Every article, one Markdown file each
  src/data/         Questions, short texts, references, and how the frameworks connect
  src/engine/       Scoring, combining, guidance, values, backups
  test/             Tests for the scoring, the content and the backups
apps/web          The website, built with Astro and Preact
  src/pages/        One file per address
  src/layouts/      What pages have in common
  src/components/   Pieces without a life of their own
  src/islands/      Pieces that respond to the visitor
  src/lib/          Addresses, saved data, small helpers
  src/styles/       Colours first, then layout, components, figures and questions
docs/             Saved data, and plans for later
```

## Working on it

You need Node 22 or newer.

```sh
npm install
npm run dev      # a local copy that updates as you edit
npm test         # the tests for the core
npm run build    # the finished site, in apps/web/dist
npm run preview  # look at the finished site
npm run format   # tidy the code
```

## Changing the content

- **An article:** edit its file in `packages/core/articles`. Sections start with `###`. The top of the file holds the title, the misreadings and the sources.
- **A new topic:** add a file to `packages/core/articles/topics`. It appears in the library, in search and in "Read further" by itself.
- **A source:** add it to `packages/core/src/data/references.js` and name it under `refs` in an article. The tests complain about sources that are missing or unused.
- **A practice, question or value:** edit the matching file in `packages/core/src/data`.

Changing the number or order of the questions changes what saved answers mean. Read [docs/saved-data.md](docs/saved-data.md) first.

## Putting it online

`.github/workflows/pages.yml` tests, builds and deploys every push to `main`. In the repository, choose **Settings > Pages > Source > GitHub Actions** once. The address is worked out by the workflow, with or without a custom domain.

To build for another host, set `BASE_PATH` to the folder the site lives in, such as `/inner-spec`, or leave it out for the root of a domain.

## Later

An MCP server and a mobile app are planned for but not built. See [docs/later.md](docs/later.md).

## Names

MBTI and Myers-Briggs Type Indicator are trademarks of The Myers & Briggs Foundation. DiSC is a trademark of John Wiley & Sons. Inner spec is not affiliated with or endorsed by either. The fonts, Figtree and Gabarito, are used under the SIL Open Font License. Their licences are in `apps/web/src/fonts`.
