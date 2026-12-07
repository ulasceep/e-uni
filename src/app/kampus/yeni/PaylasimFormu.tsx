"use client";

import { useRouter } from "next/navigation";
import Ikon, { type IkonAdi } from "@/components/Ikon";
import { useState } from "react";
import AramaliSecim from "@/components/AramaliSecim";
import GorselYukleyici from "../GorselYukleyici";

const YER_TUTUCU: Record<string, [string, string]> = {
  soru: ["ör. Rekürsif fonksiyonun zaman karmaşıklığı nasıl bulunur?", "Takıldığın yeri, denediğin çözümü ve sorunun tamamını yaz."],
  sinav: ["ör. Vize: 4 klasik soru, ağırlık ağaçlar konusundaydı", "Hangi konulardan, kaç soru, nasıl bir tarzda soruldu? Neye çalışmak işe yaradı? (Hoca hakkında kişisel yorum yapma.)"],
  not: ["ör. Türev kuralları tek sayfa özet", "Kendi hazırladığın özeti ya da ipucunu yaz."],
};

export default function PaylasimFormu({ kanallar, ilkDers, ilkTur, turler, sinavlar, tipler, donemler }: {
  kanallar: { id: string; ad: string; etiket?: string }[]; ilkDers: string; ilkTur: string;
  turler: { id: string; ad: string; ikon: IkonAdi; aciklama: string }[]; sinavlar: [string, string][]; tipler: [string, string][]; donemler: string[];
}) {
  const router = useRouter();
  const [tur, setTur] = useState(ilkTur);
  const [ders, setDers] = useState(ilkDers);
  const [baslik, setBaslik] = useState("");
  const [metin, setMetin] = useState("");
  const [sinav, setSinav] = useState("");
  const [donem, setDonem] = useState(donemler[0]);
  const [hoca, setHoca] = useState("");
  const [secTipler, setSecTipler] = useState<string[]>([]);
  const [konular, setKonular] = useState("");
  const [gorseller, setGorseller] = useState<string[]>([]);
  const [bekle, setBekle] = useState(false);
  const [hata, setHata] = useState("");

  return (
    <form className="mt-8 space-y-6" onSubmit={async (e) => {
      e.preventDefault();
      if (!ders) return setHata("Bir ders seç.");
      setBekle(true); setHata("");
      const r = await fetch("/api/kampus", {
        method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ islem: "gonderi", tur, dersId: ders, baslik, metin, ek: tur === "sinav" ? { sinav: sinav || undefined, donem, hoca: hoca || undefined, tipler: secTipler, konular: konular || undefined } : {}, gorseller }),
      }).catch(() => null);
      const j = await r?.json().catch(() => null);
      if (r?.ok && j?.id) { router.push(`/kampus/${j.id}`); router.refresh(); }
      else { setHata(j?.hata ?? "Paylaşılamadı, tekrar dene."); setBekle(false); }
    }}>
      <fieldset>
        <legend className="font-bold">Ne paylaşmak istiyorsun?</legend>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {turler.map((t) => (
            <label key={t.id} className={`flex cursor-pointer items-start gap-3 rounded-2xl border-2 bg-yuzey p-4 transition ${tur === t.id ? "border-mavi-400 shadow-kart" : "border-mavi-100 hover:border-mavi-200"}`}>
              <input type="radio" name="tur" value={t.id} checked={tur === t.id} onChange={() => setTur(t.id)} className="sr-only" />
              <Ikon ad={t.ikon} boyut={24} className="text-mavi-600" />
              <span><span className="block font-bold text-mavi-900">{t.ad}</span><span className="text-sm text-slate-500">{t.aciklama}</span></span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="kart space-y-4">
        <AramaliSecim etiket="Ders" zorunlu secenekler={kanallar.map((k) => ({ deger: k.id, ad: k.ad, etiket: k.etiket }))} deger={ders} degistir={setDers} yerTutucu="Ders ara…" />

        {tur === "sinav" && (
          <div className="grid gap-4 rounded-2xl bg-seftali/50 p-4 sm:grid-cols-2">
            <div>
              <label htmlFor="sinav" className="text-sm font-semibold">Sınav</label>
              <select id="sinav" required value={sinav} onChange={(e) => setSinav(e.target.value)} className="giris-alani mt-1">
                <option value="">Seç…</option>
                {sinavlar.map(([k, ad]) => <option key={k} value={k}>{ad}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="donem" className="text-sm font-semibold">Dönem</label>
              <select id="donem" value={donem} onChange={(e) => setDonem(e.target.value)} className="giris-alani mt-1">
                {donemler.map((d) => <option key={d}>{d}</option>)}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="hoca" className="text-sm font-semibold">Dersin hocası <span className="font-normal text-slate-500">(isteğe bağlı)</span></label>
              <input id="hoca" value={hoca} onChange={(e) => setHoca(e.target.value.slice(0, 80))} placeholder="ör. Dr. Öğr. Üyesi A. Yılmaz" className="giris-alani mt-1" />
            </div>
            <fieldset className="sm:col-span-2">
              <legend className="text-sm font-semibold">Soru tipleri</legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {tipler.map(([k, ad]) => {
                  const secili = secTipler.includes(k);
                  return (
                    <label key={k} className={`cursor-pointer rounded-full border-2 px-3 py-1 text-sm font-semibold transition ${secili ? "border-mavi-400 bg-yuzey text-mavi-800" : "border-transparent bg-yuzey/70 text-slate-600"}`}>
                      <input type="checkbox" className="sr-only" checked={secili} onChange={() => setSecTipler((l) => secili ? l.filter((x) => x !== k) : [...l, k])} />
                      {secili ? "✓ " : ""}{ad}
                    </label>
                  );
                })}
              </div>
            </fieldset>
            <div className="sm:col-span-2">
              <label htmlFor="konular" className="text-sm font-semibold">Ağırlıklı konular <span className="font-normal text-slate-500">(isteğe bağlı)</span></label>
              <input id="konular" value={konular} onChange={(e) => setKonular(e.target.value.slice(0, 500))} placeholder="ör. Ağaçlar, yığın, hash tabloları" className="giris-alani mt-1" />
            </div>
          </div>
        )}

        <div>
          <label htmlFor="baslik" className="text-sm font-semibold">Başlık</label>
          <input id="baslik" required minLength={3} maxLength={140} value={baslik} onChange={(e) => setBaslik(e.target.value)} placeholder={YER_TUTUCU[tur][0]} className="giris-alani mt-1" />
        </div>
        <div>
          <label htmlFor="metin" className="text-sm font-semibold">Açıklama</label>
          <textarea id="metin" required minLength={10} rows={7} value={metin} onChange={(e) => setMetin(e.target.value.slice(0, 5000))} placeholder={YER_TUTUCU[tur][1]} className="giris-alani mt-1 resize-y" />
          <p className="mt-1 text-right text-xs tabular-nums text-slate-400">{metin.length} / 5000</p>
        </div>
        <div>
          <p className="text-sm font-semibold">Fotoğraf <span className="font-normal text-slate-500">(isteğe bağlı: soru, defter ya da tahta fotoğrafı)</span></p>
          <div className="mt-2"><GorselYukleyici sinir={4} degisti={setGorseller} /></div>
        </div>
      </div>

      <p className="rounded-2xl bg-mavi-50 px-4 py-3 text-xs text-slate-600">
        Paylaşarak Kampüs kurallarını kabul edersin: saygılı dil, hocalar hakkında kişisel yorum yok, sınav sırasında paylaşım yok, telifli materyal (hoca slaytı, kitap sayfası) yok. Kurala aykırı içerik şikayetle gizlenir ve kaldırılır.
      </p>
      {hata && <p role="alert" className="rounded-2xl bg-pembe px-4 py-2 text-sm text-pembe-koyu">{hata}</p>}
      <div className="flex justify-end gap-3">
        <button type="button" onClick={() => router.back()} className="btn-cerceve">Vazgeç</button>
        <button disabled={bekle} className="btn-ana">{bekle ? "Paylaşılıyor…" : "Paylaş"}</button>
      </div>
    </form>
  );
}
