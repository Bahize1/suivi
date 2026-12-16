/* Faysal Interconnex : fonctionne sans connexion une fois ouverte une première fois. */
const VERSION = 'faysal-interconnex-5.0.0.7';
const CORE = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./icon-maskable-512.png", "./apple-touch-icon.png", "./favicon.svg", "./sentinel.config.js", "./sentinel.js"];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Page : réseau d'abord pour recevoir les mises à jour, copie locale hors connexion.
  // Seule la page de l'application (./ ou index.html), reçue sans erreur, remplace la copie locale :
  // ouvrir offres.html, la politique de confidentialité ou une page introuvable ne l'écrase plus.
  if (req.mode === 'navigate') {
    const isApp = url.origin === location.origin && /\/(index\.html)?$/.test(url.pathname);
    e.respondWith(
      fetch(req).then(res => {
        if (isApp && res && res.ok && res.type === 'basic') {
          const copy = res.clone();
          caches.open(VERSION).then(c => c.put('./index.html', copy));
        }
        return res;
      }).catch(() => caches.match(isApp ? './index.html' : req).then(hit => hit || caches.match('./index.html')))
    );
    return;
  }

  // Polices Google : copie locale, mise à jour en arrière-plan.
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(
      caches.open(VERSION).then(cache =>
        cache.match(req).then(hit => {
          const net = fetch(req).then(res => { cache.put(req, res.clone()); return res; }).catch(() => hit);
          return hit || net;
        })
      )
    );
    return;
  }

  // config.js : toujours depuis le réseau (modifiable sans republier le reste).
  if (url.origin === location.origin && url.pathname.endsWith('/config.js')) { e.respondWith(fetch(req).catch(() => caches.match(req))); return; }

  // Fichiers de l'application : copie locale d'abord.
  if (url.origin === location.origin) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res && res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
      return res;
    })));
  }
});
