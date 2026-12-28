/* Nutrii2 sin internet: guarda la app en el celular la primera vez y la abre desde ahí.
   VERSION cambia sola en cada armado; así entra la versión nueva y se borra la anterior. */
const VERSION = 'nutrii2-a592718f95';
const ARCHIVOS = ['./', 'icono.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(ARCHIVOS.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('nutrii2-') && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(caches.open(VERSION).then(c => c.match(r.mode === 'navigate' ? './' : r)).then(g => g || fetch(r)));
});
