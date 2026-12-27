"use client";

import { useEffect, useReducer, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import Zengin from "@/components/Formul";
import Ikon from "@/components/Ikon";
import { beklenenTablo, calistir, cozumDevresi, flipFlopMu, KAPILAR, kontrolEt, saatVer, sahibi, type Bit, type Degerler, type Devre, type DevreGorevi, type KapiTuru } from "@/lib/arac/devre";
import { DEVRE_GOREVLERI } from "@/lib/arac/devreGorevleri";
import { KAPI_EN, kapiBoy, KapiSimge } from "./KapiSimge";
import { AracBasligi, oku, sakla, Sonuc, useGorevler, type AracOzellikleri } from "./AracPenceresi";

const BOS: Devre = { kapilar: [], teller: {} };
const SERBEST: DevreGorevi = { metin: "", girisler: ["A", "B", "C", "D"], cikislar: { F: "0", G: "0" }, parcalar: ["VE", "VEYA", "DEGIL", "NAND", "NOR", "XOR", "XNOR", "D", "T", "JK"] };

type Durum = { devre: Devre; girdi: Record<string, Bit>; deger: Degerler; secili: string | null; sonuc: ReturnType<typeof kontrolEt> | null; gecmis: Devre[]; mesaj: string };
type Is =
  | { t: "ac"; devre: Devre; gorev: DevreGorevi } | { t: "yukle"; devre: Devre } | { t: "ekle"; tur: KapiTuru } | { t: "tut" } | { t: "tasi"; id: string; x: number; y: number }
  | { t: "bagla"; kaynak: string; hedef: string } | { t: "sec"; uc: string | null } | { t: "sil" } | { t: "cevir"; ad: string } | { t: "girdi"; girdi: Record<string, Bit> }
  | { t: "saat" } | { t: "geri" } | { t: "kontrol"; gorev: DevreGorevi };

const sikistir = (x: number) => Math.min(1, Math.max(0, x));

/** Yeni kapının konacağı ilk boş göz */
function bosYer(d: Devre): { x: number; y: number } {
  for (const x of [0.3, 0.65, 0, 1]) for (const y of [0.05, 0.35, 0.65, 0.95]) {
    if (!d.kapilar.some((k) => Math.abs(k.x - x) < 0.24 && Math.abs(k.y - y) < 0.2)) return { x, y };
  }
  return { x: 0.5, y: 0.5 };
}

function isle(s: Durum, i: Is): Durum {
  const otur = (devre: Devre, girdi = s.girdi, ek: Partial<Durum> = {}): Durum => ({ ...s, devre, girdi, deger: calistir(devre, girdi, s.deger).deger, mesaj: "", ...ek });
  const degistir = (devre: Devre, ek: Partial<Durum> = {}) => otur(devre, s.girdi, { gecmis: [...s.gecmis.slice(-40), s.devre], sonuc: null, ...ek });
  switch (i.t) {
    case "ac": {
      const girdi = Object.fromEntries(i.gorev.girisler.map((a) => [a, a === "1" ? 1 : 0])) as Record<string, Bit>;
      return { devre: i.devre, girdi, deger: calistir(i.devre, girdi).deger, secili: null, sonuc: null, gecmis: [], mesaj: "" };
    }
    case "yukle": return degistir(i.devre, { secili: null });
    case "ekle": {
      const id = `k${1 + Math.max(0, ...s.devre.kapilar.map((k) => Number(k.id.slice(1))))}`;
      return degistir({ ...s.devre, kapilar: [...s.devre.kapilar, { id, tur: i.tur, ...bosYer(s.devre) }] }, { secili: null });
    }
    case "tut": return { ...s, gecmis: [...s.gecmis.slice(-40), s.devre] };
    case "tasi": return { ...s, devre: { ...s.devre, kapilar: s.devre.kapilar.map((k) => (k.id === i.id ? { ...k, x: sikistir(i.x), y: sikistir(i.y) } : k)) } };
    case "bagla": return degistir({ ...s.devre, teller: { ...s.devre.teller, [i.hedef]: i.kaynak } }, { secili: null });
    case "sec": return { ...s, secili: i.uc, mesaj: "" };
    case "sil": {
      if (!s.secili) return s;
      if (s.secili.startsWith("tel ")) {
        const teller = { ...s.devre.teller };
        delete teller[s.secili.slice(4)];
        return degistir({ ...s.devre, teller }, { secili: null });
      }
      const id = sahibi(s.secili);
      if (!s.devre.kapilar.some((k) => k.id === id)) return s;
      return degistir({ kapilar: s.devre.kapilar.filter((k) => k.id !== id), teller: Object.fromEntries(Object.entries(s.devre.teller).filter(([h, k]) => sahibi(h) !== id && sahibi(k) !== id)) }, { secili: null });
    }
    case "cevir": return otur(s.devre, { ...s.girdi, [i.ad]: s.girdi[i.ad] ? 0 : 1 });
    case "girdi": return otur(s.devre, { ...s.girdi, ...i.girdi });
    case "saat": return { ...s, deger: saatVer(s.devre, s.girdi, s.deger) };
    case "geri": return s.gecmis.length ? otur(s.gecmis[s.gecmis.length - 1], s.girdi, { gecmis: s.gecmis.slice(0, -1), secili: null, sonuc: null }) : s;
    case "kontrol": {
      const sonuc = kontrolEt(s.devre, i.gorev);
      // Doğru devrede lambayı yakan ilk satır gösterilir
      const yanan = sonuc.dogru && !i.gorev.durum ? sonuc.satirlar.find((x) => x.beklenen.includes(1)) : undefined;
      const girdi = yanan ? { ...s.girdi, ...Object.fromEntries(i.gorev.girisler.map((a, n) => [a, yanan.girdi[n]])) } : s.girdi;
      return otur(s.devre, girdi, { sonuc, mesaj: sonuc.mesaj, secili: null });
    }
  }
}

export default function DevreMasasi({ anahtar, baslik, kapat }: AracOzellikleri) {
  const gorevler = DEVRE_GOREVLERI[anahtar];
  const { no, setNo, bitenler, bitir } = useGorevler(anahtar, gorevler.length);
  const serbest = no === gorevler.length;
  const gorev = serbest ? SERBEST : gorevler[no];
  const kayit = `devre:${serbest ? "serbest" : `${anahtar}:${no}`}`;

  const [s, is] = useReducer(isle, { devre: BOS, girdi: {}, deger: {}, secili: null, sonuc: null, gecmis: [], mesaj: "" });
  const [denedi, setDenedi] = useState(false);
  const acilan = useRef("");
  useEffect(() => { acilan.current = kayit; setDenedi(false); is({ t: "ac", devre: oku<Devre>(kayit) ?? BOS, gorev }); }, [kayit, gorev]);
  useEffect(() => { if (acilan.current === kayit && s.gecmis.length) sakla(kayit, s.devre); }, [kayit, s.devre, s.gecmis.length]);
  useEffect(() => { if (s.sonuc?.dogru) bitir(no); }, [s.sonuc, bitir, no]);

  const saatli = serbest ? s.devre.kapilar.some((k) => flipFlopMu(k.tur)) : !!gorev.durum && !gorev.saatsiz;
  const kontrol = () => { setDenedi(true); is({ t: "kontrol", gorev }); };
  const kapiSecili = !!s.secili && (s.secili.startsWith("tel ") || s.devre.kapilar.some((k) => k.id === sahibi(s.secili!)));
  const dugme = "inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-semibold text-mavi-700 hover:bg-mavi-50 disabled:opacity-40";

  return (
    <>
      <AracBasligi baslik={baslik} adet={gorevler.length} no={no} setNo={setNo} bitenler={bitenler} serbest="Serbest" kapat={kapat} />
      <div className="grid min-h-0 flex-1 content-start gap-4 overflow-y-auto overscroll-contain p-4 sm:p-6 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-6">
        <div className="min-w-0">
          {!serbest && <p className="mb-3 text-lg font-bold"><Zengin metin={gorev.metin} /></p>}
          <Masa gorev={gorev} s={s} is={is} />
          <div className="mt-2 flex flex-wrap items-center gap-1">
            <button type="button" className={dugme} disabled={!kapiSecili} onClick={() => is({ t: "sil" })}><Ikon ad="cop" boyut={16} />Sil</button>
            <button type="button" className={dugme} disabled={!s.gecmis.length} onClick={() => is({ t: "geri" })}>Geri al</button>
            <button type="button" className={dugme} disabled={!s.devre.kapilar.length && !Object.keys(s.devre.teller).length} onClick={() => is({ t: "yukle", devre: BOS })}>Temizle</button>
            {saatli && <button type="button" className={`${dugme} ml-auto border-2 border-mavi-200`} onClick={() => is({ t: "saat" })}><Ikon ad="saat" boyut={16} />Saat ver</button>}
            {gorev.enCok !== undefined && <span className="ml-auto px-2 text-sm text-slate-600">{s.devre.kapilar.length} / {gorev.enCok} kapı</span>}
          </div>
          <div role="group" aria-label="Kapı ekle" className="mt-2 flex flex-wrap gap-2">
            {gorev.parcalar.map((t) => (
              <button key={t} type="button" onClick={() => is({ t: "ekle", tur: t })} aria-label={`${KAPILAR[t].ad} ekle`} className="grid h-[4.75rem] w-[5.25rem] place-items-center rounded-2xl border border-mavi-100 bg-yuzey pt-1 text-xs font-semibold text-slate-700 transition-colors hover:border-mavi-300 hover:bg-mavi-50">
                <svg aria-hidden width={kapiBoy(t) === 60 ? 40 : 52} height={40} viewBox={`-2 0 64 ${kapiBoy(t)}`}><KapiSimge tur={t} /></svg>
                {t === "D" || t === "T" || t === "JK" ? `${t} FF` : KAPILAR[t].ad}
              </button>
            ))}
          </div>
        </div>

        {!serbest && (
          <div className="min-w-0 space-y-3">
            {s.sonuc?.dogru
              ? <button type="button" className="btn-ana w-full" onClick={() => setNo(no + 1)}>{no + 1 < gorevler.length ? "Sıradaki görev" : "Serbest kur"}</button>
              : <button type="button" className="btn-ana w-full" onClick={kontrol}>Kontrol et</button>}
            <Sonuc dogru={s.sonuc ? s.sonuc.dogru : null}>{s.mesaj}</Sonuc>
            <Tablo gorev={gorev} s={s} is={is} />
            {denedi && !s.sonuc?.dogru && <button type="button" className={dugme} onClick={() => is({ t: "yukle", devre: cozumDevresi(gorev) })}>Çözümü göster</button>}
          </div>
        )}
      </div>
    </>
  );
}

/** Beklenen tablo; kontrolden sonra öğrencinin çıkışı yanına yazılır. Satıra basınca girişler o satıra gelir. */
function Tablo({ gorev, s, is }: { gorev: DevreGorevi; s: Durum; is: (i: Is) => void }) {
  const adlar = gorev.girisler.filter((x) => x !== "1");
  const satirlar = s.sonuc?.satirlar ?? beklenenTablo(gorev).map((x) => ({ ...x, bulunan: [], dogru: true }));
  const yaz = (b: Bit | undefined, bos: string) => (b === undefined ? bos : b);
  const suan = adlar.map((a) => s.girdi[a]).join("");
  return (
    <div role="region" aria-label={gorev.durum ? "Adım tablosu" : "Doğruluk tablosu"} tabIndex={0} className="overflow-x-auto rounded-2xl border border-mavi-100 outline-none focus-visible:ring-4 focus-visible:ring-mavi-200">
      <table className="w-full text-center text-sm tabular-nums">
        <thead className="bg-mavi-50 text-mavi-800">
          <tr>
            {gorev.durum && !gorev.saatsiz && <th className="px-1.5 py-2 font-semibold">Saat</th>}
            {adlar.map((a) => <th key={a} className="px-1 py-2 font-bold">{a}</th>)}
            {Object.keys(gorev.cikislar).map((c, i) => <th key={c} className={`px-1.5 py-2 font-bold ${i ? "" : "border-l border-mavi-100"}`}>{c}</th>)}
            {s.sonuc && <th className="border-l border-mavi-100 px-1.5 py-2 font-semibold">Seninki</th>}
          </tr>
        </thead>
        <tbody>
          {satirlar.map((x, n) => (
            <tr key={n} onClick={gorev.durum ? undefined : () => is({ t: "girdi", girdi: Object.fromEntries(adlar.map((a, i) => [a, x.girdi[i]])) })}
              className={`border-t border-mavi-100 ${gorev.durum ? "" : "cursor-pointer"} ${!x.dogru ? "bg-seftali font-bold text-seftali-koyu" : !gorev.durum && x.girdi.join("") === suan ? "bg-mavi-50" : ""}`}>
              {gorev.durum && !gorev.saatsiz && <td className="px-1.5 py-1.5 text-slate-600">{n}</td>}
              {x.girdi.map((b, i) => <td key={i} className="px-1 py-1.5">{b}</td>)}
              {x.beklenen.map((b, i) => <td key={i} className={`px-1.5 py-1.5 font-bold ${i ? "" : "border-l border-mavi-100"}`}>{yaz(b, "×")}</td>)}
              {s.sonuc && <td className="border-l border-mavi-100 px-1.5 py-1.5">{x.bulunan.map((b) => yaz(b, "?")).join(" ")}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

type Nokta = { x: number; y: number };
const SOL = 82, SAG = 66; // giriş ve lamba sütunlarının genişliği

/** Çizim alanı. Dokunma ve klavye aynı işi yapar: önce kaynağı, sonra hedefi seç. Sürükleme tel çeker ya da kapıyı taşır. */
function Masa({ gorev, s, is }: { gorev: DevreGorevi; s: Durum; is: (i: Is) => void }) {
  const kutu = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const [{ en, boy }, setBoyut] = useState({ en: 640, boy: 400 });
  useEffect(() => {
    const g = new ResizeObserver(([e]) => setBoyut({ en: e.contentRect.width, boy: e.contentRect.height }));
    g.observe(kutu.current!);
    return () => g.disconnect();
  }, []);
  const tutulan = useRef<{ uc: string; kapi: boolean; bas: Nokta; fark: Nokta; oynadi: boolean } | null>(null);
  const [cekilen, setCekilen] = useState<Nokta | null>(null);

  const { devre, deger, secili } = s;
  const lambalar = Object.keys(gorev.cikislar);
  const kose = (id: string): Nokta => {
    const k = devre.kapilar.find((x) => x.id === id)!;
    return { x: SOL + k.x * (en - SOL - SAG - KAPI_EN), y: 6 + k.y * (boy - 12 - kapiBoy(k.tur)) };
  };
  const sira = (i: number, n: number) => ((i + 0.5) / n) * boy;
  const yer = (uc: string): Nokta => {
    if (uc[0] === "=") return { x: en - 48, y: sira(lambalar.indexOf(uc.slice(1)), lambalar.length) };
    const id = sahibi(uc);
    const k = devre.kapilar.find((x) => x.id === id);
    if (!k) return { x: 68, y: sira(gorev.girisler.indexOf(uc), gorev.girisler.length) };
    const c = kose(id), ff = flipFlopMu(k.tur);
    if (uc.includes(":")) {
      const tek = KAPILAR[k.tur].giris.length === 1, ilk = uc.endsWith("0");
      return { x: c.x, y: c.y + (ff ? (tek ? 30 : ilk ? 16 : 44) : tek ? 22 : ilk ? 13 : 31) };
    }
    return { x: c.x + KAPI_EN, y: c.y + (ff ? (uc.endsWith("'") ? 44 : 16) : 22) };
  };
  const bosGiris = (id: string) => KAPILAR[devre.kapilar.find((k) => k.id === id)!.tur].giris.map((_, i) => `${id}:${i}`).find((u) => !devre.teller[u]);

  /** Telin bırakıldığı yere en uygun giriş: yakındaki uç, yoksa üstünde durulan kapının boş girişi */
  const hedefBul = (p: Nokta, kaynak: string): string | null => {
    const uclar = [...lambalar.map((l) => `=${l}`), ...devre.kapilar.flatMap((k) => KAPILAR[k.tur].giris.map((_, i) => `${k.id}:${i}`))];
    const uzak = (u: string) => { const q = yer(u); return Math.hypot(q.x - p.x, q.y - p.y); };
    const yakin = uclar.map((u) => [uzak(u) - (u[0] === "=" ? 26 : 0), u] as const).sort((a, b) => a[0] - b[0])[0];
    if (yakin && yakin[0] < 16) return yakin[1];
    const k = devre.kapilar.find((x) => { const c = kose(x.id); return x.id !== kaynak && p.x > c.x - 10 && p.x < c.x + KAPI_EN && p.y > c.y - 6 && p.y < c.y + kapiBoy(x.tur) + 6; });
    return (k && bosGiris(k.id)) ?? null;
  };

  const dokun = (uc: string) => {
    if (uc[0] === "=" || uc.includes(":")) {
      if (secili && !secili.startsWith("tel ")) is({ t: "bagla", kaynak: secili, hedef: uc });
      else if (devre.teller[uc]) is({ t: "sec", uc: `tel ${uc}` });
      return;
    }
    const kapi = devre.kapilar.some((k) => k.id === sahibi(uc));
    const bos = kapi && secili && !secili.startsWith("tel ") && secili !== uc ? bosGiris(sahibi(uc)) : undefined;
    if (bos) is({ t: "bagla", kaynak: secili!, hedef: bos });
    else is({ t: "sec", uc: secili === uc ? null : uc });
  };

  const nokta = (e: PointerEvent): Nokta => { const r = svg.current!.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  const tut = (uc: string, kapi: boolean) => (e: PointerEvent) => {
    e.stopPropagation();
    if (e.button) return;
    const p = nokta(e), c = kapi ? kose(uc) : p;
    svg.current!.setPointerCapture(e.pointerId);
    tutulan.current = { uc, kapi, bas: p, fark: { x: p.x - c.x, y: p.y - c.y }, oynadi: false };
  };
  const oynat = (e: PointerEvent) => {
    const t = tutulan.current;
    if (!t) return;
    const p = nokta(e);
    if (!t.oynadi) {
      if (Math.hypot(p.x - t.bas.x, p.y - t.bas.y) < 6) return;
      t.oynadi = true;
      if (t.kapi) is({ t: "tut" });
    }
    if (t.kapi) {
      const k = devre.kapilar.find((x) => x.id === t.uc)!;
      is({ t: "tasi", id: t.uc, x: (p.x - t.fark.x - SOL) / Math.max(1, en - SOL - SAG - KAPI_EN), y: (p.y - t.fark.y - 6) / Math.max(1, boy - 12 - kapiBoy(k.tur)) });
    } else setCekilen(p);
  };
  const birak = (e: PointerEvent) => {
    const t = tutulan.current;
    tutulan.current = null;
    setCekilen(null);
    if (!t) return;
    if (!t.oynadi) { dokun(t.uc); return; }
    if (t.kapi) return;
    const hedef = hedefBul(nokta(e), t.uc);
    if (hedef) is({ t: "bagla", kaynak: t.uc, hedef });
  };
  const tus = (fn: () => void, id?: string) => (e: KeyboardEvent) => {
    const yon = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); }
    else if (e.key === "Delete" || e.key === "Backspace") { e.preventDefault(); is({ t: "sil" }); }
    else if (yon && id) {
      e.preventDefault();
      const k = devre.kapilar.find((x) => x.id === id)!;
      is({ t: "tasi", id, x: k.x + yon[0] * 0.04, y: k.y + yon[1] * 0.04 });
    }
  };

  const renk = (b: Bit | undefined) => (b === 1 ? "rgb(var(--mavi-600))" : "var(--tahta-soluk)");
  const egri = (a: Nokta, b: Nokta) => { const d = Math.max(28, Math.abs(b.x - a.x) / 2); return `M${a.x} ${a.y}C${a.x + d} ${a.y} ${b.x - d} ${b.y} ${b.x} ${b.y}`; };
  const ad = (uc: string): string => { const k = devre.kapilar.find((x) => x.id === sahibi(uc)); return k ? `${KAPILAR[k.tur].ad} ${k.id.slice(1)}${uc.endsWith("'") ? " Q'" : ""}` : uc; };
  const kaynakSecili = secili !== null && !secili.startsWith("tel ");
  const cekilenUc = tutulan.current && !tutulan.current.kapi ? tutulan.current.uc : null;

  return (
    <div ref={kutu} className="relative h-[46dvh] min-h-[18rem] overflow-hidden rounded-2xl border-2 bg-[var(--tahta-zemin)] text-[color:var(--tahta-yazi)] lg:h-[min(29rem,calc(94dvh-20rem))]" style={{ borderColor: "var(--tahta-kenar)" }}>
      <svg ref={svg} width={en} height={boy} className="block touch-none select-none" onPointerDown={() => is({ t: "sec", uc: null })} onPointerMove={oynat} onPointerUp={birak} onPointerCancel={() => { tutulan.current = null; setCekilen(null); }}>
        {Object.entries(devre.teller).map(([hedef, kaynak]) => {
          const yol = egri(yer(kaynak), yer(hedef)), sec = secili === `tel ${hedef}`;
          return (
            <g key={hedef} role="button" tabIndex={0} aria-label={`${ad(kaynak)} teli: ${hedef[0] === "=" ? `${hedef.slice(1)} lambası` : ad(hedef)}`} className="arac-uc cursor-pointer"
              onPointerDown={(e) => { e.stopPropagation(); is({ t: "sec", uc: sec ? null : `tel ${hedef}` }); }} onKeyDown={tus(() => is({ t: "sec", uc: `tel ${hedef}` }))}>
              <path d={yol} fill="none" stroke="transparent" strokeWidth={18} />
              <path d={yol} fill="none" stroke={sec ? "rgb(var(--marka-seftali))" : renk(deger[kaynak])} strokeWidth={sec || deger[kaynak] === 1 ? 3.5 : 2} strokeDasharray={deger[kaynak] === undefined ? "5 5" : undefined} />
            </g>
          );
        })}

        {gorev.girisler.map((a) => {
          const { y } = yer(a), b = deger[a], sabit = a === "1";
          return (
            <g key={a}>
              {!sabit && <text x={7} y={y} dy=".35em" fontSize={14} fontWeight={700} fill="currentColor">{a}</text>}
              <g role={sabit ? undefined : "switch"} aria-checked={sabit ? undefined : b === 1} tabIndex={sabit ? undefined : 0} aria-label={`${a} girişi`} className="arac-uc cursor-pointer"
                onPointerDown={(e) => { e.stopPropagation(); if (!sabit) is({ t: "cevir", ad: a }); }} onKeyDown={tus(() => is({ t: "cevir", ad: a }))}>
                <rect x={31} y={y - 14} width={26} height={28} rx={8} fill={b ? "rgb(var(--dugme))" : "var(--tahta-soru)"} stroke="var(--tahta-kenar)" />
                <text x={44} y={y} dy=".35em" textAnchor="middle" fontSize={14} fontWeight={700} fill={b ? "#fff" : "currentColor"}>{b}</text>
              </g>
              <g role="button" tabIndex={0} aria-pressed={secili === a} aria-label={`${a} girişinden tel çek`} className="arac-uc cursor-pointer" onPointerDown={tut(a, false)} onKeyDown={tus(() => dokun(a))}>
                <rect x={58} y={y - 22} width={34} height={44} fill="transparent" />
                <circle cx={68} cy={y} r={secili === a ? 9 : 6} fill={secili === a ? "rgb(var(--marka-seftali))" : renk(b)} />
              </g>
            </g>
          );
        })}

        {devre.kapilar.map((k) => {
          const c = kose(k.id), ff = flipFlopMu(k.tur), sec = secili !== null && !secili.startsWith("tel ") && sahibi(secili) === k.id;
          return (
            <g key={k.id}>
              <g role="button" tabIndex={0} aria-pressed={sec} aria-label={`${ad(k.id)}, çıkışı ${deger[k.id] ?? "belirsiz"}`} className="arac-uc cursor-grab" onPointerDown={tut(k.id, true)} onKeyDown={tus(() => dokun(k.id), k.id)}>
                {sec && <rect x={c.x - 3} y={c.y - 3} width={KAPI_EN + 6} height={kapiBoy(k.tur) + 6} rx={12} fill="rgb(var(--marka-seftali) / .22)" />}
                <rect x={c.x} y={c.y} width={KAPI_EN} height={kapiBoy(k.tur)} fill="transparent" />
                <g transform={`translate(${c.x} ${c.y})`}><KapiSimge tur={k.tur} /></g>
              </g>
              {KAPILAR[k.tur].giris.map((g, i) => {
                const uc = `${k.id}:${i}`, p = yer(uc), dolu = !!devre.teller[uc];
                return (
                  <g key={uc} role="button" tabIndex={kaynakSecili ? 0 : -1} aria-label={`${ad(k.id)} ${g}`} className="arac-uc cursor-pointer" onPointerDown={(e) => { e.stopPropagation(); dokun(uc); }} onKeyDown={tus(() => dokun(uc))}>
                    <rect x={p.x - 18} y={p.y - 10} width={24} height={20} fill="transparent" />
                    <circle cx={p.x} cy={p.y} r={4.5} fill={dolu ? renk(deger[uc]) : "var(--tahta-zemin)"} stroke={kaynakSecili && !dolu ? "rgb(var(--marka-seftali))" : renk(deger[uc])} strokeWidth={2} />
                  </g>
                );
              })}
              {(ff ? [k.id, `${k.id}'`] : [k.id]).map((uc) => {
                const p = yer(uc);
                return (
                  <g key={uc} role="button" tabIndex={-1} aria-label={`${ad(uc)} çıkışından tel çek`} className="arac-uc cursor-pointer" onPointerDown={tut(uc, false)}>
                    <rect x={p.x - 8} y={p.y - 14} width={30} height={28} fill="transparent" />
                    <circle cx={p.x} cy={p.y} r={secili === uc ? 8 : 5.5} fill={secili === uc ? "rgb(var(--marka-seftali))" : renk(deger[uc])} />
                  </g>
                );
              })}
            </g>
          );
        })}

        {lambalar.map((l) => {
          const uc = `=${l}`, { y } = yer(uc), b = deger[uc];
          return (
            <g key={l} role="button" tabIndex={0} aria-label={`${l} lambası, ${b === undefined ? "bağlı değil" : b ? "yanıyor" : "sönük"}`} className="arac-uc cursor-pointer" onPointerDown={(e) => { e.stopPropagation(); dokun(uc); }} onKeyDown={tus(() => dokun(uc))}>
              <rect x={en - 62} y={y - 22} width={62} height={44} fill="transparent" />
              {b === 1 && <circle cx={en - 34} cy={y} r={20} fill="rgb(var(--marka-seftali) / .3)" />}
              <circle cx={en - 34} cy={y} r={14} fill={b === 1 ? "rgb(var(--marka-seftali))" : "var(--tahta-zemin)"} stroke={b === undefined && kaynakSecili ? "rgb(var(--marka-seftali))" : "currentColor"} strokeWidth={2} />
              <text x={en - 34} y={y} dy=".35em" textAnchor="middle" fontSize={13} fontWeight={700} fill={b === 1 ? "#1b1b1b" : "currentColor"}>{b ?? ""}</text>
              <text x={en - 34} y={y - 24} textAnchor="middle" fontSize={13} fontWeight={700} fill="currentColor">{l}</text>
            </g>
          );
        })}
        {cekilen && cekilenUc && <path d={egri(yer(cekilenUc), cekilen)} fill="none" stroke="rgb(var(--marka-seftali))" strokeWidth={3} pointerEvents="none" />}
      </svg>
      {!devre.kapilar.length && !Object.keys(devre.teller).length && !kaynakSecili && (
        <p className="pointer-events-none absolute inset-0 grid place-items-center px-24 text-center text-sm text-[color:var(--tahta-soluk)]">Kapı ekle, sonra bir uca ve bağlanacağı yere dokun</p>
      )}
    </div>
  );
}
