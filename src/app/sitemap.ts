import type { MetadataRoute } from "next";
import { rehberAdresleri, siteAdresi } from "@/lib/rehber";

// Ders rehberi sayfaları veritabanından üretildiği için her istekte hesaplanır
export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Açılış öncesi (önizleme) modunda site haritası boş: robots.txt de her şeyi kapatıyor
  if (process.env.SITE_SIFRESI || process.env.SITE_KAPALI === "1") return [];
  const site = siteAdresi();
  const rehber = await rehberAdresleri().catch(() => []);
  return [
    { url: `${site}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${site}/uyelik`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site}/kayit`, changeFrequency: "monthly", priority: 0.6 },
    ...rehber.map((y) => ({ url: `${site}${y}`, changeFrequency: "weekly" as const, priority: y === "/rehber" ? 0.8 : 0.6 })),
    { url: `${site}/akademisyen`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${site}/ornek-ders`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${site}/icerik-ilkeleri`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${site}/kvkk`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${site}/sozlesme`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${site}/iletisim`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${site}/iade`, changeFrequency: "yearly", priority: 0.2 },
  ];
}
