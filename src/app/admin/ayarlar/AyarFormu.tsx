"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type Alan = { anahtar: string; ad: string; ornek: string; zorunlu: boolean; cok: boolean };

export default function AyarFormu({ alanlar, degerler, varsayilanIade }: { alanlar: Alan[]; degerler: Record<string, string>; varsayilanIade: string }) {
  const router = useRouter();
  const [d, setD] = useState(degerler);
  const [durum, setDurum] = useState<{ tur: "ok" | "hata"; m: string } | null>(null);
  const [bekle, setBekle] = useState(false);
  const eksik = alanlar.filter((a) => a.zorunlu && !d[a.anahtar]?.trim()).length;
  return (
    <form className="kart space-y-4" onSubmit={async (e) => {
      e.preventDefault(); setBekle(true); setDurum(null);
      const r = await fetch("/api/admin/ayarlar", { method: "PATCH", headers: { "content-type": "application/json" }, body: JSON.stringify(d) });
      setBekle(false);
      setDurum(r.ok ? { tur: "ok", m: "Kaydedildi. Site altındaki künyede, sözleşmede ve KVKK metninde kullanılıyor." } : { tur: "hata", m: (await r.json().catch(() => null))?.hata ?? "Kaydedilemedi." });
      if (r.ok) router.refresh();
    }}>
      <div>
        <p className="font-bold">Şirket ve iletişim bilgileri</p>
        <p className="mt-1 text-sm text-slate-600">E-ticaret mevzuatı gereği satıcı bilgileri sitede görünmeli. Bu bilgiler site altındaki künyede, Mesafeli Satış Sözleşmesi&apos;nde ve KVKK metninde kullanılır.</p>
        {eksik > 0 && <p className="mt-2 rounded-2xl bg-limon px-4 py-2 text-sm text-limon-koyu">Satışa başlamadan doldurulması gereken {eksik} alan boş.</p>}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {alanlar.map((a) => (
          <label key={a.anahtar} className={`block text-sm font-semibold ${a.cok ? "sm:col-span-2" : ""}`}>
            {a.ad}{a.zorunlu && <span className="text-pembe-koyu"> *</span>}
            {a.cok ? (
              <textarea value={d[a.anahtar] ?? ""} onChange={(e) => setD({ ...d, [a.anahtar]: e.target.value })} rows={a.anahtar === "iade" ? 6 : 2} placeholder={a.ornek} className="giris-alani mt-1 resize-y" />
            ) : (
              <input value={d[a.anahtar] ?? ""} onChange={(e) => setD({ ...d, [a.anahtar]: e.target.value })} placeholder={a.ornek} className="giris-alani mt-1" />
            )}
            {a.anahtar === "iade" && d.iade !== varsayilanIade && (
              <button type="button" onClick={() => setD({ ...d, iade: varsayilanIade })} className="mt-1 text-xs font-bold text-mavi-600 hover:underline">Önerilen metne dön</button>
            )}
          </label>
        ))}
      </div>
      {durum && <p role="status" className={`rounded-2xl px-4 py-2 text-sm ${durum.tur === "ok" ? "bg-nane text-nane-koyu" : "bg-pembe text-pembe-koyu"}`}>{durum.m}</p>}
      <button disabled={bekle} className="btn-ana">{bekle ? "Kaydediliyor…" : "Kaydet"}</button>
    </form>
  );
}
