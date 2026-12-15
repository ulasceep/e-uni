"use client";

import { useState } from "react";

/** Sonuç sayfasında her sorunun altında: öğrenci hatalı soruyu kısa bir açıklamayla bildirir */
export default function HataBildir({ soruId }: { soruId: string }) {
  const [acik, setAcik] = useState(false);
  const [metin, setMetin] = useState("");
  const [durum, setDurum] = useState<"" | "gonderiliyor" | "tamam">("");
  const [hata, setHata] = useState("");

  async function gonder(e: React.FormEvent) {
    e.preventDefault();
    setHata("");
    setDurum("gonderiliyor");
    const r = await fetch("/api/soru-hata", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ soruId, aciklama: metin }) }).catch(() => null);
    const j = r ? await r.json().catch(() => ({})) : {};
    if (!r?.ok) { setHata(j.hata ?? "Gönderilemedi, tekrar dene."); setDurum(""); return; }
    setDurum("tamam");
  }

  if (durum === "tamam") return <p role="status" className="mt-3 text-sm text-nane-koyu">Teşekkürler, bildirimin ekibe ulaştı. Soruyu inceleyip düzelteceğiz.</p>;
  if (!acik) return (
    <button type="button" onClick={() => setAcik(true)} className="mt-3 text-xs font-semibold text-slate-500 underline-offset-2 hover:text-mavi-700 hover:underline">
      Bu soruda hata var
    </button>
  );
  return (
    <form onSubmit={gonder} className="mt-3 space-y-2">
      <label className="block text-sm font-semibold" htmlFor={`hata-${soruId}`}>Hata ne? (yanlış cevap anahtarı, yazım hatası, eksik şık…)</label>
      <textarea id={`hata-${soruId}`} value={metin} onChange={(e) => setMetin(e.target.value)} minLength={5} maxLength={500} required rows={2}
        className="w-full rounded-2xl border-2 border-mavi-100 bg-yuzey px-3 py-2 text-sm focus:border-mavi-400 focus:outline-none" />
      <div className="flex gap-2">
        <button type="submit" disabled={durum === "gonderiliyor"} className="btn-ana text-sm">{durum === "gonderiliyor" ? "Gönderiliyor…" : "Gönder"}</button>
        <button type="button" onClick={() => setAcik(false)} className="btn-cerceve text-sm">Vazgeç</button>
      </div>
      {hata && <p role="alert" className="text-sm text-pembe-koyu">{hata}</p>}
    </form>
  );
}
