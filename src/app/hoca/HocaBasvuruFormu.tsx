"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Uyari } from "@/components/FormKutusu";

type Ilk = { unvan: string; kurum: string; bolumId: string; kurumEposta: string; yokProfil: string; ozgecmis: string };

export default function HocaBasvuruFormu({ unvanlar, bolumler, ilk }: { unvanlar: readonly string[]; bolumler: { id: string; ad: string }[]; ilk: Ilk }) {
  const router = useRouter();
  const [f, setF] = useState(ilk);
  const [onay, setOnay] = useState(false);
  const [hata, setHata] = useState("");
  const [bekle, setBekle] = useState(false);
  const alan = (k: keyof Ilk) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });

  async function gonder(e: React.FormEvent) {
    e.preventDefault();
    setHata("");
    setBekle(true);
    const r = await fetch("/api/hoca/basvuru", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(f) }).catch(() => null);
    const j = await r?.json().catch(() => null);
    setBekle(false);
    if (!r?.ok) return setHata(j?.hata ?? "Başvuru gönderilemedi.");
    router.refresh();
  }

  return (
    <form onSubmit={gonder} className="kart space-y-4">
      <div className="grid gap-4 sm:grid-cols-[180px_1fr]">
        <label className="block text-sm font-bold">Unvan
          <select required value={f.unvan} onChange={alan("unvan")} className="giris-alani mt-1">
            <option value="">Seç</option>
            {unvanlar.map((u) => <option key={u}>{u}</option>)}
          </select>
        </label>
        <label className="block text-sm font-bold">Görev yaptığın kurum
          <input required minLength={2} maxLength={160} value={f.kurum} onChange={alan("kurum")} placeholder="Ör. Hitit Üniversitesi Sağlık Bilimleri Fakültesi" className="giris-alani mt-1" />
        </label>
      </div>
      <label className="block text-sm font-bold">Ders vereceğin bölüm
        <select required value={f.bolumId} onChange={alan("bolumId")} className="giris-alani mt-1">
          <option value="">Seç</option>
          {bolumler.map((b) => <option key={b.id} value={b.id}>{b.ad}</option>)}
        </select>
      </label>
      <label className="block text-sm font-bold">Kurum e-postan <span className="font-normal text-slate-500">(.edu.tr)</span>
        <input type="email" required value={f.kurumEposta} onChange={alan("kurumEposta")} placeholder="ad.soyad@universite.edu.tr" className="giris-alani mt-1" />
      </label>
      <label className="block text-sm font-bold">YÖK Akademik profil bağlantın
        <input type="url" required value={f.yokProfil} onChange={alan("yokProfil")} placeholder="https://akademik.yok.gov.tr/AkademikArama/..." className="giris-alani mt-1" />
        <span className="mt-1 block text-xs font-normal text-slate-500">Unvanını ve kurumunu bu profilden doğruluyoruz.</span>
      </label>
      <label className="block text-sm font-bold">Kısa özgeçmiş <span className="font-normal text-slate-500">(öğrenciler ders sayfasında görür)</span>
        <textarea required minLength={20} maxLength={2000} rows={5} value={f.ozgecmis} onChange={alan("ozgecmis")} className="giris-alani mt-1" />
      </label>
      <label className="flex items-start gap-3 text-sm">
        <input type="checkbox" checked={onay} onChange={(e) => setOnay(e.target.checked)} className="mt-1 h-4 w-4 accent-mavi-500" />
        <span>Bu faaliyet için kurumumdan alınması gereken izinlerin (ör. dış görev, ek iş izni) sorumluluğunun bana ait olduğunu biliyorum.</span>
      </label>
      {hata && <Uyari tur="hata">{hata}</Uyari>}
      <button disabled={bekle || !onay} className="btn-ana w-full sm:w-auto">{bekle ? "Gönderiliyor…" : "Başvuruyu gönder"}</button>
    </form>
  );
}
