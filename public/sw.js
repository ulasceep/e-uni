// e-üni service worker: yalnızca bildirimler içindir (çevrimdışı önbellekleme yapmaz,
// böylece kullanıcı her zaman sitenin güncel sürümünü görür).
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

self.addEventListener("push", (e) => {
  let v = {};
  try {
    v = e.data ? e.data.json() : {};
  } catch {
    v = { govde: e.data ? e.data.text() : "" };
  }
  e.waitUntil(
    self.registration.showNotification(v.baslik || "e-üni", {
      body: v.govde || "",
      icon: "/icon-192.png",
      badge: "/rozet-96.png",
      tag: v.etiket || "e-uni",
      lang: "tr",
      data: { href: v.href || "/takvim" },
    }),
  );
});

self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const hedef = new URL((e.notification.data && e.notification.data.href) || "/", self.location.origin).href;
  e.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((pencereler) => {
      for (const p of pencereler) {
        if (p.url.startsWith(self.location.origin) && "focus" in p) {
          if ("navigate" in p) p.navigate(hedef);
          return p.focus();
        }
      }
      return self.clients.openWindow(hedef);
    }),
  );
});
