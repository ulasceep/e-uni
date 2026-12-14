import Link from "next/link";
import Ikon, { type IkonAdi } from "@/components/Ikon";

export type AltMenuOgesi = { href: string; ad: string; ikon: IkonAdi };

// Üst menüde tek başlık altında toplanan sayfalar (ör. Asistan → Yanlışlarım, Not asistanı)
export const ASISTAN_MENUSU: AltMenuOgesi[] = [
  { href: "/asistan", ad: "Genel bakış", ikon: "ampul" },
  { href: "/yanlislar", ad: "Yanlışlarım", ikon: "kalem" },
  { href: "/asistan/notlar", ad: "Not asistanı", ikon: "belge" },
];

export const BUGUN_MENUSU: AltMenuOgesi[] = [
  { href: "/panel", ad: "Bugün", ikon: "gunes" },
  { href: "/takvim", ad: "Sınav takvimi ve plan", ikon: "takvim" },
];

export const DERS_MENUSU: AltMenuOgesi[] = [
  { href: "/dersler", ad: "Derslerim", ikon: "kitap" },
  { href: "/testler", ad: "Test çöz", ikon: "onay" },
];

/** Bölüm içi sekme çubuğu (sunucuda çizilir; etkin sekmeyi sayfa bildirir) */
export default function AltMenu({ ogeler, aktif }: { ogeler: AltMenuOgesi[]; aktif: string }) {
  return (
    <nav aria-label="Bölüm menüsü" className="-mx-1 mb-6 flex gap-2 overflow-x-auto px-1 pb-2 pt-1">
      {ogeler.map((o) => {
        const etkin = aktif === o.href;
        return (
          <Link key={o.href} href={o.href} aria-current={etkin ? "page" : undefined}
            className={`flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${etkin ? "bg-dugme text-white" : "border border-mavi-100 bg-yuzey text-slate-600 hover:text-mavi-700"}`}>
            <Ikon ad={o.ikon} boyut={16} />{o.ad}
          </Link>
        );
      })}
    </nav>
  );
}
