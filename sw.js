/* Faysal Interconnex : fonctionne sans connexion une fois ouverte une première fois. */
const VERSION = 'faysal-interconnex-5.0.2.0';
// Polices d'écriture : rangées à part, gardées d'une version à l'autre (avant le 17/12/2026, chaque mise à jour les effaçait
// et le téléphone les retéléchargeait).
const FONTS = 'faysal-interconnex-polices';
// Ouverture (décision 6B du 17/12/2026) : la page et config.js viennent du réseau s'il répond vite ; au plus 3 secondes
// d'attente en tout pour les deux, ensuite la copie gardée sur le téléphone s'ouvre. La réponse du réseau arrivée en retard
// remplace la copie pour l'ouverture suivante. Sans copie, on attend le réseau comme avant.
const NET_WAIT = 3000;
let deadline = 0;   // fin de l'attente commune de l'ouverture en cours (page puis config.js)
const CORE = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./icon-maskable-512.png", "./apple-touch-icon.png", "./favicon.svg", "./sentinel.config.js", "./sentinel.js"];

self.addEventListener('install', e => {
  // config.js est copié aussi (sans bloquer l'installation s'il manque) : avant, il n'était jamais gardé et manquait hors connexion
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE).then(() => c.add('./config.js').catch(() => {}))).then(() => self.skipWaiting()));
});

// Réseau ou copie : la réponse du réseau si elle arrive avant « wait » ms ; sinon la copie (si elle existe) ; hors connexion,
// la copie tout de suite. « keep » range une bonne réponse du réseau dans la copie, même arrivée en retard.
function netOrCopy(e, req, wait, copy, keep) {
  const net = fetch(req).then(res => { if (keep) keep(res); return res; });
  e.waitUntil(net.then(() => {}, () => {}));
  return new Promise(done => {
    let over = false;
    const finish = r => { if (over || !r) return false; over = true; clearTimeout(t); done(r); return true; };
    const t = setTimeout(() => { copy().then(finish); }, wait);
    net.then(finish, () => copy().then(h => { if (!finish(h) && !over) { over = true; clearTimeout(t); done(Response.error()); } }));
  });
}

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== FONTS).map(k => caches.delete(k))))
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
    if (isApp) {
      deadline = Date.now() + NET_WAIT;
      e.respondWith(netOrCopy(e, req, NET_WAIT, () => caches.match('./index.html'), res => {
        if (res && res.ok && res.type === 'basic') { const copy = res.clone(); caches.open(VERSION).then(c => c.put('./index.html', copy)); }
      }));
      return;
    }
    // autres pages (offres, politique) : réseau d'abord, copie hors connexion (inchangé)
    e.respondWith(fetch(req).catch(() => caches.match(req).then(hit => hit || caches.match('./index.html'))));
    return;
  }

  // Polices Google : copie locale, mise à jour en arrière-plan.
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(
      caches.open(FONTS).then(cache =>
        cache.match(req).then(hit => {
          const net = fetch(req).then(res => { cache.put(req, res.clone()); return res; }).catch(() => hit);
          return hit || net;
        })
      )
    );
    return;
  }

  // config.js : depuis le réseau (modifiable sans republier le reste), dans les 3 secondes de l'ouverture en cours ;
  // si la page a déjà épuisé l'attente (réseau lent), la copie tout de suite et la mise à jour en arrière-plan.
  if (url.origin === location.origin && url.pathname.endsWith('/config.js')) {
    const now = Date.now(), left = deadline - now;
    const wait = left > 0 ? left : (now - deadline < 10000 ? 0 : NET_WAIT);
    e.respondWith(netOrCopy(e, req, wait, () => caches.match(req), res => {
      if (res && res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
    }));
    return;
  }

  // Fichiers de l'application : copie locale d'abord.
  if (url.origin === location.origin) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res && res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
      return res;
    })));
  }
});
