"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

/** Hocaya banka havalesiyle ödeme yapıldıktan sonra o ayın kalan payını "ödendi" diye işaretler (tutarı sunucu hesaplar) */
export default function HocaOdemeButonu({ hocaId, ay, kalan, hocaAdi }: { hocaId: string; ay: string; kalan: string; hocaAdi: string }) {
  const router = useRouter();
  const [acik, setAcik] = useState(false);
  const [aciklama, setAciklama] = useState("");
  const [bekle, setBekle] = useState(false);
  const [hata, setHata] = useState("");

  async function kaydet() {
    setBekle(true);
    setHata("");
    const r = await fetch("/api/admin/canli", {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ islem: "hocaOdeme", hocaId, ay, aciklama }),
    }).catch(() => null);
    const j = await r?.json().catch(() => null);
    setBekle(false);
    if (!r?.ok) return setHata(j?.hata ?? "İşlem yapılamadı.");
    setAcik(false);
    router.refresh();
  }

  if (!acik) return <button onClick={() => setAcik(true)} className="btn-cerceve whitespace-nowrap px-3 py-1 text-xs">Ödendi</button>;
  return (
    <div className="ml-auto w-64 rounded-2xl border border-mavi-100 bg-yuzey p-3 text-left shadow-kart">
      <p className="text-xs text-slate-600"><b>{hocaAdi}</b> için <b>{kalan}</b> ödendi olarak işaretlenecek.</p>
      <label className="mt-2 block text-xs font-bold text-slate-600">Açıklama <span className="font-normal text-slate-500">(isteğe bağlı)</span>
        <input value={aciklama} onChange={(e) => setAciklama(e.target.value)} maxLength={200} placeholder="Dekont no, banka…" className="giris-alani mt-1 py-1.5 text-sm" />
      </label>
      {hata && <p role="alert" className="mt-2 text-xs text-pembe-koyu">{hata}</p>}
      <div className="mt-2 flex justify-end gap-2">
        <button onClick={() => setAcik(false)} disabled={bekle} className="btn-cerceve px-3 py-1 text-xs">Vazgeç</button>
        <button onClick={kaydet} disabled={bekle} className="btn-ana px-3 py-1 text-xs">{bekle ? "Kaydediliyor…" : "Kaydet"}</button>
      </div>
    </div>
  );
}
