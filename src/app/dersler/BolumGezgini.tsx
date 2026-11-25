"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

type B = { id: string; ad: string; ikon: string; alan: string; duzey: "lisans" | "onlisans"; ders: number; hazir: number };
type Alan = { id: string; ad: string };

const sade = (s: string) => s.toLocaleLowerCase("tr-TR").replace(/[çğıöşü]/g, (c) => ({ ç: "c", ğ: "g", ı: "i", ö: "o", ş: "s", ü: "u" })[c] ?? c);
const PASTEL = ["bg-lila text-lila-koyu", "bg-nane text-nane-koyu", "bg-seftali text-seftali-koyu", "bg-limon text-limon-koyu", "bg-pembe text-pembe-koyu", "bg-mavi-100 text-mavi-700"];

/** Yönetici için tüm bölümler: arama, alan filtresi, yalnızca dersi olanlar */
export default function BolumGezgini({ bolumler, alanlar }: { bolumler: B[]; alanlar: Alan[] }) {
  const [q, setQ] = useState("");
  const [alan, setAlan] = useState("hepsi");
  const [dersli, setDersli] = useState(true);
  const liste = useMemo(() => {
    const k = sade(q.trim());
    return bolumler.filter((b) => (alan === "hepsi" || b.alan === alan) && (!dersli || b.ders > 0) && (!k || sade(b.ad).includes(k)));
  }, [bolumler, q, alan, dersli]);
  const toplamDersli = bolumler.filter((b) => b.ders > 0).length;

  return (
    <div>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Bölüm ara (ör. hemşirelik)" className="giris-alani max-w-sm" aria-label="Bölüm ara" />
        <label className="flex items-center gap-2 text-sm font-semibold text-slate-600">
          <input type="checkbox" checked={dersli} onChange={(e) => setDersli(e.target.checked)} className="h-4 w-4 accent-mavi-500" />
          Yalnızca dersi olanlar ({toplamDersli})
        </label>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {[{ id: "hepsi", ad: "Hepsi" }, ...alanlar].map((a) => (
          <button key={a.id} type="button" onClick={() => setAlan(a.id)} aria-pressed={alan === a.id}
            className={`rounded-full px-4 py-1.5 text-sm font-bold transition ${alan === a.id ? "bg-mavi-500 text-white" : "bg-yuzey text-mavi-700 shadow-kart hover:bg-mavi-50"}`}>
            {a.ad}
          </button>
        ))}
      </div>
      <p className="mt-4 text-sm text-slate-500">{liste.length} bölüm</p>
      {liste.length === 0 ? (
        <p className="kart mt-4 text-sm text-slate-600">Bu filtreyle bölüm yok.{dersli && " \"Yalnızca dersi olanlar\" seçeneğini kapatıp tekrar dene."}</p>
      ) : (
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {liste.slice(0, 300).map((b, i) => (
            <Link key={b.id} href={`/dersler/${b.id}`} className="kart group flex items-center gap-4 p-4 transition hover:-translate-y-0.5 hover:shadow-kabarik">
              <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl text-lg ${PASTEL[i % PASTEL.length]}`}>{b.ikon}</span>
              <span className="min-w-0">
                <span className="block font-semibold leading-snug group-hover:text-mavi-700">{b.ad}</span>
                <span className="text-xs text-slate-500">
                  {b.duzey === "onlisans" ? "Önlisans" : "Lisans"} · {b.ders ? `${b.ders} ders${b.hazir ? ` · ${b.hazir} içerikli` : ""}` : "ders yok"}
                </span>
              </span>
            </Link>
          ))}
        </div>
      )}
      {liste.length > 300 && <p className="mt-4 text-sm text-slate-500">İlk 300 bölüm gösteriliyor; aramayı daraltın.</p>}
    </div>
  );
}
