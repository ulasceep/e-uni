"use client";

import type { ComponentType } from "react";
import {
  AILE, ALAN_F, BUYUME, dogruKesisim, DIZI, EPS_F, epsilonSigar, euler, HEDEFLER, kisitNoktasi, KISIT, kutuHacmi, MATEMATIK, NEWTON, newton, NOKTALAR, ODT, ozAci, RIEMANN, seriKismi, taylor, TAYLOR,
  TEMEL_F, titresim, TUREV_F, YON,
} from "@/lib/arac/deneyler/matematik";
import DeneyMasasi from "../DeneyMasasi";
import type { AracOzellikleri } from "../AracPenceresi";
import { ACIK, Cizgi, Egri, Grafik, KENAR, MAVI, MAVI_SOLUK, Nokta, Ok, say, SEFTALI, SEFTALI_SOLUK, SOLUK, Tutamac, YAZI, Yazi, type CizimProps, type Olcek } from "./ortak";

const der = Math.PI / 180;

function Donusum({ d, en, boy, hedef, ayarla }: CizimProps) {
  const f = (p: typeof d) => (x: number) => p.a * TEMEL_F[p.f](x - p.h) + p.k;
  return (
    <Grafik en={en} boy={boy} x={[-6, 6]} y={[-6, 6]} esit xAd="x" yAd="y">
      {({ X, Y, yol, ters }) => (
        <>
          <Egri d={yol(TEMEL_F[d.f])} renk={KENAR} kalin={2} />
          {hedef && <Egri d={yol(f(hedef))} renk={SEFTALI} kesikli />}
          <Egri d={yol(f(d))} />
          <Tutamac x={X(d.h)} y={Y(d.k)} tasi={(px, py) => { const [x, y] = ters(px, py); ayarla("h", x); ayarla("k", y); }} />
        </>
      )}
    </Grafik>
  );
}

function Epsilon({ d, en, boy }: CizimProps) {
  const [f, L] = EPS_F[d.f], ok = epsilonSigar(d);
  return (
    <Grafik en={en} boy={boy} x={[0, 4]} y={[L - 3.2, L + 3.2]} xAd="x" yAd="f(x)">
      {({ X, Y, yol, x, y }) => (
        <>
          <rect x={X(x[0])} width={X(x[1]) - X(x[0])} y={Y(L + d.e)} height={Y(L - d.e) - Y(L + d.e)} fill={ACIK} />
          <rect x={X(2 - d.s)} width={X(2 + d.s) - X(2 - d.s)} y={Y(L + d.e)} height={Y(L - d.e) - Y(L + d.e)} fill={ok ? MAVI_SOLUK : SEFTALI_SOLUK} stroke={ok ? MAVI : SEFTALI} strokeWidth={2} />
          {[2 - d.s, 2 + d.s].map((v) => <Cizgi key={v} a={[X(v), Y(y[0])]} b={[X(v), Y(y[1])]} kesikli />)}
          <Egri d={yol(f)} renk={SOLUK} kalin={2} />
          <Egri d={yol(f, 2 - d.s, 2 + d.s)} renk={ok ? MAVI : SEFTALI} kalin={4} />
          <Nokta x={X(2)} y={Y(L)} />
          <Yazi x={X(x[0]) + 10} y={Y(L + d.e) - 11} hiza="start">L + ε</Yazi>
          <Yazi x={X(x[0]) + 10} y={Y(L - d.e) + 12} hiza="start">L − ε</Yazi>
          <Yazi x={X(2 + d.s) + 6} y={Y(y[0]) - 12} hiza="start">2 + δ</Yazi>
          <Yazi x={X(2 - d.s) - 6} y={Y(y[0]) - 12} hiza="end">2 − δ</Yazi>
        </>
      )}
    </Grafik>
  );
}

function Sureklilik({ d, en, boy }: CizimProps) {
  return (
    <Grafik en={en} boy={boy} x={[-2, 4]} y={[-3, 9]} xAd="x" yAd="f(x)">
      {({ X, Y, yol }) => {
        const s = d.a + d.b;
        return (
          <>
            <Cizgi a={[X(1), Y(-3)]} b={[X(1), Y(9)]} kesikli />
            {s !== 2 && <Ok a={[X(1), Y(2)]} b={[X(1), Y(s)]} renk={SEFTALI} kalin={2.5} />}
            <Egri d={yol((x) => x * x + 1, -2, 1)} />
            <Egri d={yol((x) => d.a * x + d.b, 1, 4)} />
            <Nokta x={X(1)} y={Y(2)} renk={MAVI} bos={s !== 2} />
            <Nokta x={X(1)} y={Y(s)} renk={MAVI} />
          </>
        );
      }}
    </Grafik>
  );
}

function Teget({ d, en, boy, ayarla }: CizimProps) {
  const [f, t] = TUREV_F[d.f], m = t(d.x), k = (f(d.x + d.h) - f(d.x)) / d.h;
  const y: [number, number] = d.f === 0 ? [-2, 10] : d.f === 1 ? [-6, 8] : [-2.2, 2.2];
  return (
    <Grafik en={en} boy={boy} x={[-4, 5]} y={y} xAd="x" yAd="f(x)">
      {({ X, Y, yol, ters }) => (
        <>
          <Egri d={yol((x) => f(d.x) + k * (x - d.x))} renk={SOLUK} kalin={2} kesikli />
          <Egri d={yol(f)} />
          <Egri d={yol((x) => f(d.x) + m * (x - d.x), d.x - 2.5, d.x + 2.5)} renk={SEFTALI} />
          <Nokta x={X(d.x + d.h)} y={Y(f(d.x + d.h))} renk={SOLUK} />
          <Yazi x={X(d.x + d.h) + 10} y={Y(f(d.x + d.h)) + 14} hiza="start" renk={SOLUK}>x₀ + h</Yazi>
          <Tutamac x={X(d.x)} y={Y(f(d.x))} tasi={(px) => ayarla("x", ters(px, 0)[0])} />
        </>
      )}
    </Grafik>
  );
}

function Odt({ d, en, boy, ayarla }: CizimProps) {
  const { f, tf, a, b } = ODT[d.f], m = (f(b) - f(a)) / (b - a);
  return (
    <Grafik en={en} boy={boy} x={d.f ? [-0.5, 3.6] : [-0.5, 5.8]} y={d.f ? [-6, 30] : [-6, 30]} xAd="x" yAd="f(x)">
      {({ X, Y, yol, ters }) => (
        <>
          <Egri d={yol(f)} renk={KENAR} kalin={2} />
          <Egri d={yol(f, a, b)} />
          <Cizgi a={[X(a), Y(f(a))]} b={[X(b), Y(f(b))]} renk={YAZI} kalin={2} kesikli />
          <Egri d={yol((x) => f(d.c) + tf(d.c) * (x - d.c), d.c - 1.4, d.c + 1.4)} renk={Math.abs(tf(d.c) - m) < 0.4 ? MAVI : SEFTALI} />
          <Nokta x={X(a)} y={Y(f(a))} renk={MAVI} /><Nokta x={X(b)} y={Y(f(b))} renk={MAVI} />
          <Yazi x={X(a)} y={Y(f(a)) + 18}>a</Yazi><Yazi x={X(b) - 12} y={Y(f(b)) - 8}>b</Yazi>
          <Tutamac x={X(d.c)} y={Y(f(d.c))} tasi={(px) => ayarla("c", ters(px, 0)[0])} />
          <Yazi x={X(d.c)} y={Y(f(d.c)) + 24}>c</Yazi>
        </>
      )}
    </Grafik>
  );
}

function Kutu({ d, en, boy, ayarla }: CizimProps) {
  const yan = en >= 520, L = d.L, x = Math.min(d.x, L / 2), k = Math.min(yan ? en * 0.42 : en * 0.8, yan ? boy : boy * 0.5) - 36;
  const u = k / L, sx = yan ? 22 : (en - k) / 2, sy = yan ? (boy - k) / 2 : 12;
  const kesik = [[0, 0], [L - x, 0], [0, L - x], [L - x, L - x]];
  return (
    <>
      <g transform={`translate(${sx} ${sy})`}>
        <rect width={k} height={k} fill={MAVI_SOLUK} stroke={MAVI} strokeWidth={2} />
        {kesik.map(([a, b], i) => <rect key={i} x={a * u} y={b * u} width={x * u} height={x * u} fill="var(--tahta-zemin)" stroke={SEFTALI} strokeWidth={2} strokeDasharray="5 4" />)}
        <rect x={x * u} y={x * u} width={Math.max(0, L - 2 * x) * u} height={Math.max(0, L - 2 * x) * u} fill="none" stroke={MAVI} strokeWidth={1.5} strokeDasharray="5 4" />
        <Yazi x={k / 2} y={k / 2}>{`${say(Math.max(0, L - 2 * x))} cm`}</Yazi>
        <Yazi x={(x * u) / 2} y={x * u + 12}>x</Yazi>
      </g>
      <g transform={yan ? `translate(${en * 0.45} 0)` : `translate(0 ${boy * 0.5})`}>
        <Grafik en={yan ? en * 0.55 : en} boy={yan ? boy : boy * 0.5} x={[0, L / 2]} y={[0, kutuHacmi(L, L / 6) * 1.15]} xAd="x" yAd="Hacim" sol={48}>
          {({ X, Y, yol, ters }) => <><Egri d={yol((v) => kutuHacmi(L, v))} /><Tutamac x={X(x)} y={Y(kutuHacmi(L, x))} tasi={(px) => ayarla("x", ters(px, 0)[0])} /></>}
        </Grafik>
      </g>
    </>
  );
}

const riemann = (k: number) => function Riemann({ d, en, boy }: CizimProps) {
  const { f, a, b, yontem } = RIEMANN[k], h = (b - a) / d.n, y = yontem[d.y];
  return (
    <Grafik en={en} boy={boy} x={k ? [-0.1, 1.15] : [-0.2, 2.3]} y={k ? [0, 3] : [0, 4.6]} xAd="x" yAd={k ? "eˣ" : "x²"}>
      {({ X, Y, yol }) => (
        <>
          <g fill={MAVI_SOLUK} stroke={MAVI} strokeWidth={d.n > 30 ? 0.75 : 1.5}>
            {Array.from({ length: d.n }, (_, i) => {
              const x = a + i * h;
              if (y === "yamuk") return <path key={i} d={`M${X(x)} ${Y(0)}V${Y(f(x))}L${X(x + h)} ${Y(f(x + h))}V${Y(0)}Z`} />;
              if (y === "simpson") {
                if (i % 2 || i + 1 >= d.n) return null;
                const p = (v: number) => { const t = (v - x) / h; return f(x) * ((t - 1) * (t - 2)) / 2 - f(x + h) * t * (t - 2) + (f(x + 2 * h) * t * (t - 1)) / 2; };
                return <path key={i} d={`M${X(x)} ${Y(0)}${yol(p, x, x + 2 * h).replace("M", "L")}L${X(x + 2 * h)} ${Y(0)}Z`} />;
              }
              const v = f(y === "sol" ? x : y === "sag" ? x + h : x + h / 2);
              return <rect key={i} x={X(x)} width={X(x + h) - X(x)} y={Y(v)} height={Y(0) - Y(v)} />;
            })}
          </g>
          <Egri d={yol(f)} renk={SEFTALI} />
        </>
      )}
    </Grafik>
  );
};

function Aile({ d, en, boy, ayarla }: CizimProps) {
  const { f } = AILE[d.f];
  return (
    <Grafik en={en} boy={boy} x={[-4, 4]} y={[-5, 6]} xAd="x" yAd="F(x)">
      {({ X, Y, yol, ters }) => (
        <>
          {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((c) => <Egri key={c} d={yol((x) => f(x) + c)} renk={KENAR} kalin={1.5} />)}
          <Egri d={yol((x) => f(x) + d.C)} />
          <Nokta x={X(1)} y={Y(f(1) + d.C)} renk={MAVI} />
          <Tutamac x={X(0)} y={Y(f(0) + d.C)} tasi={(_, py) => ayarla("C", ters(0, py)[1] - f(0))} />
        </>
      )}
    </Grafik>
  );
}

function Alan({ d, en, boy, ayarla }: CizimProps) {
  const g = ALAN_F[d.g], [a, b] = [Math.min(d.a, d.b), Math.max(d.a, d.b)];
  return (
    <Grafik en={en} boy={boy} x={[-3.2, 3.2]} y={[-2, 8]} xAd="x" yAd="y">
      {({ X, Y, yol, ters }) => (
        <>
          {b > a && <path d={`${yol(g, a, b)}L${X(b)} ${Y(b * b)}${Array.from({ length: 40 }, (_, i) => { const x = b - ((b - a) * (i + 1)) / 40; return `L${X(x)} ${Y(x * x)}`; }).join("")}Z`} fill={SEFTALI_SOLUK} />}
          <Egri d={yol((x) => x * x)} />
          <Egri d={yol(g)} renk={SEFTALI} />
          {(["a", "b"] as const).map((k) => (
            <g key={k}><Cizgi a={[X(d[k]), Y(-2)]} b={[X(d[k]), Y(8)]} kesikli /><Tutamac x={X(d[k])} y={Y(0)} tasi={(px) => ayarla(k, ters(px, 0)[0])} /></g>
          ))}
        </>
      )}
    </Grafik>
  );
}

function Dizi({ d, en, boy, ayarla }: CizimProps) {
  const { a, L } = DIZI[d.a], son = 45;
  return (
    <Grafik en={en} boy={boy} x={[0, son]} y={d.a === 0 ? [0.4, 2.2] : d.a === 1 ? [-1.2, 0.8] : [-0.1, 1.5]} xAd="n" yAd="aₙ">
      {({ X, Y, x, ters }) => (
        <>
          <rect x={X(x[0])} width={X(x[1]) - X(x[0])} y={Y(L + d.e)} height={Y(L - d.e) - Y(L + d.e)} fill={ACIK} />
          <Cizgi a={[X(0), Y(L)]} b={[X(son), Y(L)]} renk={MAVI} kesikli />
          <Cizgi a={[X(d.N + 0.5), 0]} b={[X(d.N + 0.5), boy]} renk={SEFTALI} kalin={2} />
          {Array.from({ length: son }, (_, i) => i + 1).map((n) => {
            const icinde = Math.abs(a(n) - L) < d.e - 1e-9;
            return <Nokta key={n} x={X(n)} y={Y(a(n))} r={4.5} renk={n <= d.N ? SOLUK : icinde ? MAVI : SEFTALI} />;
          })}
          <Tutamac x={X(d.N + 0.5)} y={boy - 46} tasi={(px) => ayarla("N", ters(px, 0)[0] - 0.5)} />
          <Yazi x={X(d.N + 0.5) + 20} y={boy - 46} hiza="start">N</Yazi>
          <Yazi x={X(son) - 6} y={Y(L + d.e) - 11} hiza="end">L ± ε</Yazi>
        </>
      )}
    </Grafik>
  );
}

function Seri({ d, en, boy }: CizimProps) {
  const S = Array.from({ length: d.n }, (_, i) => seriKismi(d.a, d.r, i + 1)), T = Math.abs(d.r) < 0.999 ? d.a / (1 - d.r) : NaN;
  const ust = Math.min(40, Math.max(d.a * 1.3, ...S.map((v) => v * 1.15), Number.isFinite(T) ? T * 1.15 : 0)), altt = Math.max(-20, Math.min(0, ...S.map((v) => v * 1.15)));
  return (
    <Grafik en={en} boy={boy} x={[0, Math.max(10, d.n + 1)]} y={[altt, ust]} xAd="n" yAd="Sₙ">
      {({ X, Y, x }) => (
        <>
          {S.map((v, i) => <rect key={i} x={X(i + 0.65)} width={X(1.35) - X(0.65)} y={Math.min(Y(0), Y(v))} height={Math.abs(Y(0) - Y(v))} rx={3} fill={MAVI} opacity={0.85} />)}
          {Number.isFinite(T) && <><Cizgi a={[X(0), Y(T)]} b={[X(x[1]), Y(T)]} renk={SEFTALI} kalin={2.5} kesikli /><Yazi x={X(x[1]) - 6} y={Y(T) - 12} hiza="end">toplam</Yazi></>}
        </>
      )}
    </Grafik>
  );
}

function Taylor({ d, en, boy, ayarla }: CizimProps) {
  const { f } = TAYLOR[d.f];
  return (
    <Grafik en={en} boy={boy} x={d.f ? [-7, 7] : [-3, 5]} y={d.f ? [-3, 3] : [-3, 20]} xAd="x" yAd="y">
      {({ X, Y, yol, ters }) => (
        <>
          <Egri d={yol(f)} />
          <Egri d={yol((x) => taylor(d.f, d.n, x))} renk={SEFTALI} />
          <Cizgi a={[X(d.x), Y(f(d.x))]} b={[X(d.x), Y(taylor(d.f, d.n, d.x))]} renk={YAZI} kalin={2.5} />
          <Nokta x={X(d.x)} y={Y(taylor(d.f, d.n, d.x))} />
          <Tutamac x={X(d.x)} y={Y(f(d.x))} r={7} tasi={(px) => ayarla("x", ters(px, 0)[0])} />
        </>
      )}
    </Grafik>
  );
}

function Kutupsal({ d, en, boy }: CizimProps) {
  const R = Math.max(4, d.a + d.b) + 0.4;
  return (
    <Grafik en={en} boy={boy} x={[-R, R]} y={[-R, R]} esit>
      {({ X, Y }) => (
        <>
          {[1, 2, 3, 4, 5, 6, 7, 8].filter((r) => r < R).map((r) => <circle key={r} cx={X(0)} cy={Y(0)} r={X(r) - X(0)} fill="none" stroke={KENAR} />)}
          <path d={"M" + Array.from({ length: 361 }, (_, i) => { const t = i * der, r = d.a + d.b * Math.cos(d.k * t); return `${X(r * Math.cos(t)).toFixed(1)} ${Y(r * Math.sin(t)).toFixed(1)}`; }).join("L") + "Z"} fill={MAVI_SOLUK} fillRule="evenodd" stroke={MAVI} strokeWidth={3} strokeLinejoin="round" />
        </>
      )}
    </Grafik>
  );
}

function Gradyan({ d, en, boy, ayarla }: CizimProps) {
  return (
    <Grafik en={en} boy={boy} x={[-4, 4]} y={[-3, 3]} esit xAd="x" yAd="y">
      {({ X, Y, ters }) => {
        const c = d.x * d.x + 2 * d.y * d.y, o: [number, number] = [X(d.x), Y(d.y)], u = X(1) - X(0), t = d.t * der;
        const elips = (k: number) => ({ cx: X(0), cy: Y(0), rx: Math.sqrt(k) * u, ry: Math.sqrt(k / 2) * u, fill: "none" });
        return (
          <>
            {[1, 3, 6, 10, 15, 21, 28].map((k) => <ellipse key={k} {...elips(k)} stroke={KENAR} strokeWidth={1.5} />)}
            {c > 0 && <ellipse {...elips(c)} stroke={SOLUK} strokeWidth={2} />}
            <Ok a={o} b={[o[0] + 2 * d.x * u * 0.28, o[1] - 4 * d.y * u * 0.28]} />
            <Ok a={o} b={[o[0] + Math.cos(t) * u * 1.2, o[1] - Math.sin(t) * u * 1.2]} renk={SEFTALI} />
            <Yazi x={o[0] + 2 * d.x * u * 0.28 + 6} y={o[1] - 4 * d.y * u * 0.28 - 10} hiza="start">∇f</Yazi>
            <Nokta x={o[0]} y={o[1]} renk={MAVI} />
            <Tutamac x={o[0] + Math.cos(t) * u * 1.2} y={o[1] - Math.sin(t) * u * 1.2} r={7} tasi={(px, py) => { const [x, y] = ters(px, py); ayarla("t", (Math.atan2(y - d.y, x - d.x) / der + 360) % 360); }} />
          </>
        );
      }}
    </Grafik>
  );
}

function Lagrange({ d, en, boy, ayarla }: CizimProps) {
  const p = kisitNoktasi(d), c = p.x * p.y;
  return (
    <Grafik en={en} boy={boy} x={[0, 8.5]} y={[0, 10.5]} xAd="x" yAd="y">
      {({ X, Y, yol, ters }) => (
        <>
          {[2, 5, 8, 9, 12.5, 18, 25].map((k) => <Egri key={k} d={yol((x) => k / x, 0.1)} renk={KENAR} kalin={1.5} />)}
          <Egri d={yol(KISIT[d.g].y, 0, KISIT[d.g].enCok)} />
          {c > 0 && <Egri d={yol((x) => c / x, 0.1)} renk={SEFTALI} />}
          <Tutamac x={X(p.x)} y={Y(p.y)} tasi={(px) => ayarla("x", ters(px, 0)[0])} />
        </>
      )}
    </Grafik>
  );
}

function Yon({ d, en, boy, ayarla }: CizimProps) {
  const f = YON[d.f];
  // Çözüm eğrisi: küçük adımlı RK4
  const cozum = (x0: number, x1: number) => { const l = [[0, d.y]]; let y = d.y; const h = (x1 - x0) / 240; for (let i = 0, x = x0; i < 240; i++, x += h) { const a = f(x, y), b = f(x + h / 2, y + (h * a) / 2), c = f(x + h / 2, y + (h * b) / 2), e = f(x + h, y + h * c); y += (h * (a + 2 * b + 2 * c + e)) / 6; l.push([x + h, y]); if (Math.abs(y) > 20) break; } return l; };
  return (
    <Grafik en={en} boy={boy} x={[-2, 5]} y={[-2, 3]} xAd="x" yAd="y">
      {({ X, Y, x, y, ters }) => (
        <>
          <g stroke={SOLUK} strokeWidth={1.75} strokeLinecap="round">
            {Array.from({ length: 22 }, (_, i) => Array.from({ length: 14 }, (_, j) => {
              const a = x[0] + ((i + 0.5) * (x[1] - x[0])) / 22, b = y[0] + ((j + 0.5) * (y[1] - y[0])) / 14, m = f(a, b);
              const dx = X(1) - X(0), dy = -(Y(1) - Y(0)) * m, u = 7 / Math.hypot(dx, dy);
              return <line key={`${i} ${j}`} x1={X(a) - dx * u} y1={Y(b) + dy * u} x2={X(a) + dx * u} y2={Y(b) - dy * u} />;
            }))}
          </g>
          {[cozum(0, 5), cozum(0, -2)].map((l, i) => <Egri key={i} d={"M" + l.map(([a, b]) => `${X(a)} ${Y(b)}`).join("L")} />)}
          <Tutamac x={X(0)} y={Y(d.y)} tasi={(_, py) => ayarla("y", ters(0, py)[1])} />
        </>
      )}
    </Grafik>
  );
}

function Soguma({ d, en, boy, ayarla }: CizimProps) {
  const T = (t: number) => 20 + 70 * Math.exp(-d.k * t);
  return (
    <Grafik en={en} boy={boy} x={[0, 62]} y={[0, 100]} xAd="t (dk)" yAd="T (°C)">
      {({ X, Y, yol, ters }) => (
        <>
          <Cizgi a={[X(0), Y(20)]} b={[X(62), Y(20)]} renk={SOLUK} kesikli />
          <Yazi x={X(62) - 6} y={Y(20) + 14} hiza="end" renk={SOLUK}>oda</Yazi>
          <Egri d={yol(T, 0, 62)} />
          <Cizgi a={[X(d.t), Y(0)]} b={[X(d.t), Y(T(d.t))]} kesikli /><Cizgi a={[X(0), Y(T(d.t))]} b={[X(d.t), Y(T(d.t))]} kesikli />
          <Tutamac x={X(d.t)} y={Y(T(d.t))} tasi={(px) => ayarla("t", ters(px, 0)[0])} />
        </>
      )}
    </Grafik>
  );
}

function Titresim({ d, en, boy }: CizimProps) {
  return (
    <Grafik en={en} boy={boy} x={[0, 8]} y={[-1.15, 1.15]} xAd="t" yAd="x(t)">
      {({ yol }) => (
        <>
          {d.c > 0 && d.c * d.c < 4 * d.k && [1, -1].map((s) => <Egri key={s} d={yol((t) => (s * Math.exp((-d.c * t) / 2)) / Math.sqrt(1 - (d.c * d.c) / (4 * d.k)))} renk={SEFTALI} kalin={1.75} kesikli />)}
          <Egri d={yol((t) => titresim(d.c, d.k, t))} />
        </>
      )}
    </Grafik>
  );
}

function Newton({ d, en, boy, ayarla }: CizimProps) {
  const [f, t] = NEWTON[d.f], x = newton(d.f, d.x, d.n).filter(Number.isFinite), son = x.length - 1;
  return (
    <Grafik en={en} boy={boy} x={[-3.5, 3.5]} y={d.f ? [-8, 12] : [-4, 8]} xAd="x" yAd="f(x)">
      {({ X, Y, yol, ters }) => (
        <>
          <Egri d={yol(f)} />
          {x.map((a, i) => (
            <g key={i}>
              <Cizgi a={[X(a), Y(0)]} b={[X(a), Y(f(a))]} kesikli />
              {i < d.n && (t(a) === 0 ? <Egri d={yol(() => f(a))} renk={SEFTALI} kalin={2} /> : x[i + 1] !== undefined && <Cizgi a={[X(a), Y(f(a))]} b={[X(x[i + 1]), Y(0)]} renk={SEFTALI} kalin={2.5} />)}
              {i > 0 && <Nokta x={X(a)} y={Y(0)} r={i === son ? 6 : 4} renk={i === son ? SEFTALI : SOLUK} />}
            </g>
          ))}
          <Tutamac x={X(d.x)} y={Y(0)} r={8} tasi={(px) => ayarla("x", ters(px, 0)[0])} />
          <Yazi x={X(d.x)} y={Y(0) + 24}>x₀</Yazi>
        </>
      )}
    </Grafik>
  );
}

function Regresyon({ d, en, boy, ayarla }: CizimProps) {
  const f = (x: number) => d.a + d.b * x;
  return (
    <Grafik en={en} boy={boy} x={[0, 6]} y={[-1, 7]} xAd="x" yAd="y">
      {({ X, Y, yol, ters }) => (
        <>
          {NOKTALAR.map(([x, y]) => { const k = Math.abs(Y(y) - Y(f(x))); return <rect key={x} x={y > f(x) ? X(x) - k : X(x)} y={Math.min(Y(y), Y(f(x)))} width={k} height={k} fill={SEFTALI_SOLUK} stroke={SEFTALI} strokeWidth={1.5} />; })}
          <Egri d={yol(f)} />
          {NOKTALAR.map(([x, y]) => <Nokta key={x} x={X(x)} y={Y(y)} renk={YAZI} r={5.5} />)}
          <Tutamac x={X(0)} y={Y(d.a)} tasi={(_, py) => ayarla("a", ters(0, py)[1])} />
          <Tutamac x={X(5.6)} y={Y(f(5.6))} tasi={(_, py) => ayarla("b", (ters(0, py)[1] - d.a) / 5.6)} />
        </>
      )}
    </Grafik>
  );
}

function Euler({ d, en, boy }: CizimProps) {
  const p = euler(d.n);
  return (
    <Grafik en={en} boy={boy} x={[0, 2.1]} y={[-1.1, 1.1]} xAd="t" yAd="y">
      {({ X, Y, yol }) => (
        <>
          <Egri d={yol((t) => Math.exp(-2 * t), 0, 2.1)} />
          <Egri d={"M" + p.map(([t, y]) => `${X(t)} ${Y(y)}`).join("L")} renk={SEFTALI} kalin={2.5} />
          {p.map(([t, y]) => <Nokta key={t} x={X(t)} y={Y(y)} r={4.5} />)}
        </>
      )}
    </Grafik>
  );
}

function Dogrular({ d, en, boy }: CizimProps) {
  return (
    <Grafik en={en} boy={boy} x={[-5, 7]} y={[-4, 6]} esit xAd="x" yAd="y">
      {({ X, Y, yol }) => {
        const [x, y] = dogruKesisim(d);
        return (
          <>
            <Egri d={yol((x) => (4 - x) / 2)} />
            <Egri d={yol((x) => (d.c - d.a * x) / 4)} renk={SEFTALI} kesikli={d.a === 2 && d.c === 8} />
            {d.a !== 2 && <Nokta x={X(x)} y={Y(y)} renk={YAZI} r={7} />}
          </>
        );
      }}
    </Grafik>
  );
}

/** Matrisin düzleme etkisi: kareli ağ, taban vektörleri ve verilen şekil */
function Dogrusal({ d, o: { X, Y, ters }, sekil, ayarla }: { d: CizimProps["d"]; o: Olcek; sekil: [number, number][]; ayarla: CizimProps["ayarla"] }) {
  const T = (x: number, y: number): [number, number] => [X(d.a * x + d.b * y), Y(d.c * x + d.d * y)];
  const yolu = (f: (x: number, y: number) => [number, number]) => "M" + sekil.map(([x, y]) => f(x, y).join(" ")).join("L") + "Z";
  const e1 = T(1, 0), e2 = T(0, 1), O = T(0, 0), det = d.a * d.d - d.b * d.c;
  return (
    <>
      <g opacity={0.5}>{[-3, -2, -1, 0, 1, 2, 3].map((k) => <g key={k}><Cizgi a={T(k, -3)} b={T(k, 3)} renk={KENAR} /><Cizgi a={T(-3, k)} b={T(3, k)} renk={KENAR} /></g>)}</g>
      <path d={yolu((x, y) => [X(x), Y(y)])} fill="none" stroke={SOLUK} strokeWidth={2} strokeDasharray="5 5" />
      <path d={yolu(T)} fill={det < 0 ? SEFTALI_SOLUK : MAVI_SOLUK} stroke={det < 0 ? SEFTALI : MAVI} strokeWidth={2.5} strokeLinejoin="round" />
      <Ok a={O} b={e1} /><Ok a={O} b={e2} renk={SEFTALI} />
      <Yazi x={e1[0] + 14} y={e1[1] + 14}>e₁</Yazi><Yazi x={e2[0] - 14} y={e2[1] - 14}>e₂</Yazi>
      <Tutamac x={e1[0]} y={e1[1]} r={6} tasi={(px, py) => { const [x, y] = ters(px, py); ayarla("a", x); ayarla("c", y); }} />
      <Tutamac x={e2[0]} y={e2[1]} r={6} tasi={(px, py) => { const [x, y] = ters(px, py); ayarla("b", x); ayarla("d", y); }} />
    </>
  );
}
const KARE: [number, number][] = [[0, 0], [1, 0], [1, 1], [0, 1]];
const HARF_F: [number, number][] = [[0, 0], [0.3, 0], [0.3, 0.8], [0.9, 0.8], [0.9, 1.1], [0.3, 1.1], [0.3, 1.6], [1.1, 1.6], [1.1, 1.9], [0, 1.9]];
const matris = (sekil: [number, number][]) => function Matris({ d, en, boy, ayarla }: CizimProps) {
  return <Grafik en={en} boy={boy} x={[-4, 4]} y={[-3, 3]} esit>{(o) => <Dogrusal d={d} o={o} sekil={sekil} ayarla={ayarla} />}</Grafik>;
};

function Germe({ d, en, boy }: CizimProps) {
  const h = HEDEFLER[d.w];
  return (
    <Grafik en={en} boy={boy} x={[-6, 8]} y={[-4, 6]} esit>
      {({ X, Y }) => {
        const P = (a: number, b: number): [number, number] => [X(2 * a - b), Y(a + b)], O = P(0, 0);
        return (
          <>
            <g opacity={0.6}>{[-6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6].map((k) => <g key={k}><Cizgi a={P(k, -8)} b={P(k, 8)} renk={KENAR} /><Cizgi a={P(-8, k)} b={P(8, k)} renk={KENAR} /></g>)}</g>
            <circle cx={X(h[0])} cy={Y(h[1])} r={13} fill="none" stroke={SEFTALI} strokeWidth={2.5} strokeDasharray="4 4" />
            <Ok a={O} b={P(d.a, 0)} /><Ok a={P(d.a, 0)} b={P(d.a, d.b)} renk={SEFTALI} />
            <Ok a={O} b={P(1, 0)} kalin={5} /><Ok a={O} b={P(0, 1)} renk={SEFTALI} kalin={5} />
            <Yazi x={P(1, 0)[0] + 4} y={P(1, 0)[1] + 18}>u</Yazi><Yazi x={P(0, 1)[0] - 12} y={P(0, 1)[1] - 10}>v</Yazi>
            <Ok a={O} b={P(d.a, d.b)} renk={YAZI} kalin={2} kesikli />
            <Nokta x={P(d.a, d.b)[0]} y={P(d.a, d.b)[1]} renk={YAZI} />
          </>
        );
      }}
    </Grafik>
  );
}

function Ozvektor({ d, en, boy, ayarla }: CizimProps) {
  const o = ozAci(d), ayni = o.aci < 0.6;
  return (
    <Grafik en={en} boy={boy} x={[-3.6, 3.6]} y={[-1.2, 4.2]} esit>
      {({ X, Y, ters }) => {
        const O: [number, number] = [X(0), Y(0)], u = X(1) - X(0);
        return (
          <>
            <circle cx={O[0]} cy={O[1]} r={u} fill="none" stroke={KENAR} strokeWidth={1.5} />
            {ayni && <Cizgi a={[X(o.x * -9), Y(o.y * -9)]} b={[X(o.x * 9), Y(o.y * 9)]} renk={SEFTALI} kesikli />}
            <Ok a={O} b={[X(o.u), Y(o.v)]} kalin={4} />
            <Ok a={O} b={[X(o.x), Y(o.y)]} renk={SEFTALI} kalin={4} />
            <Yazi x={X(o.u) + 14} y={Y(o.v) - 12}>Ax</Yazi><Yazi x={X(o.x * 1.32)} y={Y(o.y * 1.32)}>x</Yazi>
            <Tutamac x={X(o.x)} y={Y(o.y)} r={7} tasi={(px, py) => { const [x, y] = ters(px, py); ayarla("t", ((Math.atan2(y, x) / der) + 360) % 180); }} />
          </>
        );
      }}
    </Grafik>
  );
}

function Bit({ d, en, boy, ayarla }: CizimProps) {
  const u = Math.min((en - 24) / 8, 84), sol = (en - 8 * u) / 2, h = Math.min(92, boy * 0.36), y = boy / 2 - h / 2;
  return (
    <>
      {[7, 6, 5, 4, 3, 2, 1, 0].map((i, k) => {
        const x = sol + k * u, ad = `b${i}`, v = d[ad], cevir = () => ayarla(ad, 1 - v);
        return (
          <g key={i}>
            <Yazi x={x + u / 2} y={y - 18} renk={SOLUK}>{i === 7 ? "128" : 2 ** i}</Yazi>
            <g role="switch" aria-checked={v === 1} aria-label={`${2 ** i} basamağı`} tabIndex={0} className="arac-uc cursor-pointer" onClick={cevir} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); cevir(); } }}>
              <rect x={x + 3} y={y} width={u - 6} height={h} rx={12} fill={v ? "rgb(var(--dugme))" : ACIK} stroke={KENAR} strokeWidth={2} />
              <text x={x + u / 2} y={y + h / 2} dy=".35em" textAnchor="middle" fontSize={Math.min(34, u * 0.6)} fontWeight={700} fill={v ? "#fff" : "currentColor"}>{v}</text>
            </g>
          </g>
        );
      })}
      <Yazi x={sol + u / 2} y={y + h + 18} renk={SOLUK}>işaret</Yazi>
    </>
  );
}

function Buyume({ d, en, boy }: CizimProps) {
  const f = [Math.log2, BUYUME[1], BUYUME[2], BUYUME[3], BUYUME[4]], adlar = ["log n", "n", "n log n", "n²", "2ⁿ"];
  const tavan = Math.max(8, Math.min(1e12, f[d.k](d.n)) * 1.3), x1 = Math.max(4, d.k === 4 ? Math.min(d.n, 40) * 1.2 : d.n * 1.2);
  /** Eğri çerçeveyi üstten keserse adı kestiği yerin sağında, yoksa sağ uçta; seçili eğri önce, üst üste binenler adsız kalır */
  const etiketler = (X: (x: number) => number, Y: (y: number) => number) => {
    const l: { i: number; ad: string; x: number; y: number }[] = [];
    for (const i of [d.k, 0, 1, 2, 3, 4]) {
      const g = f[i], ust = g(x1) > tavan;
      let a = 1, b = x1;
      for (let k = 0; ust && k < 40; k++) { const m = (a + b) / 2; if (g(m) > tavan) b = m; else a = m; }
      const e = { i, ad: adlar[i], x: ust ? Math.min(en - 40, X(a) + 28) : en - 58, y: ust ? 44 : Math.max(30, Y(g(x1)) - 14) };
      if (!l.some((q) => Math.abs(q.x - e.x) < 34 && Math.abs(q.y - e.y) < 16) && (!ust || i === d.k || X(a) > 50)) l.push(e);
    }
    return l;
  };
  return (
    <Grafik en={en} boy={boy} x={[0, x1]} y={[0, tavan]} xAd="n" ySayisiz sol={20}>
      {({ X, Y, yol }) => (
        <>
          {f.map((g, i) => i !== d.k && <Egri key={i} d={yol(g, 1)} renk={SOLUK} kalin={1.75} />)}
          <Egri d={yol(f[d.k], 1)} renk={MAVI} kalin={4} />
          {etiketler(X, Y).map((e) => <Yazi key={e.ad} x={e.x} y={e.y} renk={e.i === d.k ? MAVI : SOLUK}>{e.ad}</Yazi>)}
          <Yazi x={46} y={22} boy={12} kalin={700}>adım</Yazi>
          <Nokta x={X(Math.min(d.n, x1))} y={Y(Math.min(tavan, f[d.k](d.n)))} />
        </>
      )}
    </Grafik>
  );
}

const CIZIMLER: Record<string, ComponentType<CizimProps>> = {
  "dij/bit": Bit, "mat/donusum": Donusum, "mat/epsilon": Epsilon, "mat/sureklilik": Sureklilik, "mat/teget": Teget, "mat/odt": Odt, "mat/kutu": Kutu, "mat/riemann": riemann(0), "say/yamuk": riemann(1), "mat/aile": Aile, "mat/alan": Alan,
  "mat2/dizi": Dizi, "mat2/seri": Seri, "mat2/taylor": Taylor, "mat2/kutupsal": Kutupsal, "mat2/gradyan": Gradyan, "mat2/lagrange": Lagrange,
  "dif/yon": Yon, "dif/soguma": Soguma, "dif/titresim": Titresim, "say/newton": Newton, "say/regresyon": Regresyon, "say/euler": Euler,
  "lin/dogrular": Dogrular, "lin/determinant": matris(KARE), "lin/donusum": matris(HARF_F), "lin/germe": Germe, "lin/ozvektor": Ozvektor, "vy/buyume": Buyume,
};

export default function Matematik(p: AracOzellikleri) {
  return <DeneyMasasi {...p} deney={MATEMATIK[p.anahtar]} Cizim={CIZIMLER[p.anahtar]} />;
}
