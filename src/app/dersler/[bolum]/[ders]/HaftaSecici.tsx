"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import type { MufredatHaftasi } from "@/lib/tipler";
import DersVideolari from "@/components/DersVideosu";

const hazirSecimler = [
  { ad: "Vize (1-7)", haftalar: [1, 2, 3, 4, 5, 6, 7] },
  { ad: "Final (8-14)", haftalar: [8, 9, 10, 11, 12, 13, 14] },
  { ad: "Tümü", haftalar: Array.from({ length: 14 }, (_, i) => i + 1) },
];

export default function HaftaSecici({ dersId, dersHref, haftalar, ilkAcik, soruluHaftalar = null, ucretsizHafta = null }: {
  dersId: string; dersHref: string; haftalar: (Omit<MufredatHaftasi, "not"> & { notVar: boolean })[]; ilkAcik?: number; soruluHaftalar?: number[] | null;
  /** Üyeliği olmayan öğrenci: yalnızca bu hafta açık (ücretsiz deneme); null = tüm haftalar açık */
  ucretsizHafta?: number | null;
}) {
  const kilitli = (h: number) => ucretsizHafta !== null && h !== ucretsizHafta;
  const [secili, setSecili] = useState<Set<number>>(new Set(ilkAcik ? [ilkAcik] : []));
  const [acik, setAcik] = useState<number | null>(ilkAcik ?? null);
  const bakilan = useRef(new Set<number>());

  const kaydet = (h: number) => {
    if (bakilan.current.has(h)) return;
    bakilan.current.add(h);
    fetch("/api/takip", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ dersId, hafta: h, tur: "mufredat" }), keepalive: true }).catch(() => {});
  };

  // Plandan "konuyu çalış" ile gelindiyse o hafta açık gelir ve görüntüleme kaydedilir
  useEffect(() => {
    if (!ilkAcik) return;
    kaydet(ilkAcik);
    document.getElementById(`hafta-${ilkAcik}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ilkAcik]);

  // Konuya bakıldığını asistan için kaydet (sayfa başına hafta başına bir kez)
  const ac = (h: number) => {
    setAcik(acik === h ? null : h);
    if (acik !== h) kaydet(h);
  };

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
            <li key={h.hafta} id={`hafta-${h.hafta}`} className={`kart scroll-mt-24 p-0 transition ${isaretli ? "border-mavi-300 ring-2 ring-mavi-200" : ""}`}>
              <div className="flex items-center gap-3 p-3 sm:gap-4 sm:p-4">
                {!kilitli(h.hafta) && ucretsizHafta === null && (
                  <input
                    type="checkbox"
                    checked={isaretli}
                    onChange={() => degistir(h.hafta)}
                    aria-label={`${h.hafta}. haftayı sınav kapsamına ekle`}
                    className="h-5 w-5 shrink-0 accent-mavi-500"
                  />
                )}
                <button onClick={() => ac(h.hafta)} aria-expanded={acik === h.hafta} className="flex min-w-0 flex-1 items-center gap-3 text-left sm:gap-4">
                  <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-2xl text-sm font-extrabold ${kilitli(h.hafta) ? "bg-mavi-50 text-slate-500" : vize ? "bg-lila text-lila-koyu" : "bg-seftali text-seftali-koyu"}`}>
                    {h.hafta}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className={`block font-semibold leading-snug ${kilitli(h.hafta) ? "text-slate-600" : ""}`}>
                      {h.baslik}
                      {ucretsizHafta === h.hafta && <span className="etiket ml-2 bg-nane align-middle text-nane-koyu">Ücretsiz</span>}
                    </span>
                    {(h.notVar || (h.videolar?.length ?? 0) > 0) && (
                      <span className="mt-0.5 block text-xs font-semibold text-slate-500">
                        {[h.notVar && "📖 Ders notu", h.videolar?.length && "▶ Video"].filter(Boolean).join(" · ")}
                      </span>
                    )}
                  </span>
                  <span className="shrink-0 text-slate-500" aria-hidden>{kilitli(h.hafta) ? "🔒" : acik === h.hafta ? "−" : "+"}</span>
                  {kilitli(h.hafta) && <span className="sr-only">(üyelikle açılır)</span>}
                </button>
              </div>
              {acik === h.hafta && (
                <div className="grid gap-4 border-t border-mavi-100 p-4 text-sm sm:grid-cols-2">
                  {kilitli(h.hafta) ? (
                  <div className="flex flex-wrap items-center gap-3 rounded-2xl bg-mavi-50 p-3 sm:col-span-2">
                    <span className="text-sm text-slate-600">Bu haftanın konu anlatımı ve testleri üyelikle açılır. {ucretsizHafta}. hafta ücretsiz.</span>
                    <Link href="/uyelik" className="btn-ana px-4 py-1.5 text-sm">Üyeliği incele</Link>
                  </div>
                  ) : (
                  <div className="flex flex-wrap gap-2 sm:col-span-2">
                    <Link href={`${dersHref}/hafta/${h.hafta}`} className={`${h.notVar ? "btn-ana" : "btn-cerceve"} px-5 py-2 text-sm`}>
                      📖 {h.notVar ? "Ders notunu oku" : "Konu sayfası"}
                    </Link>
                    {!soruluHaftalar || soruluHaftalar.includes(h.hafta) ? (
                      <Link href={`/testler?ders=${dersId}&haftalar=${h.hafta}&zorluk=kolay`} className="btn-cerceve px-5 py-2 text-sm">✎ Bu haftanın testi</Link>
                    ) : (
                      <span className="self-center text-xs text-slate-500">Bu haftanın soruları hazırlanıyor.</span>
                    )}
                  </div>
                  )}
                  <div>
                    <p className="font-semibold text-mavi-700">Alt konular</p>
                    <ul className="mt-1 list-disc pl-5 text-slate-600">{h.altKonular.map((k) => <li key={k}>{k}</li>)}</ul>
                  </div>
                  <div>
                    <p className="font-semibold text-mavi-700">Öğrenme hedefleri</p>
                    <ul className="mt-1 list-disc pl-5 text-slate-600">{h.ogrenmeHedefleri.map((k) => <li key={k}>{k}</li>)}</ul>
                  </div>
                  {h.videolar && h.videolar.length > 0 && (
                    <div className="sm:col-span-2"><DersVideolari videolar={h.videolar} /></div>
                  )}
                </div>
              )}
            </li>
          );
        })}
      </ol>

      <aside className={`lg:sticky lg:top-24 lg:self-start ${ucretsizHafta !== null ? "order-first lg:order-none" : ""}`}>
        {ucretsizHafta !== null ? (
          // Ücretsiz deneme: seçim yok, tek adım
          <div className="kart">
            <p className="baslik text-lg">🎁 Ücretsiz deneme</p>
            <p className="mt-1 text-sm text-slate-600">{ucretsizHafta}. haftanın konu anlatımı ve testi açık.</p>
            <div className="mt-4 flex flex-col gap-2">
              <Link href={`${dersHref}/hafta/${ucretsizHafta}`} className="btn-cerceve">📖 Konuyu oku</Link>
              {(!soruluHaftalar || soruluHaftalar.includes(ucretsizHafta)) && (
                <Link href={`/testler?ders=${dersId}&haftalar=${ucretsizHafta}&zorluk=kolay`} className="btn-ana">✎ Testi çöz</Link>
              )}
            </div>
            <p className="mt-4 text-xs text-slate-600">Tüm haftalar, örnek vize-final ve yanlış defteri: <Link href="/uyelik" className="font-bold text-mavi-700 underline">üyelik</Link></p>
          </div>
        ) : (
        <div className="kart">
          <p className="baslik text-lg">Sınav kapsamı</p>
          <p className="mt-1 text-sm text-slate-600">Hocanın açıkladığı haftaları işaretle, testini oluştur.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {hazirSecimler.map((s) => (
              <button key={s.ad} onClick={() => setSecili(new Set(s.haftalar))} className="rounded-full bg-mavi-50 px-3 py-1.5 text-xs font-bold text-mavi-700 hover:bg-mavi-100">
                {s.ad}
              </button>
            ))}
            {secili.size > 0 && (
              <button onClick={() => setSecili(new Set())} className="rounded-full px-3 py-1 text-xs font-semibold text-slate-600 hover:text-mavi-600">
                Temizle
              </button>
            )}
          </div>
          <p className="mt-4 text-sm">
            <b>{secili.size}</b> hafta seçili{secili.size > 0 && <span className="text-slate-600"> ({sorgu})</span>}
          </p>
          <div className="mt-4 flex flex-col gap-2">
            {secili.size === 0
              ? <button type="button" disabled className="btn-ana">Test oluştur</button>
              : <Link href={`/testler?ders=${dersId}&haftalar=${sorgu}`} className="btn-ana">Test oluştur</Link>}
          </div>
          <Link href="/takvim" className="mt-4 block text-center text-sm font-bold text-mavi-600 hover:underline">🗓️ Sınav tarihini takvime ekle</Link>
        </div>
        )}
      </aside>
    </div>
  );
}
