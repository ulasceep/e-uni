import type { NextConfig } from "next";

// İçerik Güvenlik Politikası: sayfaya sızdırılmaya çalışılan yabancı kodun çalışmasını ve verinin dışarı gönderilmesini engeller.
// Yalnızca sitenin kendisine, Supabase'e, PayTR ödeme çerçevesine ve ders videosu sağlayıcılarına izin verilir.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === "production" ? "" : " 'unsafe-eval'"}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  "connect-src 'self' https://*.supabase.co",
  // Ödeme çerçevesi içinde bankanın 3D Secure sayfalarına geçilebildiği için çerçevelerde tüm HTTPS adreslerine izin verilir
  "frame-src https:",
  "media-src 'self' https: blob:",
  "worker-src 'self'",
  "manifest-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self' https://www.paytr.com",
  "frame-ancestors 'none'",
].join("; ");

const guvenlikBasliklari = [
  { key: "Content-Security-Policy", value: csp },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Admin panelindeki "İçeriği yükle" düğmesi soru dosyalarını sunucuda okur;
  // Vercel'in bu dosyaları paketlemesi için açıkça belirtilir.
  outputFileTracingIncludes: {
    "/api/admin/icerik-yukle": ["./icerik/**/*"],
    "/api/cron/icerik": ["./icerik/**/*"],
  },
  async headers() {
    return [
      { source: "/:yol*", headers: guvenlikBasliklari },
      // Kullanıcı fotoğrafları en sıkı politikayla sunulur (aynı anahtarlı sonraki kural öncekini ezer)
      { source: "/api/kampus/gorsel/:id", headers: [{ key: "Content-Security-Policy", value: "default-src 'none'; sandbox" }] },
      // Service worker her zaman güncel sürümle gelsin
      { source: "/sw.js", headers: [{ key: "Cache-Control", value: "no-cache, no-store, must-revalidate" }, { key: "Service-Worker-Allowed", value: "/" }] },
    ];
  },
};

export default nextConfig;
