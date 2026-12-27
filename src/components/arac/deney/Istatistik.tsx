"use client";

import { useMemo, type ComponentType } from "react";
import { ALFA, binom, fi, ISTATISTIK, ozet, rastgele, yogunluk, Z_GUVEN, zarYolu } from "@/lib/arac/deneyler/istatistik";
import DeneyMasasi from "../DeneyMasasi";
import type { AracOzellikleri } from "../AracPenceresi";
import { ACIK, Cizgi, Egri, Grafik, KENAR, MAVI, MAVI_SOLUK, Nokta, say, SEFTALI, SEFTALI_SOLUK, SOLUK, Tutamac, YAZI, Yazi, type CizimProps, type Olcek } from "./ortak";

/** Eğrinin altındaki a–b arası alan */
const altAlan = ({ X, Y, yol }: Olcek, f: (x: number) => number, a: number, b: number) => (b > a ? `${yol(f, a, b)}L${X(b)} ${Y(0)}L${X(a)} ${Y(0)}Z` : "");

function Veri({ d, en, boy, ayarla }: CizimProps) {
  const o = ozet(d), kume = ["a", "b", "c", "d", "e"], orta = boy * 0.56;
  const X = (v: number) => 24 + ((v - 1) / 19) * (en - 48);
  return (
    <>
      <Cizgi a={[X(1), orta]} b={[X(20), orta]} renk={KENAR} kalin={6} />
      {[1, 5, 10, 15, 20].map((t) => <Yazi key={t} x={X(t)} y={orta + 30} renk={SOLUK} kalin={400}>{t}</Yazi>)}
      <rect x={X(Math.max(1, o.ort - o.s))} width={X(Math.min(20, o.ort + o.s)) - X(Math.max(1, o.ort - o.s))} y={orta - 8} height={16} rx={8} fill={MAVI_SOLUK} />
      <path d={`M${X(o.ort)} ${orta + 10}l12 22h-24z`} fill={MAVI} />
      <Yazi x={X(o.ort)} y={orta + 50} renk={MAVI}>ortalama</Yazi>
      <Cizgi a={[X(o.med), orta - 72]} b={[X(o.med), orta - 10]} renk={YAZI} kalin={2} kesikli />
      <Yazi x={X(o.med)} y={orta - 86}>medyan</Yazi>
      {kume.map((k, i) => { const ust = kume.slice(0, i).filter((q) => d[q] === d[k]).length; return <Tutamac key={k} x={X(d[k])} y={orta - 14 - ust * 22} tasi={(px) => ayarla(k, 1 + ((px - 24) / (en - 48)) * 19)} />; })}
    </>
  );
}

function Zar({ d, en, boy }: CizimProps) {
  const yan = en >= 520, u = Math.min(38, (yan ? boy : boy * 0.56) / 7.6, (yan ? en * 0.45 : en) / 7.4), sx = yan ? 16 : (en - 7 * u) / 2, sy = yan ? (boy - 7 * u) / 2 : 8;
  const sayim = useMemo(() => { const r = rastgele(7), t = Array(13).fill(0); for (let i = 0; i < d.n; i++) t[2 + Math.floor(r() * 6) + Math.floor(r() * 6)]++; return t; }, [d.n]);
  return (
    <>
      <g transform={`translate(${sx} ${sy})`} fontSize={13} textAnchor="middle">
        {[1, 2, 3, 4, 5, 6].map((a) => <g key={a} fontWeight={700} fill={SOLUK}><text x={u * (a + 0.5)} y={u * 0.5} dy=".35em">{a}</text><text x={u * 0.5} y={u * (a + 0.5)} dy=".35em">{a}</text></g>)}
        {Array.from({ length: 36 }, (_, i) => {
          const a = (i % 6) + 1, b = Math.floor(i / 6) + 1, sec = a + b === d.s;
          return <g key={i}><rect x={u * a + 1.5} y={u * b + 1.5} width={u - 3} height={u - 3} rx={5} fill={sec ? SEFTALI : ACIK} /><text x={u * (a + 0.5)} y={u * (b + 0.5)} dy=".35em" fill={sec ? "#1b1b1b" : "currentColor"} fontWeight={sec ? 700 : 400}>{a + b}</text></g>;
        })}
      </g>
      <g transform={yan ? `translate(${en * 0.46} 0)` : `translate(0 ${boy * 0.56})`}>
        <Grafik en={yan ? en * 0.54 : en} boy={yan ? boy : boy * 0.44} x={[1.4, 12.6]} y={[0, 0.24]} yAd="oran" xAd="">
          {({ X, Y }) => Array.from({ length: 11 }, (_, i) => i + 2).map((s) => (
            <g key={s}>
              <rect x={X(s - 0.4)} width={X(s + 0.4) - X(s - 0.4)} y={Y(d.n ? sayim[s] / d.n : 0)} height={Y(0) - Y(d.n ? sayim[s] / d.n : 0)} fill={s === d.s ? SEFTALI : MAVI} opacity={0.85} />
              <Cizgi a={[X(s - 0.45), Y(zarYolu(s) / 36)]} b={[X(s + 0.45), Y(zarYolu(s) / 36)]} renk={YAZI} kalin={2.5} />
            </g>
          ))}
        </Grafik>
      </g>
    </>
  );
}

function Bayes({ d, en, boy }: CizimProps) {
  const oran = Math.max(1, Math.round(Math.sqrt((1000 * en) / (boy - 34)))), sutun = Math.min(1000, oran), satir = Math.ceil(1000 / sutun), u = Math.min((en - 20) / sutun, (boy - 40) / satir);
  const hasta = Math.round(d.y * 10), gp = Math.round((hasta * d.s) / 100), yp = Math.round(((1000 - hasta) * (100 - d.o)) / 100);
  const sol = (en - sutun * u) / 2;
  return (
    <>
      {Array.from({ length: 1000 }, (_, i) => {
        const h = i < hasta, poz = h ? i < gp : i - hasta < yp;
        return <circle key={i} cx={sol + ((i % sutun) + 0.5) * u} cy={8 + (Math.floor(i / sutun) + 0.5) * u} r={u * 0.36} fill={h ? SEFTALI : poz ? MAVI : KENAR} opacity={h && !poz ? 0.4 : 1} />;
      })}
      <g transform={`translate(${Math.max(10, en / 2 - 170)} ${boy - 14})`} fontSize={13} fontWeight={600} fill="currentColor">
        <circle cx={6} r={6} fill={SEFTALI} /><text x={17} dy=".35em">hasta, pozitif</text>
        <circle cx={128} r={6} fill={MAVI} /><text x={139} dy=".35em">sağlam, pozitif</text>
        {en > 380 && <><circle cx={262} r={6} fill={KENAR} /><text x={273} dy=".35em">negatif</text></>}
      </g>
    </>
  );
}

function Binom({ d, en, boy }: CizimProps) {
  const p = Array.from({ length: d.n + 1 }, (_, k) => binom(d.n, d.p, k)), o = d.n * d.p;
  return (
    <Grafik en={en} boy={boy} x={[-0.8, d.n + 0.8]} y={[0, Math.max(...p) * 1.2]} xAd="k" yAd="P(X = k)" sol={46}>
      {({ X, Y }) => (
        <>
          {p.map((v, k) => <rect key={k} x={X(k - 0.38)} width={X(k + 0.38) - X(k - 0.38)} y={Y(v)} height={Y(0) - Y(v)} rx={2} fill={k === 0 ? SEFTALI : MAVI} opacity={0.9} />)}
          <Cizgi a={[X(o), 0]} b={[X(o), Y(0)]} renk={YAZI} kalin={2} kesikli />
          <Yazi x={X(o) + 8} y={22} hiza="start">ortalama</Yazi>
        </>
      )}
    </Grafik>
  );
}

function Normal({ d, en, boy, ayarla }: CizimProps) {
  const f = (x: number) => yogunluk(x, 60, d.s);
  return (
    <Grafik en={en} boy={boy} x={[18, 102]} y={[0, Math.max(0.046, f(60) * 1.12)]} xAd="not" ySayisiz sol={14}>
      {(o) => (
        <>
          <path d={altAlan(o, f, Math.max(18, d.a), Math.min(102, d.b))} fill={SEFTALI_SOLUK} />
          {[-3, -2, -1, 0, 1, 2, 3].map((z) => { const x = 60 + z * d.s; return x > 18 && x < 102 && <Cizgi key={z} a={[o.X(x), o.Y(0)]} b={[o.X(x), o.Y(f(x))]} renk={z ? KENAR : SOLUK} />; })}
          <Egri d={o.yol(f)} />
          {(["a", "b"] as const).map((k) => <g key={k}><Cizgi a={[o.X(d[k]), o.Y(0)]} b={[o.X(d[k]), o.Y(f(d[k])) - 18]} renk={SEFTALI} kalin={2.5} /><Tutamac x={o.X(d[k])} y={o.Y(0) - 14} tasi={(px) => ayarla(k, o.ters(px, 0)[0])} /></g>)}
        </>
      )}
    </Grafik>
  );
}

function Mlt({ d, en, boy }: CizimProps) {
  // Anakütlenin σ'sı 12: düzgün dağılım [0, 41,57] ya da ortalaması 12 olan üstel dağılım
  const ort = d.f ? 12 : 20.785, ust = d.f ? 48 : 42, K = 42, u = ust / K;
  const h = useMemo(() => {
    const r = rastgele(d.n * 31 + d.f), t = Array(K).fill(0);
    for (let i = 0; i < 2000; i++) { let s = 0; for (let j = 0; j < d.n; j++) s += d.f ? -12 * Math.log(1 - r()) : 41.57 * r(); const k = Math.floor(s / d.n / u); if (k < K) t[k]++; }
    return t.map((c) => c / 2000 / u);
  }, [d.n, d.f, u]);
  const se = 12 / Math.sqrt(d.n), tepe = Math.max(...h, d.n > 4 ? yogunluk(0, 0, se) : 0) * 1.15;
  return (
    <Grafik en={en} boy={boy} x={[0, ust]} y={[0, tepe]} xAd="örneklem ortalaması" ySayisiz sol={14}>
      {({ X, Y, yol }) => (
        <>
          {h.map((v, i) => <rect key={i} x={X(i * u) + 0.5} width={X(u) - X(0) - 1} y={Y(v)} height={Y(0) - Y(v)} fill={MAVI} opacity={0.75} />)}
          <Egri d={yol((x) => yogunluk(x, ort, se))} renk={SEFTALI} />
          <Cizgi a={[X(ort), 0]} b={[X(ort), Y(0)]} renk={YAZI} kesikli />
        </>
      )}
    </Grafik>
  );
}

function Guven({ d, en, boy }: CizimProps) {
  const E = (Z_GUVEN[d.g] * 10) / Math.sqrt(d.n), adet = 40;
  const ort = useMemo(() => { const r = rastgele(3); return Array.from({ length: adet }, () => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r())); }, []);
  return (
    <Grafik en={en} boy={boy} x={[36, 64]} y={[0, adet + 1]} xAd="x̄" ySayisiz sol={14}>
      {({ X, Y }) => (
        <>
          <Cizgi a={[X(50), 0]} b={[X(50), Y(0)]} renk={YAZI} kalin={2} />
          {ort.map((z, i) => { const m = 50 + (z * 10) / Math.sqrt(d.n), ok = Math.abs(m - 50) <= E; return <g key={i}><Cizgi a={[X(m - E), Y(i + 1)]} b={[X(m + E), Y(i + 1)]} renk={ok ? MAVI : SEFTALI} kalin={ok ? 2 : 3.5} /><circle cx={X(m)} cy={Y(i + 1)} r={2.5} fill={ok ? MAVI : SEFTALI} /></g>; })}
          <Yazi x={X(50) + 8} y={22} hiza="start">gerçek μ</Yazi>
        </>
      )}
    </Grafik>
  );
}

function Hipotez({ d, en, boy, ayarla }: CizimProps) {
  const f = (x: number) => yogunluk(x, 0, 1), a = ALFA[d.l];
  let kr = 0; while (1 - fi(kr) > (d.y ? a : a / 2)) kr += 0.005;
  return (
    <Grafik en={en} boy={boy} x={[-4, 4]} y={[0, 0.45]} xAd="z" ySayisiz sol={14}>
      {(o) => (
        <>
          <path d={altAlan(o, f, kr, 4)} fill={SEFTALI_SOLUK} stroke={SEFTALI} />
          {!d.y && <path d={altAlan(o, f, -4, -kr)} fill={SEFTALI_SOLUK} stroke={SEFTALI} />}
          <path d={altAlan(o, f, d.y ? d.z : Math.abs(d.z), 4)} fill={MAVI_SOLUK} />
          {!d.y && <path d={altAlan(o, f, -4, -Math.abs(d.z))} fill={MAVI_SOLUK} />}
          <Egri d={o.yol(f)} />
          <Yazi x={en - 18} y={o.Y(f(kr)) - 22} hiza="end" renk={YAZI}>{`ret bölgesi (α = ${say(a)})`}</Yazi>
          <Cizgi a={[o.X(d.z), o.Y(0)]} b={[o.X(d.z), o.Y(0.42)]} renk={SEFTALI} kalin={2.5} />
          <Tutamac x={o.X(d.z)} y={o.Y(0) - 14} tasi={(px) => ayarla("z", o.ters(px, 0)[0])} />
          <Nokta x={o.X(d.z)} y={o.Y(0.42)} r={4} />
        </>
      )}
    </Grafik>
  );
}

const CIZIMLER: Record<string, ComponentType<CizimProps>> = { "ist/veri": Veri, "ist/zar": Zar, "ist/bayes": Bayes, "ist/binom": Binom, "ist/normal": Normal, "ist/mlt": Mlt, "ist/guven": Guven, "ist/hipotez": Hipotez };

export default function Istatistik(p: AracOzellikleri) {
  return <DeneyMasasi {...p} deney={ISTATISTIK[p.anahtar]} Cizim={CIZIMLER[p.anahtar]} />;
}
