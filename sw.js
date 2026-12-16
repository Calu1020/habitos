// Opcional: permite mostrar notificaciones en Android (súbelo junto a index.html)
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(clients.openWindow('./'));
});
