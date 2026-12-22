"use client";

import { useState } from "react";

type Gecmis = { id: string; ad: string; tarih: string };

/** Geçmiş sınavların gerçek notunu sorar; tahminin isabetini gösterir */
export default function NotGir({ sinavlar }: { sinavlar: Gecmis[] }) {
  return (
    <section className="kart mt-8" aria-labelledby="not-gir">
      <h2 id="not-gir" className="text-lg font-bold">Sınavın nasıl geçti?</h2>
      <p className="mt-1 text-sm text-slate-600">Notunu yazarsan tahminin ne kadar tuttuğunu görürsün. Not yalnızca sana görünür; toplu ölçümde isimsiz kullanılır.</p>
      <ul className="mt-3 divide-y divide-mavi-100">{sinavlar.map((s) => <Satir key={s.id} s={s} />)}</ul>
    </section>
  );
}

function Satir({ s }: { s: Gecmis }) {
  const [not, setNot] = useState("");
  const [bekle, setBekle] = useState(false);
  const [sonuc, setSonuc] = useState("");
  const [hata, setHata] = useState("");

  async function kaydet(e: React.FormEvent) {
    e.preventDefault();
    setBekle(true);
    setHata("");
    const r = await fetch("/api/takvim", { method: "PATCH", headers: { "content-type": "application/json" }, body: JSON.stringify({ id: s.id, not: Number(not) }) }).catch(() => null);
    const j = await r?.json().catch(() => null);
    setBekle(false);
    if (!r?.ok) return setHata(j?.hata ?? "Kaydedilemedi, tekrar dene.");
    setSonuc(j.tahmin === null ? "Kaydedildi. Bu sınavdan önce yeterince soru çözmediğin için tahmin yoktu." : `Kaydedildi. Tahmin ${j.tahmin}, notun ${not}.`);
  }

  return (
    <li className="flex flex-wrap items-center justify-between gap-3 py-3">
      <span className="text-sm"><b>{s.ad}</b> <span className="text-slate-500">· {s.tarih}</span></span>
      {sonuc ? <span role="status" className="text-sm font-semibold text-nane-koyu">{sonuc}</span> : (
        <form onSubmit={kaydet} className="flex items-center gap-2">
          <input type="number" min={0} max={100} step={1} required inputMode="numeric" value={not} onChange={(e) => setNot(e.target.value)} aria-label={`${s.ad} notun (0-100)`} placeholder="0-100" className="giris-alani w-24" />
          <button disabled={bekle} className="btn-cerceve text-sm">{bekle ? "Kaydediliyor…" : "Kaydet"}</button>
        </form>
      )}
      {hata && <p role="alert" className="w-full text-sm text-pembe-koyu">{hata}</p>}
    </li>
  );
}
