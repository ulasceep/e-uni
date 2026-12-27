"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import Zengin from "@/components/Formul";
import type { Dugum, Kare, Kenar, Sahne, Yapi, YapiGorevi } from "@/lib/arac/yapi";
import { AracBasligi, CozumTahtasi, Sonuc, useGorevler, type AracOzellikleri } from "./AracPenceresi";
import { ACIK, KENAR, MAVI, MAVI_SOLUK, SEFTALI, SOLUK, YAZI, ZEMIN } from "./deney/ortak";

/** Yapı masası: şekildeki sıradaki hamleye dokun (ya da doğru düğmeyi seç); her doğru hamle tahtaya nedeniyle yazılır. */
export default function YapiMasasi({ anahtar, baslik, kapat, yapi }: AracOzellikleri & { yapi: Yapi }) {
  const { gorevler, serbest } = yapi;
  const { no, setNo, bitenler, bitir } = useGorevler(anahtar, gorevler.length);
  const [kendi, setKendi] = useState<YapiGorevi | null>(null);
  useEffect(() => { if (no === gorevler.length && !serbest) setNo(0); }, [no, gorevler, serbest, setNo]);
  const gorev = gorevler[no] ?? kendi;
  return (
    <>
      <AracBasligi baslik={baslik} adet={gorevler.length} no={no} setNo={setNo} bitenler={bitenler} serbest={serbest && "Serbest"} kapat={kapat} />
      <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto overscroll-contain p-4 sm:p-6">
        {no === gorevler.length && serbest && <Kur serbest={serbest} kur={setKendi} />}
        {gorev && <Oyna key={no < gorevler.length ? no : gorev.metin} gorev={gorev} bitti={() => { if (no < gorevler.length) bitir(no); }}
          sonraki={no < gorevler.length && (no + 1 < gorevler.length || serbest) ? { yazi: no + 1 < gorevler.length ? "Sıradaki görev" : "Kendi örneğini dene", git: () => setNo(no + 1) } : undefined} />}
      </div>
    </>
  );
}

function Kur({ serbest, kur }: { serbest: NonNullable<Yapi["serbest"]>; kur: (g: YapiGorevi) => void }) {
  const [a, setA] = useState(() => Object.fromEntries(serbest.alanlar.map((x) => [x.ad, x.ilk])));
  const [hata, setHata] = useState("");
  const gonder = (e?: FormEvent) => {
    e?.preventDefault();
    try { kur(serbest.kur(a)); setHata(""); } catch (h) { setHata((h as Error).message); }
  };
  // eslint-disable-next-line react-hooks/exhaustive-deps -- yalnızca açılışta örnek değerlerle kurulur
  useEffect(() => gonder(), []);
  return (
    <form onSubmit={gonder} className="flex flex-wrap items-end gap-3">
      {serbest.alanlar.map((x) => (
        <label key={x.ad} className={`min-w-0 text-sm font-semibold ${x.ilk.length > 8 && !x.secenekler ? "w-full sm:w-80" : "w-36"}`}>{x.etiket}
          {x.secenekler
            ? <select className="giris-alani mt-1" value={a[x.ad]} onChange={(e) => setA({ ...a, [x.ad]: e.target.value })}>{x.secenekler.map((s) => <option key={s}>{s}</option>)}</select>
            : <input className="giris-alani mt-1" value={a[x.ad]} autoComplete="off" spellCheck={false} onChange={(e) => setA({ ...a, [x.ad]: e.target.value })} />}
        </label>
      ))}
      <button className="btn-cerceve">Kur</button>
      {hata && <p role="alert" className="w-full text-sm font-semibold text-seftali-koyu">{hata}</p>}
    </form>
  );
}

function Oyna({ gorev, bitti, sonraki }: { gorev: YapiGorevi; bitti: () => void; sonraki?: { yazi: string; git: () => void } }) {
  const kareler = useMemo(() => gorev.kareler(), [gorev]);
  const [i, setI] = useState(0);
  const [hata, setHata] = useState<string | null>(null);
  const { sahne, hamle } = kareler[i];
  const tahta = useRef<HTMLDivElement>(null);
  useEffect(() => { tahta.current?.scrollTo({ top: tahta.current.scrollHeight }); }, [i]);
  const ilerle = () => { setHata(null); setI(i + 1); if (i + 1 === kareler.length - 1) bitti(); };
  const sec = (id: string) => { if (!hamle) return; if (id === hamle.hedef) ilerle(); else setHata(hamle.ipucu?.[id] ?? hamle.ipucu?.["*"] ?? ""); };
  const satirlar = kareler.slice(0, i).map((k) => `${k.hamle!.neden} :: ${k.hamle!.islem}`);
  return (
    <div className="grid min-h-0 flex-1 content-start gap-4 lg:grid-cols-[minmax(0,1fr)_21rem] lg:gap-6">
      <div className="min-w-0">
        <p className="mb-3 text-lg font-bold"><Zengin metin={gorev.metin} /></p>
        <SahneCizimi kareler={kareler} sahne={sahne} sec={hamle && !hamle.secenekler ? sec : undefined} />
        {hamle?.secenekler && (
          <div role="group" aria-label="Sıradaki adım" className="mt-3 flex flex-wrap gap-2">
            {hamle.secenekler.map(([id, yazi]) => <button key={id} type="button" onClick={() => sec(id)} className={`min-h-11 rounded-2xl bg-mavi-50 px-4 py-2 font-semibold text-mavi-800 hover:bg-mavi-100 ${yazi.endsWith(";") ? "font-mono text-sm" : ""}`}>{yazi}</button>)}
          </div>
        )}
      </div>
      <div className="flex min-h-0 min-w-0 flex-col gap-3">
        <Sonuc dogru={hata === null}>{hata !== null ? `Henüz değil. ${hata}` : hamle ? "" : "Tamamlandı."}</Sonuc>
        {!hamle && sonraki && <button type="button" className="btn-ana w-full" onClick={sonraki.git}>{sonraki.yazi}</button>}
        {hata !== null && <button type="button" className="self-start rounded-full px-3 py-2 text-sm font-semibold text-mavi-700 hover:bg-mavi-50" onClick={ilerle}>Bu adımı göster</button>}
        {satirlar.length > 0 && <div ref={tahta} tabIndex={0} aria-label="Yapılan adımlar" className="max-h-[22rem] overflow-y-auto overscroll-contain rounded-2xl lg:max-h-[min(27rem,calc(94dvh-18rem))]"><CozumTahtasi satirlar={satirlar} /></div>}
        {i > 0 && <button type="button" className="self-start rounded-full px-3 py-2 text-sm font-semibold text-mavi-700 hover:bg-mavi-50" onClick={() => { setI(0); setHata(null); }}>Baştan al</button>}
      </div>
    </div>
  );
}

/** Sahneyi kutuya sığdırır; ölçek görevin bütün karelerine göredir ki şekil adım adım zıplamasın */
function SahneCizimi({ kareler, sahne, sec }: { kareler: Kare[]; sahne: Sahne; sec?: (id: string) => void }) {
  const kutu = useRef<HTMLDivElement>(null);
  const [{ en, boy }, setBoyut] = useState({ en: 0, boy: 0 });
  useEffect(() => {
    const g = new ResizeObserver(([e]) => setBoyut({ en: e.contentRect.width, boy: e.contentRect.height }));
    g.observe(kutu.current!);
    return () => g.disconnect();
  }, []);
  const sinir = useMemo(() => {
    const d = kareler.flatMap((k) => k.sahne.dugumler);
    const x = d.flatMap((n) => [n.x - (n.en ?? 1) / 2, n.x + (n.en ?? 1) / 2]);
    return { x0: Math.min(...x), x1: Math.max(...x), y0: Math.min(...d.map((n) => n.y - (n.ust ? 0.8 : 0.5))), y1: Math.max(...d.map((n) => n.y + (n.alt ? 0.8 : 0.5))) };
  }, [kareler]);
  const u = Math.min((en - 20) / (sinir.x1 - sinir.x0), (boy - 16) / (sinir.y1 - sinir.y0), 72);
  const X = (x: number) => en / 2 + (x - (sinir.x0 + sinir.x1) / 2) * u, Y = (y: number) => boy / 2 + (y - (sinir.y0 + sinir.y1) / 2) * u;
  const yer = new Map(sahne.dugumler.map((d) => [d.id, d]));
  return (
    <div ref={kutu} className="h-[42dvh] min-h-[16rem] overflow-hidden rounded-2xl border-2 bg-[var(--tahta-zemin)] text-[color:var(--tahta-yazi)] lg:h-[min(30rem,calc(94dvh-17rem))]" style={{ borderColor: KENAR }}>
      {en > 0 && (
        <svg width={en} height={boy} role="group" aria-label="Şekil" className="block select-none">
          <defs>{([["ok", YAZI], ["ok-bitti", MAVI]] as const).map(([id, renk]) => <marker key={id} id={`yapi-${id}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 1L9 5L0 9z" fill={renk} /></marker>)}</defs>
          {sahne.kenarlar?.map((k) => <Baglanti key={`${k.a}-${k.b}`} k={k} a={yer.get(k.a)!} b={yer.get(k.b)!} hepsi={sahne.dugumler} X={X} Y={Y} u={u} />)}
          {sahne.dugumler.map((d) => <DugumCizimi key={d.id} d={d} x={X(d.x)} y={Y(d.y)} u={u} sec={d.bicim === "yazi" ? undefined : sec} />)}
        </svg>
      )}
    </div>
  );
}

const yariEn = (d: Dugum, u: number) => (d.bicim === "kutu" || d.bicim === "bos" ? ((d.en ?? 1) * 0.92 * u) / 2 : 0.4 * u);
const yariBoy = (d: Dugum, u: number) => (d.bicim === "kutu" || d.bicim === "bos" ? 0.37 * u : 0.4 * u);

function DugumCizimi({ d, x, y, u, sec }: { d: Dugum; x: number; y: number; u: number; sec?: (id: string) => void }) {
  const g = yariEn(d, u), h = yariBoy(d, u), yazi = Math.max(11, Math.min(20, u * 0.38, (g * 3.2) / Math.max(1, d.yazi.length)));
  const kucuk = Math.max(11, Math.min(14, u * 0.26)), bos = d.bicim === "bos";
  if (d.bicim === "yazi") return <text x={x} y={y} dy=".35em" textAnchor="middle" fontSize={Math.max(13, Math.min(16, u * 0.32))} fontWeight={600} fill={SOLUK}>{d.yazi}</text>;
  const dolgu = d.renk === "etkin" ? SEFTALI : d.renk === "bitti" ? MAVI_SOLUK : bos ? "transparent" : ZEMIN;
  const kenar = { fill: dolgu, stroke: d.renk === "yeni" || d.renk === "bitti" ? MAVI : bos ? SOLUK : YAZI, strokeWidth: d.renk === "yeni" ? 3 : 1.75, strokeDasharray: bos ? "4 4" : undefined };
  const id = d.es ?? d.id;
  return (
    <g style={{ transform: `translate(${x}px, ${y}px)`, transition: "transform .35s ease" }} opacity={d.renk === "soluk" ? 0.4 : 1} className={sec ? "arac-uc cursor-pointer" : undefined}
      {...(sec && { role: "button", tabIndex: 0, "aria-label": [d.yazi || "boş yer", d.ust, d.bicim === "kutu" || bos ? d.alt : undefined].filter(Boolean).join(", "), onClick: () => sec(id), onKeyDown: (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); sec(id); } } })}>
      {d.bicim === "kutu" || bos ? <rect x={-g} y={-h} width={2 * g} height={2 * h} rx={Math.min(8, u * 0.14)} {...kenar} /> : <circle r={g} {...kenar} />}
      <text dy=".35em" textAnchor="middle" fontSize={yazi} fontWeight={700} fill={d.renk === "etkin" ? "#1b1b1b" : "currentColor"}>{d.yazi}</text>
      {d.ust && <text y={-h - kucuk * 0.75} textAnchor="middle" fontSize={kucuk} fontWeight={700} fill={MAVI}>{d.ust}</text>}
      {d.alt && <text y={h + kucuk * 1.25} textAnchor="middle" fontSize={kucuk} fill={SOLUK}>{d.alt}</text>}
      {sec && <circle r={Math.max(g, 22)} fill={ACIK} opacity={0} />}
    </g>
  );
}

function Baglanti({ k, a, b, hepsi, X, Y, u }: { k: Kenar; a: Dugum; b: Dugum; hepsi: Dugum[]; X: (x: number) => number; Y: (y: number) => number; u: number }) {
  const p = [X(a.x), Y(a.y)], q = [X(b.x), Y(b.y)];
  // Aynı sıradaki başka bir düğümün üstünden geçiyorsa yay çizilir
  const engel = k.yon && a.y === b.y && hepsi.some((d) => d.y === a.y && d.bicim !== "yazi" && d.x > Math.min(a.x, b.x) + 0.1 && d.x < Math.max(a.x, b.x) - 0.1);
  const c = engel ? [(p[0] + q[0]) / 2, p[1] - u * 1.7] : null;
  const kes = (d: Dugum, m: number[], yone: number[], bosluk: number) => {
    const dx = yone[0] - m[0], dy = yone[1] - m[1], uz = Math.hypot(dx, dy) || 1;
    const t = d.bicim === "kutu" || d.bicim === "bos" ? Math.min(dx ? yariEn(d, u) / Math.abs(dx) : Infinity, dy ? yariBoy(d, u) / Math.abs(dy) : Infinity) : yariEn(d, u) / uz;
    return [m[0] + dx * (t + bosluk / uz), m[1] + dy * (t + bosluk / uz)];
  };
  const s = kes(a, p, c ?? q, 0), e = kes(b, q, c ?? p, k.yon ? 3 : 0), bitti = k.renk === "bitti";
  return <path d={`M${s}${c ? `Q${c} ` : "L"}${e}`} fill="none" stroke={bitti ? MAVI : YAZI} strokeWidth={bitti ? 4 : 1.75} markerEnd={k.yon ? `url(#yapi-ok${bitti ? "-bitti" : ""})` : undefined} />;
}
