"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Logo from "./Logo";

const linkler = [
  { href: "/dersler", ad: "Dersler" },
  { href: "/testler", ad: "Testler" },
  { href: "/notlar", ad: "Notlar" },
  { href: "/panel", ad: "İlerlemem" },
];

export default function Navbar() {
  const [acik, setAcik] = useState(false);
  const yol = usePathname();
  const aktif = (href: string) => yol === href || yol.startsWith(href + "/");

  return (
    <header className="sticky top-0 z-40 border-b border-mavi-100 bg-white/80 backdrop-blur-md">
      <nav className="kapsayici flex h-16 items-center justify-between">
        <Link href="/" aria-label="e-üni ana sayfa"><Logo /></Link>

        <ul className="hidden items-center gap-1 md:flex">
          {linkler.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className={`rounded-full px-4 py-2 font-semibold transition ${aktif(l.href) ? "bg-mavi-100 text-mavi-700" : "text-slate-600 hover:bg-mavi-50 hover:text-mavi-700"}`}
              >
                {l.ad}
              </Link>
            </li>
          ))}
          <li className="ml-2">
            <Link href="/giris" className="btn-ana py-2 text-sm">Giriş Yap</Link>
          </li>
        </ul>

        <button className="rounded-full p-2 text-mavi-800 hover:bg-mavi-50 md:hidden" aria-label="Menüyü aç/kapat" aria-expanded={acik} onClick={() => setAcik(!acik)}>
          <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {acik ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </nav>

      {acik && (
        <ul className="kapsayici flex flex-col gap-1 pb-4 md:hidden">
          {linkler.map((l) => (
            <li key={l.href}>
              <Link href={l.href} onClick={() => setAcik(false)} className={`block rounded-2xl px-4 py-2.5 font-semibold ${aktif(l.href) ? "bg-mavi-100 text-mavi-700" : "text-slate-600 hover:bg-mavi-50"}`}>
                {l.ad}
              </Link>
            </li>
          ))}
          <li><Link href="/giris" onClick={() => setAcik(false)} className="btn-ana mt-2 w-full">Giriş Yap</Link></li>
        </ul>
      )}
    </header>
  );
}
