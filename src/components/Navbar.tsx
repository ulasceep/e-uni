"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Logo from "./Logo";
import BildirimZili from "./BildirimZili";

export type NavKullanici = { ad: string; admin: boolean; uyelikAktif: boolean } | null;

// Telefonda alt sekme çubuğu: en sık kullanılan bölümler tek dokunuşla (diğerleri üst menüde kalır)
const ALT_SEKMELER = [
  { href: "/panel", ad: "Ana sayfa", ikon: <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z" /> },
  { href: "/dersler", ad: "Derslerim", ikon: <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5zM4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5" /> },
  { href: "/testler", ad: "Testler", ikon: <><path d="M9 11l3 3 8-8" /><path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9" /></> },
  { href: "/asistan", ad: "Asistan", ikon: <path d="M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9zM19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9z" /> },
  { href: "/kampus", ad: "Kampüs", ikon: <><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></> },
];
/** Sınav çözerken ve yönetim panelinde alt çubuk gösterilmez (dikkat dağıtmasın / yer kaplamasın) */
export const altCubukGizliMi = (yol: string) => yol.startsWith("/sinav/") || yol.startsWith("/admin") || yol === "/dersler/sec";

export default function Navbar({ kullanici }: { kullanici: NavKullanici }) {
  const [acik, setAcik] = useState(false);
  const yol = usePathname();
  // Bir başlığın altında toplanan sayfalar da o başlığı etkin gösterir
  const GRUPLAR: Record<string, string[]> = { "/dersler": ["/notlar"], "/asistan": ["/yanlislar"] };
  const eslesir = (href: string) => yol === href || yol.startsWith(href + "/");
  const aktif = (href: string) => eslesir(href) || (GRUPLAR[href] ?? []).some(eslesir);

  const linkler = kullanici
    ? [
        { href: "/dersler", ad: "Derslerim" },
        { href: "/testler", ad: "Testler" },
        { href: "/takvim", ad: "Takvim" },
        { href: "/asistan", ad: "Asistan" },
        { href: "/kampus", ad: "Kampüs" },
        ...(kullanici.admin ? [{ href: "/admin", ad: "Yönetim" }] : []),
      ]
    : [{ href: "/rehber", ad: "Ders rehberi" }, { href: "/uyelik", ad: "Üyelik" }];

  const linkSinif = (href: string, mobil = false) =>
    `${mobil ? "block rounded-2xl px-4 py-2.5" : "rounded-full px-3.5 py-2 text-[15px]"} font-semibold transition ${aktif(href) ? "bg-mavi-100 text-mavi-700 shadow-[inset_0_-2px_0_rgb(var(--marka-seftali))]" : "text-slate-600 hover:bg-mavi-50 hover:text-mavi-700"}`;

  const sag = kullanici ? (
    <>
      {!kullanici.uyelikAktif && !kullanici.admin && <Link href="/uyelik" onClick={() => setAcik(false)} className="btn-ana py-2 text-sm">Üyelik al</Link>}
      <Link href="/profil" onClick={() => setAcik(false)} aria-label="Hesabım" className={`flex items-center gap-2 rounded-full py-1 pl-1 pr-3 text-sm font-semibold transition ${aktif("/profil") ? "bg-mavi-100 text-mavi-700" : "text-slate-600 hover:bg-mavi-50"}`}>
        <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-mavi-300 to-lila-koyu text-xs font-extrabold text-white">{kullanici.ad.slice(0, 1).toLocaleUpperCase("tr-TR") || "?"}</span>
        <span className="max-w-[8rem] truncate">{kullanici.ad}</span>
      </Link>
    </>
  ) : (
    <>
      <Link href="/giris" onClick={() => setAcik(false)} className="rounded-full px-4 py-2 font-semibold text-slate-600 hover:bg-mavi-50">Giriş Yap</Link>
      <Link href="/kayit" onClick={() => setAcik(false)} className="btn-ana py-2 text-sm">Üye Ol</Link>
    </>
  );

  return (
    <>
    {kullanici && !altCubukGizliMi(yol) && (
      <nav aria-label="Hızlı geçiş" className="fixed inset-x-0 bottom-0 z-40 border-t border-mavi-100 bg-yuzey/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md xl:hidden">
        <ul className="mx-auto flex max-w-lg justify-around">
          {ALT_SEKMELER.map((s) => {
            const etkin = aktif(s.href);
            return (
              <li key={s.href} className="flex-1">
                <Link href={s.href} aria-current={etkin ? "page" : undefined}
                  className={`flex min-h-14 flex-col items-center justify-center gap-0.5 pt-1.5 text-[11px] font-bold transition ${etkin ? "text-mavi-700" : "text-slate-500 hover:text-mavi-700"}`}>
                  <span className={`grid h-7 w-12 place-items-center rounded-full transition ${etkin ? "bg-mavi-100" : ""}`}>
                    <svg aria-hidden width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{s.ikon}</svg>
                  </span>
                  {s.ad}
                  <span aria-hidden className={`h-1 w-1 rounded-full ${etkin ? "bg-marka-seftali" : "bg-transparent"}`} />
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    )}
    <header className="sticky top-0 z-40 border-b border-mavi-100 bg-yuzey/80 backdrop-blur-md">
        <div aria-hidden className="marka-serit" />
      <nav className="kapsayici flex h-16 items-center justify-between">
        <Link href={kullanici ? "/panel" : "/"} aria-label={kullanici ? "e-üni · Ana sayfam" : "e-üni · Ana sayfa"}><Logo /></Link>
        <div className="hidden items-center gap-1 xl:flex">
          <ul className="flex items-center gap-0.5">
            {linkler.map((l) => <li key={l.href}><Link href={l.href} className={linkSinif(l.href)}>{l.ad}</Link></li>)}
          </ul>
          <div className="ml-2 flex items-center gap-1">
            {kullanici && <BildirimZili />}
            {sag}
          </div>
        </div>
        <div className="flex items-center gap-1 xl:hidden">
          {kullanici && <BildirimZili />}
          <button className="rounded-full p-2 text-mavi-800 hover:bg-mavi-50" aria-label="Menüyü aç/kapat" aria-expanded={acik} onClick={() => setAcik(!acik)}>
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {acik ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </nav>
      {acik && (
        <div className="kapsayici pb-4 xl:hidden">
          <ul className="grid gap-1 sm:grid-cols-2">
            {linkler.map((l) => <li key={l.href}><Link href={l.href} onClick={() => setAcik(false)} className={linkSinif(l.href, true)}>{l.ad}</Link></li>)}
          </ul>
          <div className="mt-2 flex flex-wrap items-center gap-2">{sag}</div>
        </div>
      )}
    </header>
    </>
  );
}
