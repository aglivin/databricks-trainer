const VERSION = '2a8d56da5849';
const PREFIX = 'dbx-trainer-';
const CACHE = PREFIX + VERSION;
const CORE = [
  './',
  'manifest.webmanifest',
  'css/app.css',
  'css/fonts/JetBrainsMono-Regular.woff2',
  'css/fonts/JetBrainsMono-Bold.woff2',
  'icons/icon.svg',
  ...['boot', 'i18n', 'core', 'data', 'questions', 'scene', 'learn', 'interview', 'feed', 'mock', 'practice', 'blueprints', 'certs', 'sheets', 'theory', 'base-questions', 'main'].map((f) => `js/${f}.js`),
  ...['lessons', 'new', 'exam', 'exam2', 'hard', 'map'].map((f) => `${f}.js`),
];
const EXTRA = [
  'exam3.js',
  'lessons-data.js',
  'lessons-genai.js',
  'lessons-ml.js',
  'interview.js',
  'certs.js',
  'blueprints.js',
  'videos.js',
  'i18n/lessons.en.js',
  'i18n/lessons.de.js',
  'icons/icon-180.png',
  'icons/icon-192.png',
  ...[0, 1, 2, 3, 4, 5].map((i) => `q${i}.js`),
];
const fresh = (path) => new Request(path, { cache: 'reload' });
const addOptional = async (cache, path) => {
  const response = await fetch(fresh(path));
  if (response.ok) await cache.put(path, response);
  else if (response.status !== 404) throw new Error(`${response.status} ${path}`);
};

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then(async (cache) => {
      await cache.addAll(CORE.map(fresh));
      await Promise.all(EXTRA.map((path) => addOptional(cache, path)));
    }),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key.startsWith(PREFIX) && key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('message', (event) => {
  if (event.data === 'activate') self.skipWaiting();
});

const respond = async (request) => {
  const cache = await caches.open(CACHE);
  const url = new URL(request.url);
  if (request.mode === 'navigate') {
    const isStart = ['', 'index.html'].some((file) => url.origin + url.pathname === self.registration.scope + file);
    return (isStart && (await cache.match('./'))) || fetch(request);
  }
  return (await cache.match(request, { ignoreSearch: true })) || fetch(request);
};

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return;
  event.respondWith(respond(request));
});
