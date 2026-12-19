/*
 * Limpieza del service worker de la web anterior (TapaTech).
 *
 * Los visitantes que ya tenían registrado /sw.js descargan este archivo al
 * volver al dominio: borra las cachés antiguas, se desregistra y recarga las
 * pestañas abiertas para que vean la nueva landing. El sitio Astro actual no
 * registra ningún service worker.
 */
self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.map((key) => caches.delete(key)));
      await self.registration.unregister();
      const clients = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
      await Promise.all(
        clients.map((client) => client.navigate(client.url).catch(() => undefined)),
      );
    })(),
  );
});
