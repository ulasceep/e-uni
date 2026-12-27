"use client";

import { useMemo, type ComponentType } from "react";
import { alan, atis, carpisma, direnc, FIZIK, rlc } from "@/lib/arac/deneyler/fizik";
import DeneyMasasi from "../DeneyMasasi";
import type { AracOzellikleri } from "../AracPenceresi";
import { ACIK, Cizgi, Egri, Grafik, KENAR, MAVI, MAVI_SOLUK, Nokta, Ok, say, SEFTALI, SOLUK, Tutamac, YAZI, Yazi, yay, Zemin, ZEMIN, type CizimProps } from "./ortak";

type N = [number, number];
const der = Math.PI / 180;
const yukRengi = (q: number) => (q > 0 ? SEFTALI : q < 0 ? MAVI : SOLUK);
const isaret = (q: number) => (q > 0 ? "+" : q < 0 ? "−" : "0");
function Yuk({ x, y, q, r = 17 }: { x: number; y: number; q: number; r?: number }) {
  return <><circle cx={x} cy={y} r={r} fill={yukRengi(q)} stroke={ZEMIN} strokeWidth={2} /><text x={x} y={y} dy=".34em" textAnchor="middle" fontSize={20} fontWeight={700} fill={q > 0 ? "#1b1b1b" : ZEMIN}>{isaret(q)}</text></>;
}

function Konum({ d, en, boy, ayarla }: CizimProps) {
  const x = (t: number) => d.x0 + d.v0 * t + (d.a * t * t) / 2, v = (t: number) => d.v0 + d.a * t, Xy = (m: number) => en / 2 + (Math.max(-60, Math.min(60, m)) / 60) * (en / 2 - 34);
  const u = Array.from({ length: 41 }, (_, i) => x(i / 4)), enb = Math.min(60, Math.max(10, ...u)), enk = Math.max(-60, Math.min(-5, ...u)), hiz = v(d.t);
  return (
    <>
      <Zemin x1={10} x2={en - 10} y={48} />
      {[-60, -40, -20, 0, 20, 40, 60].map((m) => <Yazi key={m} x={Xy(m)} y={68} renk={SOLUK} boy={12} kalin={400}>{m}</Yazi>)}
      <g transform={`translate(${Xy(x(d.t))} 34)`}><path d="M-22 4v-8q0-4 4-4h6l5-9h12l6 9h7q5 0 5 5v7z" fill={MAVI} /><circle cx={-11} cy={6} r={6} fill={YAZI} /><circle cx={12} cy={6} r={6} fill={YAZI} /></g>
      {Math.abs(hiz) > 0.1 && <Ok a={[Xy(x(d.t)), 8]} b={[Xy(x(d.t)) + Math.sign(hiz) * (14 + Math.min(60, Math.abs(hiz) * 4)), 8]} renk={SEFTALI} />}
      <g transform="translate(0 80)">
        <Grafik en={en} boy={boy - 80} x={[0, 10]} y={[enk, enb]} xAd="t (s)" yAd="x (m)">
          {({ X, Y, yol, ters }) => (
            <>
              <Egri d={yol(x, 0, 10)} />
              <Egri d={yol((t) => x(d.t) + hiz * (t - d.t), d.t - 1.3, d.t + 1.3)} renk={SEFTALI} kalin={2.5} />
              <Tutamac x={X(d.t)} y={Y(x(d.t))} tasi={(px) => ayarla("t", ters(px, 0)[0])} />
            </>
          )}
        </Grafik>
      </g>
    </>
  );
}

function Atis({ d, en, boy, ayarla }: CizimProps) {
  const a = atis(d), enb = Math.max(a.menzil * 1.1, 24), tep = Math.max(a.tepe * 1.25, 8), tum = [15, 30, 45, 60, 75];
  const f = (t: number) => (x: number) => { const y = x * Math.tan(t * der) - (5 * x * x) / (d.v * Math.cos(t * der)) ** 2; return y < -0.001 ? NaN : y; };
  return (
    <Grafik en={en} boy={boy} x={[0, enb]} y={[0, tep]} esit tabanli xAd="x (m)" yAd="y (m)">
      {({ X, Y, yol }) => {
        const k = Math.min(90, en * 0.14) / 20, p: N = [X(0) + a.vx * k, Y(0) - a.vy * k];
        return (
          <>
            {tum.map((t) => <Egri key={t} d={yol(f(t))} renk={KENAR} kalin={1.5} />)}
            <Egri d={yol(f(d.t), 0, a.menzil)} />
            <Cizgi a={[X(a.menzil / 2), Y(0)]} b={[X(a.menzil / 2), Y(a.tepe)]} kesikli /><Nokta x={X(a.menzil)} y={Y(0) - 2} renk={MAVI} />
            <Ok a={[X(0), Y(0)]} b={p} renk={SEFTALI} kalin={4} />
            <Tutamac x={p[0]} y={p[1]} r={7} tasi={(px, py) => { ayarla("t", Math.atan2(Y(0) - py, Math.max(1, px - X(0))) / der); ayarla("v", Math.hypot(px - X(0), Y(0) - py) / k); }} />
          </>
        );
      }}
    </Grafik>
  );
}

function Enerji({ d, en, boy, ayarla }: CizimProps) {
  const zem = boy - 34, u = (zem - 40) / 10, h = d.h * u, x0 = 40, x1 = Math.min(en * 0.55, 330), bx = en - (en < 480 ? 78 : 150), E = 10 * d.h * d.m, eu = (zem - 50) / 500, w = en < 480 ? 24 : 34;
  return (
    <>
      <path d={`M${x0 - 20} ${zem}V${zem - h}H${x0 + 20}C${x0 + 90} ${zem - h} ${x1 - 90} ${zem} ${x1} ${zem}Z`} fill={ACIK} stroke={SOLUK} strokeWidth={2} />
      <Zemin x1={14} x2={bx - 24} y={zem} />
      <circle cx={x0} cy={zem - h - 13} r={8 + d.m * 1.5} fill={MAVI} /><circle cx={x1 + 26} cy={zem - 8 - d.m * 1.5} r={8 + d.m * 1.5} fill={SEFTALI} />
      <Ok a={[x1 + 44, zem - 14]} b={[x1 + 44 + Math.min(bx - x1 - 74, Math.sqrt(20 * d.h) * 5), zem - 14]} renk={SEFTALI} kalin={4} />
      <Tutamac x={x0 + 20} y={zem - h} r={6} tasi={(_, py) => ayarla("h", (zem - py) / u)} />
      <Yazi x={x0 + 40} y={zem - h - 14} hiza="start">{`h = ${say(d.h)} m`}</Yazi>
      <rect x={bx} width={w} y={zem - E * eu} height={E * eu} fill={MAVI} rx={3} /><rect x={bx + w + 8} width={w} y={zem - E * eu} height={E * eu} fill={SEFTALI} rx={3} />
      <Yazi x={bx + w / 2} y={zem + 16} boy={12}>tepe</Yazi><Yazi x={bx + w * 1.5 + 8} y={zem + 16} boy={12}>dip</Yazi><Yazi x={bx + w + 4} y={zem - E * eu - 14}>{`${say(E)} J`}</Yazi>
    </>
  );
}

function Carpisma({ d, en, boy }: CizimProps) {
  const c = carpisma(d), e = (m: number) => 32 + m * 8, orta = en / 2, k = Math.min(16, en / 60);
  const sahne = (y: number, ad: string, a: number, b: number, bitisik: boolean) => {
    const w1 = e(d.m1), w2 = e(d.m2), ara = bitisik ? 0 : Math.min(70, en * 0.1), x1 = orta - ara - w1, x2 = orta + ara;
    return (
      <g key={ad}>
        <Yazi x={14} y={y - 74} hiza="start" renk={SOLUK}>{ad}</Yazi><Zemin x1={14} x2={en - 14} y={y} />
        <rect x={x1} y={y - w1} width={w1} height={w1} rx={6} fill={MAVI} /><rect x={x2} y={y - w2} width={w2} height={w2} rx={6} fill={SEFTALI} />
        <text x={x1 + w1 / 2} y={y - w1 / 2} dy=".35em" textAnchor="middle" fontSize={14} fontWeight={700} fill={ZEMIN}>m₁</text><text x={x2 + w2 / 2} y={y - w2 / 2} dy=".35em" textAnchor="middle" fontSize={14} fontWeight={700} fill="#1b1b1b">m₂</text>
        {[[a, x1 + w1 / 2, w1], [b, x2 + w2 / 2, w2]].map(([v, x, w], i) => Math.abs(v) > 0.05
          ? <g key={i}><Ok a={[x, y - w - 14]} b={[x + v * k, y - w - 14]} renk={YAZI} /><Yazi x={x} y={y - w - 30}>{`${say(v, 2)} m/s`}</Yazi></g>
          : <Yazi key={i} x={x} y={y - w - 14}>duruyor</Yazi>)}
      </g>
    );
  };
  return <>{sahne(boy * 0.46, "Önce", d.v1, d.v2, false)}{sahne(boy * 0.94, "Sonra", c.a, c.b, d.y === 1)}</>;
}

function YayKutle({ d, en, boy }: CizimProps) {
  const w = Math.sqrt(d.k / d.m), A = Math.min(96, boy * 0.23), yan = en * (en < 480 ? 0.3 : 0.26), den = boy * 0.5, y = den + A * Math.cos(w * d.t), b = 22 + d.m * 3;
  return (
    <>
      <Zemin x1={yan * 0.2} x2={yan * 0.85} y={18} ters /><path d={yay(18, y - b / 2, yan * 0.52, true, 12, 5 + d.k / 60)} fill="none" stroke={YAZI} strokeWidth={1.5 + d.k / 160} strokeLinejoin="round" />
      <rect x={yan * 0.52 - b / 2} y={y - b / 2} width={b} height={b} rx={5} fill={MAVI} />
      <Cizgi a={[yan * 0.15, den]} b={[yan, den]} kesikli />
      <g transform={`translate(${yan} 0)`}>
        <Grafik en={en - yan} boy={boy} x={[0, 3]} y={[-(boy * 0.5 - 30) / A, (boy * 0.5 - 14) / A]} xAd="t (s)" yAd="x / A" sol={30}>
          {({ X, Y, yol }) => <><Egri d={yol((t) => -Math.cos(w * t))} /><Cizgi a={[X(0), Y(-Math.cos(w * d.t))]} b={[X(d.t), Y(-Math.cos(w * d.t))]} kesikli /><Nokta x={X(d.t)} y={Y(-Math.cos(w * d.t))} /></>}
        </Grafik>
      </g>
    </>
  );
}

function Coulomb({ d, en, boy, ayarla }: CizimProps) {
  const g = 60 + d.r * (en - 180), u = en - 180, x1 = en / 2 - g / 2, x2 = en / 2 + g / 2, y = boy / 2, F = (8.99e-3 * Math.abs(d.q1 * d.q2)) / d.r ** 2, uz = F ? Math.min(80, 16 + 22 * Math.log10(1 + F * 6)) : 0, it = d.q1 * d.q2 > 0;
  const ok = (x: number, yon: number, yy: number) => <Ok a={[x, yy]} b={[x + yon * uz, yy]} renk={YAZI} kalin={4} />;
  return (
    <>
      <Cizgi a={[x1, y]} b={[x2, y]} kesikli />
      {F > 0 && <>{ok(x1, it ? -1 : 1, y - 34)}{ok(x2, it ? 1 : -1, y - (it ? 34 : 54))}</>}
      <Yuk x={x1} y={y} q={d.q1} r={13 + Math.abs(d.q1)} /><Yuk x={x2} y={y} q={d.q2} r={13 + Math.abs(d.q2)} />
      <Cizgi a={[x1, y + 44]} b={[x2, y + 44]} /><Cizgi a={[x1, y + 38]} b={[x1, y + 50]} /><Cizgi a={[x2, y + 38]} b={[x2, y + 50]} /><Yazi x={en / 2} y={y + 62}>{`r = ${say(d.r)} m`}</Yazi>
      <Tutamac x={x2} y={y + 44} r={7} tasi={(px) => ayarla("r", (2 * (px - en / 2) - 60) / u)} />
    </>
  );
}

function Alan({ d, en, boy, ayarla }: CizimProps) {
  const u = (en - 90) / 4.6, sol = 45 + 0.3 * u, Y0 = boy * 0.42, X = (x: number) => sol + x * u, E = alan(d), nx = Math.floor(en / 34), ny = Math.floor((boy * 0.84) / 34);
  // Alan yönleri: küçük oklar, uzaklaştıkça soluk
  const oklar = useMemo(() => {
    const l = [];
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      const px = ((i + 0.5) * en) / nx, py = ((j + 0.5) * boy * 0.84) / ny; let ex = 0, ey = 0;
      for (const [q, x] of [[d.q1, sol], [d.q2, sol + 4 * u]]) { const a = (px - x) / u, b = (py - Y0) / u, r = Math.max(0.2, Math.hypot(a, b)); ex += (q * a) / r ** 3; ey += (q * b) / r ** 3; }
      const n = Math.hypot(ex, ey);
      if (n > 1e-6) l.push([px, py, (ex / n) * 11, (ey / n) * 11, Math.min(1, 0.25 + n * 0.25)]);
    }
    return l;
  }, [d.q1, d.q2, nx, ny, en, boy, u, sol, Y0]);
  const uz = Math.sign(E) * Math.min(90, 10 + 14 * Math.log10(1 + Math.abs(E)) * 2);
  return (
    <>
      {oklar.map(([x, y, a, b, s], i) => <g key={i} opacity={s}><Ok a={[x - a, y - b]} b={[x + a, y + b]} renk={SOLUK} kalin={1.5} /></g>)}
      <Yuk x={X(0)} y={Y0} q={d.q1} /><Yuk x={X(4)} y={Y0} q={d.q2} />
      {Math.abs(E) > 0.05 ? <Ok a={[X(d.x), Y0]} b={[X(d.x) + uz, Y0]} renk={YAZI} kalin={5} /> : <Yazi x={X(d.x)} y={Y0 - 28}>E = 0</Yazi>}
      <Tutamac x={X(d.x)} y={Y0} r={7} tasi={(px) => ayarla("x", (px - sol) / u)} />
      <Cizgi a={[X(0), boy - 30]} b={[X(4), boy - 30]} />{[0, 1, 2, 3, 4].map((t) => <g key={t}><Cizgi a={[X(t), boy - 35]} b={[X(t), boy - 25]} /><Yazi x={X(t)} y={boy - 13} boy={12} renk={SOLUK}>{`${t} m`}</Yazi></g>)}
    </>
  );
}

/** Zikzak direnç: (x1,y)–(x2,y) ya da düşey */
const zikzak = (a: N, b: N) => { const u = [(b[0] - a[0]) / 8, (b[1] - a[1]) / 8], n = [-u[1], u[0]], k = 9 / Math.hypot(...(n as N)); return `M${a}` + [1, 2, 3, 4, 5, 6, 7].map((i) => { const s = i % 2 ? k : -k; return `L${a[0] + u[0] * i + n[0] * s} ${a[1] + u[1] * i + n[1] * s}`; }).join("") + `L${b}`; };
function Devre({ d, en, boy }: CizimProps) {
  const { I } = direnc(d), g = Math.min(en - 100, 430), h = Math.min(boy - 110, 220), x0 = (en - g) / 2, x1 = x0 + g, y0 = (boy - h) / 2, y1 = y0 + h, tel = { fill: "none", stroke: YAZI, strokeWidth: 2.5 };
  const I1 = d.y ? d.V / d.R1 : I, I2 = d.y ? d.V / d.R2 : I, kal = (i: number) => 2 + Math.min(7, i * 1.3), akim = (a: N, b: N, i: number, ad: string, dx: number, dy: number) => <g key={ad}><Ok a={a} b={b} renk={SEFTALI} kalin={kal(i)} /><Yazi x={a[0] + dx} y={a[1] + dy}>{`${ad} = ${say(i, 2)} A`}</Yazi></g>;
  const R = (a: N, b: N, ad: string, v: number, dx: number, dy: number) => <><path d={zikzak(a, b)} fill="none" stroke={MAVI} strokeWidth={3} strokeLinejoin="round" /><Yazi x={(a[0] + b[0]) / 2 + dx} y={(a[1] + b[1]) / 2 + dy}>{`${ad} = ${v} Ω`}</Yazi></>;
  const om = (y0 + y1) / 2, xm = x0 + g * 0.6;
  return (
    <>
      <path d={`M${x0} ${om - 7}V${y0}`} {...tel} /><path d={`M${x0} ${om + 7}V${y1}`} {...tel} />
      <Cizgi a={[x0 - 20, om - 7]} b={[x0 + 20, om - 7]} renk={YAZI} kalin={3} /><Cizgi a={[x0 - 10, om + 7]} b={[x0 + 10, om + 7]} renk={YAZI} kalin={6} /><Yazi x={x0 + 32} y={om} hiza="start">{`${d.V} V`}</Yazi>
      {d.y === 0 ? (
        <>
          <path d={`M${x0} ${y0}H${x0 + g * 0.35}M${x0 + g * 0.65} ${y0}H${x1}V${om - 45}M${x1} ${om + 45}V${y1}H${x0}`} {...tel} />
          {R([x0 + g * 0.35, y0], [x0 + g * 0.65, y0], "R₁", d.R1, 0, 26)}{R([x1, om - 45], [x1, om + 45], "R₂", d.R2, -52, 0)}
          {akim([x0 + g * 0.1, y0 - 16], [x0 + g * 0.1 + 46, y0 - 16], I, "I", 24, -18)}
        </>
      ) : (
        <>
          <path d={`M${x0} ${y0}H${x1}V${om - 45}M${xm} ${y0}V${om - 45}M${xm} ${om + 45}V${y1}M${x1} ${om + 45}V${y1}H${x0}`} {...tel} />
          {R([xm, om - 45], [xm, om + 45], "R₁", d.R1, -52, 0)}{R([x1, om - 45], [x1, om + 45], "R₂", d.R2, -52, 0)}
          {akim([x0 + g * 0.1, y0 - 16], [x0 + g * 0.1 + 46, y0 - 16], I, "I", 24, -18)}
          {akim([xm, om + 50], [xm, om + 84], I1, "I₁", -46, 26)}{akim([x1, om + 50], [x1, om + 84], I2, "I₂", -46, 26)}
          <Nokta x={xm} y={y0} renk={YAZI} r={5} /><Nokta x={xm} y={y1} renk={YAZI} r={5} />
        </>
      )}
    </>
  );
}

function Rc({ d, en, boy, ayarla }: CizimProps) {
  const tau = (d.R * d.C) / 1000, f = (t: number) => 100 * (1 - Math.exp(-t / tau));
  return (
    <Grafik en={en} boy={boy} x={[0, 10]} y={[0, 108]} xAd="t (s)" yAd="doluluk (%)">
      {({ X, Y, yol, ters }) => (
        <>
          <Cizgi a={[X(0), Y(100)]} b={[X(10), Y(100)]} kesikli />
          <Egri d={yol(f)} />
          {tau < 10 && <><Cizgi a={[X(tau), Y(0)]} b={[X(tau), Y(f(tau))]} renk={MAVI} kesikli /><Yazi x={X(tau) + 6} y={Y(8)} hiza="start" renk={MAVI}>τ</Yazi></>}
          <Cizgi a={[X(d.t), Y(0)]} b={[X(d.t), Y(f(d.t))]} kesikli /><Cizgi a={[X(0), Y(f(d.t))]} b={[X(d.t), Y(f(d.t))]} kesikli />
          <Tutamac x={X(d.t)} y={Y(f(d.t))} tasi={(px) => ayarla("t", ters(px, 0)[0])} />
        </>
      )}
    </Grafik>
  );
}

function Rlc({ d, en, boy, ayarla }: CizimProps) {
  const f = (h: number) => rlc({ ...d, f: h }).I;
  return (
    <Grafik en={en} boy={boy} x={[20, 200]} y={[0, (10 / d.R) * 1.15]} xAd="f (Hz)" yAd="I (A)" sol={46}>
      {({ X, Y, yol, ters }) => (
        <>
          <path d={`${yol(f)}L${X(200)} ${Y(0)}L${X(20)} ${Y(0)}Z`} fill={MAVI_SOLUK} /><Egri d={yol(f)} />
          <Cizgi a={[X(d.f), Y(0)]} b={[X(d.f), Y(f(d.f))]} renk={SEFTALI} kalin={2.5} />
          <Tutamac x={X(d.f)} y={Y(f(d.f))} tasi={(px) => ayarla("f", ters(px, 0)[0])} />
        </>
      )}
    </Grafik>
  );
}

const CIZIMLER: Record<string, ComponentType<CizimProps>> = {
  "fiz/konum": Konum, "fiz/atis": Atis, "fiz/enerji": Enerji, "fiz/carpisma": Carpisma, "fiz/yay": YayKutle, "fiz/coulomb": Coulomb, "fiz/alan": Alan, "fiz/devre": Devre, "fiz/rc": Rc, "fiz/rlc": Rlc,
};

export default function Fizik(p: AracOzellikleri) {
  return <DeneyMasasi {...p} deney={FIZIK[p.anahtar]} Cizim={CIZIMLER[p.anahtar]} />;
}
