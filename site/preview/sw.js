const PREFIX="mera-shell-%2F-mera-web%2Fpreview%2F-";
const CACHE=PREFIX+'05db793d1f3c62b8';
const BASE="/-mera-web/preview/";
const ASSETS=["/-mera-web/preview/apple-touch-icon.png","/-mera-web/preview/assets/cormorant-garamond-cyrillic-ext-wght-normal-Bg62sWL9.woff2","/-mera-web/preview/assets/cormorant-garamond-cyrillic-wght-normal-BWCqVJN0.woff2","/-mera-web/preview/assets/cormorant-garamond-latin-ext-wght-normal-ltf1AbuM.woff2","/-mera-web/preview/assets/cormorant-garamond-latin-wght-normal-CUoBjw-S.woff2","/-mera-web/preview/assets/cormorant-garamond-vietnamese-wght-normal-CDLFB6hb.woff2","/-mera-web/preview/assets/golos-text-cyrillic-ext-wght-normal-hICkpzq7.woff2","/-mera-web/preview/assets/golos-text-cyrillic-wght-normal-mKek_fSS.woff2","/-mera-web/preview/assets/golos-text-latin-ext-wght-normal-B-I5lbAQ.woff2","/-mera-web/preview/assets/golos-text-latin-wght-normal-BS5oQT7X.woff2","/-mera-web/preview/assets/index-CFJNBfIv.css","/-mera-web/preview/assets/index-CUp-v0nO.js","/-mera-web/preview/brand/brand-emblem-original.jpeg","/-mera-web/preview/design/hero-astro.webp","/-mera-web/preview/design/hero-care.webp","/-mera-web/preview/design/hero-food.webp","/-mera-web/preview/design/hero-home.webp","/-mera-web/preview/design/icons.svg","/-mera-web/preview/design/landscape.webp","/-mera-web/preview/design/rose-stone.webp","/-mera-web/preview/fonts/OFL-Cormorant-Garamond.txt","/-mera-web/preview/fonts/OFL-Golos-Text.txt","/-mera-web/preview/icons/apple-touch-icon-v2.png","/-mera-web/preview/icons/icon-180.png","/-mera-web/preview/icons/icon-192.png","/-mera-web/preview/icons/icon-512.png","/-mera-web/preview/icons/maskable-512.png","/-mera-web/preview/index.html","/-mera-web/preview/install.html","/-mera-web/preview/manifest.webmanifest","/-mera-web/preview/principles.jpg"];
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
