"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { metinHazirMi, type Kalem, type MetinAlani } from "@/lib/basvuru";

async function kaydet(govde: unknown): Promise<string> {
  const r = await fetch("/api/admin/basvuru", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(govde) }).catch(() => null);
  return r?.ok ? "" : ((await r?.json().catch(() => null))?.hata ?? "Kaydedilemedi, tekrar dene.");
}

function useKayit() {
  const router = useRouter();
  const [durum, setDurum] = useState<"" | "bekle" | "tamam">("");
  const [hata, setHata] = useState("");
  return {
    durum, hata, degisti: () => setDurum(""),
    gonder: async (govde: unknown) => {
      setDurum("bekle");
      const h = await kaydet(govde);
      setHata(h);
      setDurum(h ? "" : "tamam");
      if (!h) router.refresh();
    },
  };
}

const Durum = ({ hazir }: { hazir: boolean }) => (
  <span className={`etiket shrink-0 ${hazir ? "bg-nane text-nane-koyu" : "bg-limon text-limon-koyu"}`}>{hazir ? "Hazır" : "Eksik"}</span>
);

export function Metin({ alan, deger }: { alan: MetinAlani; deger: string }) {
  const [metin, setMetin] = useState(deger);
  const k = useKayit();
  const bosluk = metin.match(/\[[^\]]+\]/g)?.length ?? 0;
  return (
    <div className="py-5">
      <div className="flex items-start justify-between gap-3">
        <label htmlFor={`b-${alan.anahtar}`} className="font-bold">{alan.ad}</label>
        <Durum hazir={metinHazirMi(metin)} />
      </div>
      <p className="yazdirmada-gizle mt-1 text-sm text-slate-600">{alan.yardim}</p>
      <textarea id={`b-${alan.anahtar}`} value={metin} onChange={(e) => { setMetin(e.target.value); k.degisti(); }} rows={metin ? 10 : 3} maxLength={20000} className="giris-alani yazdirmada-gizle mt-3 text-sm leading-relaxed" />
      <p className="mt-2 hidden whitespace-pre-line text-sm print:block">{metin || "Doldurulmadı"}</p>
      <div className="yazdirmada-gizle mt-2 flex flex-wrap items-center gap-3 text-sm">
        <button type="button" disabled={k.durum === "bekle"} onClick={() => k.gonder({ anahtar: alan.anahtar, deger: metin })} className="btn-ana text-sm">{k.durum === "bekle" ? "Kaydediliyor…" : "Kaydet"}</button>
        {!metin && <button type="button" onClick={() => { setMetin(alan.taslak); k.degisti(); }} className="btn-cerceve text-sm">Taslağı getir</button>}
        {bosluk > 0 && <span className="text-limon-koyu">Doldurulacak {bosluk} boşluk var: [köşeli ayraçlar]</span>}
        {k.durum === "tamam" && <span role="status" className="font-semibold text-nane-koyu">Kaydedildi</span>}
        {k.hata && <span role="alert" className="text-pembe-koyu">{k.hata}</span>}
      </div>
    </div>
  );
}

const BOS: Kalem = { ad: "", gerekce: "", tutar: 0 };
const ORNEK: Kalem[] = ["Yapay zekâ (içerik üretimi ve denetimi)", "Sunucu, veritabanı, e-posta", "Akademik kontrol (danışman ücreti)", "Tanıtım ve öğrenci kazanımı", "Şirket kuruluşu ve muhasebe"].map((ad) => ({ ...BOS, ad }));

export function Butce({ ilk, hazir }: { ilk: Kalem[]; hazir: boolean }) {
  const [liste, setListe] = useState<Kalem[]>(ilk.length ? ilk : ORNEK);
  const k = useKayit();
  const yaz = (i: number, d: Partial<Kalem>) => { setListe((l) => l.map((x, j) => (j === i ? { ...x, ...d } : x))); k.degisti(); };
  const toplam = liste.reduce((t, x) => t + x.tutar, 0);
  return (
    <div className="py-5">
      <div className="flex items-start justify-between gap-3"><p className="font-bold">Bütçe kalemleri</p><Durum hazir={hazir} /></div>
      <p className="yazdirmada-gizle mt-1 text-sm text-slate-600">Önceki başvuruda 150.000 ₺ kalemsiz yazılmıştı. Her kaleme tutarı ve nasıl hesaplandığını yazın (birim fiyat x adet).</p>
      <ul className="mt-3 space-y-2">
        {liste.map((x, i) => (
          <li key={i} className="grid gap-2 rounded-2xl bg-mavi-50/60 p-3 sm:grid-cols-[1fr_1.4fr_9rem_auto] sm:bg-transparent sm:p-0">
            <input aria-label={`${i + 1}. kalem`} placeholder="Kalem" value={x.ad} maxLength={120} onChange={(e) => yaz(i, { ad: e.target.value })} className="giris-alani text-sm" />
            <input aria-label={`${i + 1}. kalemin hesabı`} placeholder="Nasıl hesaplandı?" value={x.gerekce} maxLength={300} onChange={(e) => yaz(i, { gerekce: e.target.value })} className="giris-alani text-sm" />
            <input aria-label={`${i + 1}. kalemin tutarı (₺)`} type="number" min={0} step={1} placeholder="Tutar ₺" value={x.tutar || ""} onChange={(e) => yaz(i, { tutar: Math.max(0, Math.round(Number(e.target.value) || 0)) })} className="giris-alani text-right text-sm tabular-nums" />
            <button type="button" onClick={() => { setListe((l) => l.filter((_, j) => j !== i)); k.degisti(); }} className="yazdirmada-gizle rounded-full px-3 text-sm text-slate-500 hover:text-pembe-koyu">Sil</button>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-right font-bold">Toplam <span className="tabular-nums">{toplam.toLocaleString("tr-TR")} ₺</span></p>
      <div className="yazdirmada-gizle mt-2 flex flex-wrap items-center gap-3 text-sm">
        <button type="button" disabled={k.durum === "bekle"} onClick={() => k.gonder({ anahtar: "butce", kalemler: liste })} className="btn-ana text-sm">{k.durum === "bekle" ? "Kaydediliyor…" : "Kaydet"}</button>
        <button type="button" disabled={liste.length >= 30} onClick={() => { setListe((l) => [...l, BOS]); k.degisti(); }} className="btn-cerceve text-sm">Kalem ekle</button>
        {k.durum === "tamam" && <span role="status" className="font-semibold text-nane-koyu">Kaydedildi</span>}
        {k.hata && <span role="alert" className="text-pembe-koyu">{k.hata}</span>}
      </div>
    </div>
  );
}
