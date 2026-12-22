"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const SEKMELER = [
  { href: "/admin", ad: "Genel bakış" },
  { href: "/admin/basvuru", ad: "Başvuru paneli" },
  { href: "/admin/rapor", ad: "Kanıt raporu" },
  { href: "/admin/ziyaretciler", ad: "Ziyaretçiler" },
  { href: "/admin/ogrenciler", ad: "Öğrenciler" },
  { href: "/admin/odemeler", ad: "Ödemeler" },
  { href: "/admin/paketler", ad: "Paketler" },
  { href: "/admin/icerik", ad: "İçerik" },
  { href: "/admin/istekler", ad: "İstekler" },
  { href: "/admin/hatalar", ad: "Hata ve telif" },
  { href: "/admin/bekleme", ad: "Bekleme listesi" },
  { href: "/admin/satis", ad: "Satış" },
  { href: "/admin/indirim", ad: "İndirim kodları" },
  { href: "/admin/canli", ad: "Canlı dersler" },
  { href: "/admin/duyurular", ad: "Duyurular" },
  { href: "/admin/ayarlar", ad: "Ayarlar" },
  { href: "/admin/kayitlar", ad: "İşlem kaydı" },
  { href: "/admin/kampus", ad: "Kampüs" },
];

/** Geniş ekranda solda dikey menü, telefonda üstte yana kayan sekmeler */
export default function AdminSekmeler() {
  const yol = usePathname();
  const aktifMi = (href: string) => (href === "/admin" ? yol === "/admin" : yol.startsWith(href));
  return (
    <nav className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0 lg:sticky lg:top-24 lg:overflow-visible" aria-label="Yönetim bölümleri">
      <ul className="flex w-max gap-1 rounded-full bg-yuzey p-1 shadow-kart lg:w-full lg:flex-col lg:rounded-2xl lg:p-2">
        {SEKMELER.map((s) => {
          const aktif = aktifMi(s.href);
          return (
            <li key={s.href}>
              <Link href={s.href} aria-current={aktif ? "page" : undefined} className={`block whitespace-nowrap rounded-full px-4 py-2 text-sm font-bold transition lg:rounded-xl lg:px-3 ${aktif ? "bg-dugme text-white" : "text-slate-600 hover:bg-mavi-50"}`}>
                {s.ad}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
