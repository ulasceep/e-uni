"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

/** Ders listesi olmayan (ya da aradığı ders listede bulunmayan) bölümde öğrencinin ders adını yazarak istemesi */
export default function DersIstekFormu({ ornek = "Arap Dili Grameri I" }: { ornek?: string }) {
  const router = useRouter();
  const [ad, setAd] = useState("");
  const [bekle, setBekle] = useState(false);
  const [mesaj, setMesaj] = useState<{ tur: "hata" | "tamam"; metin: string } | null>(null);

  async function gonder(e: React.FormEvent) {
    e.preventDefault();
    if (ad.trim().length < 3) return setMesaj({ tur: "hata", metin: "Dersin adını yaz." });
    setBekle(true); setMesaj(null);
    const r = await fetch("/api/istek", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ tur: "ders", dersAdi: ad.trim() }) });
    const j = await r.json().catch(() => ({}));
    setBekle(false);
    if (!r.ok) return setMesaj({ tur: "hata", metin: j.hata ?? "İstek gönderilemedi." });
    setMesaj({ tur: "tamam", metin: `“${ad.trim()}” isteğin alındı${j.destek > 1 ? ` (${j.destek} öğrenci istiyor)` : ""}. Hazırlanınca sana haber vereceğiz.` });
    setAd("");
    router.refresh();
  }

  return (
    <form onSubmit={gonder} className="flex flex-col gap-2">
      <label htmlFor="istek-ders" className="text-sm font-bold">Hangi dersin hazırlanmasını istiyorsun?</label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input id="istek-ders" name="ders" value={ad} onChange={(e) => setAd(e.target.value)} maxLength={120} autoComplete="off"
          placeholder={`Ör. ${ornek}`} className="giris-alani flex-1" />
        <button disabled={bekle} className="btn-ana shrink-0">{bekle ? "Gönderiliyor…" : "Dersi iste"}</button>
      </div>
      {mesaj && <p role={mesaj.tur === "hata" ? "alert" : "status"} className={`rounded-2xl px-4 py-2.5 text-sm ${mesaj.tur === "hata" ? "bg-pembe text-pembe-koyu" : "bg-nane text-nane-koyu"}`}>{mesaj.metin}</p>}
    </form>
  );
}
