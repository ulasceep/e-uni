"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Sayfa görüntülemelerini yönetim paneli için sayar. Çerez kullanmaz, kişiyi tanımaz: sunucu yalnızca
 * gün içinde aynı ziyaretçiyi ayırt eden ve her gün değişen bir özet tutar.
 */
export default function ZiyaretSayaci() {
  const yol = usePathname();
  useEffect(() => {
    if (!yol || yol.startsWith("/admin")) return;
    const p = new URLSearchParams(window.location.search);
    const veri = JSON.stringify({ yol, yonlendiren: document.referrer || undefined, kaynak: p.get("utm_source") || p.get("ref") || undefined });
    try {
      if (!navigator.sendBeacon?.("/api/ziyaret", new Blob([veri], { type: "application/json" }))) {
        fetch("/api/ziyaret", { method: "POST", headers: { "content-type": "application/json" }, body: veri, keepalive: true }).catch(() => {});
      }
    } catch { /* sayım başarısız olsa da sayfa etkilenmez */ }
  }, [yol]);
  return null;
}
