"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import Zengin from "@/components/Formul";
import { SEKILLER, type Kutu, type Sekil } from "@/lib/arac/sekiller";
import { AracBasligi, Sonuc, useGorevler, type AracOzellikleri } from "./AracPenceresi";

const karistir = <T,>(d: T[]) => d.map((v) => [Math.random(), v] as const).sort((a, b) => a[0] - b[0]).map(([, v]) => v);

/** Şekilde bul: çizimde adı söylenen yapıya dokunulur; son görevde işaretli yapının adı seçilir; serbestte her iğne kendini anlatır. */
export default function SekilMasasi({ anahtar, baslik, kapat }: AracOzellikleri) {
  const sekil = SEKILLER[anahtar], adet = sekil.bolumler.length + 1;
  const { no, setNo, bitenler, bitir } = useGorevler(anahtar, adet);
  return (
    <>
      <AracBasligi baslik={baslik} adet={adet} no={no} setNo={setNo} bitenler={bitenler} serbest="Serbest" kapat={kapat} />
      {no < adet
        ? <Gorev key={no} sekil={sekil} no={no} bitti={() => bitir(no)} ileri={() => setNo(no + 1)} sonraki={no + 1 < adet ? "Sıradaki görev" : "Serbest dene"} />
        : <Serbest sekil={sekil} />}
    </>
  );
}

function Gorev({ sekil, no, bitti, ileri, sonraki }: { sekil: Sekil; no: number; bitti: () => void; ileri: () => void; sonraki: string }) {
  const adSor = no === sekil.bolumler.length;
  const { kutu, yapilar } = adSor ? { kutu: undefined, yapilar: Object.keys(sekil.yapilar) } : sekil.bolumler[no];
  const [sira, setSira] = useState(() => karistir(yapilar).slice(0, adSor ? 10 : undefined));
  const [toplam] = useState(sira.length);
  const [tekrar, setTekrar] = useState<string[]>([]); // yanlış yapılanlar sonda bir kez daha sorulur
  const [bulunan, setBulunan] = useState<string[]>([]);
  const [yanlis, setYanlis] = useState<string | null>(null);
  const [goster, setGoster] = useState(false);
  const soru = sira[0] as string | undefined, son = bulunan[0] as string | undefined;
  const siklar = useMemo(() => (adSor && soru ? karistir([soru, ...karistir(Object.keys(sekil.yapilar).filter((y) => y !== soru)).slice(0, 3)]) : []), [adSor, soru, sekil]);

  const dene = (ad: string) => {
    if (!soru) return;
    if (ad !== soru) { setYanlis(ad); if (!tekrar.includes(soru)) { setTekrar([...tekrar, soru]); setSira([...sira, soru]); } return; }
    const yeni = sira.slice(1);
    setSira(yeni); setYanlis(null); setGoster(false); setBulunan([ad, ...bulunan.filter((b) => b !== ad)]);
    if (!yeni.length) bitti();
  };

  return (
    <Duzen
      ust={soru
        ? <p className="text-lg font-bold">{adSor ? "İşaretli yapı hangisi?" : <>{soru} <span className="font-medium text-slate-600">nerede?</span></>}</p>
        : <p className="text-lg font-bold">Tamamlandı.</p>}
      sag={<span className="text-sm font-semibold tabular-nums text-slate-600">{toplam - new Set(sira).size} / {toplam}</span>}
      sekil={<Cizim sekil={sekil} kutu={kutu} yapilar={adSor ? (soru ? [soru] : []) : yapilar} sec={adSor ? undefined : dene} vurgu={adSor || goster ? soru : undefined} yanlis={goster ? null : yanlis} />}
    >
      {siklar.length > 0 && (
        <div className="grid grid-cols-2 gap-2 lg:grid-cols-1">
          {siklar.map((s) => <button key={s} type="button" onClick={() => dene(s)} className={`min-h-11 rounded-2xl px-3 py-2 text-left text-sm font-semibold transition-colors ${yanlis === s ? "bg-seftali text-seftali-koyu" : "bg-mavi-50 text-mavi-800 hover:bg-mavi-100"}`}>{s}</button>)}
        </div>
      )}
      <Sonuc dogru={!yanlis}>{yanlis ? (adSor ? "Henüz değil." : `Orası ${yanlis}.`) : ""}</Sonuc>
      {yanlis && !goster && !adSor && <button type="button" className="self-start rounded-full px-3 py-2 text-sm font-semibold text-mavi-700 hover:bg-mavi-50" onClick={() => setGoster(true)}>Yerini göster</button>}
      {son && !yanlis && <Bilgi ad={son} bilgi={sekil.yapilar[son].bilgi} />}
      {!soru && <button type="button" className="btn-ana w-full" onClick={ileri}>{sonraki}</button>}
    </Duzen>
  );
}

function Serbest({ sekil }: { sekil: Sekil }) {
  const [bolum, setBolum] = useState(0);
  const [secili, setSecili] = useState<string | null>(null);
  const { kutu, yapilar } = sekil.bolumler[bolum];
  return (
    <Duzen
      ust={sekil.bolumler.length > 1 ? (
        <div className="flex flex-wrap gap-1.5">
          {sekil.bolumler.map((b, i) => <button key={b.ad} type="button" aria-pressed={bolum === i} onClick={() => { setBolum(i); setSecili(null); }} className={`min-h-9 rounded-full px-3.5 py-1.5 text-sm font-semibold transition-colors ${bolum === i ? "bg-dugme text-white" : "bg-mavi-50 text-mavi-700 hover:bg-mavi-100"}`}>{b.ad}</button>)}
        </div>
      ) : <p className="text-lg font-bold">Bir noktaya dokun.</p>}
      sekil={<Cizim sekil={sekil} kutu={kutu} yapilar={yapilar} sec={setSecili} vurgu={secili ?? undefined} adli />}
    >
      {secili && <Bilgi ad={secili} bilgi={sekil.yapilar[secili].bilgi} />}
    </Duzen>
  );
}

/** Telefonda çizim üstte, soru ve cevap altta sabit; bilgisayarda yan yana */
function Duzen({ ust, sag, sekil, children }: { ust: ReactNode; sag?: ReactNode; sekil: ReactNode; children: ReactNode }) {
  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto p-4 sm:p-6 lg:grid lg:grid-cols-[minmax(0,1fr)_19rem] lg:grid-rows-[minmax(0,1fr)] lg:gap-6">
      <div className="flex min-h-[18rem] flex-1 flex-col gap-3">
        <div className="flex items-center justify-between gap-4">{ust}{sag}</div>
        {sekil}
      </div>
      <div className="flex h-[13rem] flex-none flex-col gap-3 overflow-y-auto lg:h-auto">{children}</div>
    </div>
  );
}

/** Notta yazanın kısası, tahtada */
function Bilgi({ ad, bilgi }: { ad: string; bilgi: string }) {
  return (
    <div aria-live="polite" className="rounded-2xl border-2 bg-[var(--tahta-zemin)] px-4 py-3 text-[color:var(--tahta-yazi)]" style={{ borderColor: "var(--tahta-kenar)" }}>
      <p className="font-bold">{ad}</p>
      <p className="mt-1 text-sm leading-6"><Zengin metin={bilgi} /></p>
    </div>
  );
}

/** Çizimin `kutu` ile kesilen parçası ve üstündeki iğneler. Kâğıt iki temada da açık renktir; çizimler buna göre boyanmış. */
function Cizim({ sekil, kutu = sekil.boy, yapilar, sec, vurgu, yanlis, adli }: {
  sekil: Sekil; kutu?: Kutu; yapilar: string[]; sec?: (ad: string) => void; vurgu?: string; yanlis?: string | null; adli?: boolean;
}) {
  const alan = useRef<HTMLDivElement>(null);
  const [olcu, setOlcu] = useState(0); // 1 çizim birimi kaç piksel
  const [x, y, en, boy] = kutu, [bx, by, ben, bboy] = sekil.boy;
  useEffect(() => {
    const g = new ResizeObserver(([e]) => setOlcu(Math.min(e.contentRect.width / en, e.contentRect.height / boy)));
    g.observe(alan.current!);
    return () => g.disconnect();
  }, [en, boy]);
  return (
    <div ref={alan} className="relative grid min-h-0 flex-1 place-items-center overflow-hidden rounded-2xl border border-mavi-100 bg-[#ffffff]">
      <div className="relative overflow-hidden" style={{ width: en * olcu, height: boy * olcu }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/sekil/${sekil.dosya}.svg`} alt="" draggable={false} className="absolute max-w-none select-none" style={{ width: ben * olcu, height: bboy * olcu, left: (bx - x) * olcu, top: (by - y) * olcu }} />
        {olcu > 0 && yapilar.map((ad, i) => {
          const [px, py] = sekil.yapilar[ad].yer, stil = { left: (px - x) * olcu, top: (py - y) * olcu };
          const renk = yanlis === ad ? "bg-[#c0532b]" : vurgu === ad ? "bg-[#c0532b] ring-4 ring-[#f4a27f]/60" : "bg-[#1f5f9e]";
          const ic = <span className={`block h-4 w-4 rounded-full border-2 border-white shadow ${renk}`} />;
          const sinif = "absolute grid h-8 w-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full";
          return sec
            ? <button key={ad} type="button" aria-label={adli ? ad : `${i + 1}. nokta`} aria-pressed={adli ? vurgu === ad : undefined} onClick={() => sec(ad)} style={stil} className={`${sinif} focus-visible:outline-2`}>{ic}</button>
            : <span key={ad} style={stil} className={sinif}>{ic}</span>;
        })}
      </div>
      {sekil.kaynak && <a href={sekil.kaynak.url} target="_blank" rel="noopener noreferrer" className="absolute bottom-1 right-2 rounded bg-[#ffffff]/85 px-1 text-[11px] text-[#4a5563] hover:underline">{sekil.kaynak.ad}</a>}
    </div>
  );
}
