// Service worker d'addio (6/12/2026): la web app di Life Quest non c'è più, resta solo la pagina d'addio.
// I telefoni che avevano la web app installata scaricano questo file al posto del vecchio: toglie le copie
// salvate dell'app, si cancella da solo e ricarica le pagine aperte, che così arrivano dalla rete.
// Non tocca localStorage né IndexedDB: i dati del Lume restano lì finché non li salva dalla pagina d'addio.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    try { for (const key of await caches.keys()) await caches.delete(key); } catch (_) {}
    try { await self.registration.unregister(); } catch (_) {}
    try {
      const pages = await self.clients.matchAll({ type: 'window' });
      for (const page of pages) { try { page.navigate(page.url); } catch (_) {} }
    } catch (_) {}
  })());
});
