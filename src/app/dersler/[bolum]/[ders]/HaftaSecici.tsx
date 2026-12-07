"use client";

import Link from "next/link";
import Ikon from "@/components/Ikon";
import { useEffect, useRef, useState } from "react";
import type { MufredatHaftasi } from "@/lib/tipler";
import DersVideolari from "@/components/DersVideosu";

export default function HaftaSecici({ dersId, dersHref, haftalar, ilkAcik, ucretsizHafta = null }: {
  dersId: string; dersHref: string; haftalar: (Omit<MufredatHaftasi, "not"> & { notVar: boolean })[]; ilkAcik?: number;
  /** Üyeliği olmayan öğrenci: yalnızca bu hafta açık (ücretsiz deneme); null = tüm haftalar açık */
  ucretsizHafta?: number | null;
}) {
  const kilitli = (h: number) => ucretsizHafta !== null && h !== ucretsizHafta;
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

  return (
    <div>
      {ucretsizHafta !== null && (
        <p className="mb-4 rounded-2xl bg-nane/60 p-3 text-sm text-slate-700">
          <Ikon ad="hediye" boyut={16} className="mr-1 align-[-3px] text-nane-koyu" /><b>{ucretsizHafta}. hafta ücretsiz.</b> Tüm haftalar için <Link href="/uyelik" className="font-bold text-mavi-700 underline">üyelik</Link>. Testleri <Link href="/testler" className="font-bold text-mavi-700 underline">Testler</Link> bölümünden çözebilirsin.
        </p>
      )}
      <ol className="space-y-3">
        {haftalar.map((h) => {
          const vize = h.hafta <= 7;
          return (
            <li key={h.hafta} id={`hafta-${h.hafta}`} className="kart scroll-mt-24 p-0">
              <div className="flex items-center gap-3 p-3 sm:gap-4 sm:p-4">
                <button onClick={() => ac(h.hafta)} aria-expanded={acik === h.hafta} className="flex min-w-0 flex-1 items-center gap-3 text-left sm:gap-4">
                  <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl text-sm font-semibold tabular-nums ${kilitli(h.hafta) ? "bg-mavi-50 text-slate-500" : vize ? "bg-mavi-100 text-mavi-700" : "bg-seftali text-seftali-koyu"}`}>
                    {h.hafta}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className={`block font-semibold leading-snug ${kilitli(h.hafta) ? "text-slate-600" : ""}`}>
                      {h.baslik}
                      {ucretsizHafta === h.hafta && <span className="etiket ml-2 bg-nane align-middle text-nane-koyu">Ücretsiz</span>}
                    </span>
                    {(h.notVar || (h.videolar?.length ?? 0) > 0) && (
                      <span className="mt-0.5 block text-xs font-semibold text-slate-500">
                        {[h.notVar && "Ders notu", h.videolar?.length && "Video"].filter(Boolean).join(" · ")}
                      </span>
                    )}
                  </span>
                  <span className="shrink-0 text-slate-500" aria-hidden>{kilitli(h.hafta) ? <Ikon ad="kilit" boyut={16} /> : acik === h.hafta ? "−" : "+"}</span>
                  {kilitli(h.hafta) && <span className="sr-only">(üyelikle açılır)</span>}
                </button>
              </div>
              {acik === h.hafta && (
                <div className="grid gap-4 border-t border-mavi-100 p-4 text-sm sm:grid-cols-2">
                  {kilitli(h.hafta) ? (
                  <div className="flex flex-wrap items-center gap-3 rounded-2xl bg-mavi-50 p-3 sm:col-span-2">
                    <span className="text-sm text-slate-600">Bu haftanın konu anlatımı üyelikle açılır. {ucretsizHafta}. hafta ücretsiz.</span>
                    <Link href="/uyelik" className="btn-ana px-4 py-1.5 text-sm">Üyeliği incele</Link>
                  </div>
                  ) : (
                  <div className="flex flex-wrap gap-2 sm:col-span-2">
                    <Link href={`${dersHref}/hafta/${h.hafta}`} className={`${h.notVar ? "btn-ana" : "btn-cerceve"} px-5 py-2 text-sm`}>
                      <Ikon ad="kitap" boyut={16} />{h.notVar ? "Ders notunu oku" : "Konu sayfası"}
                    </Link>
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

    </div>
  );
}
