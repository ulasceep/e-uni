"use client";

import { useState } from "react";

/** Tek seçenekli, isteğe bağlı açıklamalı kısa anket kartı (örnek ders ve memnuniyet) */
export default function KisaAnket({ tur, alan, soru, secenekler, metinSorusu, tesekkur }: {
  tur: "ornek" | "memnuniyet"; alan: "yarar" | "uzuntu"; soru: string; secenekler: Record<string, string>; metinSorusu: string; tesekkur: string;
}) {
  const [secim, setSecim] = useState("");
  const [metin, setMetin] = useState("");
  const [durum, setDurum] = useState<"" | "gonderiliyor" | "tamam">("");
  const [hata, setHata] = useState("");

  async function gonder(e: React.FormEvent) {
    e.preventDefault();
    setDurum("gonderiliyor");
    setHata("");
    const r = await fetch("/api/anket", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ tur, [alan]: secim, metin }) }).catch(() => null);
    if (r?.ok) return setDurum("tamam");
    setHata((await r?.json().catch(() => null))?.hata ?? "Gönderilemedi, tekrar dene.");
    setDurum("");
  }

  if (durum === "tamam") return <p role="status" className="kart mt-8 text-sm font-semibold text-nane-koyu">{tesekkur}</p>;
  return (
    <form onSubmit={gonder} className="kart mt-8">
      <fieldset>
        <legend className="font-bold text-mavi-900">{soru}</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {Object.entries(secenekler).map(([k, ad]) => (
            <label key={k} className={`cursor-pointer rounded-full border px-4 py-2 text-sm font-semibold has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 ${secim === k ? "border-mavi-500 bg-mavi-100 text-mavi-700" : "border-mavi-100 bg-yuzey text-slate-600 hover:border-mavi-300"}`}>
              <input type="radio" name={`anket-${tur}`} value={k} checked={secim === k} onChange={() => setSecim(k)} className="sr-only" />{ad}
            </label>
          ))}
        </div>
      </fieldset>
      {secim && (
        <div className="mt-4">
          <label className="block text-sm font-semibold">{metinSorusu} <span className="font-normal text-slate-500">(isteğe bağlı)</span>
            <textarea value={metin} onChange={(e) => setMetin(e.target.value)} maxLength={500} rows={2} className="giris-alani mt-1.5" />
          </label>
          <button type="submit" disabled={durum === "gonderiliyor"} className="btn-ana mt-3 text-sm">{durum === "gonderiliyor" ? "Gönderiliyor…" : "Gönder"}</button>
        </div>
      )}
      {hata && <p role="alert" className="mt-3 text-sm text-pembe-koyu">{hata}</p>}
    </form>
  );
}
