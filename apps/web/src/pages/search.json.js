/* Everything that can be found, as one small file. Made at build time. */
import { getCollection } from 'astro:content';
import {
  centres,
  centreText,
  guides,
  kinds,
  lenses,
  lookalikesOf,
  practices,
  traditions,
  values,
} from '@inner-spec/core';
import { FRAMEWORKS, TRADITIONS, TRAITS, idOf, to } from '../lib/paths.js';
import { byId, inline } from '../lib/words.js';

/* Words people may search for that the text does not use */
const alsoKnownAs = {
  types: 'mbti myers briggs',
  values: 'schwartz values',
  needs: 'self-determination theory motivation autonomy competence relatedness',
  close: 'attachment style anxious avoidant secure',
  parts: 'internal family systems ifs parts inner child voices',
  story: 'narrative identity life story',
  joys: 'ikigai joy happiness gratitude',
};

const wordsIn = (x) =>
  typeof x === 'string' ? [x] : x && typeof x === 'object' ? Object.values(x).flatMap(wordsIn) : [];
const text = (...parts) => parts.flatMap(wordsIn).join(' ').replace(/\s+/g, ' ').toLowerCase();
/* Leaves out ids and settings, which nobody would search for */
const prose = ({ id, kind, glyph, short, pole, dim, ...words }) => words;
const article = ({ data: { refs, compare, framework, ...data }, body }) => [data, body.replace(/^###/gm, '')];

const kindShelves = [
  { lens: 'big5', group: 'Big Five traits', folder: 'bigFive', codeOf: (slug) => idOf(TRAITS, slug) },
  { lens: 'types', group: 'Sixteen types', folder: 'types' },
  { lens: 'ennea', group: 'Enneagram types', folder: 'enneagram' },
  { lens: 'disc', group: 'DISC styles', folder: 'disc' },
];

export async function GET() {
  const topics = (await getCollection('topics')).sort((a, b) => a.data.order - b.data.order);
  const frameworks = await getCollection('frameworks');
  const guideArticles = await getCollection('guides');
  const traditionArticles = await getCollection('traditions');
  const inOrder = (table, entries) => (x) => entries.find((e) => e.id === (table?.[x.id] ?? x.id));

  const books = [
    ...topics.map((t) => ({
      group: 'Topics',
      colour: t.data.framework,
      icon: t.data.framework,
      title: t.data.title,
      note: t.data.gist,
      href: to.topic(t.id),
      text: text(article(t)),
    })),
    ...lenses.map((l) => ({
      group: 'Frameworks',
      colour: l.id,
      icon: l.id,
      title: l.name,
      note: l.asks,
      href: to.framework(l.id),
      text: text(prose(l), article(inOrder(FRAMEWORKS, frameworks)(l)), alsoKnownAs[l.id]),
    })),
    ...guides.map((g) => ({
      group: 'Beyond personality',
      colour: g.id,
      icon: g.id,
      title: g.name,
      note: g.asks,
      href: to.guide(g.id),
      text: text(prose(g), article(inOrder(null, guideArticles)(g)), alsoKnownAs[g.id]),
    })),
    ...values.map((v) => ({
      group: 'Values',
      title: v.name,
      note: v.gist,
      href: to.value(v.id),
      text: text(prose(v)),
    })),
    ...traditions.map((t) => ({
      group: 'Traditions',
      colour: t.id,
      icon: t.id,
      title: t.name,
      note: t.asks,
      href: to.tradition(t.id),
      text: text(prose(t), article(inOrder(TRADITIONS, traditionArticles)(t))),
    })),
  ];

  for (const { lens, group, folder, codeOf = (slug) => slug.toUpperCase() } of kindShelves) {
    const entries = (await getCollection(folder)).map((entry) => ({ entry, code: codeOf(entry.id) }));
    const codes = lens === 'big5' ? [...'OCEAN'] : Object.keys(kinds[lens]);
    for (const code of codes) {
      const kind = kinds[lens][code];
      books.push({
        group,
        colour: lens,
        icon: lens === 'types' ? undefined : code,
        title:
          { types: `${code}, ${inline(kind.name)}`, ennea: `Type ${code}, ${inline(kind.name)}` }[lens] ||
          kind.name,
        note: kind.gist,
        href: to.kind(lens, code),
        text: text(
          code,
          prose(kind),
          lens === 'ennea' && centreText[centres[code]],
          lookalikesOf(lens, code).map((x) => x.text),
          article(entries.find((x) => x.code === code).entry),
        ),
      });
    }
  }

  books.push(
    ...practices.map((p) => ({
      group: 'Practices',
      colour: p.way,
      icon: p.way,
      title: p.name,
      note: byId(traditions, p.way).name,
      href: to.practice(p.id),
      text: text(p.name, p.idea, p.src, p.steps, p.way),
    })),
  );
  return new Response(JSON.stringify(books));
}
