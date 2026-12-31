/* ReparaCel: recibe avisos Push del servidor y abre la ficha de la reparación. */
self.addEventListener('push', (event) => {
  let data = {};
  try { data = event.data ? event.data.json() : {}; } catch { data = {}; }
  const title = data.title || 'ReparaCel · Tu reparación sigue aquí';
  const options = {
    body: data.body || 'Puedes retomar tu cotización cuando quieras.',
    icon: '/logo-reparacel.png',
    badge: '/logo-reparacel.png',
    tag: data.tag || 'reparacel-recovery',
    data: { url: data.url || '/' },
    renotify: false
  };
  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const target = new URL(event.notification.data?.url || '/', self.location.origin).href;
  event.waitUntil((async () => {
    const windows = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const client of windows) {
      if ('focus' in client) {
        await client.focus();
        if ('navigate' in client && client.url !== target) await client.navigate(target);
        return;
      }
    }
    if (self.clients.openWindow) await self.clients.openWindow(target);
  })());
});
