"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Satir = { soru_id: string; ders_id: string | null; hafta: number | null; zorluk: string | null; metin: string | null; durum: string; sayi: number; aciklamalar: string[]; son: string };

export default function HataListesi({ satirlar }: { satirlar: Satir[] }) {
  const router = useRouter();
  const [bekle, setBekle] = useState("");
  const [filtre, setFiltre] = useState<"acik" | "hepsi">("acik");
  const gorunen = satirlar.filter((s) => filtre === "hepsi" || s.durum === "acik");

  async function degistir(soruId: string, durum: "acik" | "kapali") {
    setBekle(soruId);
    await fetch("/api/admin/soru-hata", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ soruId, durum }) });
    router.refresh();
    setBekle("");
  }

  return (
    <div className="kart">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-bold">{gorunen.length} soru</p>
        <div role="radiogroup" aria-label="Gösterilen bildirimler" className="flex gap-1 rounded-full bg-mavi-50 p-1 text-sm font-bold">
          {([["acik", "Açık olanlar"], ["hepsi", "Hepsi"]] as const).map(([id, ad]) => (
            <button key={id} type="button" role="radio" aria-checked={filtre === id} onClick={() => setFiltre(id)}
              className={`rounded-full px-3 py-1.5 ${filtre === id ? "bg-dugme text-white" : "text-slate-600"}`}>{ad}</button>
          ))}
        </div>
      </div>
      {gorunen.length === 0 ? (
        <p className="mt-4 text-sm text-slate-600">Açık bildirim yok.</p>
      ) : (
        <ul className="mt-4 divide-y divide-mavi-100">
          {gorunen.map((s) => (
            <li key={s.soru_id} className="flex flex-col gap-3 py-4 lg:flex-row lg:items-start lg:justify-between">
              <div className="min-w-0 space-y-1.5">
                <p className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="etiket bg-mavi-100 text-mavi-700">{s.sayi} bildirim</span>
                  <span className="etiket bg-mavi-50 text-slate-600">{s.ders_id ?? "silinmiş soru"}{s.hafta ? ` · ${s.hafta}. hafta` : ""}{s.zorluk ? ` · ${s.zorluk}` : ""}</span>
                  <span className="text-slate-500">{s.son}</span>
                  <code className="text-slate-400">{s.soru_id}</code>
                </p>
                {s.metin && <p className="line-clamp-3 text-sm font-semibold">{s.metin}</p>}
                <ul className="space-y-1 text-sm text-slate-600">
                  {s.aciklamalar.slice(0, 5).map((a, i) => <li key={i} className="rounded-xl bg-mavi-50 px-3 py-1.5">{a}</li>)}
                </ul>
              </div>
              <button type="button" disabled={bekle === s.soru_id} onClick={() => degistir(s.soru_id, s.durum === "acik" ? "kapali" : "acik")}
                className={`${s.durum === "acik" ? "btn-ana" : "btn-cerceve"} shrink-0 text-sm`}>
                {s.durum === "acik" ? "Düzeltildi" : "Yeniden aç"}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
