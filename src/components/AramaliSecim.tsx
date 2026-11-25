"use client";

import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from "react";

export type Secenek = { deger: string; ad: string; grup?: string; etiket?: string };

const kucuk = (s: string) => s.toLocaleLowerCase("tr-TR");
// Aramada Türkçe karakterler ve büyük/küçük harf fark etmez: "muhendis" → "Mühendisliği"
const sade = (s: string) => kucuk(s).replace(/[çğıöşüâîû]/g, (c) => ({ ç: "c", ğ: "g", ı: "i", ö: "o", ş: "s", ü: "u", â: "a", î: "i", û: "u" })[c] ?? c);

/**
 * Yazarak aranabilen seçim kutusu (yüzlerce seçenekli listeler için).
 * Klavye: ↑/↓ gezinme, Enter seçme, Esc kapatma. Ekran okuyucu için combobox/listbox rolleri kullanılır.
 */
export default function AramaliSecim({
  secenekler, deger, degistir, yerTutucu = "Yazmaya başla…", etiket, zorunlu = false, enFazla = 80, bosMesaj = "Sonuç bulunamadı", etiketYani, bosEylem,
}: {
  secenekler: Secenek[]; deger: string; degistir: (d: string) => void; yerTutucu?: string; etiket: string; zorunlu?: boolean; enFazla?: number; bosMesaj?: string;
  /** Etiketin sağında gösterilen ek bağlantı (ör. "listede yok") — açılır liste bunu örtmez */
  etiketYani?: ReactNode;
  /** Sonuç bulunamayınca listede gösterilecek eylem */
  bosEylem?: { ad: string; tikla: () => void };
}) {
  const id = useId();
  const secili = secenekler.find((s) => s.deger === deger);
  const [metin, setMetin] = useState(secili?.ad ?? "");
  const [acik, setAcik] = useState(false);
  const [aktif, setAktif] = useState(0);
  const kutu = useRef<HTMLDivElement>(null);
  const liste = useRef<HTMLUListElement>(null);

  // Dışarıdan bir seçim yapıldığında kutudaki yazıyı eşitle. Seçim, kullanıcı yazarken temizlendiğinde yazılan metne dokunma
  // (aksi halde ilk tuş vuruşu silinir).
  useEffect(() => { if (secili) setMetin(secili.ad); }, [secili]);

  const sonuclar = useMemo(() => {
    const q = sade(metin.trim());
    if (!q || (secili && metin === secili.ad)) return secenekler.slice(0, enFazla);
    const kelimeler = q.split(/\s+/);
    // Kısaltmayla arama: "odtu" → Orta Doğu Teknik Üniversitesi, "itu" → İstanbul Teknik Üniversitesi
    const kisaltma = (ad: string) => sade(ad).split(/[\s()-]+/).filter((w) => w && w !== "ve").map((w) => w[0]).join("");
    const uyan = secenekler.filter((s) => {
      const a = sade(s.ad);
      return kelimeler.every((k) => a.includes(k)) || (kelimeler.length === 1 && q.length >= 2 && kisaltma(s.ad).startsWith(q));
    });
    // Başında eşleşenler önce
    uyan.sort((a, b) => Number(!sade(a.ad).startsWith(q)) - Number(!sade(b.ad).startsWith(q)));
    return uyan.slice(0, enFazla);
  }, [metin, secenekler, secili, enFazla]);

  useEffect(() => {
    if (!acik) return;
    const disari = (e: MouseEvent) => { if (kutu.current && !kutu.current.contains(e.target as Node)) { setAcik(false); setMetin(secili?.ad ?? ""); } };
    document.addEventListener("mousedown", disari);
    return () => document.removeEventListener("mousedown", disari);
  }, [acik, secili?.ad]);

  useEffect(() => { liste.current?.querySelector(`[data-i="${aktif}"]`)?.scrollIntoView({ block: "nearest" }); }, [aktif]);

  const sec = (s: Secenek) => { degistir(s.deger); setMetin(s.ad); setAcik(false); };

  return (
    <div ref={kutu} className="relative">
      <div className="flex items-baseline justify-between gap-2">
        <label htmlFor={id} className="text-sm font-semibold">{etiket}</label>
        {etiketYani}
      </div>
      <div className="relative mt-1">
        <input
          id={id}
          role="combobox"
          aria-expanded={acik}
          aria-controls={`${id}-liste`}
          aria-autocomplete="list"
          autoComplete="off"
          required={zorunlu}
          value={metin}
          placeholder={yerTutucu}
          onFocus={(e) => { setAcik(true); e.currentTarget.select(); }}
          // Seçim yaptıktan sonra kutu odakta kalır; tekrar tıklayınca da yazının tamamı seçilsin ki yeni arama eskisinin sonuna eklenmesin
          onClick={(e) => { setAcik(true); if (secili && metin === secili.ad) e.currentTarget.select(); }}
          onChange={(e) => { setMetin(e.target.value); setAcik(true); setAktif(0); if (deger) degistir(""); }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") { e.preventDefault(); setAcik(true); setAktif((a) => Math.min(a + 1, sonuclar.length - 1)); }
            else if (e.key === "ArrowUp") { e.preventDefault(); setAktif((a) => Math.max(a - 1, 0)); }
            else if (e.key === "Enter" && acik && sonuclar[aktif]) { e.preventDefault(); sec(sonuclar[aktif]); }
            else if (e.key === "Escape") { setAcik(false); setMetin(secili?.ad ?? ""); }
          }}
          className="giris-alani pr-10"
        />
        <span aria-hidden className={`pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs transition ${acik ? "rotate-180" : ""}`}>▾</span>
      </div>
      {acik && (
        <ul ref={liste} id={`${id}-liste`} role="listbox" className="absolute z-30 mt-1 max-h-72 w-full overflow-y-auto rounded-2xl border border-mavi-100 bg-yuzey p-1 shadow-kabarik">
          {sonuclar.length === 0 ? (
            <li className="px-3 py-3 text-sm text-slate-500">
              {bosMesaj}
              {bosEylem && (
                <button type="button" onMouseDown={(e) => { e.preventDefault(); setAcik(false); bosEylem.tikla(); }}
                  className="mt-2 block w-full rounded-xl bg-mavi-50 px-3 py-2 text-left font-bold text-mavi-700 hover:bg-mavi-100">
                  ＋ {bosEylem.ad}
                </button>
              )}
            </li>
          ) : (
            sonuclar.map((s, i) => (
              <li
                key={s.deger}
                data-i={i}
                role="option"
                aria-selected={s.deger === deger}
                onMouseDown={(e) => { e.preventDefault(); sec(s); }}
                onMouseEnter={() => setAktif(i)}
                className={`flex cursor-pointer items-center gap-2 rounded-xl px-3 py-2 text-sm ${i === aktif ? "bg-mavi-50 text-mavi-800" : "text-slate-700"} ${s.deger === deger ? "font-bold" : ""}`}
              >
                <span className="min-w-0 flex-1">{s.ad}</span>
                {s.etiket && <span className="etiket shrink-0 bg-mavi-50 px-2 py-0.5 text-[11px] text-slate-500">{s.etiket}</span>}
              </li>
            ))
          )}
        </ul>
      )}
    </div>
  );
}
