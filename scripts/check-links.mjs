/* After a build: every link and file named in a page must exist in the site. Run: npm run check-links */
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const root = fileURLToPath(new URL('../apps/web/dist/', import.meta.url));
const base = process.env.BASE_PATH && process.env.BASE_PATH !== '/' ? process.env.BASE_PATH : '';
const pages = readdirSync(root, { recursive: true }).filter((f) => f.endsWith('.html'));
const bad = new Set();
let checked = 0;

for (const page of pages) {
  const html = readFileSync(join(root, page), 'utf8');
  for (const [, link] of html.matchAll(/(?:href|src|component-url|renderer-url)="(\/[^"#?]*)"/g)) {
    checked++;
    const path = link.startsWith(`${base}/`) ? link.slice(base.length) : null;
    if (path === null || !existsSync(join(root, path.endsWith('/') ? `${path}index.html` : path)))
      bad.add(`${page}: ${link}`);
  }
}
for (const { href } of JSON.parse(readFileSync(join(root, 'search.json'), 'utf8')))
  if (!existsSync(join(root, href.slice(base.length), 'index.html'))) bad.add(`search.json: ${href}`);

console.log(`${checked} links in ${pages.length} pages, ${bad.size} broken`);
for (const b of bad) console.log(b);
process.exitCode = bad.size ? 1 : 0;
