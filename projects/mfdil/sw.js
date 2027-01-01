// Patice servis çalışanı: sayfa, çevrimdışı mantığı (offline.js) ve yazı tipleri çevrimdışı açılır. API isteklerinin çevrimdışı
// karşılığı sayfadadır (IndexedDB'deki paket); burada yalnız eskiden indirilen okuma metinleri kalır.
// Sayfa: önce ağ, yoksa önbellek. Okuma listesi ve metinler: önce ağ, yoksa önbellek (açılan ya da indirilen metinler).
const SHELL = 'mfdil-shell-v8';
const FONTS = 'mfdil-fonts';
const SLOW = 4000; // bağlantı var görünüp cevap gelmiyorsa bu süreden sonra önbellek açılır
const LIB = 'mfdil-lib'; // çıkışta sayfa siler (kişisel veri)

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(SHELL).then((c) => c.addAll(['./', 'offline.js', 'manifest.webmanifest', 'icon-192.png'])).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k.startsWith('mfdil-shell-') && k !== SHELL).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

const networkFirst = async (req, cacheName, timeout) => {
  const cache = await caches.open(cacheName);
  try {
    // Sayfa açılışı isteğine zaman aşımı sinyali verilemez; bu yüzden yarıştırılır.
    const wait = timeout && (await cache.match(req, { ignoreVary: true }));
    const res = await (wait ? Promise.race([fetch(req), new Promise((_, no) => setTimeout(no, timeout))]) : fetch(req));
    if (res.ok) await cache.put(req, res.clone());
    return res;
  } catch (err) {
    const hit = await cache.match(req, { ignoreVary: true });
    if (hit) return hit;
    throw err;
  }
};

const cacheFirst = async (req, cacheName) => {
  const cache = await caches.open(cacheName);
  const hit = await cache.match(req, { ignoreVary: true });
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok || res.type === 'opaque') await cache.put(req, res.clone());
  return res;
};

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (req.mode === 'navigate' && url.origin === location.origin) return e.respondWith(networkFirst(req, SHELL, SLOW).catch(() => caches.match('./')));
  if (url.href === new URL('offline.js', location).href) return e.respondWith(networkFirst(req, SHELL, SLOW));
  if (/^fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) return e.respondWith(cacheFirst(req, FONTS));
  if (/^\/api\/library(\/text)?$/.test(url.pathname)) e.respondWith(networkFirst(req, LIB));
});

// Günlük hatırlatma (Web Push): sunucu yalnız bildirimi tetikler, metin burada yazılır.
self.addEventListener('push', (e) => {
  const d = e.data ? e.data.json() : {};
  // Son yavrunun adını sayfa bu cihaza yazar; yoksa genel metin.
  const pet = caches.open('mfdil-pet').then((c) => c.match('pet')).then((r) => r?.text()).catch(() => null);
  e.waitUntil(pet.then((name) => self.registration.showNotification(d.title || (name ? `${name} seni bekliyor` : 'Patice'), {
    body: d.body || (name ? 'Kısa bir çalışma yap, adana yeni bir arkadaş gelsin.' : 'Bugünkü çalışman seni bekliyor.'),
    icon: 'icon-192.png',
    badge: 'icon-192.png',
    tag: 'mfdil-daily',
    data: { url: './' },
  })));
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
    const open = list.find((c) => new URL(c.url).pathname.startsWith(new URL('./', location).pathname));
    return open ? open.focus() : self.clients.openWindow('./');
  }));
});
