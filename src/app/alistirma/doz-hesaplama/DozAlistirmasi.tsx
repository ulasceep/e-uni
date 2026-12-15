"use client";

import { useEffect, useRef, useState } from "react";
import { cevapOku, DOZ_TURLERI, dozSorusu, sayi, type DozSorusu, type DozTuru } from "@/lib/dozSorulari";

export default function DozAlistirmasi() {
  const [tur, setTur] = useState<DozTuru | null>(null);
  const [soru, setSoru] = useState<DozSorusu | null>(null);
  const [girdi, setGirdi] = useState("");
  const [sonuc, setSonuc] = useState<"dogru" | "yanlis" | null>(null);
  const [uyari, setUyari] = useState("");
  const [skor, setSkor] = useState({ dogru: 0, toplam: 0 });
  const alan = useRef<HTMLInputElement>(null);

  // Rastgele sayılar yalnızca tarayıcıda üretilir (sunucu çıktısıyla çakışmasın)
  useEffect(() => { setSoru(dozSorusu()); }, []);

  function yeni(t: DozTuru | null = tur) {
    setSoru(dozSorusu(t ?? undefined));
    setGirdi(""); setSonuc(null); setUyari("");
    alan.current?.focus();
  }

  function kontrol(e: React.FormEvent) {
    e.preventDefault();
    if (!soru || sonuc) return;
    const x = cevapOku(girdi);
    if (x === null) return setUyari("Yalnızca sayı yaz (ör. 2,5).");
    const dogru = Math.abs(x - soru.cevap) <= soru.tolerans + 1e-9;
    setSonuc(dogru ? "dogru" : "yanlis");
    setUyari("");
    setSkor((s) => ({ dogru: s.dogru + (dogru ? 1 : 0), toplam: s.toplam + 1 }));
  }

  return (
    <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_260px]">
      <div className="kart p-6 sm:p-8">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Soru türü">
          {[{ tur: null, ad: "Karışık" }, ...DOZ_TURLERI].map((t) => (
            <button key={t.ad} type="button" aria-pressed={tur === t.tur} onClick={() => { setTur(t.tur); yeni(t.tur); }}
              className={`rounded-full px-3.5 py-1.5 text-sm font-semibold transition ${tur === t.tur ? "bg-mavi-700 text-white" : "bg-mavi-50 text-mavi-800 hover:bg-mavi-100"}`}>
              {t.ad}
            </button>
          ))}
        </div>

        {soru && (
          <form onSubmit={kontrol} className="mt-6">
            <p className="text-sm font-bold text-mavi-600">{DOZ_TURLERI.find((t) => t.tur === soru.tur)?.ad}</p>
            <p className="mt-1 text-lg font-semibold leading-relaxed text-mavi-900">{soru.metin}</p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <label htmlFor="doz-cevap" className="sr-only">Cevabın</label>
              <input id="doz-cevap" ref={alan} inputMode="decimal" autoComplete="off" value={girdi} onChange={(e) => setGirdi(e.target.value)} disabled={sonuc !== null}
                className="giris-alani w-40 text-lg tabular-nums" placeholder="Cevap" />
              <span className="font-semibold text-slate-600">{soru.birim}</span>
              {sonuc === null
                ? <button type="submit" className="btn-ana text-sm">Kontrol et</button>
                : <button type="button" onClick={() => yeni()} className="btn-ana text-sm">Yeni soru →</button>}
            </div>
            {uyari && <p className="mt-2 text-sm text-seftali-koyu" role="alert">{uyari}</p>}
          </form>
        )}

        {soru && sonuc && (
          <div className={`mt-6 rounded-2xl p-5 ${sonuc === "dogru" ? "bg-nane text-nane-koyu" : "bg-seftali text-seftali-koyu"}`} role="status">
            <p className="font-bold">{sonuc === "dogru" ? "Doğru." : `Doğru cevap: ${sayi(soru.cevap)} ${soru.birim}`}</p>
            <ol className="mt-2 space-y-1 text-sm text-slate-800">
              {soru.cozum.map((c) => <li key={c} className="tabular-nums">{c}</li>)}
            </ol>
          </div>
        )}
      </div>

      <aside className="kart h-fit">
        <p className="text-sm font-bold">Bu oturum</p>
        <p className="mt-1 text-3xl font-bold tabular-nums">{skor.dogru} / {skor.toplam}</p>
        <p className="text-sm text-slate-600">doğru</p>
        <p className="mt-4 text-sm text-slate-600">Ondalık için virgül kullanabilirsin (2,5). Damla hızında en yakın tam sayıya yuvarla.</p>
      </aside>
    </div>
  );
}
