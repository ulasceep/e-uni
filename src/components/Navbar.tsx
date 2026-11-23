"use client";

import Link from "next/link";
import { useState } from "react";

const linkler = [
  { href: "/dersler", ad: "Dersler" },
  { href: "/testler", ad: "Testler" },
  { href: "/notlar", ad: "Notlar" },
  { href: "/panel", ad: "İlerlemem" },
];

export default function Navbar() {
  const [acik, setAcik] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-lacivert-800 text-white shadow">
      <nav className="kapsayici flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-serif text-2xl font-bold">
          <span className="grid h-8 w-8 place-items-center rounded bg-altin-500 text-lg text-lacivert-900">e</span>
          <span>
            e-<span className="text-altin-400">üni</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {linkler.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="text-lacivert-100 transition hover:text-altin-300">
                {l.ad}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/giris" className="btn-altin py-2 text-sm">
              Giriş Yap
            </Link>
          </li>
        </ul>

        <button
          className="md:hidden rounded p-2 hover:bg-lacivert-700"
          aria-label="Menüyü aç/kapat"
          onClick={() => setAcik(!acik)}
        >
          <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
            {acik ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </nav>

      {acik && (
        <ul className="kapsayici flex flex-col gap-1 pb-4 md:hidden">
          {linkler.map((l) => (
            <li key={l.href}>
              <Link href={l.href} onClick={() => setAcik(false)} className="block rounded px-3 py-2 hover:bg-lacivert-700">
                {l.ad}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/giris" onClick={() => setAcik(false)} className="btn-altin mt-2 w-full">
              Giriş Yap
            </Link>
          </li>
        </ul>
      )}
    </header>
  );
}
