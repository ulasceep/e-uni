"use client";

import { useEffect, useRef, useState, type ComponentType } from "react";
import Zengin from "@/components/Formul";
import Ikon from "@/components/Ikon";
import type { Ayar, D, Deney, DeneyGorevi } from "@/lib/arac/deney";
import { AracBasligi, CozumTahtasi, Sonuc, useGorevler, type AracOzellikleri } from "./AracPenceresi";
import { birimli, type CizimProps } from "./deney/ortak";

const ilkDegerler = (deney: Deney, g?: DeneyGorevi): D => ({ ...Object.fromEntries(deney.ayarlar.map((a) => [a.ad, a.ilk])), ...g?.ayar });
/** Değeri sürgünün sınırına ve adımına oturtur (0,1 + 0,2 gibi kalıntılar bırakmadan) */
const oturt = (a: Ayar, v: number) => (a.secenekler ? v : +(a.enAz + Math.round((Math.min(a.enCok, Math.max(a.enAz, v)) - a.enAz) / a.adim) * a.adim).toFixed(6));

export default function DeneyMasasi({ anahtar, baslik, kapat, deney, Cizim }: AracOzellikleri & { deney: Deney; Cizim: ComponentType<CizimProps> }) {
  const { gorevler } = deney;
  const { no, setNo, bitenler, bitir } = useGorevler(anahtar, gorevler.length);
  const gorev = gorevler[no] as DeneyGorevi | undefined;
  const [d, setD] = useState<D>(() => ilkDegerler(deney, gorevler[0]));
  const [sonuc, setSonuc] = useState<boolean | null>(null);
  const [denedi, setDenedi] = useState(false);
  const [goster, setGoster] = useState(false);
  useEffect(() => { setD(ilkDegerler(deney, gorevler[no])); setSonuc(null); setDenedi(false); setGoster(false); }, [no, deney, gorevler]);

  const ayarla = (ad: string, v: number) => {
    if (gorev?.sabit?.includes(ad)) return;
    const yeni = oturt(deney.ayarlar.find((a) => a.ad === ad)!, v);
    setD((o) => (o[ad] === yeni ? o : { ...o, [ad]: yeni }));
    setSonuc((s) => (s ? s : null));
  };
  const kontrol = () => { const ok = gorev!.tamam(d); setSonuc(ok); setDenedi(true); if (ok) bitir(no); };
  const okumalar = gorev?.gizli && sonuc === null ? [] : deney.oku(d);

  const kutu = useRef<HTMLDivElement>(null);
  const [{ en, boy }, setBoyut] = useState({ en: 0, boy: 0 });
  useEffect(() => {
    const g = new ResizeObserver(([e]) => setBoyut({ en: e.contentRect.width, boy: e.contentRect.height }));
    g.observe(kutu.current!);
    return () => g.disconnect();
  }, []);

  return (
    <>
      <AracBasligi baslik={baslik} adet={gorevler.length} no={no} setNo={setNo} bitenler={bitenler} serbest="Serbest" kapat={kapat} />
      <div className="grid min-h-0 flex-1 content-start gap-4 overflow-y-auto overscroll-contain p-4 sm:p-6 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-6">
        <div className="min-w-0">
          {gorev && <p className="mb-3 text-lg font-bold"><Zengin metin={gorev.metin} /></p>}
          <div ref={kutu} className="h-[40dvh] min-h-[16rem] overflow-hidden rounded-2xl border-2 bg-[var(--tahta-zemin)] text-[color:var(--tahta-yazi)] lg:h-[min(31rem,calc(94dvh-16rem))]" style={{ borderColor: "var(--tahta-kenar)" }}>
            {en > 0 && <svg width={en} height={boy} role={deney.cizimde ? "group" : "img"} aria-label={`${baslik} çizimi`} className="block select-none"><Cizim d={d} en={en} boy={boy} ayarla={ayarla} gorevde={!!gorev} hedef={gorev?.kesikli ? { ...d, ...gorev.hedef } : undefined} /></svg>}
          </div>
          <dl aria-live="polite" className="mt-3 flex min-h-[3.25rem] flex-wrap gap-x-6 gap-y-2 tabular-nums">
            {okumalar.map(([ad, v, birim]) => (
              <div key={ad}><dt className="text-sm text-slate-600"><Zengin metin={ad} /></dt><dd className="font-bold">{typeof v === "number" ? birimli(v, birim) : v}</dd></div>
            ))}
          </dl>
        </div>

        <div className="min-w-0 space-y-4">
          {!deney.cizimde && deney.ayarlar.map((a) => <Kontrol key={a.ad} a={a} v={d[a.ad]} kilitli={!!gorev?.sabit?.includes(a.ad)} ayarla={ayarla} />)}
          {gorev && (sonuc
            ? <button type="button" className="btn-ana w-full" onClick={() => setNo(no + 1)}>{no + 1 < gorevler.length ? "Sıradaki görev" : "Serbest dene"}</button>
            : <button type="button" className="btn-ana w-full" onClick={kontrol}>Kontrol et</button>)}
          {gorev && <Sonuc dogru={sonuc}>{sonuc === null ? "" : sonuc ? "Doğru." : "Henüz değil."}</Sonuc>}
          {gorev && (sonuc || goster) && <CozumTahtasi satirlar={gorev.cozum} />}
          {gorev && denedi && !sonuc && !goster && <button type="button" className="rounded-full px-3 py-2 text-sm font-semibold text-mavi-700 hover:bg-mavi-50" onClick={() => { setGoster(true); setD({ ...d, ...gorev.hedef }); }}>Çözümü göster</button>}
        </div>
      </div>
    </>
  );
}

function Kontrol({ a, v, kilitli, ayarla }: { a: Ayar; v: number; kilitli: boolean; ayarla: (ad: string, v: number) => void }) {
  const [oynuyor, setOynuyor] = useState(false);
  const son = useRef(v);
  son.current = v;
  // Oynat: zaman sürgüsünü baştan sona 6 saniyede götürür
  useEffect(() => {
    if (!oynuyor || a.secenekler) return;
    const bas = son.current >= a.enCok ? a.enAz : son.current;
    let t0 = 0, kare = 0;
    const adim = (t: number) => {
      t0 ||= t;
      const yeni = bas + ((t - t0) / 6000) * (a.enCok - a.enAz);
      ayarla(a.ad, yeni);
      if (yeni >= a.enCok) setOynuyor(false); else kare = requestAnimationFrame(adim);
    };
    kare = requestAnimationFrame(adim);
    return () => cancelAnimationFrame(kare);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- ayarla her çizimde yenilenir, oynatmayı baştan başlatmasın
  }, [oynuyor, a]);
  if (a.secenekler) {
    return (
      <fieldset disabled={kilitli}>
        <legend className="mb-1.5 text-sm font-semibold">{a.etiket}</legend>
        <div className="flex flex-wrap gap-1.5">
          {a.secenekler.map((s, i) => (
            <button key={s} type="button" aria-pressed={v === i} onClick={() => ayarla(a.ad, i)}
              className={`min-h-9 rounded-full px-3.5 py-1.5 text-sm font-semibold transition-colors ${v === i ? "bg-dugme text-white" : "bg-mavi-50 text-mavi-700 enabled:hover:bg-mavi-100 disabled:opacity-40"}`}>{s}</button>
          ))}
        </div>
      </fieldset>
    );
  }
  const sayi = birimli(v, a.birim);
  const git = (k: number) => ayarla(a.ad, v + k * a.adim);
  const dugme = "grid h-9 w-9 flex-none place-items-center rounded-full bg-mavi-50 text-lg font-bold text-mavi-700 enabled:hover:bg-mavi-100 disabled:opacity-40";
  return (
    <div className={kilitli ? "opacity-70" : ""}>
      <div className="flex items-baseline justify-between gap-3 text-sm">
        <label htmlFor={`ayar-${a.ad}`} className="flex items-center gap-1.5 font-semibold">{a.etiket}{kilitli && <Ikon ad="kilit" boyut={14} />}</label>
        <output className="font-bold tabular-nums">{sayi}</output>
      </div>
      {!kilitli && (
        <div className="mt-1 flex items-center gap-2">
          <button type="button" aria-label={`${a.etiket} azalt`} className={dugme} disabled={v <= a.enAz} onClick={() => git(-1)}>−</button>
          <input id={`ayar-${a.ad}`} type="range" min={a.enAz} max={a.enCok} step={a.adim} value={v} aria-valuetext={sayi} onChange={(e) => { setOynuyor(false); ayarla(a.ad, +e.target.value); }} className="arac-surgu min-w-0 flex-1" />
          <button type="button" aria-label={`${a.etiket} artır`} className={dugme} disabled={v >= a.enCok} onClick={() => git(1)}>+</button>
          {a.oynat && (
            <button type="button" aria-label={oynuyor ? "Durdur" : "Oynat"} className={dugme} onClick={() => setOynuyor(!oynuyor)}>
              <svg aria-hidden width="14" height="14" viewBox="0 0 14 14" fill="currentColor">{oynuyor ? <path d="M2 1h3.5v12H2zM8.5 1H12v12H8.5z" /> : <path d="M3 1l10 6-10 6z" />}</svg>
            </button>
          )}
        </div>
      )}
    </div>
  );
}
