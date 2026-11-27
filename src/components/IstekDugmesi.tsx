"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Govde = { tur: "ders"; dersId?: string; dersAdi?: string } | { tur: "video"; dersId: string; hafta: number };

/**
 * "Bu dersi iste" / "Videosunu iste" düğmesi. Öğrenci basmadıkça hiçbir şey gönderilmez.
 * Basınca yöneticiye bildirim gider; içerik hazırlanınca öğrenciye haber verilir.
 */
export default function IstekDugmesi({ govde, istendi: ilk, destek: ilkDestek, metin, kucuk = false }: {
  govde: Govde; istendi: boolean; destek: number; metin: string; kucuk?: boolean;
}) {
  const router = useRouter();
  const [istendi, setIstendi] = useState(ilk);
  const [destek, setDestek] = useState(ilkDestek);
  const [bekle, setBekle] = useState(false);
  const [hata, setHata] = useState("");

  async function iste() {
    setBekle(true); setHata("");
    const r = await fetch("/api/istek", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(govde) });
    const j = await r.json().catch(() => ({}));
    setBekle(false);
    if (!r.ok) return setHata(j.hata ?? "İstek gönderilemedi.");
    setIstendi(true); setDestek(j.destek ?? destek + 1);
    router.refresh();
  }

  if (istendi) {
    return (
      <p role="status" className={`inline-flex flex-wrap items-center gap-2 rounded-2xl bg-nane font-semibold text-nane-koyu ${kucuk ? "px-3 py-1.5 text-xs" : "px-4 py-2.5 text-sm"}`}>
        <span aria-hidden>✓</span> İsteğin alındı{destek > 1 ? ` · ${destek} öğrenci istiyor` : ""}. Hazırlanınca sana haber vereceğiz.
      </p>
    );
  }
  return (
    <div className="inline-flex flex-col items-start gap-1.5">
      <button type="button" onClick={iste} disabled={bekle} className={kucuk ? "btn-cerceve px-3 py-1.5 text-xs" : "btn-ana"}>
        {bekle ? "Gönderiliyor…" : metin}
      </button>
      {destek > 0 && <span className="text-xs text-slate-600">{destek} öğrenci bunu istedi</span>}
      {hata && <span role="alert" className="text-xs font-semibold text-pembe-koyu">{hata}</span>}
    </div>
  );
}
