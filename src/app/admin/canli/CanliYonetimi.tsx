"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Uyari } from "@/components/FormKutusu";

type Hoca = {
  id: string; ad: string; eposta: string; kurum: string; kurumEposta: string; bolum: string; yokProfil: string; ozgecmis: string;
  durum: "bekliyor" | "onayli" | "reddedildi" | "durduruldu"; not: string; tarih: string;
};
const DURUM_ADI = { bekliyor: "Bekliyor", onayli: "Onaylı", reddedildi: "Reddedildi", durduruldu: "Durduruldu" };

export default function CanliYonetimi({ fiyatTl, payOrani, hocalar }: { fiyatTl: number; payOrani: number; hocalar: Hoca[] }) {
  const router = useRouter();
  const [fiyat, setFiyat] = useState(fiyatTl ? String(fiyatTl) : "");
  const [mesaj, setMesaj] = useState<{ tur: "hata" | "basari"; metin: string } | null>(null);
  const [notlar, setNotlar] = useState<Record<string, string>>({});

  async function istek(govde: object) {
    const r = await fetch("/api/admin/canli", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(govde) }).catch(() => null);
    const j = await r?.json().catch(() => null);
    return r?.ok ? null : (j?.hata ?? "İşlem yapılamadı.");
  }

  async function fiyatKaydet(e: React.FormEvent) {
    e.preventDefault();
    const tl = Number(fiyat.replace(",", "."));
    const h = await istek({ islem: "fiyat", tl });
    setMesaj(h ? { tur: "hata", metin: h } : { tur: "basari", metin: "Fiyat kaydedildi. Yeni kayıtlar bu fiyattan alınır." });
    if (!h) router.refresh();
  }

  async function karar(h: Hoca, durum: "onayli" | "reddedildi" | "durduruldu") {
    if (durum !== "onayli" && !confirm(`${h.ad}: ${durum === "reddedildi" ? "başvuru reddedilsin" : "hoca durdurulsun (yeni ders açamaz, mevcut dersleri öğrencilere görünmez)"}?`)) return;
    const hata = await istek({ islem: "karar", kullaniciId: h.id, durum, not: notlar[h.id] ?? null });
    if (hata) return alert(hata);
    router.refresh();
  }

  const tl = Number(fiyat.replace(",", "."));
  return (
    <>
      <section className="kart">
        <h2 className="baslik text-2xl">Canlı dersler</h2>
        <p className="mt-2 max-w-3xl text-sm text-slate-600">
          Akademisyenler başvurur, sen onaylarsın; onaylı hoca kendi bölümünün derslerine canlı ders açar. Paketi olan öğrenci tek fiyatla kaydolur,
          ücretin %{payOrani}&apos;i hocanın payı olarak ayrılır. Fiyat belirlenmeden öğrenciler kaydolamaz.
        </p>
        <form onSubmit={fiyatKaydet} className="mt-4 flex flex-wrap items-end gap-3">
          <label className="block text-sm font-bold">Ders başı fiyat (₺, KDV dahil)
            <input inputMode="decimal" required value={fiyat} onChange={(e) => setFiyat(e.target.value)} className="giris-alani mt-1 w-40" />
          </label>
          <button className="btn-ana">Kaydet</button>
          {tl > 0 && <p className="pb-2 text-sm text-slate-500">Öğrenci başına hocaya {Math.floor(tl * payOrani) / 100} ₺</p>}
        </form>
        {mesaj && <div className="mt-3"><Uyari tur={mesaj.tur}>{mesaj.metin}</Uyari></div>}
      </section>

      <section className="kart">
        <h2 className="text-lg font-bold">Hoca başvuruları</h2>
        {hocalar.length === 0 ? <p className="mt-2 text-sm text-slate-500">Henüz başvuru yok. Hocalar /hoca sayfasından başvurur.</p> : (
          <ul className="mt-3 divide-y divide-mavi-100">
            {hocalar.map((h) => (
              <li key={h.id} className="py-4">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0">
                    <p className="font-bold">{h.ad} <span className="ml-1 text-sm font-normal text-slate-500">{DURUM_ADI[h.durum]} · {h.tarih}</span></p>
                    <p className="text-sm text-slate-600">{h.kurum} · {h.bolum}</p>
                    <p className="text-sm text-slate-500">{h.kurumEposta} · hesap: {h.eposta}</p>
                    <a href={h.yokProfil} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-mavi-600 underline">YÖK Akademik profili</a>
                    <p className="mt-2 whitespace-pre-line text-sm text-slate-700">{h.ozgecmis}</p>
                    {h.not && <p className="mt-1 text-xs text-slate-500">Not: {h.not}</p>}
                  </div>
                </div>
                <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center">
                  <input value={notlar[h.id] ?? ""} onChange={(e) => setNotlar({ ...notlar, [h.id]: e.target.value })} maxLength={500}
                    placeholder="Hocaya not (isteğe bağlı, reddederken nedenini yaz)" className="giris-alani sm:max-w-md" aria-label={`${h.ad} için not`} />
                  <div className="flex gap-2">
                    {h.durum !== "onayli" && <button onClick={() => karar(h, "onayli")} className="btn-ana text-sm">Onayla</button>}
                    {h.durum === "bekliyor" && <button onClick={() => karar(h, "reddedildi")} className="btn-cerceve text-sm">Reddet</button>}
                    {h.durum === "onayli" && <button onClick={() => karar(h, "durduruldu")} className="btn-cerceve text-sm">Durdur</button>}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
