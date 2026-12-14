"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import SoruMetni from "@/components/SoruMetni";

export type AraSoru = { metin: string; siklar: string[]; dogru: number; aciklama: string };
type Adim = { tur: "sayfa"; no: number } | { tur: "soru"; no: number };

const GORUNUM = "not-gorunum";
const SORU_ARALIGI = 3; // her 3 sayfada bir "Anladın mı?" sorusu

function oku(anahtar: string): string | null {
  try { return localStorage.getItem(anahtar); } catch { return null; }
}
function yaz(anahtar: string, deger: string) {
  try { localStorage.setItem(anahtar, deger); } catch { /* gizli pencere vb. */ }
}

/**
 * Ders notunu kitap gibi sayfa sayfa gösterir: kaydırma / ok tuşlarıyla geçiş, ilerleme çubuğu,
 * kalınan sayfayı hatırlama ve sayfalar arasında kısa "Anladın mı?" soruları. İsteyen öğrenci
 * tek dokunuşla notun tamamını tek sayfada görür.
 */
export default function SayfaliNot({ anahtar, sayfalar, basliklar, idler, sorular, son }: {
  anahtar: string;
  sayfalar: ReactNode[];
  basliklar: string[];
  idler: string[][];
  sorular: AraSoru[];
  son: ReactNode;
}) {
  // Sayfa ve soru adımları sırayla dizilir
  const adimlar: Adim[] = [];
  let soruNo = 0;
  sayfalar.forEach((_, i) => {
    adimlar.push({ tur: "sayfa", no: i });
    if ((i + 1) % SORU_ARALIGI === 0 && i < sayfalar.length - 1 && soruNo < sorular.length) adimlar.push({ tur: "soru", no: soruNo++ });
  });
  const toplam = adimlar.length;

  const [tumu, setTumu] = useState(false);
  const [adim, setAdim] = useState(0);
  const [hazir, setHazir] = useState(false);
  const kutu = useRef<HTMLDivElement>(null);
  const konumAnahtari = `not-konum:${anahtar}`;

  // Kayıtlı görünüm ve kalınan yer (ya da adresteki #başlık)
  useEffect(() => {
    setTumu(oku(GORUNUM) === "tumu");
    const hedef = window.location.hash.slice(1);
    const sayfa = hedef ? idler.findIndex((l) => l.includes(decodeURIComponent(hedef))) : -1;
    const kayitli = Number(oku(konumAnahtari));
    if (sayfa >= 0) setAdim(adimlar.findIndex((a) => a.tur === "sayfa" && a.no === sayfa));
    else if (Number.isInteger(kayitli) && kayitli > 0 && kayitli < toplam) setAdim(kayitli);
    setHazir(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const git = useCallback((yeni: number, kaydir = true) => {
    const s = Math.max(0, Math.min(toplam - 1, yeni));
    setAdim(s);
    yaz(konumAnahtari, String(s));
    if (kaydir && kutu.current && kutu.current.getBoundingClientRect().top < 0) kutu.current.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [toplam, konumAnahtari]);

  // Yan menüdeki "Bu notta" bağlantıları ilgili sayfayı açar
  useEffect(() => {
    if (tumu) return;
    const degisti = () => {
      const hedef = decodeURIComponent(window.location.hash.slice(1));
      const sayfa = idler.findIndex((l) => l.includes(hedef));
      if (sayfa >= 0) git(adimlar.findIndex((a) => a.tur === "sayfa" && a.no === sayfa), false);
    };
    window.addEventListener("hashchange", degisti);
    return () => window.removeEventListener("hashchange", degisti);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tumu, git]);

  // Klavye: sağ/sol ok
  useEffect(() => {
    if (tumu) return;
    const tus = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      if (el.closest("input, textarea, select, [contenteditable=true]") || e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === "ArrowRight") git(adim + 1);
      if (e.key === "ArrowLeft") git(adim - 1);
    };
    window.addEventListener("keydown", tus);
    return () => window.removeEventListener("keydown", tus);
  }, [tumu, adim, git]);

  // Dokunmatik kaydırma
  const bas = useRef<{ x: number; y: number } | null>(null);
  const dokunBasla = (e: React.TouchEvent) => { bas.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; };
  const dokunBit = (e: React.TouchEvent) => {
    if (!bas.current) return;
    const dx = e.changedTouches[0].clientX - bas.current.x;
    const dy = e.changedTouches[0].clientY - bas.current.y;
    bas.current = null;
    // Tablo ya da kod gibi yana kayan alanlarda sayfa değişmez
    if ((e.target as HTMLElement).closest("[role=region], pre")) return;
    if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.5) git(adim + (dx < 0 ? 1 : -1));
  };

  const gorunumDegistir = (yeni: boolean) => { setTumu(yeni); yaz(GORUNUM, yeni ? "tumu" : "sayfa"); };

  const gecis = (
    <div className="flex items-center justify-between gap-3 text-sm">
      <p className="font-semibold text-slate-600">{tumu ? `${sayfalar.length} bölüm` : `Sayfa ${Math.min(adim + 1, toplam)} / ${toplam}`}</p>
      <button type="button" onClick={() => gorunumDegistir(!tumu)} className="rounded-full px-3 py-1.5 font-semibold text-mavi-700 hover:bg-mavi-50">
        {tumu ? "Sayfa sayfa oku" : "Tümünü tek sayfada göster"}
      </button>
    </div>
  );

  if (tumu) return (<div>{gecis}<div className="mt-6">{sayfalar}</div>{son}</div>);

  const a = adimlar[adim] ?? adimlar[0];
  const sonSayfa = adim === toplam - 1;
  return (
    <div ref={kutu} className="scroll-mt-24" onTouchStart={dokunBasla} onTouchEnd={dokunBit}>
      {gecis}
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-mavi-50" role="progressbar" aria-label="Okuma ilerlemesi" aria-valuemin={1} aria-valuemax={toplam} aria-valuenow={adim + 1}>
        <div className="h-full rounded-full bg-mavi-600 transition-[width] duration-300" style={{ width: `${((adim + 1) / toplam) * 100}%` }} />
      </div>

      <div className={`mt-6 min-h-[50vh] transition-opacity duration-200 ${hazir ? "opacity-100" : "opacity-0"}`} aria-live="polite">
        {a.tur === "sayfa" ? <div key={`s${a.no}`}>{sayfalar[a.no]}</div> : <AraSoruKarti key={`q${a.no}`} soru={sorular[a.no]} devam={() => git(adim + 1)} />}
      </div>

      {sonSayfa && son}

      <nav className="mt-8 flex items-center justify-between gap-3" aria-label="Sayfalar arası geçiş">
        <button type="button" onClick={() => git(adim - 1)} disabled={adim === 0} className="btn-cerceve min-w-0 text-sm disabled:invisible">
          ← Önceki
        </button>
        {!sonSayfa && (
          <button type="button" onClick={() => git(adim + 1)} className="btn-ana min-w-0 text-sm">
            <span className="truncate">Sonraki{adimlar[adim + 1]?.tur === "sayfa" ? `: ${basliklar[adimlar[adim + 1].no]}` : ": kısa soru"}</span> →
          </button>
        )}
      </nav>
      <p className="mt-3 hidden text-center text-xs text-slate-500 sm:block">İpucu: klavyedeki ← → oklarıyla da geçebilirsin.</p>
    </div>
  );
}

function AraSoruKarti({ soru, devam }: { soru: AraSoru; devam: () => void }) {
  const [secim, setSecim] = useState<number | null>(null);
  const cevaplandi = secim !== null;
  return (
    <div className="rounded-3xl border border-mavi-100 bg-mavi-50/60 p-5 sm:p-8">
      <p className="text-sm font-bold text-mavi-600">Anladın mı? · Kısa soru</p>
      <SoruMetni metin={soru.metin} className="mt-2 text-lg font-semibold text-mavi-900" />
      <div className="mt-5 grid gap-2">
        {soru.siklar.map((s, i) => {
          const dogru = i === soru.dogru;
          const stil = !cevaplandi
            ? "border-mavi-100 bg-yuzey hover:border-mavi-300"
            : dogru ? "border-nane-koyu/40 bg-nane text-nane-koyu" : i === secim ? "border-seftali-koyu/40 bg-seftali text-seftali-koyu" : "border-mavi-100 bg-yuzey opacity-60";
          return (
            <button key={i} type="button" disabled={cevaplandi} onClick={() => setSecim(i)} className={`rounded-2xl border px-4 py-3 text-left transition ${stil}`}>
              {soru.siklar.length === 5 && <b className="mr-2">{"ABCDE"[i]})</b>}{s}
            </button>
          );
        })}
      </div>
      {cevaplandi && (
        <div className="mt-5">
          <p className="font-bold">{secim === soru.dogru ? "Doğru." : "Bu sefer olmadı."}</p>
          {soru.aciklama && <SoruMetni metin={soru.aciklama} className="mt-1 text-sm text-slate-700" />}
        </div>
      )}
      <div className="mt-6 flex justify-end">
        <button type="button" onClick={devam} className={cevaplandi ? "btn-ana text-sm" : "rounded-full px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-yuzey"}>
          {cevaplandi ? "Okumaya devam →" : "Atla"}
        </button>
      </div>
    </div>
  );
}
