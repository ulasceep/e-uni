"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Logo from "./Logo";
import BildirimZili from "./BildirimZili";

export type NavKullanici = { ad: string; admin: boolean; uyelikAktif: boolean } | null;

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
    `${mobil ? "block rounded-2xl px-4 py-2.5" : "rounded-full px-3.5 py-2 text-[15px]"} font-semibold transition ${aktif(href) ? "bg-mavi-100 text-mavi-700" : "text-slate-600 hover:bg-mavi-50 hover:text-mavi-700"}`;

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
    <header className="sticky top-0 z-40 border-b border-mavi-100 bg-yuzey/80 backdrop-blur-md">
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
  );
}
