"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Bildirim = { id: string; tur: "hata" | "telif"; adres: string; aciklama: string; ad: string; eposta: string; durum: string; tarih: string };

/** Ders notu hataları ve telif bildirimleri (/icerik-ilkeleri formundan gelir) */
export default function BildirimListesi({ satirlar }: { satirlar: Bildirim[] }) {
  const router = useRouter();
  const [bekle, setBekle] = useState("");
  const [hata, setHata] = useState("");

  async function degistir(id: string, durum: "acik" | "kapali") {
    setBekle(id);
    setHata("");
    const r = await fetch("/api/admin/icerik-bildirimi", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ id, durum }) }).catch(() => null);
    if (!r?.ok) setHata("Kaydedilemedi, tekrar dene.");
    router.refresh();
    setBekle("");
  }

  if (!satirlar.length) return <p className="mt-4 text-sm text-slate-600">Bildirim yok.</p>;
  return (
    <>
      {hata && <p role="alert" className="mt-3 text-sm text-pembe-koyu">{hata}</p>}
      <ul className="mt-4 divide-y divide-mavi-100">
        {satirlar.map((b) => (
          <li key={b.id} className="flex flex-col gap-3 py-4 lg:flex-row lg:items-start lg:justify-between">
            <div className="min-w-0 space-y-1.5 text-sm">
              <p className="flex flex-wrap items-center gap-2 text-xs">
                <span className={`etiket ${b.tur === "telif" ? "bg-pembe text-pembe-koyu" : "bg-mavi-100 text-mavi-700"}`}>{b.tur === "telif" ? "Telif" : "Hata"}</span>
                <span className="text-slate-500">{b.tarih}{b.durum === "kapali" ? " · kapandı" : ""}</span>
              </p>
              {b.adres && <p className="break-all font-semibold">{b.adres}</p>}
              <p className="whitespace-pre-line text-slate-700">{b.aciklama}</p>
              {(b.ad || b.eposta) && <p className="text-slate-500">{[b.ad, b.eposta].filter(Boolean).join(" · ")}</p>}
            </div>
            <button type="button" disabled={bekle === b.id} onClick={() => degistir(b.id, b.durum === "acik" ? "kapali" : "acik")}
              className={`${b.durum === "acik" ? "btn-ana" : "btn-cerceve"} shrink-0 text-sm`}>
              {b.durum === "acik" ? "Sonuçlandı" : "Yeniden aç"}
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
