/* After a build, writes sw.js: a service worker that keeps every page and file for use without a connection.
   Its version is made from the contents, so any change is picked up. */
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join, relative, sep } from 'node:path';

const template = new URL('./offline-worker.js', import.meta.url);
const skip = /(^|\/)(sw\.js|\.nojekyll)$|\.txt$/;

export function offline() {
  let base = '/';
  return {
    name: 'offline',
    hooks: {
      'astro:config:done': ({ config }) => {
        base = config.base.endsWith('/') ? config.base : `${config.base}/`;
      },
      'astro:build:done': ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const files = readdirSync(root, { recursive: true, withFileTypes: true })
          .filter((f) => f.isFile())
          .map((f) => relative(root, join(f.parentPath, f.name)).split(sep).join('/'))
          .filter((f) => !skip.test(f))
          .sort();
        const hash = createHash('sha256');
        for (const f of files) hash.update(f).update(readFileSync(join(root, f)));
        const urls = files.map((f) => base + f.replace(/(^|\/)index\.html$/, '$1'));
        const worker = readFileSync(template, 'utf8')
          .replace("'__VERSION__'", () => JSON.stringify(hash.digest('hex').slice(0, 12)))
          .replace("'__FILES__'", () => JSON.stringify(urls))
          .replace("'__BASE__'", () => JSON.stringify(base));
        writeFileSync(join(root, 'sw.js'), worker);
        logger.info(`${urls.length} files available offline`);
      },
    },
  };
}
