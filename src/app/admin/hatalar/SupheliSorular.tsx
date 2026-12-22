"use client";

import Zengin from "@/components/Formul";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { SupheliSoru } from "@/lib/soruKalitesi";
import { OLCUM_ICIN_CEVAP } from "@/lib/soruOlcumu";

export default function SupheliSorular({ satirlar }: { satirlar: SupheliSoru[] | null }) {
  const router = useRouter();
  const [bekle, setBekle] = useState("");
  const [hata, setHata] = useState("");

  async function karar(soruId: string, k: "dogru" | "kaldirildi") {
    setBekle(soruId); setHata("");
    const r = await fetch("/api/admin/soru-karari", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ soruId, karar: k }) }).catch(() => null);
    if (!r?.ok) setHata("Karar kaydedilemedi, tekrar dene.");
    router.refresh();
    setBekle("");
  }

  return (
    <div className="kart">
      <h2 className="baslik text-2xl">Ölçümde şüpheli çıkan sorular</h2>
      <p className="mt-2 max-w-3xl text-sm text-slate-600">
        Her gece gerçek cevaplardan hesaplanır. En az {OLCUM_ICIN_CEVAP} öğrencinin cevapladığı bir soruyu başarılı öğrenciler yanlış yapıyorsa ya da
        neredeyse kimse bilemiyorsa cevap anahtarı hatalı olabilir. Bu sorular siz karar verene kadar yeni sınavlara girmez.
      </p>
      {satirlar === null ? (
        <p className="mt-4 text-sm text-pembe-koyu">Tablo bulunamadı. Supabase SQL Editor&apos;da <b>26-guncelleme-ozgun-ozellikler.sql</b> dosyasını çalıştırın.</p>
      ) : satirlar.length === 0 ? (
        <p className="mt-4 text-sm text-slate-600">Şüpheli soru yok.</p>
      ) : (
        <ul className="mt-4 divide-y divide-mavi-100">
          {satirlar.map((s) => (
            <li key={s.soru_id} className="flex flex-col gap-3 py-4 lg:flex-row lg:items-start lg:justify-between">
              <div className="min-w-0 space-y-1.5 text-sm">
                <p className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="etiket bg-mavi-100 text-mavi-700">{s.n} öğrenci, %{Math.round(s.basari * 100)} doğru</span>
                  {s.ayirt !== null && s.ayirt < 0 && <span className="etiket bg-pembe text-pembe-koyu">İyi öğrenciler yanlış yapıyor</span>}
                  {s.karar === "kaldirildi" && <span className="etiket bg-mavi-50 text-slate-600">Kaldırıldı</span>}
                  <span className="etiket bg-mavi-50 text-slate-600">{s.ders_id} · {s.hafta}. hafta</span>
                  <code className="text-slate-400">{s.soru_id}</code>
                </p>
                <p className="font-semibold">{s.metin}</p>
                <p className="text-slate-600">Kayıtlı doğru cevap: <b className="font-semibold"><Zengin metin={s.siklar[s.dogru]} /></b></p>
                <p className="text-slate-600"><Zengin metin={s.aciklama} /></p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-2">
                <button type="button" disabled={bekle === s.soru_id} onClick={() => karar(s.soru_id, "dogru")} className="btn-cerceve text-sm">Soru doğru, geri koy</button>
                {s.karar !== "kaldirildi" && <button type="button" disabled={bekle === s.soru_id} onClick={() => karar(s.soru_id, "kaldirildi")} className="btn-cerceve text-sm">Kaldır</button>}
              </div>
            </li>
          ))}
        </ul>
      )}
      {hata && <p role="alert" className="mt-2 text-sm text-pembe-koyu">{hata}</p>}
    </div>
  );
}
