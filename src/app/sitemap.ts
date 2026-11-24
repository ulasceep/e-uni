import type { MetadataRoute } from "next";

const site = process.env.NEXT_PUBLIC_SITE_URL ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${site}/uyelik`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site}/kayit`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${site}/kvkk`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${site}/sozlesme`, changeFrequency: "yearly", priority: 0.2 },
  ];
}
