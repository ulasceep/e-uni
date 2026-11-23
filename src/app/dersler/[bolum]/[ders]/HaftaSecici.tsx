"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { MufredatHaftasi } from "@/lib/tipler";

const hazirSecimler = [
  { ad: "Vize (1-7)", haftalar: [1, 2, 3, 4, 5, 6, 7] },
  { ad: "Final (8-14)", haftalar: [8, 9, 10, 11, 12, 13, 14] },
  { ad: "Tümü", haftalar: Array.from({ length: 14 }, (_, i) => i + 1) },
];

export default function HaftaSecici({ dersId, haftalar }: { dersId: string; haftalar: MufredatHaftasi[] }) {
  const [secili, setSecili] = useState<Set<number>>(new Set());
  const [acik, setAcik] = useState<number | null>(null);

  const sorgu = useMemo(() => [...secili].sort((a, b) => a - b).join(","), [secili]);

  const degistir = (h: number) =>
    setSecili((s) => {
      const y = new Set(s);
      if (y.has(h)) y.delete(h);
      else y.add(h);
      return y;
    });

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
      <ol className="space-y-3">
        {haftalar.map((h) => {
          const isaretli = secili.has(h.hafta);
          const vize = h.hafta <= 7;
          return (
            <li key={h.hafta} className={`kart p-0 transition ${isaretli ? "border-altin-400 ring-1 ring-altin-400" : ""}`}>
              <div className="flex items-center gap-4 p-4">
                <input
                  type="checkbox"
                  checked={isaretli}
                  onChange={() => degistir(h.hafta)}
                  aria-label={`${h.hafta}. haftayı sınav kapsamına ekle`}
                  className="h-5 w-5 shrink-0 accent-altin-500"
                />
                <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg text-sm font-bold ${vize ? "bg-lacivert-800 text-altin-400" : "bg-altin-500 text-lacivert-900"}`}>
                  {h.hafta}
                </span>
                <button onClick={() => setAcik(acik === h.hafta ? null : h.hafta)} className="flex flex-1 items-center justify-between gap-2 text-left">
                  <span className="font-semibold">{h.baslik}</span>
                  <span className="text-lacivert-400" aria-hidden>{acik === h.hafta ? "−" : "+"}</span>
                </button>
              </div>
              {acik === h.hafta && (
                <div className="grid gap-4 border-t border-krem-200 p-4 text-sm sm:grid-cols-2">
                  <div>
                    <p className="font-semibold text-lacivert-600">Alt konular</p>
                    <ul className="mt-1 list-disc pl-5 text-lacivert-700">{h.altKonular.map((k) => <li key={k}>{k}</li>)}</ul>
                  </div>
                  <div>
                    <p className="font-semibold text-lacivert-600">Öğrenme hedefleri</p>
                    <ul className="mt-1 list-disc pl-5 text-lacivert-700">{h.ogrenmeHedefleri.map((k) => <li key={k}>{k}</li>)}</ul>
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ol>

      <aside className="lg:sticky lg:top-24 lg:self-start">
        <div className="kart">
          <p className="font-serif text-lg font-bold">Sınav kapsamı</p>
          <p className="mt-1 text-sm text-lacivert-400">Hocanın açıkladığı haftaları işaretle.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {hazirSecimler.map((s) => (
              <button key={s.ad} onClick={() => setSecili(new Set(s.haftalar))} className="rounded-full border border-lacivert-200 px-3 py-1 text-xs font-semibold hover:border-altin-400 hover:bg-krem-100">
                {s.ad}
              </button>
            ))}
            {secili.size > 0 && (
              <button onClick={() => setSecili(new Set())} className="rounded-full px-3 py-1 text-xs font-semibold text-lacivert-400 hover:text-lacivert-800">
                Temizle
              </button>
            )}
          </div>
          <p className="mt-4 text-sm">
            <b>{secili.size}</b> hafta seçili{secili.size > 0 && <span className="text-lacivert-400"> ({sorgu})</span>}
          </p>
          <div className="mt-4 flex flex-col gap-2">
            {secili.size === 0 ? (
              <>
                <span className="btn-altin pointer-events-none opacity-50">Test oluştur</span>
                <span className="btn-cerceve pointer-events-none opacity-50">Notları aç</span>
              </>
            ) : (
              <>
                <Link href={`/testler?ders=${dersId}&haftalar=${sorgu}`} className="btn-altin">Test oluştur</Link>
                <Link href={`/notlar?ders=${dersId}&haftalar=${sorgu}`} className="btn-cerceve">Notları aç</Link>
              </>
            )}
          </div>
        </div>
      </aside>
    </div>
  );
}
