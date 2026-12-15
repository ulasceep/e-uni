"use client";

import { useState } from "react";

const VARSAYILAN_METIN = `Merhaba,

Açılış listesine katıldığın için teşekkürler. e-üni artık açık: bölümünün ders notlarını okuyabilir, haftalık testleri çözebilir ve vize/final provası yapabilirsin.

Her dersin 1. haftası ücretsiz.`;

/** Açılış duyurusu: bekleme listesinde haber verilmemiş herkese tek e-posta */
export default function AcilisEpostasi({ bekleyen }: { bekleyen: number }) {
  const [baslik, setBaslik] = useState("e-üni açıldı");
  const [metin, setMetin] = useState(VARSAYILAN_METIN);
  const [kalan, setKalan] = useState(bekleyen);
  const [mesaj, setMesaj] = useState("");
  const [gonderiliyor, setGonderiliyor] = useState(false);

  async function gonder() {
    if (!confirm(`${kalan} kişiye açılış e-postası gidecek. Gönderilsin mi?`)) return;
    setGonderiliyor(true);
    setMesaj("");
    const r = await fetch("/api/admin/bekleme", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ baslik, metin }) }).catch(() => null);
    const v = await r?.json().catch(() => null);
    setGonderiliyor(false);
    if (!r?.ok || !v) return setMesaj(v?.hata ?? "Gönderilemedi.");
    setKalan(v.kalan);
    setMesaj(v.kalan > 0 ? `${v.gonderilen} e-posta gönderildi. ${v.kalan} kişi kaldı; “Kalanları gönder”e bas.` : `${v.gonderilen} e-posta gönderildi. Listedeki herkese haber verildi.`);
  }

  return (
    <div className="kart">
      <h3 className="font-bold">Açılış e-postası</h3>
      <p className="mt-1 max-w-3xl text-sm text-slate-600">
        Site açıldığında listedekilere bir kez haber ver. Daha önce e-posta gönderilenler atlanır. Her e-postada “Listeden çık” bağlantısı bulunur.
        Haber bekleyen: <b className="tabular-nums">{kalan}</b> kişi.
      </p>
      <label className="mt-4 block text-sm font-semibold" htmlFor="acilis-baslik">Konu</label>
      <input id="acilis-baslik" value={baslik} onChange={(e) => setBaslik(e.target.value)} maxLength={120} className="giris-alani mt-1 max-w-xl" />
      <label className="mt-3 block text-sm font-semibold" htmlFor="acilis-metin">Metin</label>
      <textarea id="acilis-metin" value={metin} onChange={(e) => setMetin(e.target.value)} maxLength={2000} rows={7} className="giris-alani mt-1 max-w-xl" />
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button type="button" onClick={gonder} disabled={gonderiliyor || kalan === 0 || baslik.trim().length < 3 || metin.trim().length < 10} className="btn-ana text-sm disabled:opacity-50">
          {gonderiliyor ? "Gönderiliyor…" : kalan === 0 ? "Herkese gönderildi" : kalan === bekleyen ? "Açılış e-postasını gönder" : "Kalanları gönder"}
        </button>
        {mesaj && <p className="text-sm text-slate-700" role="status">{mesaj}</p>}
      </div>
    </div>
  );
}
