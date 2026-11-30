"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type Bekleyen = { kullaniciId: string; metin: string; puan: number; gorunenAd: string; universite: string; bolum: string };

/** Öğrencilerin bıraktığı yorumlar: onaylanan ana sayfada yayımlanır. Metin olduğu gibi gösterilir, düzenlenmez. */
export default function YorumOnayi({ liste }: { liste: Bekleyen[] }) {
  const router = useRouter();
  const [bekle, setBekle] = useState("");
  if (!liste.length) return null;
  async function karar(id: string, durum: "onayli" | "reddedildi") {
    setBekle(id);
    await fetch("/api/admin/yorum", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ id, durum }) });
    router.refresh(); setBekle("");
  }
  return (
    <div className="kart">
      <p className="font-bold">💬 Onay bekleyen öğrenci yorumları ({liste.length})</p>
      <p className="mt-1 text-sm text-slate-600">Onayladığın yorumlar ana sayfadaki “Öğrenciler ne diyor?” alanında yayımlanır. Öğrenci yayın iznini vermiştir; metin değiştirilemez.</p>
      <ul className="mt-3 divide-y divide-mavi-100 text-sm">
        {liste.map((y) => (
          <li key={y.kullaniciId} className="py-3">
            <p><span className="text-amber-500">{"★".repeat(y.puan)}</span><span className="text-slate-300">{"★".repeat(5 - y.puan)}</span> <b>{y.gorunenAd}</b> <span className="text-slate-500">· {y.universite} · {y.bolum}</span></p>
            <p className="mt-1 text-slate-700">“{y.metin}”</p>
            <div className="mt-2 flex gap-2">
              <button type="button" disabled={bekle === y.kullaniciId} className="btn-ana px-3 py-1 text-xs" onClick={() => karar(y.kullaniciId, "onayli")}>✓ Yayımla</button>
              <button type="button" disabled={bekle === y.kullaniciId} className="btn-cerceve px-3 py-1 text-xs" onClick={() => karar(y.kullaniciId, "reddedildi")}>Yayımlama</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
