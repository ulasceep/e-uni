import type { NextConfig } from "next";

const guvenlikBasliklari = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
  { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Admin panelindeki "İçeriği yükle" düğmesi soru dosyalarını sunucuda okur;
  // Vercel'in bu dosyaları paketlemesi için açıkça belirtilir.
  outputFileTracingIncludes: {
    "/api/admin/icerik-yukle": ["./icerik/**/*"],
  },
  async headers() {
    return [
      { source: "/:yol*", headers: guvenlikBasliklari },
      // Service worker her zaman güncel sürümle gelsin
      { source: "/sw.js", headers: [{ key: "Cache-Control", value: "no-cache, no-store, must-revalidate" }, { key: "Service-Worker-Allowed", value: "/" }] },
    ];
  },
};

export default nextConfig;
