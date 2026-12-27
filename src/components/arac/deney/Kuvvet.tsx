"use client";

import type { ComponentType } from "react";
import { bileske, burulmaAcisi, cekme, enBuyukMoment, kayar, kiris, KOLON, KUVVET, L, mohr, uckuvvet } from "@/lib/arac/deneyler/kuvvet";
import DeneyMasasi from "../DeneyMasasi";
import type { AracOzellikleri } from "../AracPenceresi";
import { ACIK, Cizgi, Egri, Grafik, KENAR, MAVI, MAVI_SOLUK, Nokta, Ok, say, SEFTALI, SEFTALI_SOLUK, SOLUK, Tutamac, YAZI, Yazi, Zemin, ZEMIN, type CizimProps } from "./ortak";

type N = [number, number];
const der = Math.PI / 180;
const aciOku = (px: number, py: number, o: N) => (Math.atan2(o[1] - py, px - o[0]) / der + 360) % 360;
/** Açı yayı: a'dan b'ye (derece, saatin tersi) */
const aciYayi = (o: N, r: number, a: number, b: number) => `M${o[0] + r * Math.cos(a * der)} ${o[1] - r * Math.sin(a * der)}A${r} ${r} 0 ${b - a > 180 ? 1 : 0} 0 ${o[0] + r * Math.cos(b * der)} ${o[1] - r * Math.sin(b * der)}`;

function Bileske({ d, en, boy, ayarla, gorevde }: CizimProps) {
  // Görevde kuvvetler kilitli: ölçek onlara göre büyür
  const S = gorevde ? d.F1 + d.F2 : 20, u = Math.min((en - 60) / S, (boy - 60) / (S * 0.58)), b = bileske(d), sol = Math.min(0, d.F2 * Math.cos(d.t * der), b.x), sag = Math.max(d.F1, b.x, 1);
  const o: N = [en / 2 - ((sol + sag) / 2) * u, boy / 2 + (Math.max(b.y, 1) / 2) * u];
  const p1: N = [o[0] + d.F1 * u, o[1]], p2: N = [o[0] + d.F2 * Math.cos(d.t * der) * u, o[1] - d.F2 * Math.sin(d.t * der) * u], r: N = [o[0] + b.x * u, o[1] - b.y * u];
  return (
    <>
      <path d={`M${o}L${p1}L${r}L${p2}Z`} fill={ACIK} />
      <Cizgi a={p1} b={r} kesikli /><Cizgi a={p2} b={r} kesikli />
      {d.t >= 45 && <><path d={aciYayi(o, 30, 0, d.t)} fill="none" stroke={SOLUK} strokeWidth={1.5} /><Yazi x={o[0] + 48 * Math.cos((d.t / 4) * der)} y={o[1] - 48 * Math.sin((d.t / 4) * der)} renk={SOLUK}>{`${say(d.t)}°`}</Yazi></>}
      <Ok a={o} b={p1} kalin={4} /><Ok a={o} b={p2} kalin={4} /><Ok a={o} b={r} renk={SEFTALI} kalin={5} />
      <Yazi x={p1[0]} y={p1[1] + 18}>F₁</Yazi><Yazi x={p2[0] - 16} y={p2[1] - 12}>F₂</Yazi><Yazi x={r[0] + 14} y={r[1] - 12}>R</Yazi>
      {d.F2 > 0 && <Tutamac x={p2[0]} y={p2[1]} r={6} tasi={(px, py) => { const a = aciOku(px, py, o); ayarla("t", a > 270 ? 0 : a); ayarla("F2", Math.hypot(px - o[0], py - o[1]) / u); }} />}
    </>
  );
}

function Denge({ d, en, boy, ayarla }: CizimProps) {
  const o: N = [en / 2, boy / 2], { k, x, y } = uckuvvet(d), u = (Math.min(en, boy) / 2 - 26) / 100, uc = (v: number[]): N => [o[0] + v[0] * u, o[1] - v[1] * u];
  const net = Math.hypot(x, y), kay = Math.min(1, 40 / Math.max(net, 1));
  const h: N = [o[0] + x * u * kay * 0.6, o[1] - y * u * kay * 0.6]; // halka net kuvvet yönünde kayar
  return (
    <>
      <circle cx={o[0]} cy={o[1]} r={100 * u} fill="none" stroke={KENAR} /><circle cx={o[0]} cy={o[1]} r={50 * u} fill="none" stroke={KENAR} />
      {k.map((v, i) => { const p = uc(v), n = Math.hypot(...(v as N)); return n > 0 && <g key={i}><Ok a={o} b={p} renk={i === 2 ? SEFTALI : MAVI} kalin={4} /><Yazi x={p[0] + (v[0] / n) * 16} y={p[1] - (v[1] / n) * 16}>{`F${"₁₂₃"[i]}`}</Yazi></g>; })}
      {net > 2 && <Ok a={o} b={uc([x, y])} renk={YAZI} kalin={2.5} kesikli />}
      <circle cx={h[0]} cy={h[1]} r={13} fill="none" stroke={net > 2 ? YAZI : "rgb(var(--nane-koyu))"} strokeWidth={5} />
      <circle cx={o[0]} cy={o[1]} r={3} fill={SOLUK} />
      {d.F3 > 0 && <Tutamac x={uc(k[2])[0]} y={uc(k[2])[1]} r={7} tasi={(px, py) => { ayarla("t3", aciOku(px, py, o)); ayarla("F3", Math.hypot(px - o[0], py - o[1]) / u); }} />}
    </>
  );
}

function Moment({ d, en, boy, ayarla }: CizimProps) {
  const u = Math.min(en - 100, 560), o: N = [36, boy * 0.62], p: N = [o[0] + d.r * u, o[1]], t = d.t * der, F = 40 + d.F * 0.4;
  const yon: N = [Math.cos(t), -Math.sin(t)], uz = d.r * Math.sin(t) * u, dik: N = [o[0] + uz * Math.sin(t), o[1] + uz * Math.cos(t)];
  return (
    <>
      <Cizgi a={[p[0] - yon[0] * 400, p[1] - yon[1] * 400]} b={[p[0] + yon[0] * 400, p[1] + yon[1] * 400]} kesikli renk={KENAR} />
      <rect x={o[0] - 13} y={o[1] - 9} width={d.r * u + 26} height={18} rx={9} fill={MAVI_SOLUK} stroke={MAVI} strokeWidth={2} />
      <path d={Array.from({ length: 7 }, (_, i) => `${i ? "L" : "M"}${o[0] + 20 * Math.cos(i * 60 * der)} ${o[1] + 20 * Math.sin(i * 60 * der)}`).join("")} fill={ZEMIN} stroke={MAVI} strokeWidth={3} />
      {uz > 4 && <><Cizgi a={o} b={dik} renk={SEFTALI} kalin={3} kesikli /><Yazi x={(o[0] + dik[0]) / 2 + 12} y={(o[1] + dik[1]) / 2} hiza="start">dik uzaklık</Yazi></>}
      <Ok a={p} b={[p[0] + yon[0] * F, p[1] + yon[1] * F]} renk={SEFTALI} kalin={5} />
      <Yazi x={p[0] + yon[0] * (F + 16)} y={p[1] + yon[1] * (F + 16)}>F</Yazi>
      <Tutamac x={p[0] + yon[0] * F} y={p[1] + yon[1] * F} r={6} tasi={(px, py) => { const a = aciOku(px, py, p); ayarla("t", a > 270 ? 0 : Math.min(180, a)); }} />
      <Nokta x={o[0]} y={o[1]} renk={YAZI} r={4} />
    </>
  );
}

/** Basit kiriş: mesnetler, yük ve tepkiler; X m → piksel */
function KirisSekli({ d, X, y, ayarla }: { d: CizimProps["d"]; X: (m: number) => number; y: number; ayarla: CizimProps["ayarla"] }) {
  const { Ra, Rb } = kiris(d), uz = (k: number) => 14 + Math.abs(k) * 2;
  return (
    <>
      {(d.w ?? 0) > 0 && <><rect x={X(0)} width={X(L) - X(0)} y={y - 26 - d.w * 3} height={14 + d.w * 3} fill={SEFTALI_SOLUK} stroke={SEFTALI} />{Array.from({ length: 13 }, (_, i) => <Ok key={i} a={[X(i / 2), y - 26 - d.w * 3]} b={[X(i / 2), y - 9]} renk={SEFTALI} kalin={1.5} />)}</>}
      <rect x={X(0) - 6} width={X(L) - X(0) + 12} y={y - 8} height={16} rx={4} fill={MAVI} />
      <path d={`M${X(0)} ${y + 8}l12 20h-24z`} fill={ZEMIN} stroke={YAZI} strokeWidth={2} /><circle cx={X(L)} cy={y + 18} r={10} fill={ZEMIN} stroke={YAZI} strokeWidth={2} />
      <Zemin x1={X(0) - 18} x2={X(0) + 18} y={y + 29} /><Zemin x1={X(L) - 18} x2={X(L) + 18} y={y + 29} />
      {Ra > 0 && <Ok a={[X(0) - 22, y + 14 + uz(Ra)]} b={[X(0) - 22, y + 10]} />}{Rb > 0 && <Ok a={[X(L) + 22, y + 14 + uz(Rb)]} b={[X(L) + 22, y + 10]} />}
      <Yazi x={X(0) + 26} y={y + 20}>A</Yazi><Yazi x={X(L) - 26} y={y + 20}>B</Yazi>
      {d.P > 0 && <><Ok a={[X(d.a), y - 26 - d.P * 2.4]} b={[X(d.a), y - 9]} renk={SEFTALI} kalin={5} /><Tutamac x={X(d.a)} y={y - 30 - d.P * 2.4} r={7} tasi={(px) => ayarla("a", ((px - X(0)) / (X(L) - X(0))) * L)} /></>}
    </>
  );
}
function Mesnet({ d, en, boy, ayarla }: CizimProps) {
  const X = (m: number) => 48 + (m / L) * (en - 96), y = boy * 0.5;
  return (
    <>
      <KirisSekli d={d} X={X} y={y} ayarla={ayarla} />
      <Cizgi a={[X(0), y + 100]} b={[X(d.a), y + 100]} /><Cizgi a={[X(d.a), y + 100]} b={[X(L), y + 100]} />
      {[0, d.a, L].map((m, i) => <Cizgi key={i} a={[X(m), y + 94]} b={[X(m), y + 106]} />)}
      {d.a > 0.4 && <Yazi x={(X(0) + X(d.a)) / 2} y={y + 116}>{`${say(d.a)} m`}</Yazi>}{d.a < 5.6 && <Yazi x={(X(d.a) + X(L)) / 2} y={y + 116}>{`${say(L - d.a)} m`}</Yazi>}
    </>
  );
}
function Kiris({ d, en, boy, ayarla }: CizimProps) {
  const X = (m: number) => 48 + (m / L) * (en - 96), k = kiris(d), y = boy * 0.27;
  const bant = (f: (x: number) => number, y0: number, h: number, enb: number, ad: string, ters = 1) => {
    const Y = (v: number) => y0 - ters * (v / (enb || 1)) * h, n = 120;
    const nk = Array.from({ length: n + 1 }, (_, i) => { const m = (i * L) / n; return `${X(m).toFixed(1)} ${Y(f(m)).toFixed(1)}`; });
    return <g><path d={`M${X(0)} ${y0}L${nk.join("L")}L${X(L)} ${y0}Z`} fill={ad === "V" ? MAVI_SOLUK : SEFTALI_SOLUK} stroke={ad === "V" ? MAVI : SEFTALI} strokeWidth={2.5} strokeLinejoin="round" /><Cizgi a={[X(0), y0]} b={[X(L), y0]} renk={YAZI} /><Yazi x={X(0) - 26} y={y0} boy={15}>{ad}</Yazi></g>;
  };
  const Vm = Math.max(k.Ra, k.Rb), Mm = enBuyukMoment(d);
  return (
    <>
      <KirisSekli d={d} X={X} y={y} ayarla={ayarla} />
      {bant(k.V, boy * 0.62, boy * 0.1, Vm, "V")}
      {k.Ra > 0 && <Yazi x={X(0) + 6} y={boy * 0.62 - (k.Ra / Vm) * boy * 0.1 - 9} hiza="start" boy={12}>{say(k.Ra)}</Yazi>}
      {k.Rb > 0 && <Yazi x={X(L) - 6} y={boy * 0.62 + (k.Rb / Vm) * boy * 0.1 + 10} hiza="end" boy={12}>{say(-k.Rb)}</Yazi>}
      {bant(k.M, boy * 0.95, boy * 0.14, Mm, "M")}
    </>
  );
}

function Kafes({ d, en, boy }: CizimProps) {
  const t = Math.tan(d.t * der), g = Math.min((en - 90) / 2, (boy - 120) / t, 230), h = g * t, x = en / 2, y = boy / 2 + h / 2 + 14;
  const A: N = [x - g, y], B: N = [x + g, y], C: N = [x, y - h], Fe = d.P / (2 * Math.sin(d.t * der)), Fa = d.P / (2 * t);
  const kal = (f: number) => 3 + Math.min(11, f / 7);
  return (
    <>
      <Cizgi a={A} b={C} renk={SEFTALI} kalin={kal(Fe)} /><Cizgi a={B} b={C} renk={SEFTALI} kalin={kal(Fe)} /><Cizgi a={A} b={B} renk={MAVI} kalin={kal(Fa)} />
      <Zemin x1={A[0] - 20} x2={A[0] + 20} y={y + 28} /><Zemin x1={B[0] - 20} x2={B[0] + 20} y={y + 28} />
      <path d={`M${A[0]} ${A[1] + 6}l11 21h-22z`} fill={ZEMIN} stroke={YAZI} strokeWidth={2} /><circle cx={B[0]} cy={B[1] + 17} r={10} fill={ZEMIN} stroke={YAZI} strokeWidth={2} />
      <Ok a={[C[0], C[1] - 24 - d.P * 0.8]} b={[C[0], C[1] - 8]} renk={YAZI} kalin={4} /><Yazi x={C[0] + 18} y={C[1] - 22}>P</Yazi>
      <Yazi x={(A[0] + C[0]) / 2 - 34} y={(A[1] + C[1]) / 2 - 8}>basınç</Yazi><Yazi x={x} y={y - 18}>çekme</Yazi>
      <path d={aciYayi(A, 34, 0, d.t)} fill="none" stroke={SOLUK} strokeWidth={1.5} />
      {[A, B, C].map((p, i) => <Nokta key={i} x={p[0]} y={p[1]} renk={YAZI} r={7} />)}
    </>
  );
}

function Egik({ d, en, boy }: CizimProps) {
  const t = d.t * der, u = Math.min((en - 60) / Math.max(Math.cos(t), 0.6), (boy - 96) / Math.max(Math.sin(t), 0.35), 560), g = u * Math.cos(t), h = u * Math.sin(t);
  const A: N = [(en - g) / 2, (boy + h) / 2 + 12], w = 58, m = u * 0.55, kay = kayar(d);
  const mg = 74, N0 = mg * Math.cos(t), f = Math.min(mg * Math.sin(t), d.m * mg * Math.cos(t));
  const M: N = [A[0] + m * Math.cos(t) - 22 * Math.sin(t), A[1] - m * Math.sin(t) - 22 * Math.cos(t)];
  return (
    <>
      <path d={`M${A}H${A[0] + g}V${A[1] - h}Z`} fill={ACIK} stroke={SOLUK} strokeWidth={2} strokeLinejoin="round" />
      {d.t > 0 && <><path d={aciYayi(A, 46, 0, d.t)} fill="none" stroke={SOLUK} strokeWidth={1.5} /><Yazi x={A[0] + 40} y={A[1] + 15}>{`${say(d.t)}°`}</Yazi></>}
      <g transform={`translate(${M[0]} ${M[1]}) rotate(${-d.t})`}><rect x={-w / 2} y={-21} width={w} height={42} rx={6} fill={kay ? SEFTALI : MAVI} /></g>
      <Ok a={M} b={[M[0], M[1] + mg]} renk={YAZI} /><Yazi x={M[0] + 18} y={M[1] + mg - 4} hiza="start">mg</Yazi>
      <Ok a={M} b={[M[0] - N0 * Math.sin(t), M[1] - N0 * Math.cos(t)]} renk={SOLUK} /><Yazi x={M[0] - (N0 + 14) * Math.sin(t)} y={M[1] - (N0 + 14) * Math.cos(t)}>N</Yazi>
      {f > 6 && <><Ok a={[M[0] + (w / 2) * Math.cos(t), M[1] - (w / 2) * Math.sin(t)]} b={[M[0] + (w / 2 + f) * Math.cos(t), M[1] - (w / 2 + f) * Math.sin(t)]} renk={SEFTALI} /><Yazi x={M[0] + (w / 2 + f + 16) * Math.cos(t)} y={M[1] - (w / 2 + f + 16) * Math.sin(t)}>f</Yazi></>}
      {kay && <Ok a={[M[0] - 46 * Math.cos(t) - 34 * Math.sin(t), M[1] + 46 * Math.sin(t) - 34 * Math.cos(t)]} b={[M[0] - 96 * Math.cos(t) - 34 * Math.sin(t), M[1] + 96 * Math.sin(t) - 34 * Math.cos(t)]} renk={YAZI} kesikli />}
    </>
  );
}

/** Dikdörtgen kesit; `sigma`: yanına eğilme gerilmesi dağılımı */
const kesit = (sigma: boolean) => function Kesit({ d, en, boy }: CizimProps) {
  const u = Math.min((boy - 70) / 30, (en - (sigma ? 200 : 100)) / 20, 13), x = sigma ? en * 0.34 : en / 2, y = boy / 2 - 6, w = d.b * u, h = d.h * u;
  const s = sigma ? (6 * d.M * 1e6) / (d.b * 10 * (d.h * 10) ** 2) : 0, uz = Math.min(en * 0.24, s * 0.55), sx = en * 0.74;
  return (
    <>
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} fill={MAVI_SOLUK} stroke={MAVI} strokeWidth={3} />
      <Cizgi a={[x - Math.max(w / 2, 40) - 24, y]} b={[sigma ? sx + 30 : x + Math.max(w / 2, 40) + 24, y]} renk={SEFTALI} kalin={2} kesikli />
      <Yazi x={x} y={y + h / 2 + 18}>{`b = ${say(d.b)}`}</Yazi><Yazi x={x - w / 2 - 10} y={y - 16} hiza="end">{`h = ${say(d.h)}`}</Yazi>
      {sigma && (
        <>
          <Cizgi a={[sx, y - h / 2]} b={[sx, y + h / 2]} renk={YAZI} kalin={2} />
          <path d={`M${sx} ${y}L${sx - uz} ${y - h / 2}H${sx}Z`} fill={SEFTALI_SOLUK} stroke={SEFTALI} strokeWidth={2} /><path d={`M${sx} ${y}L${sx + uz} ${y + h / 2}H${sx}Z`} fill={MAVI_SOLUK} stroke={MAVI} strokeWidth={2} />
          <Yazi x={sx + 8} y={y - h / 2 - 12}>basınç</Yazi><Yazi x={sx + 8} y={y + h / 2 + 16}>çekme</Yazi>
        </>
      )}
    </>
  );
};

function Cubuk({ d, en, boy }: CizimProps) {
  const h = d.d * Math.min(2.4, boy / 100), y = boy / 2, s = (d.F * 1000) / ((Math.PI * d.d * d.d) / 4), a = 90, b = en - 90, doy = Math.min(1, s / 250), F = 20 + d.F * 0.22;
  return (
    <>
      <rect x={a} y={y - h / 2} width={b - a} height={h} fill={MAVI} opacity={0.2} /><rect x={a} y={y - h / 2} width={b - a} height={h} fill={SEFTALI} opacity={doy * 0.75} stroke={MAVI} strokeWidth={2} />
      <Ok a={[a, y]} b={[a - F, y]} kalin={5} renk={YAZI} /><Ok a={[b, y]} b={[b + F, y]} kalin={5} renk={YAZI} />
      <Cizgi a={[en / 2, y - h / 2 - 16]} b={[en / 2, y + h / 2 + 16]} renk={YAZI} kesikli />
      {Array.from({ length: Math.max(1, Math.round(h / 16)) }, (_, i, l = Math.max(1, Math.round(h / 16))) => { const yy = y - h / 2 + ((i + 0.5) * h) / l; return <Ok key={i} a={[en / 2, yy]} b={[en / 2 + 16 + doy * 44, yy]} renk={MAVI} kalin={2.5} />; })}
      <Yazi x={en / 2 + 10} y={y - h / 2 - 16} hiza="start">σ</Yazi><Yazi x={a + 26} y={y + h / 2 + 18}>{`Ø ${say(d.d)} mm`}</Yazi>
    </>
  );
}

function Cekme({ d, en, boy, ayarla }: CizimProps) {
  const u = d.e, boyun = Math.max(0, u - 65) / 30, kop = u >= 95, y = 44, w = Math.min(en - 80, 260), uz = w * (0.7 + 0.3 * (u / 95)), x = en / 2 - uz / 2, g = 15, b = g * (1 - 0.65 * boyun), ara = kop ? 5 : 0;
  const yari = (s: number) => `M${x + (s ? uz : 0)} ${y - g}C${en / 2 + (s ? 34 : -34)} ${y - g} ${en / 2 + (s ? 24 : -24)} ${y - b} ${en / 2 + (s ? ara : -ara)} ${y - b}V${y + b}C${en / 2 + (s ? 24 : -24)} ${y + b} ${en / 2 + (s ? 34 : -34)} ${y + g} ${x + (s ? uz : 0)} ${y + g}Z`;
  return (
    <>
      <path d={yari(0)} fill={MAVI} /><path d={yari(1)} fill={MAVI} />
      <rect x={x - 20} y={y - 23} width={24} height={46} rx={4} fill={SOLUK} /><rect x={x + uz - 4} y={y - 23} width={24} height={46} rx={4} fill={SOLUK} />
      <g transform="translate(0 78)">
        <Grafik en={en} boy={boy - 78} x={[0, 100]} y={[0, 450]} xAd="uzama (ölçeksiz)" yAd="σ (MPa)" sol={42}>
          {({ X, Y, yol, ters }) => (
            <>
              <Egri d={yol(cekme, 0, 95)} renk={KENAR} /><Egri d={yol(cekme, 0, Math.max(0.01, d.e))} />
              {!kop && d.e > 15 && <Cizgi a={[X(d.e), Y(cekme(d.e))]} b={[X(d.e - (cekme(d.e) / 250) * 15), Y(0)]} kesikli />}
              {kop && <Yazi x={X(95)} y={Y(320) - 20} boy={18}>✕</Yazi>}
              <Tutamac x={X(d.e)} y={Y(cekme(d.e))} tasi={(px) => ayarla("e", ters(px, 0)[0])} />
            </>
          )}
        </Grafik>
      </g>
    </>
  );
}

function Burulma({ d, en, boy }: CizimProps) {
  const r = d.d * Math.min(1.1, (boy - 60) / 110), y = boy / 2, a = 56 + r * 0.3, b = en - 56 - r * 0.3, e = r * 0.3, aci = Math.min(80, burulmaAcisi(d) * 8);
  const tau = (16 * d.T * 1e6) / (Math.PI * d.d ** 3), renk = Math.min(1, tau / 150);
  return (
    <>
      <path d={`M${a} ${y - r}H${b}A${e} ${r} 0 0 1 ${b} ${y + r}H${a}A${e} ${r} 0 0 1 ${a} ${y - r}Z`} fill={MAVI} opacity={0.22} /><path d={`M${a} ${y - r}H${b}A${e} ${r} 0 0 1 ${b} ${y + r}H${a}A${e} ${r} 0 0 1 ${a} ${y - r}Z`} fill={SEFTALI} opacity={renk * 0.7} />
      <ellipse cx={b} cy={y} rx={e} ry={r} fill={ZEMIN} stroke={MAVI} strokeWidth={2.5} />
      <rect x={a - e - 22} y={y - r - 22} width={18} height={2 * r + 44} fill={ACIK} stroke={SOLUK} />
      {[-50, -20, 10, 40].map((k) => <path key={k} d={"M" + Array.from({ length: 25 }, (_, i) => { const s = i / 24, q = (k + aci * s) * der; return Math.cos(q) < 0 ? null : `${a + (b - a) * s + e * Math.cos(q)} ${y + r * Math.sin(q)}`; }).filter(Boolean).join("L")} fill="none" stroke={MAVI} strokeWidth={2} />)}
      <Cizgi a={[b, y]} b={[b + e * Math.cos(-20 * der), y + r * Math.sin(-20 * der)]} kesikli />
      <Cizgi a={[b, y]} b={[b + e * Math.cos((aci - 20) * der), y + r * Math.sin((aci - 20) * der)]} renk={SEFTALI} kalin={3} />
      <path d={`M${b + e + 12} ${y - r * 0.7}Q${b + e + 34} ${y} ${b + e + 12} ${y + r * 0.7}`} fill="none" stroke={YAZI} strokeWidth={3} /><path d={`M${b + e + 6} ${y + r * 0.7 + 8}l1 -14l11 7z`} fill={YAZI} />
      <Yazi x={b + e + 34} y={y}>T</Yazi><Yazi x={(a + b) / 2} y={y + r + 18}>{`Ø ${say(d.d)} mm`}</Yazi>
    </>
  );
}

function Mohr({ d, en, boy, ayarla }: CizimProps) {
  const m = mohr(d), yan = en >= 560, gw = yan ? en * 0.64 : en, R = Math.max(m.R * 1.25, 20), q = yan ? Math.min(58, en * 0.075) : 0;
  const cx = en * 0.83, cy = boy / 2, olc = (s: number) => Math.min(44, Math.abs(s) * 0.4);
  const yuz = (aci: number, s: number, ad: string) => { const a = aci * der, n: N = [Math.cos(a), -Math.sin(a)], k: N = [cx + n[0] * (q / 2 + 4), cy + n[1] * (q / 2 + 4)], u: N = [k[0] + n[0] * (10 + olc(s)), k[1] + n[1] * (10 + olc(s))]; return Math.abs(s) > 0.5 && <g key={ad + aci}><Ok a={s > 0 ? k : u} b={s > 0 ? u : k} renk={ad === "x" ? SEFTALI : MAVI} /></g>; };
  return (
    <>
      <Grafik en={gw} boy={boy} x={[m.o - R, m.o + R]} y={[-R, R]} esit yTers xAd="σ" yAd="τ (aşağı +)" sol={42}>
        {({ X, Y, ters }) => (
          <>
            <circle cx={X(m.o)} cy={Y(0)} r={X(m.o + m.R) - X(m.o)} fill={MAVI_SOLUK} stroke={MAVI} strokeWidth={3} />
            <Cizgi a={[X(d.x), Y(-d.s)]} b={[X(d.y), Y(d.s)]} kesikli renk={YAZI} />
            <Cizgi a={[X(m.sx), Y(-m.txy)]} b={[X(m.sy), Y(m.txy)]} renk={SEFTALI} kalin={3} />
            <Nokta x={X(m.o)} y={Y(0)} renk={YAZI} r={4} /><Nokta x={X(m.o + m.R)} y={Y(0)} renk={MAVI} r={5} /><Nokta x={X(m.o - m.R)} y={Y(0)} renk={MAVI} r={5} />
            <Yazi x={X(m.o + m.R) - 14} y={Y(0) - 14}>σ₁</Yazi><Yazi x={X(m.o - m.R) + 14} y={Y(0) - 14}>σ₂</Yazi>
            <Tutamac x={X(m.sx)} y={Y(-m.txy)} tasi={(px, py) => { const [s, t] = ters(px, py), a = (Math.atan2(-d.s, d.x - m.o) - Math.atan2(t, s - m.o)) / der; const iki = -a; ayarla("t", (((iki + 540) % 360) - 180) / 2); }} />
          </>
        )}
      </Grafik>
      {yan && (
        <>
          <g transform={`rotate(${-d.t} ${cx} ${cy})`}><rect x={cx - q / 2} y={cy - q / 2} width={q} height={q} fill={ACIK} stroke={YAZI} strokeWidth={2} /></g>
          {yuz(d.t, m.sx, "x")}{yuz(d.t + 180, m.sx, "x")}{yuz(d.t + 90, m.sy, "y")}{yuz(d.t + 270, m.sy, "y")}
          <Yazi x={cx} y={cy}>{`${say(d.t)}°`}</Yazi>
        </>
      )}
    </>
  );
}

function Sehim({ d, en, boy }: CizimProps) {
  const u = (en - 90) / 6, g = (d.L * u) / 2, x = en / 2, y = boy * 0.45, h = d.h * 1.1, s = ((d.P * 1000 * d.L ** 3) / (48 * 10e9 * ((0.1 * (d.h / 100) ** 3) / 12))) * 1000, cok = Math.min(boy * 0.3, s * 4), asti = s > (d.L * 1000) / 400;
  const egri = (k: number, kaydir: number) => Array.from({ length: 41 }, (_, i) => { const t = i / 40, z = t <= 0.5 ? t : 1 - t; return `${x - g + 2 * g * t} ${y + kaydir + k * (3 * z - 4 * z ** 3)}`; });
  return (
    <>
      <Cizgi a={[x - g, y]} b={[x + g, y]} kesikli />
      <path d={`M${egri(cok, -h / 2).join("L")}L${egri(cok, h / 2).reverse().join("L")}Z`} fill={asti ? SEFTALI_SOLUK : MAVI_SOLUK} stroke={asti ? SEFTALI : MAVI} strokeWidth={2.5} />
      {[x - g, x + g].map((k, i) => <g key={i}><path d={`M${k} ${y + h / 2}l11 20h-22z`} fill={ZEMIN} stroke={YAZI} strokeWidth={2} /><Zemin x1={k - 18} x2={k + 18} y={y + h / 2 + 21} /></g>)}
      <Ok a={[x, y - h / 2 + cok - 34 - d.P * 1.8]} b={[x, y - h / 2 + cok - 3]} renk={YAZI} kalin={4} /><Yazi x={x + 18} y={y - h / 2 + cok - 30}>P</Yazi>
      <Cizgi a={[x - 4, y + h / 2 + 34 + cok]} b={[x + 4, y + h / 2 + 34 + cok]} renk="transparent" />
      <Yazi x={x} y={y + h / 2 + cok + 20}>{`δ = ${say(s, 1)} mm`}</Yazi>
      <Yazi x={x} y={boy - 18} renk={SOLUK}>{`L = ${say(d.L)} m (çökme büyütülmüş)`}</Yazi>
    </>
  );
}

function Burkulma({ d, en, boy }: CizimProps) {
  const h = (boy - 90) * (0.35 + (0.65 * d.L) / 6), y1 = boy - 34, y0 = y1 - h, x = en / 2, A = Math.min(46, en * 0.1), k = 3 + d.d * 0.12;
  // Burkulma biçimleri (0 tabanda, 1 tepede)
  const bicim = [(t: number) => Math.sin(Math.PI * t), (t: number) => 1 - Math.cos((Math.PI * t) / 2), (t: number) => { const q = 4.4934; return (Math.sin(q * t) - q * Math.cos(q * t) + q * (1 - t)) / 6.3; }, (t: number) => (1 - Math.cos(2 * Math.PI * t)) / 2][d.u];
  const X = (t: number) => x + A * bicim(t), ust = X(1);
  return (
    <>
      <Cizgi a={[x, y1]} b={[x, y0]} kesikli />
      <path d={"M" + Array.from({ length: 61 }, (_, i) => `${X(i / 60)} ${y1 - (h * i) / 60}`).join("L")} fill="none" stroke={MAVI} strokeWidth={k} />
      {d.u === 0 ? <circle cx={x} cy={y1 + 5} r={7} fill={ZEMIN} stroke={YAZI} strokeWidth={2.5} /> : <rect x={x - 26} y={y1} width={52} height={8} fill={YAZI} />}
      <Zemin x1={x - 28} x2={x + 28} y={y1 + 13} />
      {d.u === 3 && <rect x={ust - 26} y={y0 - 8} width={52} height={8} fill={YAZI} />}
      {(d.u === 0 || d.u === 2) && <><circle cx={ust} cy={y0} r={7} fill={ZEMIN} stroke={YAZI} strokeWidth={2.5} /></>}
      <Ok a={[ust, y0 - 48]} b={[ust, y0 - 10]} renk={SEFTALI} kalin={5} /><Yazi x={ust + 18} y={y0 - 36}>P</Yazi>
      <Cizgi a={[x - A - 46, y1]} b={[x - A - 46, y0]} /><Yazi x={x - A - 56} y={(y0 + y1) / 2} hiza="end">{`${say(d.L)} m`}</Yazi>
      <Cizgi a={[x + A + 46, y1]} b={[x + A + 46, y1 - Math.min(h, h * KOLON[d.u])]} renk={SEFTALI} kalin={3} /><Yazi x={x + A + 56} y={y1 - Math.min(h, h * KOLON[d.u]) / 2} hiza="start">{`KL = ${say(KOLON[d.u] * d.L)} m`}</Yazi>
    </>
  );
}

const CIZIMLER: Record<string, ComponentType<CizimProps>> = {
  "kuv/bileske": Bileske, "kuv/denge": Denge, "kuv/moment": Moment, "kuv/mesnet": Mesnet, "kuv/kiris": Kiris, "kuv/kafes": Kafes, "kuv/surtunme": Egik, "fiz/egik": Egik, "kuv/atalet": kesit(false),
  "muk/egilme": kesit(true), "muk/cubuk": Cubuk, "muk/cekme": Cekme, "muk/burulma": Burulma, "muk/mohr": Mohr, "muk/sehim": Sehim, "muk/burkulma": Burkulma,
};

export default function Kuvvet(p: AracOzellikleri) {
  return <DeneyMasasi {...p} deney={KUVVET[p.anahtar]} Cizim={CIZIMLER[p.anahtar]} />;
}
