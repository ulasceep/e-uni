"use client";

import { useEffect, useState } from "react";
import Ikon, { type IkonAdi } from "@/components/Ikon";

type Tema = "acik" | "koyu" | "sistem";
const SECENEKLER: { id: Tema; ad: string; aciklama: string; ikon: IkonAdi }[] = [
  { id: "acik", ad: "Açık", aciklama: "Beyaz ve açık mavi", ikon: "gunes" },
  { id: "koyu", ad: "Koyu", aciklama: "Gece çalışırken gözü yormaz", ikon: "ay" },
  { id: "sistem", ad: "Cihaza göre", aciklama: "Telefonun/bilgisayarın ayarını izler", ikon: "ekran" },
];

/** Hesabım > Görünüm: tema anında uygulanır ve çereze kaydedilir (1 yıl) */
export default function TemaSecici() {
  const [tema, setTema] = useState<Tema>("acik");
  useEffect(() => { setTema((document.documentElement.dataset.tema as Tema) || "acik"); }, []);
  const sec = (t: Tema) => {
    setTema(t);
    document.documentElement.dataset.tema = t;
    document.cookie = `tema=${t}; path=/; max-age=31536000; samesite=lax`;
  };
  return (
    <div className="kart mt-6">
      <p className="font-bold">Görünüm</p>
      <p className="mt-1 text-sm text-slate-500">Sitenin renk temasını seç. Bu cihazda hatırlanır.</p>
      <div role="radiogroup" aria-label="Tema" className="mt-4 grid gap-3 sm:grid-cols-3">
        {SECENEKLER.map((s) => (
          <button key={s.id} type="button" role="radio" aria-checked={tema === s.id} onClick={() => sec(s.id)}
            className={`group overflow-hidden rounded-2xl border-2 text-left transition ${tema === s.id ? "border-mavi-500" : "border-mavi-100 hover:border-mavi-300"}`}>
            {/* Küçük önizleme */}
            <span className={`block h-20 p-3 ${s.id === "koyu" ? "bg-[#0a111f]" : s.id === "acik" ? "bg-[#f3f9ff]" : "bg-gradient-to-r from-[#f3f9ff] from-50% to-[#0a111f] to-50%"}`}>
              <span className={`block h-3 w-2/3 rounded-full ${s.id === "koyu" ? "bg-[#1a2942]" : "bg-[#c9e3ff]"}`} />
              <span className={`mt-2 block h-8 rounded-xl ${s.id === "koyu" ? "bg-[#111b2e]" : "bg-white"} shadow`} />
            </span>
            <span className="flex items-center gap-2 px-3 py-2.5">
              <Ikon ad={s.ikon} className="text-mavi-600" />
              <span className="min-w-0">
                <span className="block text-sm font-bold">{s.ad}{tema === s.id ? " ✓" : ""}</span>
                <span className="block truncate text-xs text-slate-500">{s.aciklama}</span>
              </span>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
