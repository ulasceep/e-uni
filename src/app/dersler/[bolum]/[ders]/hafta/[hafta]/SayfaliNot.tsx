"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import Zengin from "@/components/Formul";
import Ikon from "@/components/Ikon";
import SoruMetni from "@/components/SoruMetni";
import DersResmi from "@/components/ders/DersResmi";
import HaftaMenusu, { type DersOzeti } from "@/components/ders/HaftaMenusu";
import { sonKonu, sonKonuYaz, useBitenler, type Bitenler } from "@/components/ders/bitenler";
import type { KonuSorusu } from "@/lib/konuSorulari";

const BOS: Bitenler = {};

/**
 * Haftanın notunu konu konu gösterir: solda haftalar, üstte konu adı ve adımlar, metnin altında o konunun
 * soruları, en altta "Anladım". Kalınan konu hatırlanır; klavye okları ve kaydırma da konu değiştirir.
 */
export default function SayfaliNot({ kayit, hafta, haftaBaslik, ders, bitenler = BOS, hesapta = false, konular, rozet, bas, son, alt, bos, testHref, sonrakiHafta }: {
  kayit: string; // ilerlemenin cihazdaki anahtarı (dersin kimliği)
  hafta: number;
  haftaBaslik: string;
  ders?: DersOzeti; // verilirse hafta menüsü gösterilir
  bitenler?: Bitenler;
  hesapta?: boolean; // biten konu hesaba da yazılır
  konular: { id: string; ad: string; icerik: ReactNode; sorular: KonuSorusu[] }[];
  rozet?: ReactNode;
  bas?: ReactNode;
  son?: ReactNode;
  alt?: ReactNode;
  bos?: ReactNode; // not yokken
  testHref?: string;
  sonrakiHafta?: { href: string; baslik: string };
}) {
  const { bitti, bitir } = useBitenler(kayit, bitenler);
  const [no, setNo] = useState(0);
  const [hazir, setHazir] = useState(false);
  const baslik = useRef<HTMLHeadingElement>(null);
  const konu = konular[no];
  const bitenler_ = bitti[hafta] ?? [];
  const sonMu = no >= konular.length - 1;

  // Adresteki #konu, yoksa bu haftada kalınan konu açılır
  useEffect(() => {
    const ac = (ilk: boolean) => {
      const hedef = decodeURIComponent(window.location.hash.slice(1));
      const s = ilk && !hedef ? sonKonu(kayit) : undefined;
      const i = konular.findIndex((k) => k.id === (hedef || (s?.hafta === hafta ? s.konu : "")));
      if (i < 0) return;
      setNo(i);
      sonKonuYaz(kayit, hafta, konular[i].id);
      if (!ilk) window.scrollTo({ top: 0, behavior: "instant" });
    };
    ac(true);
    setHazir(true);
    const degisti = () => ac(false);
    window.addEventListener("hashchange", degisti);
    return () => window.removeEventListener("hashchange", degisti);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [kayit, hafta]);

  const git = useCallback((i: number) => {
    if (i < 0 || i >= konular.length) return;
    setNo(i);
    sonKonuYaz(kayit, hafta, konular[i].id);
    window.history.replaceState(window.history.state, "", `#${konular[i].id}`);
    window.scrollTo({ top: 0, behavior: "instant" });
    baslik.current?.focus({ preventScroll: true });
  }, [konular, kayit, hafta]);

  const anladim = () => {
    bitir(hafta, konu.id);
    if (hesapta) fetch("/api/takip", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ dersId: kayit, hafta, tur: "not", konu: konu.id }), keepalive: true }).catch(() => {});
    git(no + 1);
  };

  // Klavye: sağ/sol ok
  useEffect(() => {
    const tus = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest("input, textarea, select, [contenteditable=true], [role=region], pre") || e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === "ArrowRight") git(no + 1);
      if (e.key === "ArrowLeft") git(no - 1);
    };
    window.addEventListener("keydown", tus);
    return () => window.removeEventListener("keydown", tus);
  }, [no, git]);

  // Dokunmatik kaydırma
  const dokunma = useRef<{ x: number; y: number } | null>(null);
  const dokunBit = (e: React.TouchEvent) => {
    if (!dokunma.current) return;
    const dx = e.changedTouches[0].clientX - dokunma.current.x, dy = e.changedTouches[0].clientY - dokunma.current.y;
    dokunma.current = null;
    // Tablo ya da kod gibi yana kayan alanlarda konu değişmez
    if ((e.target as HTMLElement).closest("[role=region], pre, textarea")) return;
    if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.5) git(no + (dx < 0 ? 1 : -1));
  };

  const govde = (
    <div className="min-w-0">
      <section className="bg-[#1b3558] text-white">
        <div className="mx-auto grid max-w-4xl items-center gap-8 px-4 py-8 sm:px-8 sm:py-10 md:grid-cols-[minmax(0,1fr)_auto]">
          <div>
            <p className="font-semibold text-[#c9e3ff]">{konu ? `${hafta}. hafta: ${haftaBaslik}` : `${hafta}. hafta`}</p>
            <h1 ref={baslik} tabIndex={-1} className="mt-2 text-3xl font-extrabold leading-tight tracking-tight outline-none sm:text-[2.6rem]">{konu ? <Zengin metin={konu.ad} /> : haftaBaslik}</h1>
            {rozet}
            {konular.length > 1 && (
              <ol className="mt-6 flex flex-wrap gap-y-2" aria-label="Haftanın konuları">
                {konular.map((k, i) => {
                  const b = bitenler_.includes(k.id);
                  return (
                    <li key={k.id} className="flex items-center">
                      {i > 0 && <span aria-hidden className="h-0.5 w-2 bg-white/40 sm:w-4" />}
                      <button type="button" onClick={() => git(i)} aria-current={i === no ? "step" : undefined} aria-label={`${i + 1}. konu: ${k.ad}${b ? " (bitti)" : ""}`} title={k.ad}
                        className={`grid h-8 w-8 place-items-center rounded-full border-2 text-sm font-bold tabular-nums transition-colors ${i === no ? "border-[#f4a27f] bg-[#f4a27f] text-[#1b3558]" : b ? "border-[#a9d2ff] bg-[#a9d2ff] text-[#1b3558]" : "border-white/50 hover:border-white"}`}>
                        {b && i !== no ? <Ikon ad="onay" boyut={14} /> : i + 1}
                      </button>
                    </li>
                  );
                })}
              </ol>
            )}
          </div>
          {ders && <DersResmi icerik={ders.icerik} className="hidden w-52 rounded-3xl md:block" />}
        </div>
      </section>

      <article className="mx-auto max-w-4xl px-4 py-8 sm:px-8 sm:py-10" onTouchStart={(e) => { dokunma.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }} onTouchEnd={dokunBit}>
        {no === 0 && bas}
        {konu ? (
          <div key={konu.id} className={`transition-opacity duration-200 ${hazir ? "opacity-100" : "opacity-0"}`}>
            {konu.icerik}
            {konu.sorular.map((s) => (s.cevap === undefined ? <KisaSoru key={s.id} soru={s} /> : <KendinCoz key={s.id} soru={s} />))}
          </div>
        ) : bos}
        {sonMu && son}

        <nav className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-mavi-100 p-4 sm:p-5" aria-label="Konular arası geçiş">
          {no > 0 ? <button type="button" onClick={() => git(no - 1)} className="min-w-0 max-w-full truncate text-left text-sm font-semibold text-mavi-700 underline underline-offset-4">Önceki: <Zengin metin={konular[no - 1].ad} /></button>
            : sonMu || <span />}
          {!sonMu ? (
            <button type="button" onClick={anladim} className="btn-ana rounded-2xl">Anladım, sıradaki konu</button>
          ) : (
            <span className="flex flex-wrap items-center gap-x-5 gap-y-3">
              {testHref && sonrakiHafta && <Link href={sonrakiHafta.href} onClick={konu && anladim} className="text-sm font-semibold text-mavi-700 underline underline-offset-4">Sonraki hafta</Link>}
              {testHref ? <Link href={testHref} onClick={konu && anladim} className="btn-ana rounded-2xl">Bitirdim, hafta testine geç</Link>
                : sonrakiHafta && <Link href={sonrakiHafta.href} onClick={konu && anladim} className="btn-ana rounded-2xl">Sonraki hafta: {sonrakiHafta.baslik}</Link>}
            </span>
          )}
        </nav>
        {alt}
      </article>
    </div>
  );
  if (!ders) return govde;
  return (
    <div className="lg:grid lg:grid-cols-[290px_minmax(0,1fr)]">
      <HaftaMenusu ders={ders} bitti={bitti} hafta={hafta} konu={konu?.id} />
      {govde}
    </div>
  );
}

function SoruKutusu({ ad, ikon, children }: { ad: string; ikon: "soru" | "kalem"; children: ReactNode }) {
  return (
    <section className="mt-8 rounded-3xl border border-mavi-100 bg-yuzey p-5 shadow-kart sm:p-6" aria-label={ad}>
      <h2 className="flex items-center gap-2.5 text-lg font-bold text-mavi-900"><span className="grid h-8 w-8 place-items-center rounded-xl bg-mavi-100 text-mavi-700"><Ikon ad={ikon} boyut={16} /></span>{ad}</h2>
      {children}
    </section>
  );
}

function KisaSoru({ soru }: { soru: KonuSorusu }) {
  const [secim, setSecim] = useState<number | null>(null);
  const cevaplandi = secim !== null;
  return (
    <SoruKutusu ad="Hızlı soru" ikon="soru">
      <SoruMetni metin={soru.metin} className="mt-4 font-semibold text-mavi-900" />
      <div className="mt-4 grid gap-2">
        {soru.siklar.map((s, i) => {
          const stil = !cevaplandi
            ? "border-mavi-100 hover:border-mavi-400"
            : i === soru.dogru ? "border-nane-koyu/40 bg-nane text-nane-koyu" : i === secim ? "border-seftali-koyu/40 bg-seftali text-seftali-koyu" : "border-mavi-100 opacity-60";
          return (
            <button key={i} type="button" disabled={cevaplandi} onClick={() => setSecim(i)} className={`flex items-start gap-3 rounded-2xl border px-3 py-2.5 text-left transition-colors ${stil}`}>
              <span aria-hidden className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-mavi-100 text-sm font-bold text-mavi-700">{"ABCDE"[i]}</span><span className="min-w-0 pt-0.5"><Zengin metin={s} /></span>
            </button>
          );
        })}
      </div>
      <div aria-live="polite">
        {cevaplandi && (
          <div className="mt-4">
            <p className="font-bold">{secim === soru.dogru ? "Doğru." : "Bu sefer olmadı."}</p>
            {soru.aciklama && <SoruMetni adimli metin={soru.aciklama} className="mt-1 text-sm text-slate-700" />}
          </div>
        )}
      </div>
    </SoruKutusu>
  );
}

function KendinCoz({ soru }: { soru: KonuSorusu }) {
  const [acik, setAcik] = useState(false);
  return (
    <SoruKutusu ad="Kendin çöz" ikon="kalem">
      <SoruMetni metin={soru.metin} className="mt-4 font-semibold text-mavi-900" />
      <textarea rows={4} aria-label="Çözümün" className="giris-alani mt-4" />
      <button type="button" onClick={() => setAcik(!acik)} aria-expanded={acik} className="btn-cerceve mt-3 text-sm">{acik ? "Çözümü gizle" : "Çözümü göster"}</button>
      {acik && (
        <div className="mt-4 text-sm text-slate-700">
          <SoruMetni adimli metin={soru.cevap!} />
          {soru.aciklama && <SoruMetni adimli metin={soru.aciklama} className="mt-3 border-t border-mavi-100 pt-3" />}
        </div>
      )}
    </SoruKutusu>
  );
}
