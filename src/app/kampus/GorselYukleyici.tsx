"use client";

import { useRef, useState } from "react";
import Ikon from "@/components/Ikon";
import { kucult } from "@/lib/gorselKucult";

type Yuklenen = { id: string; onizleme: string };

/** Kampüs paylaşımına / cevabına fotoğraf ekleme. Yüklenen fotoğrafların kimliklerini üst bileşene bildirir. */
export default function GorselYukleyici({ sinir, degisti }: { sinir: number; degisti: (idler: string[]) => void }) {
  const [liste, setListe] = useState<Yuklenen[]>([]);
  const [bekleyen, setBekleyen] = useState(0);
  const [hata, setHata] = useState("");
  const girdi = useRef<HTMLInputElement>(null);

  const guncelle = (yeni: Yuklenen[]) => { setListe(yeni); degisti(yeni.map((x) => x.id)); };

  const ekle = async (dosyalar: FileList) => {
    setHata("");
    const secilen = [...dosyalar].filter((f) => f.type.startsWith("image/")).slice(0, sinir - liste.length);
    if (!secilen.length) return setHata(liste.length >= sinir ? `En fazla ${sinir} fotoğraf ekleyebilirsin.` : "Lütfen fotoğraf seç.");
    setBekleyen(secilen.length);
    let guncel = liste;
    for (const f of secilen) {
      const blob = await kucult(f);
      const form = new FormData();
      form.append("dosya", blob, "foto.jpg");
      const r = await fetch("/api/kampus/gorsel", { method: "POST", body: form }).catch(() => null);
      const j = await r?.json().catch(() => null);
      if (r?.ok && j?.id) { guncel = [...guncel, { id: j.id, onizleme: URL.createObjectURL(blob) }]; guncelle(guncel); }
      else setHata(j?.hata ?? "Fotoğraf yüklenemedi.");
      setBekleyen((n) => n - 1);
    }
  };

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        {liste.map((g) => (
          <span key={g.id} className="relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={g.onizleme} alt="Eklenen fotoğraf" width={80} height={80} className="h-20 w-20 rounded-xl object-cover shadow-kart" />
            <button type="button" aria-label="Fotoğrafı kaldır" onClick={() => guncelle(liste.filter((x) => x.id !== g.id))}
              className="absolute -right-2 -top-2 grid h-6 w-6 place-items-center rounded-full bg-pembe text-xs font-bold text-pembe-koyu shadow">✕</button>
          </span>
        ))}
        {Array.from({ length: bekleyen }, (_, i) => <span key={`b${i}`} className="grid h-20 w-20 animate-pulse place-items-center rounded-xl bg-mavi-50 text-xs text-slate-500">Yükleniyor…</span>)}
        {liste.length + bekleyen < sinir && (
          <button type="button" onClick={() => girdi.current?.click()} className="grid h-20 w-20 place-items-center rounded-xl border-2 border-dashed border-mavi-200 text-center text-xs font-bold text-mavi-600 transition hover:border-mavi-400 hover:bg-mavi-50">
            <span><Ikon ad="kamera" boyut={20} className="mx-auto" /><span className="mt-1 block">Fotoğraf</span></span>
          </button>
        )}
      </div>
      <input ref={girdi} type="file" accept="image/*" multiple className="hidden" onChange={(e) => { if (e.target.files) ekle(e.target.files); e.target.value = ""; }} />
      <p className="mt-1 text-xs text-slate-400">En fazla {sinir} fotoğraf. Konum bilgisi fotoğraftan otomatik silinir.</p>
      {hata && <p role="alert" className="mt-1 text-xs text-pembe-koyu">{hata}</p>}
    </div>
  );
}
