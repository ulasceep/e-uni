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
  { href: "/canli", ad: "Canlı dersler", ikon: "video" },
];

/**
 * Bölüm içi menü ve sayfa içeriği: geniş ekranda menü solda dikey durur (Yönetim gibi),
 * telefonda üstte yana kayan sekmeler olarak kalır. Etkin sekmeyi sayfa bildirir.
 */
export default function AltMenu({ ogeler, aktif, children }: { ogeler: AltMenuOgesi[]; aktif: string; children: React.ReactNode }) {
  if (!ogeler.length) return <>{children}</>;
  return (
    <div className="lg:grid lg:grid-cols-[210px_minmax(0,1fr)] lg:items-start lg:gap-8">
      <nav aria-label="Bölüm menüsü" className="-mx-1 mb-6 overflow-x-auto px-1 pb-2 pt-1 lg:sticky lg:top-24 lg:mx-0 lg:mb-0 lg:overflow-visible lg:p-0">
        <ul className="flex gap-2 lg:flex-col lg:gap-1 lg:rounded-2xl lg:bg-yuzey lg:p-2 lg:shadow-kart">
          {ogeler.map((o) => {
            const etkin = aktif === o.href;
            return (
              <li key={o.href} className="shrink-0">
                <Link href={o.href} aria-current={etkin ? "page" : undefined}
                  className={`flex items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-colors lg:gap-2 lg:rounded-xl lg:border-0 lg:px-3 ${etkin ? "bg-dugme text-white" : "border border-mavi-100 bg-yuzey text-slate-600 hover:text-mavi-700 lg:hover:bg-mavi-50"}`}>
                  <Ikon ad={o.ikon} boyut={16} />{o.ad}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <div className="min-w-0">{children}</div>
    </div>
  );
}
