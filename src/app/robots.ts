import type { MetadataRoute } from "next";

const site = process.env.NEXT_PUBLIC_SITE_URL ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

// Yalnızca tanıtım sayfaları dizine eklenir; öğrenci ve yönetim sayfaları kapalı.
// Ortam değişkenine (test modu) göre her istekte üretilir.
export const dynamic = "force-dynamic";
export default function robots(): MetadataRoute.Robots {
  if (process.env.SITE_SIFRESI || process.env.SITE_KAPALI === "1") return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: ["/", "/uyelik", "/rehber", "/kvkk", "/sozlesme", "/iletisim", "/iade"], disallow: ["/api/", "/admin", "/panel", "/sinav", "/profil", "/odeme"] },
    sitemap: `${site}/sitemap.xml`,
  };
}
