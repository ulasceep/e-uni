"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export type AltMenuOgesi = { href: string; ad: string; ikon: string };

// Üst menüde tek başlık altında toplanan sayfalar (ör. Asistan → İlerlemem, Yanlışlarım, Not asistanı)
export const ASISTAN_MENUSU: AltMenuOgesi[] = [
  { href: "/asistan", ad: "Genel bakış", ikon: "✦" },
  { href: "/panel", ad: "İlerlemem", ikon: "📈" },
  { href: "/yanlislar", ad: "Yanlışlarım", ikon: "✎" },
  { href: "/asistan/notlar", ad: "Not asistanı", ikon: "📄" },
];
export const DERS_MENUSU: AltMenuOgesi[] = [
  { href: "/dersler", ad: "Derslerim", ikon: "📚" },
  { href: "/notlar", ad: "Konu anlatımları", ikon: "📝" },
];

/** Bölüm içi sekme çubuğu. En uzun eşleşen adres etkin sayılır (/asistan ile /asistan/notlar karışmaz). */
export default function AltMenu({ ogeler }: { ogeler: AltMenuOgesi[] }) {
  const yol = usePathname();
  const eslesen = ogeler
    .filter((o) => yol === o.href || yol.startsWith(o.href + "/"))
    .sort((a, b) => b.href.length - a.href.length)[0];
  return (
    <nav aria-label="Bölüm menüsü" className="-mx-1 mb-6 flex gap-2 overflow-x-auto px-1 pb-2 pt-1">
      {ogeler.map((o) => {
        const etkin = eslesen?.href === o.href;
        return (
          <Link key={o.href} href={o.href} aria-current={etkin ? "page" : undefined}
            className={`flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-sm font-bold transition ${etkin ? "bg-mavi-500 text-white shadow-kabarik" : "bg-white text-slate-600 shadow-kart hover:text-mavi-700"}`}>
            <span aria-hidden>{o.ikon}</span>{o.ad}
          </Link>
        );
      })}
    </nav>
  );
}
