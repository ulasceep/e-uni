"use client";

import { useState } from "react";
import AramaliSecim, { type Secenek } from "@/components/AramaliSecim";
import BeklemeAnketi from "./BeklemeAnketi";

/** Açılış öncesi bekleme listesi: okul, bölüm ve e-posta; açılışta haber verilir */
export default function BeklemeFormu({ universiteler, bolumler }: { universiteler: Secenek[]; bolumler: Secenek[] }) {
  const [f, setF] = useState({ eposta: "", universite: "", bolum: "", izin: false, pilot: false });
  const [durum, setDurum] = useState<"" | "gonderiliyor" | "tamam">("");
  const [hata, setHata] = useState("");

  async function gonder(e: React.FormEvent) {
    e.preventDefault();
    setHata("");
    if (!f.universite) return setHata("Üniversiteni listeden seç.");
    if (!f.bolum) return setHata("Bölümünü listeden seç.");
    setDurum("gonderiliyor");
    const r = await fetch("/api/bekleme", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(f) }).catch(() => null);
    const j = r ? await r.json().catch(() => ({})) : {};
    if (!r?.ok) { setHata(j.hata ?? "Kaydedilemedi, tekrar dene."); setDurum(""); return; }
    setDurum("tamam");
  }

  if (durum === "tamam") {
    return (
      <div className="kart mt-10 w-full text-left">
        <p role="status" className="font-bold text-mavi-900">Listeye eklendin</p>
        <p className="mt-1 text-sm text-slate-600">Açılış günü ve bölümünün dersleri hazır olduğunda {f.eposta} adresine haber vereceğiz.</p>
        <BeklemeAnketi />
      </div>
    );
  }
  return (
    <form onSubmit={gonder} className="kart mt-10 w-full space-y-4 text-left">
      <div>
        <p className="font-bold text-mavi-900">Açılışta haber verelim</p>
        <p className="mt-1 text-sm text-slate-600">Bölümünü yaz, en çok beklenen bölümlerin derslerini önce hazırlayalım.</p>
      </div>
      <AramaliSecim etiket="Üniversite" secenekler={universiteler} deger={f.universite} degistir={(v) => setF((x) => ({ ...x, universite: v }))} zorunlu />
      <AramaliSecim etiket="Bölüm" secenekler={bolumler} deger={f.bolum} degistir={(v) => setF((x) => ({ ...x, bolum: v }))} zorunlu />
      <label className="block">
        <span className="text-sm font-bold">E-posta</span>
        <input type="email" required maxLength={200} autoComplete="email" value={f.eposta} onChange={(e) => setF((x) => ({ ...x, eposta: e.target.value }))}
          className="mt-1.5 w-full rounded-2xl border-2 border-mavi-100 bg-yuzey px-4 py-2.5 focus:border-mavi-400 focus:outline-none" />
      </label>
      <label className="flex items-start gap-2 text-sm text-slate-600">
        <input type="checkbox" required checked={f.izin} onChange={(e) => setF((x) => ({ ...x, izin: e.target.checked }))} className="mt-0.5 h-4 w-4 accent-mavi-500" />
        <span>Açılış duyurusu için bu e-posta adresime yalnızca e-üni&apos;den e-posta gönderilmesine izin veriyorum. Bilgilerim başka amaçla kullanılmaz. <a href="/kvkk" target="_blank" className="font-semibold underline">Aydınlatma metni</a></span>
      </label>
      <label className="flex items-start gap-2 text-sm text-slate-600">
        <input type="checkbox" checked={f.pilot} onChange={(e) => setF((x) => ({ ...x, pilot: e.target.checked }))} className="mt-0.5 h-4 w-4 accent-mavi-500" />
        <span>Açılıştan önce siteyi ücretsiz denemek istiyorum; deneme daveti için de bana yazabilirsiniz. (isteğe bağlı)</span>
      </label>
      <button type="submit" disabled={durum === "gonderiliyor"} className="btn-ana w-full">{durum === "gonderiliyor" ? "Kaydediliyor…" : "Listeye katıl"}</button>
      {hata && <p role="alert" className="rounded-2xl bg-pembe px-3 py-2 text-sm text-pembe-koyu">{hata}</p>}
    </form>
  );
}
