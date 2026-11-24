"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";

/**
 * Sayfa geçişlerinde üstte ince bir ilerleme çubuğu: bağlantıya basıldığı an görünür,
 * yeni sayfa geldiğinde tamamlanıp kaybolur. Sunucu yanıtı beklenirken ekran donmuş gibi görünmez.
 */
export default function GecisCubugu() {
  const yol = usePathname();
  const sorgu = useSearchParams();
  const [durum, setDurum] = useState<"yok" | "yukleniyor" | "bitti">("yok");
  const zamanlayici = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const tikla = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const hedef = new URL(a.href, location.href);
      if (hedef.origin !== location.origin) return;
      if (hedef.pathname === location.pathname && hedef.search === location.search) return;
      setDurum("yukleniyor");
    };
    document.addEventListener("click", tikla, true);
    return () => document.removeEventListener("click", tikla, true);
  }, []);

  // Yeni adres yüklendi: çubuğu tamamla ve gizle
  useEffect(() => {
    setDurum((d) => (d === "yukleniyor" ? "bitti" : d));
    if (zamanlayici.current) clearTimeout(zamanlayici.current);
    zamanlayici.current = setTimeout(() => setDurum("yok"), 350);
  }, [yol, sorgu]);

  if (durum === "yok") return null;
  return (
    <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-1 overflow-hidden">
      <div
        className={`h-full rounded-r-full bg-gradient-to-r from-mavi-400 via-mavi-500 to-lila-koyu shadow-[0_0_10px_rgba(62,155,242,.7)] ${
          durum === "yukleniyor" ? "animate-[gecis_8s_cubic-bezier(.1,.7,.2,1)_forwards]" : "w-full opacity-0 transition-opacity duration-300"
        }`}
      />
    </div>
  );
}
