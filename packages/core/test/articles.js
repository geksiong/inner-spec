/* Reads every article: { collection: { slug: { data, body } } } */
import { readFileSync, readdirSync } from 'node:fs';
import { parse } from 'yaml';

const root = new URL('../articles/', import.meta.url);

export const articles = Object.fromEntries(
  readdirSync(root).map((folder) => [
    folder,
    Object.fromEntries(
      readdirSync(new URL(`${folder}/`, root)).map((file) => {
        const [, front, body] = readFileSync(new URL(`${folder}/${file}`, root), 'utf8').match(
          /^---\n([\s\S]*?)---\n([\s\S]*)$/,
        );
        return [file.replace('.md', ''), { data: parse(front) || {}, body }];
      }),
    ),
  ]),
);
