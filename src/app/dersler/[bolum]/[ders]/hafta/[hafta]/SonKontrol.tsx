"use client";

import Zengin from "@/components/Formul";
import Link from "next/link";
import { useState } from "react";
import SoruMetni from "@/components/SoruMetni";

export type KontrolSorusu = { id: string; metin: string; siklar: string[]; dogru: number; aciklama: string };

/** Not sonunda 3 kısa soru: anında doğru/yanlış, bitince yanlışlar yanlış defterine yazılır (dersId yoksa, örnek derste, kaydedilmez) */
export default function SonKontrol({ dersId, sorular }: { dersId?: string; sorular: KontrolSorusu[] }) {
  const [secimler, setSecimler] = useState<(number | null)[]>(() => sorular.map(() => null));
  const [durum, setDurum] = useState<"bekliyor" | "kaydedildi" | "hata">("bekliyor");
  const dogruSayisi = sorular.filter((q, i) => secimler[i] === q.dogru).length;

  async function sec(i: number, s: number) {
    const yeni = secimler.map((x, j) => (j === i ? s : x));
    setSecimler(yeni);
    if (dersId && yeni.every((x) => x !== null)) {
      const r = await fetch("/api/yanlislar/kontrol", {
        method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ dersId, cevaplar: sorular.map((q, j) => ({ soruId: q.id, secim: yeni[j] })) }),
      }).catch(() => null);
      setDurum(r?.ok ? "kaydedildi" : "hata");
    }
  }

  return (
    <section className="mt-10 rounded-3xl border border-mavi-100 bg-mavi-50/60 p-5 sm:p-8" aria-label="Anladın mı?">
      <p className="text-sm font-bold text-mavi-600">Anladın mı? · {sorular.length} kısa soru</p>
      <p className="mt-1 text-sm text-slate-600">Notu bitirdin; şimdi hatırlayıp hatırlamadığına bak.{dersId && " Yanlış yaptıkların yanlış defterine eklenir."}</p>
      <ol className="mt-6 space-y-8">
        {sorular.map((q, i) => {
          const secim = secimler[i];
          const cevaplandi = secim !== null;
          return (
            <li key={q.id}>
              <SoruMetni metin={`${i + 1}. ${q.metin}`} className="font-semibold text-mavi-900" />
              <div className="mt-3 grid gap-2">
                {q.siklar.map((s, k) => {
                  const stil = !cevaplandi
                    ? "border-mavi-100 bg-yuzey hover:border-mavi-300"
                    : k === q.dogru ? "border-nane-koyu/40 bg-nane text-nane-koyu" : k === secim ? "border-seftali-koyu/40 bg-seftali text-seftali-koyu" : "border-mavi-100 bg-yuzey opacity-60";
                  return (
                    <button key={k} type="button" disabled={cevaplandi} onClick={() => sec(i, k)} className={`rounded-2xl border px-4 py-2.5 text-left text-sm transition ${stil}`}>
                      {q.siklar.length === 5 && <b className="mr-2">{"ABCDE"[k]})</b>}<Zengin metin={s} />
                    </button>
                  );
                })}
              </div>
              {cevaplandi && (
                <div className="mt-3 text-sm">
                  <p className="font-bold">{secim === q.dogru ? "Doğru." : "Bu sefer olmadı."}</p>
                  {q.aciklama && <SoruMetni adimli metin={q.aciklama} className="mt-1 text-slate-700" />}
                </div>
              )}
            </li>
          );
        })}
      </ol>
      {secimler.every((x) => x !== null) && (
        <div className="mt-8 rounded-2xl bg-yuzey p-4">
          <p className="font-bold">{dogruSayisi} / {sorular.length} doğru</p>
          <p className="mt-1 text-sm text-slate-600">
            {durum === "hata" ? "Sonuç kaydedilemedi; yanlış defterine eklenmedi." : dogruSayisi === sorular.length ? "Bu haftayı iyi kavramışsın." : !dersId ? "Üye olduğunda yanlışların deftere eklenir ve birkaç gün içinde yeniden sorulur." : durum === "kaydedildi" ? "Yanlış yaptığın sorular yanlış defterine eklendi; birkaç gün içinde yeniden sorulacak." : "Kaydediliyor…"}
          </p>
          {durum === "kaydedildi" && dogruSayisi < sorular.length && <Link href="/yanlislar" className="mt-3 inline-block text-sm font-semibold text-mavi-700 underline">Yanlış defterine git</Link>}
        </div>
      )}
    </section>
  );
}
