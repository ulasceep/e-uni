"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function OnayFormu({ dersId, hafta, onayli, adGoster, ad }: { dersId: string; hafta: number; onayli: boolean; adGoster: boolean; ad: string }) {
  const router = useRouter();
  const [okudum, setOkudum] = useState(false);
  const [goster, setGoster] = useState(adGoster);
  const [duzeltme, setDuzeltme] = useState("");
  const [bekle, setBekle] = useState(false);
  const [mesaj, setMesaj] = useState("");
  const [hata, setHata] = useState("");

  async function gonder(govde: object, tamam: string) {
    setBekle(true); setHata(""); setMesaj("");
    const r = await fetch("/api/hoca/onay", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ dersId, hafta, ...govde }) }).catch(() => null);
    const j = await r?.json().catch(() => null);
    setBekle(false);
    if (!r?.ok) return setHata(j?.hata ?? "Kaydedilemedi, tekrar dene.");
    setMesaj(tamam);
    router.refresh();
  }

  return (
    <div className="mt-6 grid gap-4 md:grid-cols-2">
      <form className="kart space-y-3" onSubmit={(e) => { e.preventDefault(); gonder({ islem: "onay", adGoster: goster }, "Onayın kaydedildi."); }}>
        <p className="font-bold">{onayli ? "Bu haftayı onayladın" : "Not doğru"}</p>
        <p className="text-sm text-slate-600">Onayın notun bugünkü hâli için geçerlidir; not değişirse kendiliğinden kalkar.</p>
        <label className="flex items-start gap-2 text-sm"><input type="checkbox" required checked={okudum} onChange={(e) => setOkudum(e.target.checked)} className="mt-1" />Notun tamamını okudum, bilgiler doğru.</label>
        <label className="flex items-start gap-2 text-sm"><input type="checkbox" checked={goster} onChange={(e) => setGoster(e.target.checked)} className="mt-1" /><span>Öğrenciler adımı görsün ({ad})</span></label>
        <button type="submit" disabled={bekle} className="btn-ana text-sm">{onayli ? "Onayı güncelle" : "Onayla"}</button>
      </form>
      <form className="kart space-y-3" onSubmit={(e) => { e.preventDefault(); gonder({ islem: "duzeltme", aciklama: duzeltme }, "Düzeltme isteğin ekibe ulaştı."); }}>
        <label className="block font-bold" htmlFor="duzeltme">Hata var</label>
        <textarea id="duzeltme" required minLength={10} maxLength={2000} rows={4} value={duzeltme} onChange={(e) => setDuzeltme(e.target.value)} placeholder="Hangi bölümde ne yanlış, doğrusu ne?"
          className="w-full rounded-2xl border-2 border-mavi-100 bg-yuzey px-3 py-2 text-sm focus:border-mavi-400 focus:outline-none" />
        <button type="submit" disabled={bekle} className="btn-cerceve text-sm">Düzeltme iste</button>
      </form>
      {mesaj && <p role="status" className="text-sm text-nane-koyu md:col-span-2">{mesaj}</p>}
      {hata && <p role="alert" className="text-sm text-pembe-koyu md:col-span-2">{hata}</p>}
    </div>
  );
}
