"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Uyari } from "@/components/FormKutusu";
import type { Paket } from "@/lib/paketler";
import { tlOku } from "@/lib/tlOku";

type Form = { id: string; ad: string; aciklama: string; fiyatTL: string; gun: string; aktif: boolean; oneCikan: boolean; sira: string };
const bos: Form = { id: "", ad: "", aciklama: "", fiyatTL: "", gun: "", aktif: true, oneCikan: false, sira: "0" };
const formdan = (p: Paket): Form => ({ id: p.id, ad: p.ad, aciklama: p.aciklama, fiyatTL: String(p.fiyatKurus / 100), gun: String(p.gun), aktif: p.aktif, oneCikan: p.oneCikan, sira: String(p.sira) });
const tl = (k: number) => (k / 100).toLocaleString("tr-TR") + " ₺";

export default function PaketYonetimi({ paketler }: { paketler: Paket[] }) {
  const router = useRouter();
  const [duzenlenen, setDuzenlenen] = useState<string | null>(null); // null: kapalı, "": yeni
  const [f, setF] = useState<Form>(bos);
  const [durum, setDurum] = useState<{ tur: "hata" | "basari"; m: string } | null>(null);

  const ac = (p?: Paket) => { setF(p ? formdan(p) : bos); setDuzenlenen(p?.id ?? ""); setDurum(null); };

  async function kaydet(e: React.FormEvent) {
    e.preventDefault();
    const yeni = duzenlenen === "";
    const r = await fetch("/api/admin/paketler", {
      method: yeni ? "POST" : "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...f, fiyatTL: tlOku(f.fiyatTL), gun: Number(f.gun), sira: Number(f.sira) }),
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) return setDurum({ tur: "hata", m: j.hata ?? "Kaydedilemedi." });
    setDurum({ tur: "basari", m: "Paket kaydedildi." });
    setDuzenlenen(null);
    router.refresh();
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-slate-600">Fiyat veya süre değişikliği yalnızca yeni satın alımları etkiler; bekleyen ödemeler eski bilgilerle tamamlanır.</p>
        <button onClick={() => ac()} className="btn-ana py-2 text-sm">+ Yeni paket</button>
      </div>
      {durum && <Uyari tur={durum.tur}>{durum.m}</Uyari>}

      {duzenlenen !== null && (
        <form onSubmit={kaydet} className="kart grid gap-3 sm:grid-cols-2">
          <p className="font-bold sm:col-span-2">{duzenlenen ? `"${f.ad}" paketini düzenle` : "Yeni paket"}</p>
          <label className="text-sm font-semibold">Kimlik <span className="font-normal text-slate-500">(değiştirilemez, ör. yaz-okulu)</span>
            <input required disabled={!!duzenlenen} value={f.id} onChange={(e) => setF({ ...f, id: e.target.value.toLowerCase() })} pattern="[a-z0-9\-]{2,40}" className="giris-alani mt-1 disabled:bg-mavi-50" />
          </label>
          <label className="text-sm font-semibold">Ad<input required value={f.ad} onChange={(e) => setF({ ...f, ad: e.target.value })} className="giris-alani mt-1" /></label>
          <label className="text-sm font-semibold sm:col-span-2">Açıklama<input value={f.aciklama} onChange={(e) => setF({ ...f, aciklama: e.target.value })} className="giris-alani mt-1" /></label>
          <label className="text-sm font-semibold">Fiyat (₺, KDV dahil)<input required inputMode="decimal" value={f.fiyatTL} onChange={(e) => setF({ ...f, fiyatTL: e.target.value })} className="giris-alani mt-1" /></label>
          <label className="text-sm font-semibold">Süre (gün)<input required type="number" min={1} max={1000} value={f.gun} onChange={(e) => setF({ ...f, gun: e.target.value })} className="giris-alani mt-1" /></label>
          <label className="text-sm font-semibold">Sıra<input type="number" min={0} value={f.sira} onChange={(e) => setF({ ...f, sira: e.target.value })} className="giris-alani mt-1" /></label>
          <div className="flex items-end gap-5 text-sm font-semibold">
            <label className="flex items-center gap-2"><input type="checkbox" checked={f.aktif} onChange={(e) => setF({ ...f, aktif: e.target.checked })} className="h-4 w-4 accent-mavi-500" />Satışta</label>
            <label className="flex items-center gap-2"><input type="checkbox" checked={f.oneCikan} onChange={(e) => setF({ ...f, oneCikan: e.target.checked })} className="h-4 w-4 accent-mavi-500" />Öne çıkar</label>
          </div>
          <div className="flex gap-2 sm:col-span-2">
            <button className="btn-ana">Kaydet</button>
            <button type="button" onClick={() => setDuzenlenen(null)} className="btn-cerceve">Vazgeç</button>
          </div>
        </form>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {paketler.map((p) => (
          <div key={p.id} className={`kart ${p.aktif ? "" : "opacity-60"}`}>
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-bold">{p.ad}</p>
                <p className="font-mono text-xs text-slate-400">{p.id}</p>
              </div>
              <div className="flex flex-wrap justify-end gap-1">
                {p.oneCikan && <span className="etiket bg-limon text-limon-koyu">Öne çıkan</span>}
                <span className={`etiket ${p.aktif ? "bg-nane text-nane-koyu" : "bg-mavi-50 text-slate-500"}`}>{p.aktif ? "Satışta" : "Kapalı"}</span>
              </div>
            </div>
            <p className="mt-3 text-3xl font-bold">{tl(p.fiyatKurus)}</p>
            <p className="text-sm text-slate-500">{p.gun} gün · sıra {p.sira}</p>
            <p className="mt-2 text-sm text-slate-600">{p.aciklama}</p>
            <button onClick={() => ac(p)} className="btn-cerceve mt-4 w-full py-2 text-sm">Düzenle</button>
          </div>
        ))}
      </div>
    </div>
  );
}
