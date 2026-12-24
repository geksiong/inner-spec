/* The articles live in packages/core/articles, one Markdown file each. This checks their front matter at build time. */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { kinds, lenses } from '@inner-spec/core';
import { references } from '@inner-spec/core/references';

const refs = z.array(z.enum(Object.keys(references)));
const misread = z.array(z.object({ claim: z.string(), answer: z.string() }));

const collection = (folder, shape = {}) =>
  defineCollection({
    loader: glob({ pattern: '*.md', base: `../../packages/core/articles/${folder}` }),
    schema: z.strictObject(shape),
  });

export const collections = {
  topics: collection('topics', {
    title: z.string(),
    gist: z.string(),
    order: z.number(),
    framework: z.enum(lenses.map((l) => l.id)).optional(),
    misread: misread.optional(),
    question: z.string().optional(),
    refs,
  }),
  frameworks: collection('frameworks', { refs }),
  traditions: collection('traditions', { misread, refs }),
  guides: collection('guides', { misread: misread.optional(), refs }),
  types: collection('types', { compare: z.enum(Object.keys(kinds.types)) }),
  enneagram: collection('enneagram', {
    compare: z.enum(Object.keys(kinds.ennea)),
    misread,
    origin: z.string(),
    heard: z.string(),
    centre: z.string(),
    wings: z.record(z.string(), z.string()),
    stress: z.object({ looks: z.string(), helps: z.string() }),
    growth: z.object({ looks: z.string(), try: z.string() }),
  }),
  disc: collection('disc', { misread }),
  bigFive: collection('big-five', { about: z.string(), misread, refs }),
};
