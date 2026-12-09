const PREFIX="mera-shell-%2F-mera-web%2F-";
const CACHE=PREFIX+'0ab29a34fd315ee7';
const BASE="/-mera-web/";
const ASSETS=["/-mera-web/apple-touch-icon.png","/-mera-web/assets/index-BG2A2p_z.css","/-mera-web/assets/index-R8K5vmlS.js","/-mera-web/brand/brand-emblem-original.jpeg","/-mera-web/design/hero-astro.webp","/-mera-web/design/hero-care.webp","/-mera-web/design/hero-food.webp","/-mera-web/design/hero-home.webp","/-mera-web/design/icons.svg","/-mera-web/design/landscape.webp","/-mera-web/design/rose-stone.webp","/-mera-web/icons/apple-touch-icon-v2.png","/-mera-web/icons/icon-180.png","/-mera-web/icons/icon-192.png","/-mera-web/icons/icon-512.png","/-mera-web/icons/maskable-512.png","/-mera-web/index.html","/-mera-web/install.html","/-mera-web/manifest.webmanifest","/-mera-web/principles.png"];
self.addEventListener('install', event => event.waitUntil((async () => {
  const cache=await caches.open(CACHE);
  try { await cache.addAll(ASSETS.map(url => new Request(url, {cache:'reload'}))); }
  catch(error) { await caches.delete(CACHE); throw error; }
})()));
self.addEventListener('activate', event => event.waitUntil((async () => {
  const old=(await caches.keys()).filter(key => key.startsWith(PREFIX) && key!==CACHE);
  for(const key of old.slice(0,-1)) await caches.delete(key);
  await self.clients.claim();
})()));
self.addEventListener('message', event => { if(event.data?.type==='SKIP_WAITING') self.skipWaiting(); });
self.addEventListener('fetch', event => {
  const url=new URL(event.request.url);
  if(event.request.method!=='GET' || url.origin!==self.location.origin) return;
  if(event.request.mode==='navigate' && (url.pathname===BASE || url.pathname===BASE+'index.html')) {
    event.respondWith(caches.open(CACHE).then(async cache => (await cache.match(BASE+'index.html')) || fetch(event.request)));
  } else if(ASSETS.includes(url.pathname) && !url.search) {
    event.respondWith(caches.open(CACHE).then(async cache => (await cache.match(url.pathname)) || fetch(event.request)));
  }
});
