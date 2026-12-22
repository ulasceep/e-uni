"use client";

import { useState } from "react";

export type TarzSecimi = { coktan: number; dy: number; klasik: number; agirlikli: number[] };
const ALANLAR = [["coktan", "Çoktan seçmeli"], ["dy", "Doğru / Yanlış"], ["klasik", "Klasik"]] as const;
const EN_FAZLA = 40;

/** Öğrenci hocasının sınav düzenini girer; sınav o dağılımla hazırlanır. Soru metni istenmez (hocanın sorularının hakkı hocaya aittir). */
export default function HocaTarzi({ dersId, ilk, haftalar, etkin, kullan }: {
  dersId: string; ilk: (TarzSecimi & { kaynak: "kendin" | "okul"; kisi: number }) | null; haftalar: { hafta: number; baslik: string }[];
  etkin: boolean; kullan: (t: TarzSecimi | null) => void;
}) {
  const [t, setT] = useState<TarzSecimi>(ilk ?? { coktan: 0, dy: 0, klasik: 0, agirlikli: [] });
  const [acik, setAcik] = useState(false);
  const [kayitli, setKayitli] = useState(ilk !== null);
  const [hata, setHata] = useState("");
  const [bekle, setBekle] = useState(false);
  const toplam = t.coktan + t.dy + t.klasik;
  const ozet = ALANLAR.filter(([k]) => t[k] > 0).map(([k, ad]) => `${t[k]} ${ad.toLocaleLowerCase("tr")}`).join(", ");

  async function kaydet() {
    setHata("");
    if (toplam < 1 || toplam > EN_FAZLA) return setHata(`Toplam soru sayısı 1 ile ${EN_FAZLA} arasında olmalı.`);
    setBekle(true);
    const r = await fetch("/api/hoca-tarzi", { method: "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify({ dersId, ...t }) }).catch(() => null);
    setBekle(false);
    if (!r?.ok) return setHata((await r?.json().catch(() => null))?.hata ?? "Kaydedilemedi, tekrar dene.");
    setKayitli(true); setAcik(false); kullan(t);
  }

  return (
    <div className={`rounded-2xl border-2 p-4 ${etkin ? "border-mavi-400 bg-mavi-50" : "border-mavi-100"}`}>
      <p className="text-sm font-bold text-mavi-900">Hocanın sınav tarzı</p>
      <p className="mt-0.5 text-xs text-slate-600">
        {kayitli && !acik
          ? <>{ozet}{t.agirlikli.length > 0 && `; ağırlık: ${t.agirlikli.join(", ")}. hafta`}{ilk?.kaynak === "okul" && !etkin && ` (okulundan ${ilk.kisi} öğrencinin girdiği ortalama; hocan farklı olabilir)`}</>
          : "Hocan kaç soru, hangi tipte sorar? Gir, sınavın o düzende hazırlansın."}
      </p>
      {acik && (
        <div className="mt-3 space-y-4">
          <div className="flex flex-wrap gap-3">
            {ALANLAR.map(([k, ad]) => (
              <label key={k} className="text-xs font-semibold text-slate-600">{ad}
                <input type="number" inputMode="numeric" min={0} max={EN_FAZLA} value={t[k]} onFocus={(e) => e.target.select()}
                  onChange={(e) => setT({ ...t, [k]: Math.min(EN_FAZLA, Math.max(0, Math.floor(Number(e.target.value)) || 0)) })}
                  className="mt-1 block w-28 rounded-xl border-2 border-mavi-100 bg-yuzey px-3 py-2 text-base text-mavi-900 focus:border-mavi-400 focus:outline-none" />
              </label>
            ))}
          </div>
          <fieldset>
            <legend className="text-xs font-semibold text-slate-600">Daha çok sorduğu haftalar (isteğe bağlı)</legend>
            <div className="mt-1 flex flex-wrap gap-1.5">
              {haftalar.map((h) => {
                const secili = t.agirlikli.includes(h.hafta);
                return (
                  <button key={h.hafta} type="button" role="checkbox" aria-checked={secili} aria-label={`${h.hafta}. hafta, ${h.baslik}`} title={h.baslik}
                    onClick={() => setT({ ...t, agirlikli: secili ? t.agirlikli.filter((x) => x !== h.hafta) : [...t.agirlikli, h.hafta].sort((a, b) => a - b) })}
                    className={`h-9 w-9 rounded-xl border-2 text-sm font-bold ${secili ? "border-mavi-400 bg-mavi-100 text-mavi-800" : "border-mavi-100 bg-yuzey text-slate-600"}`}>{h.hafta}</button>
                );
              })}
            </div>
          </fieldset>
          <p className="text-xs text-slate-500">Yalnızca sayıları gir; hocanın soru metinlerini istemiyoruz.</p>
        </div>
      )}
      {hata && <p role="alert" className="mt-2 text-sm text-pembe-koyu">{hata}</p>}
      <div className="mt-3 flex flex-wrap gap-2">
        {acik ? (
          <><button type="button" onClick={kaydet} disabled={bekle} className="btn-ana px-4 py-1.5 text-sm">{bekle ? "Kaydediliyor…" : "Kaydet ve kullan"}</button>
            <button type="button" onClick={() => setAcik(false)} className="btn-cerceve px-4 py-1.5 text-sm">Vazgeç</button></>
        ) : (
          <>{kayitli && <button type="button" aria-pressed={etkin} onClick={() => kullan(etkin ? null : t)} className="btn-cerceve px-4 py-1.5 text-sm">{etkin ? "Bu tarzı kullanma" : "Bu tarzda hazırla"}</button>}
            <button type="button" onClick={() => setAcik(true)} className="btn-cerceve px-4 py-1.5 text-sm">{kayitli ? "Düzenle" : "Tarzı gir"}</button></>
        )}
      </div>
    </div>
  );
}
