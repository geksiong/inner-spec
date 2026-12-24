/* Offline copy of the site. The build fills in the three constants. */
const VERSION = '__VERSION__';
const FILES = '__FILES__';
const BASE = '__BASE__';
const PREFIX = `inner-spec:${BASE}:`;
const CURRENT = PREFIX + VERSION;

/* Files under _astro/ carry a hash in their name, so a copy from the previous version is as good as a new one. */
async function store(cache, url) {
  const kept = url.includes('/_astro/') && (await caches.match(url));
  await cache.put(url, kept || (await download(url)));
}

async function download(url) {
  const response = await fetch(url, { cache: 'reload' });
  if (!response.ok) throw new Error(`${response.status} ${url}`);
  return response;
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CURRENT);
      const queue = [...FILES];
      const worker = async () => {
        while (queue.length) await store(cache, queue.shift());
      };
      await Promise.all(Array.from({ length: 8 }, worker));
      await self.skipWaiting();
    })(),
  );
});

/* The previous version stays, so a page that is still open can finish loading its own files. */
self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const mine = (await caches.keys()).filter((name) => name.startsWith(PREFIX));
      const others = mine.filter((name) => name !== CURRENT);
      await Promise.all(others.slice(0, -1).map((name) => caches.delete(name)));
      await self.clients.claim();
    })(),
  );
});

async function answer(request) {
  const url = new URL(request.url);
  const path = url.pathname.replace(/index\.html$/, '');
  const wanted = request.mode === 'navigate' && !/\/$|\.\w+$/.test(path) ? `${path}/` : path;
  const cache = await caches.open(CURRENT);
  const found = (await cache.match(wanted)) || (await caches.match(wanted));
  if (found) return found;
  try {
    return await fetch(request);
  } catch (error) {
    const missing = request.mode === 'navigate' && (await cache.match(`${BASE}404.html`));
    if (missing) return missing;
    throw error;
  }
}

self.addEventListener('fetch', (event) => {
  const { method, url } = event.request;
  const { origin, pathname } = new URL(url);
  if (method === 'GET' && origin === location.origin && pathname.startsWith(BASE))
    event.respondWith(answer(event.request));
});
