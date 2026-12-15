"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const SEKMELER = [
  { href: "/admin", ad: "Genel bakış" },
  { href: "/admin/ziyaretciler", ad: "Ziyaretçiler" },
  { href: "/admin/ogrenciler", ad: "Öğrenciler" },
  { href: "/admin/odemeler", ad: "Ödemeler" },
  { href: "/admin/paketler", ad: "Paketler" },
  { href: "/admin/icerik", ad: "İçerik" },
  { href: "/admin/istekler", ad: "İstekler" },
  { href: "/admin/hatalar", ad: "Soru hataları" },
  { href: "/admin/bekleme", ad: "Bekleme listesi" },
  { href: "/admin/satis", ad: "Satış" },
  { href: "/admin/indirim", ad: "İndirim kodları" },
  { href: "/admin/duyurular", ad: "Duyurular" },
  { href: "/admin/ayarlar", ad: "Ayarlar" },
  { href: "/admin/kampus", ad: "Kampüs" },
];

export default function AdminSekmeler() {
  const yol = usePathname();
  return (
    <nav className="mt-5 -mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0" aria-label="Yönetim bölümleri">
      <ul className="flex w-max gap-1 rounded-full bg-yuzey p-1 shadow-kart">
        {SEKMELER.map((s) => {
          const aktif = s.href === "/admin" ? yol === "/admin" : yol.startsWith(s.href);
          return (
            <li key={s.href}>
              <Link href={s.href} aria-current={aktif ? "page" : undefined} className={`block whitespace-nowrap rounded-full px-4 py-2 text-sm font-bold transition ${aktif ? "bg-dugme text-white" : "text-slate-600 hover:bg-mavi-50"}`}>
                {s.ad}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
