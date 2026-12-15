import type { Instrumentation } from "next";

export function register() {}

/** Sunucuda yakalanmayan her hata: yöneticilere e-posta (bkz. src/lib/hataBildirimi.ts) */
export const onRequestError: Instrumentation.onRequestError = async (hata, istek, baglam) => {
  const digest = (hata as { digest?: string })?.digest ?? "";
  if (digest.startsWith("NEXT_") || digest === "DYNAMIC_SERVER_USAGE") return; // yönlendirme / bulunamadı: hata değil
  // Koşul bu biçimde kalmalı: derleyici edge sürümünden veritabanı kodunu böylece çıkarır
  if (process.env.NEXT_RUNTIME === "nodejs") {
    try {
      const { hataBildir } = await import("./lib/hataBildirimi");
      await hataBildir(hata, istek.path, istek.method, `${baglam.routeType} · ${baglam.routePath}`);
    } catch (e) {
      console.error("hata bildirimi gönderilemedi:", e);
    }
  }
};
