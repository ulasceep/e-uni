import type { MetadataRoute } from "next";

// Telefona "uygulama gibi" kurulum (PWA) ve iPhone'da bildirim desteği için
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "e-üni · Sınav hazırlık",
    short_name: "e-üni",
    description: "Hafta hafta testler, örnek vize ve final, yanlış defteri ve kişisel çalışma planı.",
    lang: "tr",
    start_url: "/panel",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#f3f9ff",
    theme_color: "#3e9bf2",
    categories: ["education"],
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      { name: "Çalışma planım", url: "/takvim", icons: [{ src: "/icon-192.png", sizes: "192x192" }] },
      { name: "Yanlış defterim", url: "/yanlislar", icons: [{ src: "/icon-192.png", sizes: "192x192" }] },
      { name: "Sınav oluştur", url: "/testler", icons: [{ src: "/icon-192.png", sizes: "192x192" }] },
    ],
  };
}
