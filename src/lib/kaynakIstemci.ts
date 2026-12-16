"use client";

/**
 * Kayıt kaynağı (hangi reklamdan / bağlantıdan gelindi) yalnızca sayfa belleğinde tutulur:
 * çerez ya da tarayıcı deposu kullanılmaz, sekme kapanınca kaybolur. Site içi gezinmede korunur.
 */
export type Kaynak = { kaynak?: string; ortam?: string; kampanya?: string; ref?: string; davet?: string; yonlendiren?: string; giris?: string };

let yakalanan: Kaynak | null = null;
const kisalt = (s: string | null) => (s ? s.trim().slice(0, 100) : undefined);

/** Siteye ilk girişte bir kez çağrılır (ilk temas kaydedilir, sonraki gezinmeler değiştirmez) */
export function kaynagiYakala() {
  if (yakalanan || typeof window === "undefined") return;
  const p = new URLSearchParams(window.location.search);
  let yonlendiren: string | undefined;
  try {
    const r = document.referrer ? new URL(document.referrer) : null;
    if (r && r.host !== window.location.host) yonlendiren = r.host;
  } catch { /* geçersiz yönlendiren */ }
  const k: Kaynak = {
    kaynak: kisalt(p.get("utm_source")), ortam: kisalt(p.get("utm_medium")), kampanya: kisalt(p.get("utm_campaign")),
    ref: kisalt(p.get("ref")), davet: kisalt(p.get("davet"))?.slice(0, 20), yonlendiren, giris: window.location.pathname.slice(0, 100),
  };
  yakalanan = Object.fromEntries(Object.entries(k).filter(([, v]) => v)) as Kaynak;
}

export const kaynakAl = (): Kaynak | null => (yakalanan && Object.keys(yakalanan).length ? yakalanan : null);
