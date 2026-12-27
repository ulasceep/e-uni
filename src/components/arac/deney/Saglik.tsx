"use client";

import { useMemo, type ComponentType } from "react";
import { antijen, atesler, BKI_SINIF, dolasim, doygunluk, duzey, enerji, ESIK, FK_SINIF, gunlukDb, hacim, kinetik, kinney, kinneySinif, manson, OGUN, SAGLIK, sesVar, TUZLULAR, uyusmaz, zarPotansiyeli } from "@/lib/arac/deneyler/saglik";
import { rastgele } from "@/lib/arac/deneyler/istatistik";
import DeneyMasasi from "../DeneyMasasi";
import type { AracOzellikleri } from "../AracPenceresi";
import { ACIK, Cizgi, Egri, Grafik, KENAR, MAVI, MAVI_SOLUK, Nokta, Ok, say, SEFTALI, SEFTALI_SOLUK, SOLUK, Tutamac, YAZI, Yazi, ZEMIN, type CizimProps } from "./ortak";

const YESIL = "#2f9e77", SARI = "#d9a441", KIRMIZI = "#d0554f", MOR = "#8d78c9";
const RENKLER = [MAVI, SARI, YESIL, SEFTALI, MOR, KIRMIZI];

function Tampon({ d, en, boy, ayarla }: CizimProps) {
  const cizgi = (pH: number) => (c: number) => 0.03 * c * 10 ** (pH - 6.1);
  return (
    <Grafik en={en} boy={boy} x={[0, 90]} y={[0, 48]} xAd="PaCO₂" yAd="HCO₃⁻ (mmol/L)">
      {({ X, Y, yol, ters }) => (
        <>
          <path d={`M${X(0)} ${Y(0)}L${X(90)} ${Y(cizgi(7.35)(90))}L${X(90)} ${Y(cizgi(7.45)(90))}Z`} fill={YESIL} opacity={0.3} />
          {[7.1, 7.2, 7.3, 7.6].map((p) => <Egri key={p} d={yol(cizgi(p))} renk={SOLUK} kalin={1.25} kesikli />)}
          {[[7.1, 80], [7.2, 80], [7.3, 80], [7.6, 46]].map(([p, c]) => <Yazi key={p} x={X(c)} y={Y(cizgi(p)(c))} renk={SOLUK} boy={12}>{say(p, 1)}</Yazi>)}
          <Yazi x={X(58)} y={Y(cizgi(7.4)(58))} renk={YESIL}>pH 7,35–7,45</Yazi>
          <Yazi x={X(18)} y={Y(38)} renk={MAVI} boy={15}>alkaloz</Yazi><Yazi x={X(66)} y={Y(6)} renk={SEFTALI} boy={15}>asidoz</Yazi>
          <Nokta x={X(40)} y={Y(24)} renk={YESIL} bos />
          <Tutamac x={X(d.c)} y={Y(d.b)} tasi={(px, py) => { const [c, b] = ters(px, py); ayarla("c", c); ayarla("b", b); }} />
        </>
      )}
    </Grafik>
  );
}

function Oksijen({ d, en, boy, ayarla }: CizimProps) {
  const normal = { p: 0, h: 7.4, s: 37 }, kaydi = d.p || d.h !== 7.4 || d.s !== 37, a = doygunluk(100, d), t = doygunluk(d.x, d);
  return (
    <Grafik en={en} boy={boy} x={[0, 105]} y={[0, 105]} xAd="PO₂ (mmHg)" yAd="Doygunluk (%)">
      {({ X, Y, yol, ters }) => (
        <>
          <rect x={X(d.x)} width={Math.max(0, X(100) - X(d.x))} y={Y(a)} height={Math.max(0, Y(t) - Y(a))} fill={SEFTALI_SOLUK} />
          {!!kaydi && <Egri d={yol((x) => doygunluk(x, normal))} renk={SOLUK} kalin={2} kesikli />}
          <Egri d={yol((x) => doygunluk(x, d))} />
          <Cizgi a={[X(100), Y(0)]} b={[X(100), Y(a)]} kesikli /><Cizgi a={[X(d.x), Y(0)]} b={[X(d.x), Y(t)]} kesikli />
          <Yazi x={X(98)} y={Y(8)} hiza="end">akciğer</Yazi><Yazi x={X(d.x) + (d.x > 60 ? -8 : 8)} y={Y(8)} hiza={d.x > 60 ? "end" : "start"} renk={SEFTALI}>doku</Yazi>
          {Y(t) - Y(a) > 24 && <Yazi x={(X(d.x) + X(100)) / 2 + 14} y={(Y(a) + Y(t)) / 2 + 6}>bırakılan O₂</Yazi>}
          <Nokta x={X(100)} y={Y(a)} renk={MAVI} /><Tutamac x={X(d.x)} y={Y(t)} tasi={(px) => ayarla("x", ters(px, 0)[0])} />
        </>
      )}
    </Grafik>
  );
}

function Enzim({ d, en, boy, ayarla }: CizimProps) {
  const k = kinetik(d), ilk = { ...d, t: 0 }, genis = en > 620, w = genis ? en * 0.58 : en, var_ = d.t > 0 && d.i > 0;
  return (
    <>
      <Grafik en={w} boy={boy} x={[0, 20.5]} y={[0, 112]} xAd="[S] (mM)" yAd="v₀">
        {({ X, Y, yol, ters }) => (
          <>
            {var_ && <Egri d={yol((S) => kinetik({ ...ilk, S }).hiz, 0)} renk={SOLUK} kalin={2} kesikli />}
            <Cizgi a={[X(0), Y(k.v)]} b={[X(20.5), Y(k.v)]} renk={MAVI} kesikli /><Yazi x={X(20)} y={Y(k.v) - 11} hiza="end" renk={MAVI}>Vmax</Yazi>
            <Cizgi a={[X(k.km), Y(0)]} b={[X(k.km), Y(k.v / 2)]} kesikli /><Cizgi a={[X(0), Y(k.v / 2)]} b={[X(k.km), Y(k.v / 2)]} kesikli /><Yazi x={X(k.km) + 6} y={Y(5)} hiza="start">Km</Yazi>
            <Egri d={yol((S) => kinetik({ ...d, S }).hiz, 0)} />
            <Tutamac x={X(d.S)} y={Y(k.hiz)} tasi={(px) => ayarla("S", ters(px, 0)[0])} />
          </>
        )}
      </Grafik>
      {genis && (
        <g transform={`translate(${w} 0)`}>
          <Grafik en={en - w} boy={boy} x={[-1, 1]} y={[0, 0.06]} xAd="1/[S]" yAd="1/v₀" sayisiz>
            {({ X, Y, yol }) => {
              const dogru = (x: { km: number; v: number }) => (t: number) => (t < -1 / x.km ? NaN : (x.km / x.v) * t + 1 / x.v), i = kinetik(ilk);
              return (
                <>
                  {var_ && <Egri d={yol(dogru(i))} renk={SOLUK} kalin={2} kesikli />}<Egri d={yol(dogru(k))} />
                  <Nokta x={X(0)} y={Y(1 / k.v)} renk={MAVI} r={5} /><Nokta x={X(-1 / k.km)} y={Y(0)} renk={MAVI} r={5} />
                  <Yazi x={X(0) + 10} y={Y(1 / k.v) + 13} hiza="start" boy={12}>1/Vmax</Yazi>{1 / k.km <= 0.95 && <Yazi x={X(-1 / k.km)} y={Y(0) - 14} boy={12}>−1/Km</Yazi>}
                </>
              );
            }}
          </Grafik>
        </g>
      )}
    </>
  );
}

function Tonisite({ d, en, boy }: CizimProps) {
  const V = Math.min(1.9, hacim(d.p)), R = Math.min(en, boy) * 0.23, r = R * Math.sqrt(V), cx = en / 2, cy = boy / 2, patladi = hacim(d.p) > 1.7, buzuk = Math.max(0, Math.min(1, (0.95 - V) / 0.35));
  const n = Math.round(d.p * 40), tuz = useMemo(() => { const g = rastgele(3); return Array.from({ length: 150 }, () => [g(), g()]); }, []);
  const kenar = Array.from({ length: 121 }, (_, i) => { const a = (i / 120) * 2 * Math.PI, q = r * (1 + buzuk * 0.13 * Math.sin(a * 13)); return `${i ? "L" : "M"}${(cx + q * Math.cos(a)).toFixed(1)} ${(cy + q * Math.sin(a)).toFixed(1)}`; }).join("") + "Z";
  const yon = d.p < 0.9 ? -1 : 1, guc = Math.abs(d.p - 0.9) < 0.01 ? 0 : Math.min(44, 16 + 24 * Math.abs(V - 1));
  return (
    <>
      <rect width={en} height={boy} fill={MAVI_SOLUK} opacity={0.6} />
      {tuz.slice(0, n).map(([x, y], i) => <circle key={i} cx={x * en} cy={y * boy} r={2.5} fill={SOLUK} />)}
      <circle cx={cx} cy={cy} r={R} fill="none" stroke={YAZI} strokeDasharray="5 6" opacity={0.6} />
      <path d={kenar} fill={KIRMIZI} fillOpacity={patladi ? 0.18 : 0.8} stroke={KIRMIZI} strokeWidth={3} strokeDasharray={patladi ? "16 12" : undefined} />
      {!patladi && <circle cx={cx} cy={cy} r={r * 0.4} fill="#fff" opacity={0.22} />}
      {guc > 0 && !patladi && [0.25, 0.75, 1.25, 1.75].map((k) => { const c = Math.cos(k * Math.PI), s = Math.sin(k * Math.PI), i = r + 6, o = r + 6 + guc, [a, b] = yon < 0 ? [o, i] : [i, o]; return <Ok key={k} a={[cx + c * a, cy + s * a]} b={[cx + c * b, cy + s * b]} kalin={4} />; })}
      <Yazi x={cx} y={cy} boy={15}>{patladi ? "hemoliz" : guc ? (yon < 0 ? "su giriyor" : "su çıkıyor") : "denge"}</Yazi>
    </>
  );
}

function Aksiyon({ d, en, boy }: CizimProps) {
  const a = atesler(d);
  return (
    <Grafik en={en} boy={boy} x={[0, 16]} y={[-108, 45]} xAd="zaman (ms)" yAd="mV">
      {({ X, Y, yol }) => (
        <>
          {a.ilk && <><rect x={X(1)} width={X(3) - X(1)} y={Y(45)} height={Y(-108) - Y(45)} fill={SEFTALI_SOLUK} /><rect x={X(3)} width={X(7) - X(3)} y={Y(45)} height={Y(-108) - Y(45)} fill={MAVI_SOLUK} /><Yazi x={X(2)} y={Y(38)} boy={12}>mutlak</Yazi><Yazi x={X(5)} y={Y(38)} boy={12}>göreli refrakter</Yazi></>}
          <Cizgi a={[X(0), Y(ESIK)]} b={[X(16), Y(ESIK)]} renk={SEFTALI} kesikli /><Yazi x={X(15.8)} y={Y(ESIK) - 10} hiza="end" renk={SEFTALI}>eşik −55</Yazi>
          <Egri d={yol((t) => zarPotansiyeli(d, t))} />
          {d.u > 0 && <Ok a={[X(1), Y(-106)]} b={[X(1), Y(-106) - 8 - d.u * 0.8]} renk={YAZI} />}
          {d.w > 0 && <Ok a={[X(1 + d.g), Y(-106)]} b={[X(1 + d.g), Y(-106) - 8 - d.w * 0.8]} renk={YAZI} />}
        </>
      )}
    </Grafik>
  );
}

/** Eritrosit antijenleri: A üçgen, B kare, D yuvarlak */
const simge = (t: string, x: number, y: number, b: number) => (t === "A" ? <path key={t + x + y} d={`M${x} ${y - b}L${x + b} ${y + b * 0.8}H${x - b}Z`} fill={MAVI} /> : t === "B" ? <rect key={t + x + y} x={x - b * 0.85} y={y - b * 0.85} width={b * 1.7} height={b * 1.7} fill={SARI} /> : <circle key={t + x + y} cx={x} cy={y} r={b * 0.85} fill={MOR} />);
function Kan({ d, en, boy }: CizimProps) {
  const ag = [...antijen(d.v), ...(d.f === 0 ? ["D"] : [])], ak = [...["A", "B"].filter((x) => !antijen(d.a).includes(x)), ...(d.b === 1 && d.f === 0 ? ["D"] : [])], kume = uyusmaz(d).length > 0;
  const R = Math.min(34, boy * 0.1), ust = boy - 44, cx = en / 2, cy = ust * 0.52;
  const yer = kume ? [[0, 0], [-1, -0.05], [1, 0.08], [-0.5, -0.92], [0.55, -0.88], [-0.45, 0.95], [0.5, 0.98]].map(([x, y]) => [cx + x * R * 2.2, cy + y * R * 2.1]) : [[0.12, 0.25], [0.37, 0.72], [0.5, 0.22], [0.63, 0.75], [0.87, 0.28], [0.14, 0.78], [0.86, 0.8]].map(([x, y]) => [x * en, y * ust]);
  const ara = [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6], [1, 3], [2, 4], [1, 5], [2, 6]].map(([i, j]) => [(yer[i][0] + yer[j][0]) / 2, (yer[i][1] + yer[j][1]) / 2, (Math.atan2(yer[j][1] - yer[i][1], yer[j][0] - yer[i][0]) * 180) / Math.PI]);
  const antikor = useMemo(() => { const g = rastgele(17); return Array.from({ length: 14 }, () => [g(), g(), g() * 360]); }, []);
  return (
    <>
      {yer.map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={R} fill={KIRMIZI} opacity={0.85} /><circle cx={x} cy={y} r={R * 0.42} fill="#fff" opacity={0.2} />{Array.from({ length: 6 }, (_, k) => { const t = ag[k % ag.length], a = (k / 6) * 2 * Math.PI + 0.3; return t && simge(t, x + Math.cos(a) * R, y + Math.sin(a) * R, 6); })}</g>)}
      {ak.length > 0 && (kume ? ara : antikor.map(([x, y, a]) => [20 + x * (en - 40), 16 + y * (ust - 32), a])).map(([x, y, a], i) => { const l = kume ? uyusmaz(d) : ak; return <g key={i} transform={`translate(${x} ${y}) rotate(${a})`} fill="none" strokeLinecap="round">{[ZEMIN, { A: MAVI, B: SARI, D: MOR }[l[i % l.length]]].map((r, j) => <path key={j} d="M0 11V0L-7 -9M0 0L7 -9" stroke={r} strokeWidth={j ? 3.5 : 7} />)}</g>; })}
      {[["A", "A antijeni"], ["B", "B antijeni"], ["D", "D (Rh)"]].map(([t, y], i) => { const x = en / 2 + (i - 1) * Math.min(130, en / 3) - 40; return <g key={t}>{simge(t, x, boy - 20, 6)}<Yazi x={x + 13} y={boy - 20} hiza="start" boy={12}>{y}</Yazi></g>; })}
    </>
  );
}

function Dolasim({ d, en, boy }: CizimProps) {
  const k = dolasim(d), u = Math.min(boy * 0.32, en * 0.2) / Math.cbrt(160), cx = en * 0.24, cy = boy * 0.47, rD = Math.cbrt(d.D) * u, rS = Math.cbrt(d.S) * u;
  const dx = en * 0.62, R = Math.min(boy * 0.2, en * 0.115), ic = R * 0.62 * (d.r / 100), gx = en - 40, gy = (v: number) => boy - 36 - (Math.min(200, v) / 200) * (boy - 66);
  const hareketli = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return (
    <>
      <circle cx={cx} cy={cy} r={rD + 9} fill={KIRMIZI} opacity={0.25} /><circle cx={cx} cy={cy} r={rD} fill="none" stroke={KIRMIZI} strokeWidth={2} strokeDasharray="5 5" />
      <circle cx={cx} cy={cy} r={rD} fill={KIRMIZI} opacity={0.45}>{hareketli && <animate key={`${d.h}-${d.D}-${d.S}`} attributeName="r" values={`${rD};${rS};${rD}`} keyTimes="0;0.35;1" dur={`${60 / d.h}s`} repeatCount="indefinite" />}</circle>
      <circle cx={cx} cy={cy} r={rS} fill="none" stroke={YAZI} strokeWidth={2} />
      <Yazi x={cx} y={cy}>{`${d.S} mL`}</Yazi><Yazi x={cx} y={cy + rD + 24}>{`${d.D} mL`}</Yazi>
      <circle cx={dx} cy={cy} r={R} fill={SEFTALI_SOLUK} stroke={SEFTALI} strokeWidth={2} /><circle cx={dx} cy={cy} r={ic} fill={KIRMIZI} opacity={0.85} /><circle cx={dx} cy={cy} r={R * 0.62} fill="none" stroke={YAZI} strokeDasharray="4 4" />
      <Yazi x={dx} y={cy + R + 24}>arteriyol</Yazi>
      <rect x={gx - 9} y={gy(200)} width={18} height={gy(0) - gy(200)} rx={9} fill={KENAR} /><rect x={gx - 9} y={gy(100)} width={18} height={gy(70) - gy(100)} fill={YESIL} opacity={0.55} />
      <rect x={gx - 5} y={gy(k.oab)} width={10} height={gy(0) - gy(k.oab)} rx={5} fill={k.oab < 60 || k.oab > 110 ? SEFTALI : MAVI} />
      {[0, 70, 100, 200].map((v) => <Yazi key={v} x={gx - 15} y={gy(v)} hiza="end" boy={12} renk={SOLUK}>{v}</Yazi>)}<Yazi x={gx} y={boy - 14} boy={12}>OAB</Yazi>
    </>
  );
}

function Tansiyon({ d, en, boy }: CizimProps) {
  const p = manson(d.t), w = en > 560 ? 190 : 0, R = 74, cx = w / 2 + 6, cy = boy / 2, aci = (v: number) => ((-130 + (v / 200) * 260 - 90) * Math.PI) / 180;
  const vurus = Array.from({ length: Math.floor(d.t / 0.8 + 1e-6) + 1 }, (_, i) => i * 0.8).filter((t) => sesVar(d.h, manson(t))), su = sesVar(d.h, p);
  return (
    <>
      {w > 0 && (
        <>
          <circle cx={cx} cy={cy} r={R} fill={ZEMIN} stroke={YAZI} strokeWidth={3} />
          {Array.from({ length: 21 }, (_, i) => { const a = aci(i * 10), ic = i % 2 ? 0.88 : 0.8; return <Cizgi key={i} a={[cx + Math.cos(a) * R * ic, cy + Math.sin(a) * R * ic]} b={[cx + Math.cos(a) * R * 0.95, cy + Math.sin(a) * R * 0.95]} />; })}
          {[0, 40, 80, 120, 160, 200].map((v) => <text key={v} x={cx + Math.cos(aci(v)) * R * 0.62} y={cy + Math.sin(aci(v)) * R * 0.62} dy=".35em" textAnchor="middle" fontSize={11} fill={SOLUK}>{v}</text>)}
          <Cizgi a={[cx, cy]} b={[cx + Math.cos(aci(p)) * R * 0.84, cy + Math.sin(aci(p)) * R * 0.84]} renk={SEFTALI} kalin={3.5} /><circle cx={cx} cy={cy} r={6} fill={YAZI} />
        </>
      )}
      <g transform={`translate(${w} 0)`}>
        <Grafik en={en - w} boy={boy} x={[0, 60]} y={[30, 220]} xAd="süre (sn)" yAd="Manşon (mmHg)">
          {({ X, Y }) => (
            <>
              <Cizgi a={[X(0), Y(d.S)]} b={[X(60), Y(d.S)]} renk={SEFTALI} kesikli /><Yazi x={X(59)} y={Y(d.S) - 10} hiza="end" renk={SEFTALI} boy={12}>sistolik</Yazi>
              <Cizgi a={[X(0), Y(d.K)]} b={[X(60), Y(d.K)]} renk={SEFTALI} kesikli /><Yazi x={X(59)} y={Y(d.K) + (d.K > 60 ? 11 : -10)} hiza="end" renk={SEFTALI} boy={12}>diyastolik</Yazi>
              <Cizgi a={[X(0), Y(190)]} b={[X(d.t), Y(p)]} renk={MAVI} kalin={3} />
              {vurus.map((t) => <Cizgi key={t} a={[X(t), Y(manson(t)) - 13]} b={[X(t), Y(manson(t)) + 13]} renk={YAZI} kalin={2.5} />)}
              <Nokta x={X(d.t)} y={Y(p)} renk={su ? SEFTALI : MAVI} r={su ? 10 : 7} />
              <Yazi x={X(d.t) + (d.t > 48 ? -4 : 16)} y={Y(p) + (d.t > 48 ? 24 : 0)} hiza={d.t > 48 ? "end" : "start"}>{su ? "ses var" : "ses yok"}</Yazi>
            </>
          )}
        </Grafik>
      </g>
    </>
  );
}

const DUZEY_RENK = [YESIL, YESIL, SARI, SEFTALI, KIRMIZI];
function Matris({ d, en, boy, ayarla }: CizimProps) {
  const u = Math.min((boy - 58) / 5, (en - 60) / 5, 96), eni = Math.min(u * 1.5, (en - 60) / 5), x0 = (en - eni * 5) / 2 + 14, y0 = 12;
  return (
    <>
      {[5, 4, 3, 2, 1].flatMap((o, i) => [1, 2, 3, 4, 5].map((s, j) => { const r = o * s, z = duzey(r); return (
        <g key={`${o}${s}`} className="cursor-pointer" onClick={() => { ayarla("o", o); ayarla("s", s); }}>
          <rect x={x0 + j * eni + 1.5} y={y0 + i * u + 1.5} width={eni - 3} height={u - 3} rx={6} fill={DUZEY_RENK[z]} opacity={z === 0 ? 0.25 : z === 1 ? 0.5 : 0.8} />
          <text x={x0 + (j + 0.5) * eni} y={y0 + (i + 0.5) * u} dy=".35em" textAnchor="middle" fontSize={Math.min(20, u * 0.4)} fontWeight={700} fill={z > 1 ? "#1b1b1b" : "currentColor"}>{r}</text>
        </g>); }))}
      <rect x={x0 + (d.s - 1) * eni} y={y0 + (5 - d.o) * u} width={eni} height={u} rx={8} fill="none" stroke={YAZI} strokeWidth={4} />
      {[1, 2, 3, 4, 5].map((n) => <g key={n}><Yazi x={x0 - 12} y={y0 + (5.5 - n) * u} boy={12}>{n}</Yazi><Yazi x={x0 + (n - 0.5) * eni} y={y0 + 5 * u + 11} boy={12}>{n}</Yazi></g>)}
      <Yazi x={x0 + 2.5 * eni} y={boy - 14}>şiddet</Yazi><g transform={`translate(${x0 - 30} ${y0 + 2.5 * u}) rotate(-90)`}><Yazi x={0} y={0}>olasılık</Yazi></g>
    </>
  );
}

const FK_YAZI = [["Pratik olarak imkânsız", "Zayıf ihtimal", "Oldukça düşük ihtimal", "Nadir fakat olabilir", "Kuvvetle muhtemel", "Çok kuvvetli ihtimal"], ["Yılda bir veya daha az", "Yılda birkaç kez", "Ayda bir", "Haftada bir", "Günde bir veya birkaç", "Saatte birkaç"], ["Önemsiz, ilk yardım", "İş günü kaybı yok", "İş günü kaybı", "Uzuv kaybı, kalıcı hasar", "Ölüm", "Birden fazla ölüm"]];
function Kinney({ d, en, boy }: CizimProps) {
  const r = kinney(d), X = (v: number) => 20 + (Math.log10(Math.max(1, v)) / 4) * (en - 40), y = boy * 0.72, z = kinneySinif(r), sinir = [1, ...FK_SINIF.map(([u]) => Math.min(u, 10000))], w = Math.min(230, (en - 32) / 3 - 8), yazi = [FK_YAZI[0][d.o], FK_YAZI[1][d.f], FK_YAZI[2][d.s]];
  return (
    <>
      {["Olasılık", "Frekans", "Şiddet"].map((ad, i) => { const x = en / 2 + (i - 1) * (w + 12); return <foreignObject key={ad} x={x - w / 2} y={boy * 0.1} width={w} height={boy * 0.38}><div className="grid h-full place-content-center rounded-2xl p-2 text-center text-[13px] font-semibold leading-snug sm:text-[15px]" style={{ background: ACIK }}><span className="block text-xs font-normal opacity-75">{ad}</span>{yazi[i]}</div></foreignObject>; })}
      {FK_SINIF.map(([, ad], i) => <g key={ad}><rect x={X(sinir[i])} width={X(sinir[i + 1]) - X(sinir[i]) - 2} y={y - 16} height={32} rx={5} fill={[YESIL, YESIL, SARI, SEFTALI, KIRMIZI][i]} opacity={i === z ? 0.95 : 0.35} /></g>)}
      {[20, 70, 200, 400].map((v, i) => <Yazi key={v} x={X(v) + [0, 0, 4, -4][i]} y={y + 30} hiza={(["middle", "middle", "end", "start"] as const)[i]} boy={12} renk={SOLUK}>{v}</Yazi>)}
      <path d={`M${X(r)} ${y - 20}l-9 -15h18z`} fill={YAZI} /><Yazi x={Math.max(80, Math.min(en - 80, X(r)))} y={y - 48}>{FK_SINIF[z][1]}</Yazi>
    </>
  );
}

function Gurultu({ d, en, boy, ayarla }: CizimProps) {
  return (
    <Grafik en={en} boy={boy} x={[0, 8.4]} y={[68, 112]} xAd="süre (saat)" yAd="Günlük maruziyet (dB(A))">
      {({ X, Y, yol, ters }) => (
        <>
          <rect x={X(0)} width={X(8.4) - X(0)} y={Y(112)} height={Y(87) - Y(112)} fill={KIRMIZI} opacity={0.16} /><rect x={X(0)} width={X(8.4) - X(0)} y={Y(87)} height={Y(80) - Y(87)} fill={SARI} opacity={0.2} />
          {([[87, "sınır 87"], [85, "üst eylem 85"], [80, "alt eylem 80"]] as const).map(([v, y], i) => <g key={v}><Cizgi a={[X(0), Y(v)]} b={[X(8.4), Y(v)]} renk={[KIRMIZI, SEFTALI, SARI][i]} kesikli /><Yazi x={X(8.3)} y={i ? Y(v) + 10 : Y(86)} hiza="end" boy={12}>{y}</Yazi></g>)}
          <Egri d={yol((t) => gunlukDb(d, t), 0.12)} />
          {Array.from({ length: d.n }, (_, i) => <g key={i} transform={`translate(${X(8.3) - 16 - i * Math.min(24, (en * 0.55) / 10)} ${Y(109)})`}><rect width={14} height={18} rx={3} fill={MAVI} /><circle cx={7} cy={11} r={4} fill={ZEMIN} /></g>)}
          <Tutamac x={X(d.t)} y={Y(gunlukDb(d))} tasi={(px) => ayarla("t", ters(px, 0)[0])} />
        </>
      )}
    </Grafik>
  );
}

/** İki parçalı uzuv: uçları a ve b, parçaları l1 ve l2; eklem yön tarafına bükülür */
function eklem(a: number[], b: number[], l1: number, l2: number, yon: number): number[] {
  const dx = b[0] - a[0], dy = b[1] - a[1], u = Math.min(l1 + l2 - 0.01, Math.max(1, Math.hypot(dx, dy))), m = (l1 * l1 - l2 * l2 + u * u) / (2 * u), h = Math.sqrt(Math.max(0, l1 * l1 - m * m)), n = Math.hypot(dx, dy) || 1;
  return [a[0] + (dx * m) / n - (yon * dy * h) / n, a[1] + (dy * m) / n + (yon * dx * h) / n];
}
function Kaldirma({ d, en, boy }: CizimProps) {
  const u = (boy - 56) / 205, x0 = en * 0.36, X = (c: number) => x0 + c * u, Y = (c: number) => boy - 30 - c * u;
  const el = [d.H, d.V], ys = Math.min(145, d.V + 55), xs = Math.max(2, d.H - Math.sqrt(Math.max(0, 62 ** 2 - (ys - d.V) ** 2))), omuz = [xs, ys];
  const kalca = [-14, Math.max(34, Math.min(86, ys - Math.sqrt(Math.max(0, 54 ** 2 - (xs + 14) ** 2))))], ayak = [0, 6], diz = eklem(kalca, ayak, 43, 43, 1), dirsek = eklem(omuz, el, 32, 34, -1);
  const kol = (l: number[][], g = 11) => <polyline points={l.map(([a, b]) => `${X(a)},${Y(b)}`).join(" ")} fill="none" stroke={MAVI} strokeWidth={g * u * 0.9} strokeLinejoin="round" strokeLinecap="round" />;
  const k = 24 * u, ust = d.V + d.D <= 175 ? d.V + d.D : d.V - d.D, bas = [xs + (omuz[0] - kalca[0]) * 0.32, ys + 24], ax = en - 62, ay = 62, a = (d.A * Math.PI) / 180;
  return (
    <>
      <Cizgi a={[0, Y(0)]} b={[en, Y(0)]} kalin={2} />
      <rect x={X(d.H) - k * 0.2} y={Y(ust) - k / 2} width={k} height={k} rx={3} fill="none" stroke={SOLUK} strokeWidth={2} strokeDasharray="5 5" />
      <Ok a={[X(d.H) + k * 0.3, Y(d.V) - Math.sign(ust - d.V) * k * 0.6]} b={[X(d.H) + k * 0.3, Y(ust) + Math.sign(ust - d.V) * k * 0.6]} renk={SOLUK} kalin={2} />
      {kol([kalca, diz, ayak, [14, 3]])}{kol([kalca, omuz], 17)}<circle cx={X(bas[0])} cy={Y(bas[1])} r={12 * u} fill={MAVI} />
      <rect x={X(d.H) - k * 0.2} y={Y(d.V) - k / 2} width={k} height={k} rx={3} fill={SARI} stroke={YAZI} strokeWidth={2} />
      <g opacity={0.92}>{kol([omuz, dirsek, el], 8)}</g>
      <Ok a={[X(0), Y(0) + 13]} b={[X(d.H), Y(0) + 13]} renk={SEFTALI} /><Yazi x={X(d.H) + 8} y={Y(0) + 14} hiza="start" renk={SEFTALI}>{`H ${say(d.H)} cm`}</Yazi>
      {d.V > 12 && <><Ok a={[X(d.H) + k + 8, Y(0)]} b={[X(d.H) + k + 8, Y(d.V)]} renk={SEFTALI} /><Yazi x={X(d.H) + k + 16} y={Y(d.V / 2)} hiza="start" renk={SEFTALI}>{`V ${say(d.V)} cm`}</Yazi></>}
      <circle cx={ax} cy={ay} r={34} fill={ACIK} />{d.A > 0 && <path d={`M${ax} ${ay}V${ay - 30}A30 30 0 ${d.A > 180 ? 1 : 0} 1 ${ax + 30 * Math.sin(a)} ${ay - 30 * Math.cos(a)}Z`} fill={SEFTALI_SOLUK} />}
      <Cizgi a={[ax, ay]} b={[ax, ay - 30]} kesikli /><Ok a={[ax, ay]} b={[ax + 30 * Math.sin(a), ay - 30 * Math.cos(a)]} renk={SEFTALI} /><ellipse cx={ax} cy={ay} rx={13} ry={6} fill={MAVI} transform={`rotate(${d.A * 0.6} ${ax} ${ay})`} /><Yazi x={ax} y={ay + 46} boy={12}>{`A ${d.A}°`}</Yazi>
    </>
  );
}

function Enerji({ d, en, boy }: CizimProps) {
  const e = enerji(d), sol = 16, w = en - 32, X = (v: number) => sol + (Math.min(v, 3200) / 3200) * w, y = boy * 0.16, parca = [d.k * 4, d.p * 4, d.y * 9], renk = [MAVI, YESIL, SARI];
  let x = 0;
  return (
    <>
      {parca.map((v, i) => { const a = X(x); x += v; return <rect key={i} x={a} y={y} width={Math.max(0, X(x) - a)} height={boy * 0.13} fill={renk[i]} />; })}
      {[0, 1000, 2000, 3000].map((v) => <g key={v}><Cizgi a={[X(v), y - 6]} b={[X(v), y + boy * 0.13 + 6]} /><Yazi x={X(v)} y={y - 16} hiza={v ? "middle" : "start"} boy={12} renk={SOLUK}>{v ? v : "0 kkal"}</Yazi></g>)}
      {(["Karbonhidrat", "Protein", "Yağ"] as const).map((ad, i) => {
        const [a, b] = [[45, 65], [10, 20], [20, 35]][i], yy = boy * (0.47 + i * 0.185), P = (p: number) => sol + (p / 100) * w, dogru = e.pay[i] >= a - 0.05 && e.pay[i] <= b + 0.05;
        return (
          <g key={ad}>
            <Yazi x={sol} y={yy - 17} hiza="start">{ad}</Yazi><Yazi x={en - sol} y={yy - 17} hiza="end" boy={12} renk={SOLUK}>{`önerilen %${a}–${b}`}</Yazi>
            <rect x={sol} y={yy - 5} width={w} height={12} rx={6} fill={KENAR} /><rect x={P(a)} y={yy - 5} width={P(b) - P(a)} height={12} fill={renk[i]} opacity={0.45} />
            <circle cx={P(Math.min(100, e.pay[i]))} cy={yy + 1} r={9} fill={dogru ? renk[i] : ZEMIN} stroke={dogru ? ZEMIN : SEFTALI} strokeWidth={3} />
          </g>
        );
      })}
    </>
  );
}

function Bki({ d, en, boy, ayarla }: CizimProps) {
  const sinir = [0, ...BKI_SINIF.map(([u]) => Math.min(u, 99))], renk = [MAVI, YESIL, SARI, SEFTALI, KIRMIZI, KIRMIZI];
  const kenar = (v: number) => Array.from({ length: 13 }, (_, i) => 140 + i * 5).map((b) => [b, v * (b / 100) ** 2]);
  return (
    <Grafik en={en} boy={boy} x={[140, 200]} y={[35, 140]} xAd="boy (cm)" yAd="kg">
      {({ X, Y, ters }) => (
        <>
          {BKI_SINIF.map(([, ad], i) => <path key={ad} d={`M${kenar(sinir[i + 1]).concat(kenar(sinir[i]).reverse()).map(([b, k]) => `${X(b)} ${Y(k)}`).join("L")}Z`} fill={renk[i]} opacity={i === 5 ? 0.45 : 0.25} />)}
          {([["zayıf", 191, 55], ["normal", 191, 79], ["fazla kilolu", 191, 100], ["sınıf I obez", 191, 118], ["sınıf II obez", 185, 131], ["sınıf III obez", 157, 125]] as const).map(([ad, b, k]) => <Yazi key={ad} x={X(b)} y={Y(k)} boy={12}>{ad}</Yazi>)}
          <Tutamac x={X(d.b)} y={Y(d.k)} tasi={(px, py) => { const [b, k] = ters(px, py); ayarla("b", b); ayarla("k", k); }} />
        </>
      )}
    </Grafik>
  );
}

/** Besinler alt alta, her çubuk bir öncekinin bittiği yerden başlar; son satır toplamdır */
function Basamak({ satirlar, en, boy, ust, isaret, birim, cizgi }: { satirlar: [string, number][]; en: number; boy: number; ust: number; isaret: [number, string][]; birim: string; cizgi?: number }) {
  const sol = Math.min(104, en * 0.28), w = en - sol - 24, n = satirlar.length + 1, h = (boy - 46) / n, X = (v: number) => sol + (Math.min(v, ust) / ust) * w, top = satirlar.reduce((t, [, v]) => t + v, 0);
  let x = 0;
  return (
    <>
      {cizgi && Array.from({ length: Math.floor(ust / cizgi) }, (_, i) => <Cizgi key={i} a={[X((i + 1) * cizgi), 26]} b={[X((i + 1) * cizgi), boy - 12]} renk={KENAR} />)}
      {satirlar.map(([ad, v], i) => { const a = X(x); x += v; const y = 28 + i * h; return <g key={ad}><Yazi x={sol - 10} y={y + h / 2} hiza="end">{ad}</Yazi><rect x={a} y={y + h * 0.16} width={Math.max(v ? 2 : 0, X(x) - a)} height={h * 0.68} rx={4} fill={RENKLER[i]} />{v > 0 && <Cizgi a={[X(x), y + h * 0.84]} b={[X(x), y + h * 1.16]} kesikli />}</g>; })}
      <Yazi x={sol - 10} y={28 + (n - 0.5) * h} hiza="end">Toplam</Yazi><rect x={X(0)} y={28 + (n - 1) * h + h * 0.16} width={X(top) - X(0)} height={h * 0.68} rx={4} fill={YAZI} opacity={0.75} />
      {isaret.map(([v, y], i) => <g key={v}><Cizgi a={[X(v), 26]} b={[X(v), boy - 12]} renk={SEFTALI} kalin={2.5} kesikli /><Yazi x={X(v) + (i ? -6 : 6)} y={14} hiza={i ? "start" : "end"} boy={12} renk={SEFTALI}>{y}</Yazi></g>)}
      <Yazi x={en - 6} y={boy - 10} hiza="end" boy={12} renk={SOLUK}>{birim}</Yazi>
    </>
  );
}
const Karbonhidrat = ({ d, en, boy }: CizimProps) => <Basamak en={en} boy={boy} ust={100} cizgi={15} isaret={[]} birim="her çizgi 15 g = 1 değişim" satirlar={OGUN.map(([a, ad, g, k]) => [ad, (d[a] / k) * g])} />;
const Tuz = ({ d, en, boy }: CizimProps) => <Basamak en={en} boy={boy} ust={Math.max(3000, TUZLULAR.reduce((t, [a, , m]) => t + d[a] * m, 0) * 1.05)} isaret={[[1500, "1500"], [2000, "2000 mg"]]} birim="sodyum (mg)" satirlar={TUZLULAR.map(([a, ad, m]) => [ad, d[a] * m])} />;

const CIZIMLER: Record<string, ComponentType<CizimProps>> = {
  "bio/tampon": Tampon, "bio/oksijen": Oksijen, "bio/enzim": Enzim, "fzy/tonisite": Tonisite, "fzy/aksiyon": Aksiyon, "fzy/kan": Kan, "fzy/dolasim": Dolasim, "hem/tansiyon": Tansiyon,
  "isg/matris": Matris, "isg/kinney": Kinney, "isg/gurultu": Gurultu, "isg/kaldirma": Kaldirma, "bes/enerji": Enerji, "bes/bki": Bki, "bes/kh": Karbonhidrat, "bes/tuz": Tuz,
};

export default function Saglik(p: AracOzellikleri) {
  return <DeneyMasasi {...p} deney={SAGLIK[p.anahtar]} Cizim={CIZIMLER[p.anahtar]} />;
}
