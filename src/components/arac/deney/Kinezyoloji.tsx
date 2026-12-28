"use client";

import type { ComponentType, ReactNode } from "react";
import {
  AGIZ, asagi, AYAK_BILEGI, AYAK_EN, bacakPozu, baston, bel, BILEK_BOY, denge, dirsek, DIZ, elPozu, EREKTOR_KOLU, EYLEM_SINIRI, KALCA, KAVRAMA, kavramaKuvveti, KINEZYOLOJI, MASA, ON_AYAK,
  ONKOL_HEDEF, PARMAK_UCU, ritim, tenodez, TOPUK, topla, UST_KOL, UST_KOLU, uzaklik, yatay, type Nokta2 as N,
} from "@/lib/arac/deneyler/kinezyoloji";
import DeneyMasasi from "../DeneyMasasi";
import type { AracOzellikleri } from "../AracPenceresi";
import { ACIK, Cizgi, Grafik, KENAR, MAVI, MAVI_SOLUK, Nokta, Ok, say, SEFTALI, SEFTALI_SOLUK, SOLUK, Tutamac, YAZI, Yazi, ZEMIN, Zemin, type CizimProps } from "./ortak";

const YESIL = "#2f9e77", MOR = "#8d78c9", KIRMIZI = "#d0554f", KAS = "#d9776a";
const TEN = "#f0c8a8", TEN_ARKA = "#dcaa8a", TEN_CIZGI = "#9c6545", GOMLEK = "#8fb3dc", GOMLEK_ARKA = "#6d93c0", PANTOLON = "#4d74a6", PANTOLON_ARKA = "#8695a8", KUMAS_CIZGI = "#2c4a72", SAC = "#5b4334", PABUC = "#e9edf2";
const KEMIK = { fill: "#f3e6cf", stroke: "#8a7a5c", strokeWidth: 1.4, strokeLinejoin: "round" as const, vectorEffect: "non-scaling-stroke" as const };
const der = Math.PI / 180;
const kis = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const s1 = (v: number) => +v.toFixed(2);

// ---- Vücut çizimi: birim cm, `g` ölçeklenir ----
/** Noktalardan geçen yumuşak eğri */
function yumusak(n: N[], kapali = true): string {
  const k = n.length, p = (i: number) => (kapali ? n[(i + k) % k] : n[kis(i, 0, k - 1)]);
  let s = `M${s1(n[0][0])} ${s1(n[0][1])}`;
  for (let i = 0; i < (kapali ? k : k - 1); i++) {
    const [a, b, c, d] = [p(i - 1), p(i), p(i + 1), p(i + 2)];
    s += `C${s1(b[0] + (c[0] - a[0]) / 6)} ${s1(b[1] + (c[1] - a[1]) / 6)} ${s1(c[0] - (d[0] - b[0]) / 6)} ${s1(c[1] - (d[1] - b[1]) / 6)} ${s1(c[0])} ${s1(c[1])}`;
  }
  return s + (kapali ? "Z" : "");
}
/** a'dan b'ye uzuv; eşit aralıklı kalınlıklar. `sag`: gidiş yönünün sağı (aşağı giden bacakta arka, yukarı giden gövdede ön) */
function uzuv(a: N, b: N, sag: number[], sol = sag): string {
  const L = uzaklik(a, b) || 1, u: N = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: N = [-u[1], u[0]], nk = (t: number, k: number): N => [a[0] + u[0] * t + n[0] * k, a[1] + u[1] * t + n[1] * k];
  const yan = (l: number[], y: number) => l.map((k, i) => nk((i / (l.length - 1)) * L, y * k)), son = (sag[sag.length - 1] + sol[sol.length - 1]) / 2, bas = (sag[0] + sol[0]) / 2;
  return yumusak([...yan(sag, 1), nk(L + son * 0.75, 0), ...yan(sol, -1).reverse(), nk(-bas * 0.75, 0)]);
}
/** Birden çok parçayı tek siluet gibi çizer: önce ortak dış çizgi, sonra dolgu */
function Siluet({ yollar, dolgu = TEN, kenar = TEN_CIZGI, opak = 1 }: { yollar: string[]; dolgu?: string; kenar?: string; opak?: number }) {
  return (
    <g opacity={opak}>
      <g fill={kenar} stroke={kenar} strokeWidth={3} strokeLinejoin="round">{yollar.map((y, i) => <path key={i} d={y} vectorEffect="non-scaling-stroke" />)}</g>
      <g fill={dolgu}>{yollar.map((y, i) => <path key={i} d={y} />)}</g>
    </g>
  );
}
const Ince = ({ d, renk = TEN_CIZGI, kalin = 1.3 }: { d: string; renk?: string; kalin?: number }) => <path d={d} fill="none" stroke={renk} strokeWidth={kalin} strokeLinecap="round" vectorEffect="non-scaling-stroke" />;
/** Sağa bakan baş; o: başın ortası, a: öne eğim */
function BasYan({ o, a = 0 }: { o: N; a?: number }) {
  return (
    <g transform={`translate(${s1(o[0])} ${s1(o[1])}) rotate(${s1(a)})`}>
      <Siluet yollar={[yumusak([[-1, -12], [4.5, -10.8], [7.8, -7], [8.6, -3], [8.2, -1], [9.6, 1.4], [10.6, 3.2], [9, 4.2], [9.3, 5.8], [8.7, 6.7], [9.1, 7.8], [8, 9], [8.2, 10.8], [6, 12], [2, 10.6], [-3, 9], [-7.5, 5.5], [-9.6, 0], [-8.6, -6.5], [-5.4, -10.6]])]} />
      <path d={yumusak([[7.6, -7.6], [4.4, -11.6], [-1, -13], [-6.4, -11.4], [-9.8, -6.6], [-10.6, 0], [-8.6, 5.6], [-5, 8], [-4.4, 4], [-3.6, -0.6], [-0.4, -2.2], [1.4, -5.4]])} fill={SAC} />
      <ellipse cx={-1.6} cy={1.8} rx={1.7} ry={2.6} fill={TEN_ARKA} stroke={TEN_CIZGI} strokeWidth={1} vectorEffect="non-scaling-stroke" />
      <circle cx={6.4} cy={-0.8} r={0.75} fill="#33261d" /><Ince d="M5 -3.4Q6.6 -4.2 8 -3.4" renk={SAC} kalin={2} /><Ince d="M8.7 6.7L6.4 6.9" />
    </g>
  );
}
/** Yandan ayakkabı; o: ayak bileği, egim: + parmak yukarı, parmak: parmakların geriye bükülmesi */
function AyakYan({ o, egim = 0, parmak = 0, dolgu = PABUC }: { o: N; egim?: number; parmak?: number; dolgu?: string }) {
  const t = parmak * der, bk = ([x, y]: N): N => (x <= ON_AYAK ? [x, y] : [ON_AYAK + (x - ON_AYAK) * Math.cos(t) + (y - BILEK_BOY) * Math.sin(t), BILEK_BOY - (x - ON_AYAK) * Math.sin(t) + (y - BILEK_BOY) * Math.cos(t)]);
  const n = ([[-3.8, -4], [-5.4, 1], [-6, 5], [TOPUK, BILEK_BOY], [4, BILEK_BOY], [ON_AYAK, BILEK_BOY], [PARMAK_UCU - 1.5, BILEK_BOY], [PARMAK_UCU, 5.6], [PARMAK_UCU - 3, 3.6], [11, 1.6], [5.4, -1.6], [3.8, -4.4]] as N[]).map(bk);
  return <g transform={`translate(${s1(o[0])} ${s1(o[1])}) rotate(${s1(-egim)})`}><path d={yumusak(n)} fill={dolgu} stroke={KUMAS_CIZGI} strokeWidth={1.5} strokeLinejoin="round" vectorEffect="non-scaling-stroke" /></g>;
}
const uyluk = (a: N, b: N) => uzuv(a, b, [9.5, 9.2, 8, 6.8, 6], [7.5, 8.8, 8.2, 7, 6]), baldir = (a: N, b: N) => uzuv(a, b, [6, 7.4, 6.6, 4.6, 3.8], [5.8, 5.2, 4.8, 4.2, 3.8]);
const ustKol = (a: N, b: N) => uzuv(a, b, [5.2, 5.4, 4.9, 4.1], [5.2, 5.6, 5.3, 4.2]), onKol = (a: N, b: N) => uzuv(a, b, [4.1, 4.3, 3.4, 2.6], [4.1, 4.5, 3.6, 2.7]);
/** Bir şey tutan yumruk; o: avuç ortası, a: önkolun sayfadaki yönü (derece, saat yönü) */
function Yumruk({ o, a, ters }: { o: N; a: number; ters?: boolean }) {
  return (
    <g transform={`translate(${s1(o[0])} ${s1(o[1])}) rotate(${s1(a)}) scale(1 ${ters ? -1 : 1})`}>
      <Siluet yollar={[yumusak([[-7, -2.6], [-3, -4], [2, -4.4], [4.8, -2.6], [5, 1], [4, 4], [0, 4.6], [-4, 3.6], [-7.4, 2.6]])]} />
      <Ince d="M4.9 -1.6Q2 -1.9 0.6 -1.2M5 0.6Q2.4 0.3 0.8 1M4.4 2.8Q2.2 2.5 1 3" />
      <Siluet yollar={[uzuv([-3.4, -2.6], [1.8, -3.4], [1.5, 1.5, 1.2])]} />
    </g>
  );
}
/** İki parçalı uzuvda orta eklem (dirsek); yon: bükülme tarafı */
function orta(a: N, c: N, r1: number, r2: number, yon: 1 | -1): N {
  const L = kis(uzaklik(a, c), Math.abs(r1 - r2) + 0.1, r1 + r2 - 0.1), t = Math.acos((r1 * r1 + L * L - r2 * r2) / (2 * r1 * L)) * yon, y = Math.atan2(c[1] - a[1], c[0] - a[0]) + t;
  return [a[0] + r1 * Math.cos(y), a[1] + r1 * Math.sin(y)];
}
const yonu = (a: N, b: N) => Math.atan2(b[1] - a[1], b[0] - a[0]) / der;

/** cm sahnesini kutuya sığdırır: [sol, sağ] × [üst, alt] */
function sahne(en: number, boy: number, [x0, x1]: N, [y0, y1]: N, x = 0) {
  const u = Math.min(en / (x1 - x0), boy / (y1 - y0)), ox = x + (en - (x1 - x0) * u) / 2 - x0 * u, oy = (boy - (y1 - y0) * u) / 2 - y0 * u;
  return { u, P: ([a, b]: N): N => [ox + a * u, oy + b * u], T: (px: number, py: number): N => [(px - ox) / u, (py - oy) / u], g: `translate(${ox} ${oy}) scale(${u})` };
}
/** Merkezden daire dilimi; açılar aşağıdan, dir ile yöne çevrilir */
const dilim = (o: N, r: number, a: number, b: number) => { const n = 24; return `M${o}L${Array.from({ length: n + 1 }, (_, i) => topla(o, asagi(a + ((b - a) * i) / n, r)).map(s1).join(" ")).join("L")}Z`; };
const yayi = (o: N, r: number, a: number, b: number) => { const n = 24; return "M" + Array.from({ length: n + 1 }, (_, i) => topla(o, asagi(a + ((b - a) * i) / n, r)).map(s1).join(" ")).join("L"); };
const dondur = ([x, y]: N, a: number): N => [x * Math.cos(a * der) - y * Math.sin(a * der), x * Math.sin(a * der) + y * Math.cos(a * der)];
const Mafsal = ({ o }: { o: N }) => <circle cx={o[0]} cy={o[1]} r={4.5} fill={MAVI} stroke={ZEMIN} strokeWidth={1.5} />;

// ---- 1. Skapulohumeral ritim (arkadan) ----
const SKAPULA: N[] = [[-8, -0.8], [-10, 0.6], [-11, 3.6], [-10.6, 9], [-9.4, 15.6], [-8.4, 16.2], [-6.2, 12], [-3.4, 7.6], [-1.6, 6], [-0.8, 5.6], [-0.7, 2.6], [-2.4, 1.8], [-4.6, 1]];
const HUMERUS: N[] = [[-2.5, 0.6], [-1.9, -1.8], [0.3, -2.6], [2.3, -1.5], [2.8, 1.2], [1.7, 4.4], [1.3, 10], [1.2, 20], [1.7, 26], [3.1, 29], [2.5, 31.2], [0, 30.6], [-2.6, 31.4], [-3.4, 29], [-1.7, 26], [-1.2, 20], [-1.2, 10], [-1.5, 4.4]];
function Ritim({ d, en, boy, ayarla }: CizimProps) {
  const r = ritim(d), { P, T, g } = sahne(en, boy, [-42, 90], [-84, 52]);
  // Klavikula sternuma asılıdır, ucu yükselir; skapula akromiyonun çevresinde yukarı döner
  const SC: N = [2, 3], A = topla(SC, yatay(5 + r.st / 2, 17)), H = topla(A, dondur([1.5, 4.4], -r.st)), kol = (x: number, y: number): N => topla(H, dondur([x, y], -r.top));
  const dir = kol(0, 30), bil = kol(0, 55), parmak = [-2.8, -1, 0.8, 2.5].map((x, i) => uzuv(kol(x, 62), kol(x * 1.35, [69, 71.5, 71, 68.5][i]), [1.05, 0.95, 0.8]));
  const govde = yumusak([[-5, -7], [-6.5, -3.5], [-14, -1], [-18.5, 2], [-17.5, 14], [-13.6, 30], [-12.8, 38], [-15.4, 54], [-15.4, 62], [15.4, 62], [15.4, 54], [12.8, 38], [13.4, 30], [14.6, 18], [15, 8], [13, 0], [6.5, -3.5], [5, -7]]);
  // Trapez ve koltuk altı, kol kalkarken omuzla birlikte uzar
  const omuzUst = uzuv([5, 0], topla(A, [-0.5, 2]), [4.5, 4.2, 3.6]), koltuk = uzuv([8, 16], H, [7, 6.4, 5.4]), kanat = uzuv([9, 24], topla(A, dondur([-7.5, 13], -r.st)), [5, 5, 4.6]);
  const solKol = [ustKol([-19, 6.5], [-22.5, 36]), onKol([-22.5, 36], [-24, 60])];
  const hedef = topla(H, asagi(d.e, 60)), h = P(H), etiket = (a: number, r0: number) => P(topla(H, asagi(a, r0)));
  return (
    <>
      <g transform={g}>
        <Siluet yollar={[yumusak([[0, -29], [5, -27.5], [7.6, -22], [7.2, -15], [5.4, -9.5], [5, -4], [-5, -4], [-5.4, -9.5], [-7.2, -15], [-7.6, -22], [-5, -27.5]]), govde, omuzUst, koltuk, kanat, ...solKol, ustKol(H, dir), onKol(dir, bil), uzuv(kol(0, 54), kol(0, 62), [2.8, 3.6, 4.2]), ...parmak, uzuv(kol(-3, 57), kol(-6, 64), [1.6, 1.3, 1])]} />
        <path d={yumusak([[0, -30], [5.5, -28.4], [8.4, -22.5], [7.8, -15], [5.6, -10.6], [0, -9.6], [-5.6, -10.6], [-7.8, -15], [-8.4, -22.5], [-5.5, -28.4]])} fill={SAC} />
        {Array.from({ length: 9 }, (_, i) => { const y = 1 + i * 3.6, k = 7.6 + Math.min(i, 4) * 0.75; return [-1, 1].map((s) => <path key={`${i}${s}`} d={`M${s * 1.4} ${y}C${s * k * 0.7} ${y - 2.6} ${s * k * 1.25} ${y + 1} ${s * k * 1.2} ${y + 6.5}`} fill="none" stroke="#c9ab86" strokeWidth={1.35} strokeLinecap="round" opacity={0.75} />); })}
        {Array.from({ length: 16 }, (_, i) => <rect key={i} x={-1.5} y={-7 + i * 3.7} width={3} height={2.9} rx={0.9} {...KEMIK} strokeWidth={1} />)}
        <path d={yumusak([[SC[0], SC[1] - 1], topla(SC, yatay(5 + r.st / 2 + 6, 6)), topla(SC, yatay(5 + r.st / 2 + 1, 13)), topla(A, [0.6, -0.9]), topla(A, [0.4, 0.9]), topla(SC, yatay(5 + r.st / 2 - 5, 12)), topla(SC, yatay(5 + r.st / 2 - 2, 6)), [SC[0], SC[1] + 1.2]])} {...KEMIK} />
        <g transform={`translate(${s1(A[0])} ${s1(A[1])}) rotate(${s1(-r.st)})`}><path d={yumusak(SKAPULA)} {...KEMIK} /></g>
        <g transform={`translate(${s1(H[0])} ${s1(H[1])}) rotate(${s1(-r.top)})`}><path d={yumusak(HUMERUS)} {...KEMIK} /></g>
        <g transform={`translate(${s1(A[0])} ${s1(A[1])}) rotate(${s1(-r.st)})`}><path d={yumusak([[-11, 3], [-6, 1.4], [-1.5, -1.2], [1.8, -0.8], [2.6, 0.8], [0.6, 1.4], [-2, 1.2], [-6, 3], [-10.6, 4.4]])} {...KEMIK} /></g>
        {r.st > 0.5 && <path d={dilim(H, 24, 0, r.st)} fill={MAVI} opacity={0.38} />}
        {r.gh > 0.5 && <path d={dilim(H, 24, r.st, r.top)} fill={SEFTALI} opacity={0.42} />}
      </g>
      {d.e - r.top > 1 && <Cizgi a={h} b={P(hedef)} renk={SOLUK} kalin={2.5} kesikli />}
      <Mafsal o={h} />
      {r.st >= 8 && <Yazi x={etiket(r.st / 2, 29)[0]} y={etiket(r.st / 2, 29)[1]} renk={MAVI}>ST</Yazi>}
      {r.gh >= 12 && <Yazi x={etiket(r.st + r.gh * 0.42, 29)[0] + (r.gh < 40 ? 6 : 0)} y={etiket(r.st + r.gh * 0.42, 29)[1]} renk={SEFTALI}>GH</Yazi>}
      <Tutamac x={P(kol(0, 38))[0]} y={P(kol(0, 38))[1]} r={7} tasi={(px, py) => { const [x, y] = T(px, py), a = Math.atan2(x - H[0], y - H[1]) / der; ayarla("e", a < -90 ? 180 : Math.max(0, a)); }} />
    </>
  );
}

// ---- 2. Dirsek ve önkol ----
function Dirsek({ d, en, boy, ayarla }: CizimProps) {
  const k = dirsek(d), { u, P, T, g } = sahne(en, boy, [-34, 86], [-42, 100]), el = P(k.el), sap = (d.p - ONKOL_HEDEF[d.n]) * der, egik = k.on + 75;
  const H: N = [-8, 50], K: N = [34, 50], B: N = [34, 90], boyun: N = [1, -5], bas: N = [AGIZ[0] - 9, AGIZ[1] - 6.4];
  // Kaşık sagital düzlemden çıkınca kısalır; büsbütün kaybolmasın diye en az %45'i çizilir
  const c = Math.max(0.45, Math.cos(sap)), sapUcu = topla(k.el, asagi(egik, 12 * c)), kasik = topla(sapUcu, asagi(k.on + 135, d.k * c));
  const kadran: N = [en - 48, 50], R = 28;
  return (
    <>
      <g transform={g}>
        <path d="M-27 -2Q-30 -2 -29 4L-26 60H26V65H-30L-34 4Q-34 -7 -27 -7Z" fill="#b98d5c" stroke="#7d5a34" strokeWidth={1.5} vectorEffect="non-scaling-stroke" /><path d="M-27 65L-29 98M22 65L24 98" stroke="#7d5a34" strokeWidth={3} />
        <Siluet yollar={[uyluk([-4, 51], [36, 50]), baldir([36, 50], [38, 90])]} dolgu={PANTOLON_ARKA} kenar={KUMAS_CIZGI} /><AyakYan o={[38, 90]} />
        <Siluet yollar={[uyluk(H, K), baldir(K, B)]} dolgu={PANTOLON} kenar={KUMAS_CIZGI} /><AyakYan o={B} />
        <Siluet yollar={[uzuv(boyun, topla(bas, [-4, 8]), [5.5, 5.2, 5.5])]} />
        <Siluet yollar={[uzuv([-8, 50], [0, 1], [11, 11.5, 11, 11.5, 10, 5], [11, 9, 8, 9.5, 9.5, 6])]} dolgu={GOMLEK} kenar={KUMAS_CIZGI} />
        <BasYan o={bas} a={6} />
        <rect x={27} y={MASA} width={56} height={3.4} rx={1} fill="#c99a5b" stroke="#7d5a34" strokeWidth={1.5} vectorEffect="non-scaling-stroke" /><path d="M78 34.4V98" stroke="#7d5a34" strokeWidth={3.4} />
        {d.n === 2 && <g><rect x={44} y={MASA - 1.6} width={16} height={1.6} rx={0.7} fill="#39424e" /><rect x={46} y={MASA - 1.9} width={12} height={0.5} fill="#8fc3f7" /></g>}
        {/* Dirseğin günlük yaşam aralığı */}
        <path d={yayi(k.dirsek, 13, d.s + 30, d.s + 130)} fill="none" stroke={YESIL} strokeWidth={2.2} opacity={0.75} />
        {d.n === 1 && <g fill="none" stroke="#7f8b99" strokeLinecap="round"><path d={`M${k.el}L${sapUcu}L${kasik}`} strokeWidth={1.1} strokeLinejoin="round" />{d.k > 0 && <path d={`M${sapUcu}L${topla(sapUcu, asagi(k.on + 135, Math.max(0, d.k - 4) * c))}`} stroke={SEFTALI} strokeWidth={2} />}<ellipse cx={kasik[0]} cy={kasik[1]} rx={3.2} ry={1 + 1.4 * Math.abs(Math.sin(sap))} transform={`rotate(${s1(90 - (d.k ? k.on + 135 : egik))} ${kasik[0]} ${kasik[1]})`} fill="#c9d2dc" strokeWidth={0.6} /></g>}
        {d.n === 0 && <g transform={`translate(${s1(k.el[0])} ${s1(k.el[1])}) rotate(${s1((90 - k.on) * 0.75 + d.p * 0.45)})`}><path d="M-3.8 -6.6L-3 6.2Q0 7.2 3 6.2L3.8 -6.6Z" fill="#7fb7d8" stroke="#33678a" strokeWidth={1.5} vectorEffect="non-scaling-stroke" /><ellipse cx={0} cy={-6.6} rx={3.8} ry={1.1} fill="#cfe7f4" stroke="#33678a" strokeWidth={1.2} vectorEffect="non-scaling-stroke" /></g>}
        <Siluet yollar={[onKol(k.dirsek, k.bilek)]} />
        {d.n === 2 ? <Siluet yollar={[uzuv(k.bilek, k.el, [2.6, 3, 2.6]), uzuv(k.el, topla(k.el, asagi(k.on - 6, 9)), [1.6, 1.4, 1]), uzuv(topla(k.bilek, asagi(k.on, 3)), topla(k.el, asagi(k.on - 25, 3)), [1.4, 1.3, 1])]} /> : <Yumruk o={k.el} a={90 - k.on} />}
        <Siluet yollar={[ustKol([0, 0], k.dirsek)]} dolgu={GOMLEK} kenar={KUMAS_CIZGI} />
      </g>
      {!k.onkol && d.n < 2 && [0, 1, 2].map((i) => { const [x, y] = P(d.n ? kasik : k.el); return <path key={i} d={`M${x + (i - 1) * 8} ${y + 14 + i * 7}q-4 7 0 8q4 -1 0 -8`} fill={MAVI} />; })}
      <circle cx={P(k.hedef)[0]} cy={P(k.hedef)[1]} r={3.4 * u} fill="none" stroke={k.fark <= 3 && k.onkol ? YESIL : SEFTALI} strokeWidth={2.5} strokeDasharray="5 4" />
      <Mafsal o={P([0, 0])} /><Mafsal o={P(k.dirsek)} />
      {/* Önkol dönmesi: elin önden görünüşü */}
      <g>
        <path d={yayi(kadran, R, 130, 230)} fill="none" stroke={YESIL} strokeWidth={6} opacity={0.75} />
        <g transform={`translate(${kadran}) rotate(${d.p})`}><path d={yumusak([[-7, -9], [0, -11], [7, -9], [8, 4], [5, 12], [0, 13], [-5, 12], [-8, 4]])} fill={TEN} stroke={TEN_CIZGI} strokeWidth={1.5} /><path d="M0 -9V-21" stroke={TEN_CIZGI} strokeWidth={9} strokeLinecap="round" /><path d="M0 -9V-21" stroke={TEN} strokeWidth={6} strokeLinecap="round" /></g>
        <Yazi x={kadran[0] - 26} y={kadran[1] + 24} boy={12} hiza="end" renk={SOLUK}>pron.</Yazi><Yazi x={kadran[0] + 12} y={kadran[1] + 24} boy={12} hiza="start" renk={SOLUK}>sup.</Yazi>
      </g>
      <Tutamac x={el[0]} y={el[1]} r={6} tasi={(px, py) => {
        const v = T(px, py), L = kis(Math.hypot(...v), 16, UST_KOL + KAVRAMA - 0.5), e = 180 - Math.acos((UST_KOL ** 2 + KAVRAMA ** 2 - L * L) / (2 * UST_KOL * KAVRAMA)) / der;
        ayarla("e", e); ayarla("s", Math.atan2(v[0], v[1]) / der - Math.atan2(KAVRAMA * Math.sin(e * der), UST_KOL + KAVRAMA * Math.cos(e * der)) / der);
      }} />
    </>
  );
}

// ---- 3. Tenodez ----
/** Yol boyunca tendon: gevşekse dalgalı, gerginse düz */
function tendon(n: N[], gevsek: number): string {
  const boylar = n.slice(1).map((p, i) => uzaklik(p, n[i])), top = boylar.reduce((a, b) => a + b, 0), m = 140, s: N[] = [];
  for (let i = 0; i <= m; i++) {
    let t = (i / m) * top, j = 0;
    while (j < boylar.length - 1 && t > boylar[j]) t -= boylar[j++];
    const a = n[j], b = n[j + 1], k = t / boylar[j], w = Math.sin((i / m) * 74) * 0.55 * gevsek, L = boylar[j];
    s.push([a[0] + (b[0] - a[0]) * k - ((b[1] - a[1]) / L) * w, a[1] + (b[1] - a[1]) * k + ((b[0] - a[0]) / L) * w]);
  }
  return "M" + s.map((p) => p.map(s1).join(" ")).join("L");
}
function Tenodez({ d, en, boy, ayarla }: CizimProps) {
  const k = tenodez(d), { P, T, g } = sahne(en, boy, [-25, 23], [-23, 24]), z = elPozu(d.w, k.poz);
  const zincir = (n: N[], w: number[]) => n.slice(1).map((p, i) => uzuv(n[i], p, [w[i], w[i] * 0.95, w[i + 1]]));
  const arka = [1, 2].map((i) => { const a = elPozu(d.w, Math.min(1, k.poz + 0.05 * i)), kay = yatay(d.w - 90, 0.5 * i); return a.parmak.map((p) => topla(p, kay)); });
  const kaydir = (n: N[], r: number) => n.map((p, i): N => { const q = n[Math.min(i + 1, n.length - 1)], o = i === n.length - 1 ? n[i - 1] : p, L = uzaklik(o, q) || 1; return [p[0] - ((q[1] - o[1]) / L) * r, p[1] + ((q[0] - o[0]) / L) * r]; });
  const omurga: N[] = [[-50, 0], [-3, 0], ...z.parmak.slice(0, 1).map((m) => topla(m, yatay(d.w, -6))), ...z.parmak];
  const uclar = [z.parmak[3], z.bas[3]], ort: N = [(uclar[0][0] + uclar[1][0]) / 2, (uclar[0][1] + uclar[1][1]) / 2], R = d.n / 2, tut: N = k.tut ? ort : [15, 20 - R];
  const fl = 1 - k.f, ex = k.f, w = P([0, 0]);
  return (
    <>
      <g transform={g}>
        <rect x={5} y={20} width={18} height={1.4} rx={0.5} fill="#c99a5b" stroke="#7d5a34" strokeWidth={1.2} vectorEffect="non-scaling-stroke" />
        {arka.slice().reverse().map((n, i) => <Siluet key={i} yollar={zincir(n, [1, 0.9, 0.8, 0.62])} dolgu={TEN_ARKA} />)}
        <circle cx={s1(tut[0])} cy={s1(tut[1])} r={R} fill={MAVI} stroke={KUMAS_CIZGI} strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
        <Siluet yollar={[uzuv([-52, 0], [0, 0], [4.6, 4.4, 4.2, 3.4, 2.4]), uzuv([-0.5, 0], z.parmak[0], [2.3, 2.6, 2, 1.2], [2.2, 1.9, 1.5, 1.1]), ...zincir(z.parmak, [1.1, 0.95, 0.85, 0.65])]} />
        <path d={tendon(kaydir(omurga, 0.55), fl)} fill="none" stroke={SEFTALI} strokeWidth={0.3 + 0.35 * k.f} strokeLinejoin="round" strokeLinecap="round" />
        <path d={tendon(kaydir(omurga, -0.75), ex)} fill="none" stroke={MOR} strokeWidth={0.3 + 0.35 * fl} strokeLinejoin="round" strokeLinecap="round" />
        <Siluet yollar={zincir(z.bas, [1.7, 1.25, 1.05, 0.75])} />
      </g>
      <Cizgi a={w} b={P([13, 0])} renk={SOLUK} kesikli />
      {Math.abs(d.w) > 3 && <path d={"M" + Array.from({ length: 13 }, (_, i) => P(yatay((d.w * i) / 12, 5.4)).map(s1).join(" ")).join("L")} fill="none" stroke={MAVI} strokeWidth={3} />}
      {!k.tut && <Cizgi a={P(uclar[0])} b={P(uclar[1])} renk={YESIL} kalin={2} kesikli />}
      <Mafsal o={w} />
      <Yazi x={P([-24, 0])[0]} y={P([0, 7.4])[1]} hiza="start" renk={SEFTALI}>parmak fleksörleri</Yazi><Yazi x={P([-24, 0])[0]} y={P([0, -7.4])[1]} hiza="start" renk={MOR}>parmak ekstansörleri</Yazi>
      <Tutamac x={P(z.parmak[0])[0]} y={P(z.parmak[0])[1]} r={6} tasi={(px, py) => { const [x, y] = T(px, py); ayarla("w", Math.atan2(-y, x) / der); }} />
    </>
  );
}

// ---- 4. Kavrama ----
/** Nesne; tutulan yer (0, 0), uzun ekseni düşey, r: tutulan yerin yarıçapı */
function Nesne({ n, r }: { n: number; r: number }) {
  const c = { strokeWidth: 1.5, strokeLinejoin: "round" as const, vectorEffect: "non-scaling-stroke" as const }, celik = { fill: "#a9b4c0", stroke: "#55606d", ...c };
  if (n === 0) return <><path d={`M${-r} 11Q0 13 ${r} 11L${r * 0.8} -16H${-r * 0.8}Z`} fill="#c99a5b" stroke="#7d5a34" {...c} /><path d="M-4 -21H5L8.5 -20V-15L5 -14.6H-4L-10 -13Q-9 -18 -4 -21Z" {...celik} /></>;
  if (n === 1) return <g fill="#e0b84f" stroke="#8a6a1e"><path {...c} d="M-0.8 -2V-10.6L0 -11.6L0.9 -10.6V-9.8L2 -9.3V-8L0.9 -7.6V-6.8L2 -6.3V-5L0.9 -4.6V-2Z" /><circle {...c} r={2.9} /><circle {...c} cy={1.6} r={0.7} fill={ZEMIN} /></g>;
  if (n === 2) return <g><path {...c} d="M-0.5 -13V4.6L0 6.6L0.5 4.6V-13Z" fill="#e0b84f" stroke="#8a6a1e" /><path d="M-0.28 5.4L0 6.6L0.28 5.4Z" fill="#33261d" /><rect {...c} x={-0.5} y={-14} width={1} height={1.3} fill="#d9776a" stroke="#8a6a1e" /></g>;
  if (n === 3) return <><circle r={Math.max(r, 2.2)} fill="#e58a5f" stroke="#8f4a2a" {...c} /><path d={`M${-Math.max(r, 2.2)} 0Q0 ${-Math.max(r, 2.2) * 0.7} ${Math.max(r, 2.2)} 0`} fill="none" stroke="#8f4a2a" {...c} /></>;
  if (n === 4) return <><path d={`M-8 ${r + 9}Q-9 0 -5 0H5Q9 0 8 ${r + 9}`} fill="none" stroke="#5a3d2b" strokeWidth={2 * Math.min(r, 1.4)} /><rect x={-5} y={-r} width={10} height={2 * r} rx={r} fill="#8a5d40" stroke="#5a3d2b" {...c} /><path d={`M-12 ${r + 8}H12L13.4 ${r + 25}Q0 ${r + 27} -13.4 ${r + 25}Z`} fill="#7fa6d3" stroke={KUMAS_CIZGI} {...c} /></>;
  if (n === 5) return <g stroke="#6b7683" fill="none" strokeLinecap="round"><path d="M0 -0.4V5" strokeWidth={0.32} /><ellipse cy={-1.2} rx={0.35} ry={0.85} strokeWidth={0.25} /></g>;
  const w = Math.max(r, 1.6);
  return <><path d={`M${-w * 1.08} -8.5L${-w} 7.4Q0 9 ${w} 7.4L${w * 1.08} -8.5Z`} fill="#8cc3e2" stroke="#33678a" {...c} /><ellipse cy={-8.5} rx={w * 1.08} ry={w * 0.24} fill="#d6ebf6" stroke="#33678a" {...c} /></>;
}
const yollar = (n: N[], w: number[]) => n.slice(1).map((p, i) => uzuv(n[i], p, [w[i], w[i] * 0.97, w[i + 1]]));
function KavramaEli({ k, r, nesne }: { k: number; r: number; nesne: ReactNode }) {
  if (k === 0 || k === 2) { // Eksene dik bakış: avuç nesnenin arkasında, parmaklar öne dolanır
    const kanca = k === 2, avuc = kanca ? -r - 5 : r * 0.2, boy = kis(12.5 - Math.PI * (r + 0.7) - (kanca ? 0 : r * 0.2), 1.6, kanca ? 2 * r + 2.4 : 2 * r + 1.6), y = (i: number) => -3.5 + i * 2.25;
    return (
      <>
        <Siluet yollar={[uzuv([avuc - 32, 1.6], [avuc - 9, 0.4], [4, 3.6, 3]), uzuv([avuc - 9, 0.2], [avuc, 0], [3.2, 4.4, 4.5], [3.2, 4.2, 4.4]), ...[0, 1, 2, 3].map((i) => uzuv([avuc - 1, y(i)], [r + 0.5, y(i)], [1.15, 1.1, 1.1]))]} />
        {kanca && <Ince d={[0, 1, 2].map((i) => `M${avuc + 0.6} ${y(i) + 1.12}H${r}`).join("")} />}
        {nesne}
        {[3, 2, 1, 0].map((i) => <g key={i}><Siluet yollar={[uzuv([r + 0.75, y(i)], [r + 0.75 - boy * [0.94, 1, 0.97, 0.84][i], y(i) + 0.1], [1.12, 1.1, 0.95])]} /><Ince d={`M${s1(r + 0.6 - boy * 0.45)} ${y(i) - 0.5}v1`} kalin={1} /></g>)}
        <Siluet yollar={kanca ? yollar([[avuc - 7, -3], [avuc - 3.4, -6], [avuc - 0.6, -7]], [1.9, 1.3, 0.95]) : yollar([[-r - 6.4, 1.4], [-r - 1.6, -2.6], [Math.min(r * 0.7, -r + 3.4), -5.6]], [2.4, 1.6, 1])} />
      </>
    );
  }
  if (k === 1) { // Küresel: parmaklar açık, topun çevresine yayılır
    const R = Math.max(r, 2.2), uc = (a: number, q: number) => yatay(a, q), acilar = [112, 74, 36, -2];
    return (
      <>
        <Siluet yollar={[uzuv([-22, 21], [-7, 7], [4, 3.7, 3.1]), uzuv([-7, 7], [0.6, -0.6], [3.4, 4.4, 4.6]), ...acilar.map((a) => uzuv(uc(a, 1), uc(a, R + 0.7), [1.3, 1.25, 1.2]))]} />
        {nesne}
        {acilar.map((a) => <Siluet key={a} yollar={[uzuv(uc(a, R + 0.8), uc(a, R - Math.min(2, R * 0.6)), [1.15, 1.1, 0.92])]} />)}
        <Siluet yollar={yollar([topla(uc(214, R + 3.6), [0, 0.6]), uc(204, R + 0.9), uc(190, R - Math.min(2, R * 0.6))], [2, 1.5, 1.05])} />
      </>
    );
  }
  if (k === 3) { // Yanal: nesne başparmak yastığı ile işaret parmağının yanı arasında
    return (
      <>
        <Siluet dolgu={TEN_ARKA} yollar={yollar([[-1, 3.4], [4, 4.6], [3.4, 8], [0.4, 7.4]], [1.4, 1.25, 1.1, 0.9])} />
        <Siluet yollar={[uzuv([-46, 8.6], [-10, 2.6], [4.2, 3.8, 3.1]), uzuv([-10, 2.4], [-1, 1.4], [3.1, 4.4, 3.4], [3.1, 3.8, 3]), ...yollar([[-1, 0], [4.6, 1], [4.6, 4.8], [1.4, 5.2]], [1.7, 1.45, 1.25, 0.95])]} />
        <g transform="translate(3.6 0.4)">{nesne}</g>
        <Siluet yollar={yollar([[-8.6, 0.4], [-3.4, -3.2], [0.6, -2], [3.6, -0.2]], [2.1, 1.5, 1.3, 0.95])} /><Ince d="M2.6 -1.7Q4.1 -1.2 4.3 0" kalin={1} />
      </>
    );
  }
  const uc3 = k === 5;
  const isaret: N[] = uc3 ? [[-2, -1], [2.6, -3], [5, -0.8], [5.9, 1.7]] : [[-2, -1], [2.6, -3.2], [5.4, -0.8], [5.2, 2]];
  const bas: N[] = uc3 ? [[-9, 5], [-4.4, 6.4], [0, 5], [3.4, 3.2]] : [[-9, 5], [-4.4, 6.8], [0.6, 6.4], [4.2, 4.2]];
  return (
    <>
      {(uc3 ? [[[-3, 2.4], [1.6, 3.4], [0.4, 7], [-2, 6.6]], [[-2.4, 0.6], [2.8, 0.2], [5.6, 2.4], [5.8, 5]]] as N[][] : [[[-3, 1.4], [2.6, 0.6], [6.6, 1.6], [9.4, 3.4]], [[-2.6, 0.4], [2.8, -2.2], [7.2, -2], [10.2, -0.6]], [[-2.4, -0.4], [2.8, -4.2], [7.2, -5], [10.4, -4.4]]] as N[][]).map((n, i) => <Siluet key={i} dolgu={TEN_ARKA} yollar={yollar(n, [1.4, 1.25, 1.1, 0.85])} />)}
      <Siluet yollar={[uzuv([-48, 15], [-11, 4.6], [4.2, 3.8, 3.1]), uzuv([-11, 4.4], [-2, 0], [3.1, 4.2, 3], [3.1, 3.2, 1.8])]} />
      <g transform={`translate(${uc3 ? "4.9 2.8" : "4.9 3.2"})`}>{nesne}</g>
      <Siluet yollar={yollar(isaret, [1.6, 1.35, 1.15, 0.85])} /><Siluet yollar={yollar(bas, [2.3, 1.6, 1.3, 0.95])} />
    </>
  );
}
function Kavrama({ d, en, boy, gorevde }: CizimProps) {
  const yan = !gorevde && d.k === 0 && en > 560, w = yan ? en * 0.6 : en, sap = d.n === 0 || d.n === 3 || d.n === 4 || d.n === 6, r = sap ? d.c / 2 : [0, 1.2, 0.5, 0, 0, 0.3][d.n];
  const canta = d.n === 4, { g } = sahne(w, boy, canta ? [-22, 22] : [-24, 20], canta ? [-17, 34] : [-23, 20]);
  // Çanta her zaman aşağı asılır; el onun sapına göre döner. Ötekiler kavramanın eksenine göre döner.
  const donus = canta || d.k === 2 ? 90 : 0;
  const nesneDonus = canta ? -donus : d.k === 3 ? (d.n === 1 ? 90 : d.n === 5 ? -90 : 60) : d.k === 5 ? (d.n === 2 ? -38 : -20) : d.k === 4 ? (d.n === 5 ? -8 : -14) : 0;
  return (
    <>
      <g transform={g}><g transform={`rotate(${donus})`}><KavramaEli k={d.k} r={r} nesne={<g transform={`rotate(${nesneDonus})`}><Nesne n={d.n} r={r} /></g>} /></g></g>
      {yan && (
        <g transform={`translate(${w} 0)`}>
          <Grafik en={en - w} boy={boy} x={[1, 9]} y={[0, 112]} xAd="çap (cm)" yAd="Kavrama kuvveti (%)">
            {({ X, Y, yol }) => <><path d={yol((c) => kavramaKuvveti({ c }))} fill="none" stroke={SEFTALI} strokeWidth={3} /><Cizgi a={[X(d.c), Y(0)]} b={[X(d.c), Y(kavramaKuvveti(d))]} kesikli /><Nokta x={X(d.c)} y={Y(kavramaKuvveti(d))} /></>}
          </Grafik>
        </g>
      )}
    </>
  );
}

// ---- 5. Bele binen yük ----
function Bel({ d, en, boy, ayarla }: CizimProps) {
  const b = bel(d), { P, T, g, u } = sahne(en - 70, boy, [-42, 82], [-84, 102]), t = d.t * der, ek = (r: number, k = 0): N => [r * Math.sin(t) + k * Math.cos(t), -r * Math.cos(t) + k * Math.sin(t)]; // r gövde boyunca, k öne
  const omuz = ek(43, 1), fark = kis(d.u - omuz[0], -61, 61), dus = Math.min(34 + 24 * Math.sin(t), Math.sqrt(62 * 62 - fark * fark)), el: N = d.y ? [d.u, omuz[1] + dus] : topla(omuz, [4, 60]), D = orta(omuz, el, 30, 33, 1);
  const kaya = 10 * Math.sin(t), kalca: N = [3, 9], diz: N = [7 + kaya, 51], bilek: N = [1 + kaya, 92], bas = topla(ek(49), [15 * Math.sin(t * 0.75) + 2, -15 * Math.cos(t * 0.75)]);
  const N0 = (F: number) => kis(F * 0.02, 0, 95) * Math.min(1, u / 2.6), agirlik = ek(UST_KOLU * 100), O = P([0, 0]), kas = ek(16, -EREKTOR_KOLU * 100), kasYon: N = [-Math.sin(t), Math.cos(t)], kutuEn = 10 + d.y * 0.06, hic = d.y > 0;
  const kasUzun = 14 + N0(b.F), cubuk = en - 44, Y = (F: number) => boy - 34 - (Math.min(F, 9000) / 9000) * (boy - 62), asar = b.C > EYLEM_SINIRI, uc = P([d.u, el[1] + 11]);
  return (
    <>
      <Zemin x1={P([-34, 0])[0]} x2={P([80, 0])[0]} y={P([0, 100])[1]} />
      <g transform={g}>
        <Siluet yollar={[ustKol(omuz, topla(D, [1.5, 0])), onKol(topla(D, [1.5, 0]), topla(el, [1, 0]))]} dolgu={TEN_ARKA} />
        <Siluet yollar={[uyluk(kalca, diz), baldir(diz, bilek)]} dolgu={PANTOLON} kenar={KUMAS_CIZGI} /><AyakYan o={bilek} />
        <Siluet yollar={[uzuv(ek(46), topla(bas, [-2 * Math.cos(t), 6]), [5.4, 5, 5.2])]} />
        <Siluet yollar={[uzuv(ek(-5, 4), ek(44, 0), [9.5, 11, 10.5, 11.5, 11.5, 7], [12, 11.5, 11, 11, 10.5, 6.5])]} dolgu={GOMLEK} kenar={KUMAS_CIZGI} />
        <BasYan o={bas} a={d.t * 0.7} />
        {Array.from({ length: 11 }, (_, i) => { const r = 2 + i * 4, bel_ = i < 5; return <g key={i} transform={`translate(${ek(r + 1.6, bel_ ? Math.sin(i * 0.8) * 1.2 : (i - 5) * -0.5).map(s1).join(" ")}) rotate(${d.t})`}><rect x={-2.4} y={-1.6} width={4.8} height={3.1} rx={0.8} {...KEMIK} /><path d="M-2.4 -0.4L-5 1.2L-2.4 0.9Z" {...KEMIK} /></g>; })}
        <g transform={`rotate(${d.t})`}><path d={yumusak([[-2.6, 1.4], [2.6, 1.4], [2.2, 6], [-1.4, 11], [-3.6, 10], [-3.4, 5]])} {...KEMIK} /><rect x={-2.9} y={-0.7} width={5.8} height={1.7} rx={0.8} fill={MOR} /></g>
        {hic && <><rect x={d.u - kutuEn} y={el[1] - 9} width={kutuEn * 2} height={20} rx={1} fill="#d2a468" stroke="#7d5a34" strokeWidth={1.8} vectorEffect="non-scaling-stroke" /><Ince d={`M${d.u - kutuEn} ${el[1] - 3}H${d.u + kutuEn}`} renk="#7d5a34" /></>}
        <Siluet yollar={[ustKol(omuz, D)]} dolgu={GOMLEK} kenar={KUMAS_CIZGI} /><Siluet yollar={[onKol(D, topla(el, [-(el[0] - D[0]) * 0.18, -(el[1] - D[1]) * 0.18]))]} /><Yumruk o={topla(el, [-1, 0])} a={yonu(D, el)} />
      </g>
      {hic && <><Cizgi a={O} b={[P([d.u, 0])[0], O[1]]} renk={YESIL} kalin={2.5} kesikli /><Cizgi a={[P([d.u, 0])[0], O[1]]} b={P([d.u, el[1] - 9])} renk={KENAR} kesikli /><Yazi x={P([d.u + kutuEn + 3, 0])[0]} y={O[1]} hiza="start" renk={YESIL}>{`${say(d.u)} cm`}</Yazi></>}
      <Ok a={P(agirlik)} b={[P(agirlik)[0], P(agirlik)[1] + N0(b.Wu * 4)]} renk={YAZI} kalin={3.5} />
      {hic && <Ok a={uc} b={[uc[0], uc[1] + 8 + N0(b.Wy * 4)]} renk={YAZI} kalin={3.5} />}
      <Ok a={[P(kas)[0] - kasYon[0] * kasUzun * 0.5, P(kas)[1] - kasYon[1] * kasUzun * 0.5]} b={[P(kas)[0] + kasYon[0] * kasUzun * 0.5, P(kas)[1] + kasYon[1] * kasUzun * 0.5]} renk={SEFTALI} kalin={5} />
      <Ok a={[O[0] + kasYon[0] * (16 + N0(b.C) * 0.6), O[1] + kasYon[1] * (16 + N0(b.C) * 0.6)]} b={[O[0] + kasYon[0] * 5, O[1] + kasYon[1] * 5]} renk={MOR} kalin={5} />
      <Mafsal o={O} />
      <rect x={cubuk - 9} y={Y(9000)} width={18} height={Y(0) - Y(9000)} rx={6} fill={ACIK} stroke={KENAR} /><rect x={cubuk - 9} y={Y(b.C)} width={18} height={Y(0) - Y(b.C)} rx={4} fill={asar ? KIRMIZI : MOR} />
      <Cizgi a={[cubuk - 15, Y(EYLEM_SINIRI)]} b={[cubuk + 15, Y(EYLEM_SINIRI)]} renk={YAZI} kalin={2.5} /><Yazi x={en - 8} y={Y(EYLEM_SINIRI) - 12} hiza="end" boy={12}>3400 N</Yazi><Yazi x={en - 8} y={boy - 16} hiza="end" boy={12} renk={MOR}>bası</Yazi>
      {hic && <Tutamac x={P(el)[0]} y={P(el)[1]} r={6} tasi={(px, py) => ayarla("u", T(px, py)[0])} />}
      <Tutamac x={P(omuz)[0]} y={P(omuz)[1]} r={6} tasi={(px, py) => { const [x, y] = T(px, py); ayarla("t", Math.atan2(x, -y) / der); }} />
      {u > 2 && <><Yazi x={P(kas)[0] - 14 * Math.cos(t) - 8} y={P(kas)[1] - 14 * Math.sin(t) - (d.t > 50 ? 12 : 0)} hiza={d.t > 50 ? "middle" : "end"} renk={SEFTALI}>erektör spina</Yazi></>}
    </>
  );
}

// ---- 6. Baston (önden) ----
const PELVIS_YARI: N[] = [[0, -9], [-3.6, -9.6], [-6, -12.6], [-10.5, -13.8], [-14, -11], [-14, -6.6], [-12, -3], [-12, 1.6], [-9.4, 3.6], [-7.6, 8], [-6, 8.4], [-2, 4.4], [0, 4]];
function Baston({ d, en, boy, ayarla }: CizimProps) {
  const b = baston(d), sag = en > 620 ? en * 0.46 : en * 0.5, { P, T, g } = sahne(en - sag, boy, [-34, 38], [-86, 98]), K: N = [-8.5, 0], don = (p: N): N => topla(K, dondur([p[0] - K[0], p[1] - K[1]], b.dusme));
  const orta_ = don([0, -4]), kay = orta_[0] * 0.6, S = (x: number, y: number): N => [x + kay, y + orta_[1] + 4], kalca2 = don([8.5, 0]), karsi = d.b === 1, elX = karsi ? 31.5 : -28.5, omuzE = karsi ? S(17.5, -45) : S(-17.5, -45), el: N = [elX, 0];
  const diz1: N = [-6.5, 41], bilek1: N = [-4, 84], diz2: N = [kalca2[0] + 1, kalca2[1] + 37], bilek2: N = [kalca2[0] + 2, 72];
  const femur = (k: N, z: N, y: 1 | -1) => { const a = yonu(k, z) - 90; return <g transform={`translate(${s1(k[0])} ${s1(k[1])}) rotate(${s1(a)}) scale(${-y} 1)`}><path d={yumusak([[-2.2, 0.6], [-1.6, -1.9], [0.6, -2.3], [2.3, -0.8], [4.2, 0.6], [6.4, 0.6], [7, 3], [5.6, 7], [3.6, 14], [2.4, 28], [3.4, 36], [3.4, 39.5], [0, 39], [-3.4, 39.5], [-3.6, 36], [-0.6, 28], [1.2, 14], [2.6, 7.4], [1.8, 3.6], [0, 2.2]])} {...KEMIK} /></g>; };
  const kasA = don([-13.4, -9]), kasB: N = [-15, 3], kol = (o: N, e: N, y: 1 | -1) => orta(o, e, 28, 27, y);
  const serbest: [N, N][] = [[S(-17.5, -45), S(-24, 6)], [S(17.5, -45), S(24, 6)]], f = (F: number) => kis(F * 0.05, 0, boy * 0.33);
  // Kaldıraç şeması: kalça destek noktası, uzaklıklar cm
  const kx0 = en - sag + 26, ku = (sag - 48) / 64, X = (cm: number) => kx0 + (cm + 22) * ku, y0 = boy * 0.5, egim = (p: number) => y0 + (X(p) - X(0)) * Math.tan(b.dusme * der), bx = karsi ? 40 : -20;
  return (
    <>
      <Zemin x1={P([-34, 0])[0]} x2={P([38, 0])[0]} y={P([0, 92])[1]} />
      <g transform={g}>
        <Siluet yollar={[uzuv(kalca2, diz2, [9, 8.6, 7.4, 6.2], [7.6, 7.6, 6.8, 6]), uzuv(diz2, bilek2, [5.8, 6, 4.6, 3.8])]} dolgu={PANTOLON_ARKA} kenar={KUMAS_CIZGI} />
        <path d={yumusak([[bilek2[0] - 4, 70], [bilek2[0] + 4, 70], [bilek2[0] + 5, 80], [bilek2[0] + 3, 85], [bilek2[0] - 4, 85], [bilek2[0] - 5, 79]])} fill={PABUC} stroke={KUMAS_CIZGI} strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
        <Siluet yollar={[uzuv(K, diz1, [7.6, 7.8, 7, 6], [9.4, 9, 7.6, 6.2]), uzuv(diz1, bilek1, [5.8, 5.8, 4.4, 3.8], [6, 6.6, 4.8, 3.8])]} dolgu={PANTOLON} kenar={KUMAS_CIZGI} />
        <path d={yumusak([[-7.6, 82], [-0.6, 82], [1, 88], [0, 92], [-8.6, 92], [-9.6, 88]])} fill={PABUC} stroke={KUMAS_CIZGI} strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
        {serbest.map(([o, e], i) => (d.b === 0 || (i === 1) !== karsi) && <g key={i}><Siluet yollar={[uzuv(kol(o, e, i ? -1 : 1), e, [3.8, 3.8, 2.6]), uzuv(e, topla(e, [i ? -1 : 1, 9]), [2.8, 3.4, 2])]} /><Siluet yollar={[uzuv(o, kol(o, e, i ? -1 : 1), [5, 4.8, 4])]} dolgu={GOMLEK} kenar={KUMAS_CIZGI} /></g>)}
        <Siluet yollar={[uzuv(S(0, -50), S(0, -62), [5.4, 5, 5.2])]} />
        <Siluet yollar={[yumusak([S(-5, -55), S(-12, -52.5), S(-19.5, -49), S(-18.6, -36), S(-15, -20), don([-16.5, -6]), don([-17.4, 6]), don([-9, 11]), don([0, 9]), don([9, 11]), don([17.4, 6]), don([16.5, -6]), S(15, -20), S(18.6, -36), S(19.5, -49), S(12, -52.5), S(5, -55), S(0, -52.5)])]} dolgu={GOMLEK} kenar={KUMAS_CIZGI} />
        <g transform={`translate(${S(0, -70).map(s1).join(" ")})`}><Siluet yollar={[yumusak([[0, -12], [6, -9.6], [8, -2], [7, 5], [3.8, 10.6], [0, 12], [-3.8, 10.6], [-7, 5], [-8, -2], [-6, -9.6]])]} /><path d={yumusak([[0, -13.4], [6.6, -11], [9, -4], [8.4, 1.4], [6.8, -3.4], [3, -6.4], [-4, -6], [-7, -3], [-8.4, 1.4], [-9, -4], [-6.6, -11]])} fill={SAC} /><circle cx={-3} cy={0} r={0.8} fill="#33261d" /><circle cx={3} cy={0} r={0.8} fill="#33261d" /><Ince d="M-2.4 6.6Q0 7.8 2.4 6.6M0 1.4L-0.8 3.8H0.6" /></g>
        {femur(K, diz1, 1)}{femur(kalca2, diz2, -1)}
        <g transform={`rotate(${s1(b.dusme)} ${K[0]} ${K[1]})`}>
          <path d={yumusak([...PELVIS_YARI, ...PELVIS_YARI.slice(1, -1).reverse().map(([x, y]): N => [-x, y])])} {...KEMIK} />
          <ellipse cx={-5.4} cy={4.2} rx={1.5} ry={1.9} fill={GOMLEK} stroke="#8a7a5c" strokeWidth={1} vectorEffect="non-scaling-stroke" /><ellipse cx={5.4} cy={4.2} rx={1.5} ry={1.9} fill={GOMLEK} stroke="#8a7a5c" strokeWidth={1} vectorEffect="non-scaling-stroke" />
          <path d={yumusak([[-3.4, -9.6], [3.4, -9.6], [2.4, -4], [0, 0.6], [-2.4, -4]])} {...KEMIK} />
          <Cizgi a={[-14, -13]} b={[14, -13]} renk={MAVI} kalin={0.7} />
        </g>
        <path d={uzuv(kasA, kasB, [2.6, 3, 1.4], [2.2, 1.4, 1])} fill={KAS} opacity={0.4 + d.g / 170} stroke="#8f3f35" strokeWidth={1.2} vectorEffect="non-scaling-stroke" />
        {d.b > 0 && (
          <>
            <Siluet yollar={[uzuv(kol(omuzE, el, karsi ? -1 : 1), el, [3.8, 3.8, 2.6])]} /><Siluet yollar={[uzuv(omuzE, kol(omuzE, el, karsi ? -1 : 1), [5, 4.8, 4])]} dolgu={GOMLEK} kenar={KUMAS_CIZGI} />
            <path d={`M${elX} 2V91`} stroke="#8a5d40" strokeWidth={2} strokeLinecap="round" /><rect x={elX - 1.8} y={89} width={3.6} height={3} rx={0.8} fill="#39424e" /><path d={`M${elX - 5} 1.4H${elX + 5}`} stroke="#8a5d40" strokeWidth={2.6} strokeLinecap="round" /><Siluet yollar={[yumusak([[elX - 4, -2.6], [elX, -3.6], [elX + 4, -2.6], [elX + 4.2, 1.6], [elX, 3], [elX - 4.2, 1.6]])]} />
          </>
        )}
      </g>
      <Mafsal o={P(K)} />
      <line x1={X(-21)} y1={egim(-21)} x2={X(41)} y2={egim(41)} stroke="#c9a97a" strokeWidth={9} strokeLinecap="round" />
      <path d={`M${X(0)} ${y0 + 5}l${s1(Math.min(13, ku * 3.6))} ${s1(Math.min(24, ku * 6.6))}h${s1(-2 * Math.min(13, ku * 3.6))}z`} fill={ZEMIN} stroke={YAZI} strokeWidth={2} />
      <Ok a={[X(-5), egim(-5) + 4]} b={[X(-5), egim(-5) + 4 + f(b.F)]} renk={SEFTALI} kalin={5} />
      <Ok a={[X(10), egim(10) + 4]} b={[X(10), egim(10) + 4 + f(b.W)]} renk={YAZI} kalin={4} />
      <Ok a={[X(0), y0 - 8 - f(b.J)]} b={[X(0), y0 - 6]} renk={MOR} kalin={5} />
      {b.C > 0 && <Ok a={[X(bx), egim(bx) - 5]} b={[X(bx), egim(bx) - 13 - f(b.C) * 2]} renk={MAVI} kalin={4} />}
      {[[-5, 0, 13], [0, 10, 13], ...(b.C > 0 ? [[Math.min(0, bx), Math.max(0, bx), 27]] : [])].map(([p, q, h], i) => <Cizgi key={i} a={[X(p), y0 - h]} b={[X(q), y0 - h]} renk={YESIL} kalin={2} kesikli />)}
      {ku > 4 && [[-2.5, 13, 5], [5, 13, 10], ...(b.C > 0 ? [[bx * 0.62, 27, Math.abs(bx)]] : [])].map(([cm, h, v]) => <Yazi key={v} x={X(cm)} y={y0 - h - 10} boy={11} renk={YESIL}>{v}</Yazi>)}
      <Yazi x={X(-5)} y={egim(-5) + f(b.F) + 18} renk={SEFTALI} hiza="end">abduktor</Yazi><Yazi x={X(10) + 4} y={egim(10) + f(b.W) + 18} hiza="start">ağırlık</Yazi><Yazi x={X(0)} y={y0 - 20 - f(b.J)} renk={MOR}>eklem kuvveti</Yazi>
      {b.C > 0 && <Yazi x={X(bx) + (karsi ? 6 : 0)} y={egim(bx) - 26 - f(b.C) * 2} renk={MAVI} hiza={karsi ? "end" : "middle"}>baston</Yazi>}
      {d.b > 0 && <Tutamac x={P(el)[0]} y={P(el)[1]} r={5} tasi={(px, py) => { const x = T(px, py)[0]; if (Math.abs(x) > 12) ayarla("b", x > 0 ? 1 : 2); }} />}
    </>
  );
}

// ---- 7. Denge ----
function Denge({ d, en, boy }: CizimProps) {
  const k = denge(d), ic = k.pay >= 0, bol = en * 0.52, renk = ic ? YESIL : KIRMIZI, yan = sahne(bol - 8, boy - 6, [-34, 92], [-188, 8], 4), ust = sahne(en - bol - 8, boy, [-46, 46], [-58, 24], bol), P = ([x, y]: N) => yan.P([x, y]), Y = (n: [number, number, number]): N => [n[0], -n[1]], U = ([x, z]: N): N => ust.P([z, -x]);
  const omuz = Y(k.omuz), el = Y(k.el), kalca: N = [2, -90], D = orta(omuz, el, 30, 29, 1), t = d.t * der, bas = topla(Y(k.bas), [2, -4]), taban = [Math.min(...k.yuzey.map((n) => n[0])), Math.max(...k.yuzey.map((n) => n[0]))], am = P([k.am[0], -k.am[1]]), amU = U([k.am[0], k.am[2]]);
  const ayak = (s: number) => { const z = (s * d.a) / 2; return yumusak(([[TOPUK, 0], [TOPUK + 2, -3], [4, -2.6], [13, -4.4 * (s > 0 ? 1.05 : 0.95)], [18, -3], [PARMAK_UCU, s > 0 ? -1.6 : 1.6], [18, 3], [13, 4.4 * (s > 0 ? 0.95 : 1.05)], [4, 2.6], [TOPUK + 2, 3]] as N[]).map(([x, y]): N => [z + kis(y, -AYAK_EN / 2, AYAK_EN / 2), -x])); };
  const tut: N = d.b === 1 ? [24, -78] : [30, -84], tutDirsek = orta(omuz, tut, 30, 32, 1);
  return (
    <>
      <Zemin x1={P([-30, 0])[0]} x2={P([90, 0])[0]} y={P([0, 0])[1]} />
      <g transform={yan.g}>
        {d.b === 2 && <g stroke="#8b95a3" strokeWidth={2.2} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M-5 -1L4 -84H32L40 -1M0 -42H36" /></g>}
        {d.b === 1 && <path d="M24 -1V-76M18 -78H29" stroke="#8a5d40" strokeWidth={2.4} fill="none" strokeLinecap="round" />}
        {d.b > 0 && <><Siluet yollar={[ustKol(omuz, tutDirsek), onKol(tutDirsek, tut)]} dolgu={TEN_ARKA} /><Yumruk o={tut} a={yonu(tutDirsek, tut)} /></>}
        <Siluet yollar={[uyluk(kalca, [3, -48]), baldir([3, -48], [0, -8])]} dolgu={PANTOLON} kenar={KUMAS_CIZGI} /><AyakYan o={[0, -8]} />
        <Siluet yollar={[uzuv(topla(omuz, [2 * Math.sin(t), -4]), topla(bas, [-2 * Math.cos(t), 7]), [5.4, 5, 5.2])]} />
        <Siluet yollar={[uzuv(topla(kalca, [0, 3]), topla(omuz, [0, -1]), [9, 10.5, 10, 11.5, 11, 6.5], [11.5, 9.5, 8, 9.5, 10, 6.5])]} dolgu={GOMLEK} kenar={KUMAS_CIZGI} />
        <BasYan o={bas} a={d.t * 0.7} />
        <Siluet yollar={[onKol(D, el)]} /><Siluet yollar={[ustKol(omuz, D)]} dolgu={GOMLEK} kenar={KUMAS_CIZGI} />
        {d.y > 0 && <g transform={`translate(${el.map(s1).join(" ")})`}><path d="M-5 9Q-5 0 0 0T5 9" fill="none" stroke="#5a3d2b" strokeWidth={1.4} /><path d={`M${-6 - d.y * 0.2} 8H${6 + d.y * 0.2}L${7 + d.y * 0.25} ${20 + d.y * 0.5}H${-7 - d.y * 0.25}Z`} fill="#d2a468" stroke="#7d5a34" strokeWidth={1.6} vectorEffect="non-scaling-stroke" /></g>}
        <Yumruk o={el} a={yonu(D, el)} />
      </g>
      <Cizgi a={P([taban[0], 0])} b={P([taban[1], 0])} renk={MAVI} kalin={6} />
      <Cizgi a={am} b={[am[0], P([0, 0])[1]]} renk={renk} kalin={2.5} kesikli /><Nokta x={am[0]} y={am[1]} renk={renk} r={8} /><path d={`M${am[0] - 8} ${am[1]}H${am[0] + 8}M${am[0]} ${am[1] - 8}V${am[1] + 8}`} stroke={ZEMIN} strokeWidth={1.5} />
      <path d={`M${k.yuzey.map(U).join("L")}Z`} fill={ic ? MAVI_SOLUK : SEFTALI_SOLUK} stroke={MAVI} strokeWidth={2.5} strokeLinejoin="round" />
      <g transform={ust.g}>
        {[-1, 1].map((s) => <path key={s} d={ayak(s)} fill={PABUC} stroke={KUMAS_CIZGI} strokeWidth={1.5} vectorEffect="non-scaling-stroke" />)}
        {k.uclar.map(([x, z], i) => <circle key={i} cx={z} cy={-x} r={1.9} fill="#8a5d40" stroke={KUMAS_CIZGI} strokeWidth={1.5} vectorEffect="non-scaling-stroke" />)}
        <ellipse cx={s1(k.omuz[2])} cy={s1(-k.omuz[0])} rx={20} ry={8} fill={SOLUK} opacity={0.16} /><circle cx={s1(k.bas[2])} cy={s1(-k.bas[0])} r={8} fill={SOLUK} opacity={0.22} />
      </g>
      <Cizgi a={amU} b={U(k.yakin)} renk={renk} kalin={3} /><Nokta x={amU[0]} y={amU[1]} renk={renk} r={7} />
      <Yazi x={bol + (en - bol) / 2} y={18} renk={SOLUK}>üstten</Yazi><Yazi x={bol + (en - bol) / 2} y={boy - 16} renk={MAVI}>destek yüzeyi</Yazi>
    </>
  );
}

// ---- 8. Yürüyüş ----
function Yuruyus({ d, en, boy, ayarla }: CizimProps) {
  const p = d.p, w = en * (en > 620 ? 0.52 : 0.47), y = bacakPozu(p, d.a), z = bacakPozu(p + 50, d.a), kos = Math.cos((2 * Math.PI * p) / 100), { P, u, g } = sahne(w, boy - 10, [-52, 46], [-92, 100]);
  // Kamera pelvisle ilerler: yer karoları ve ayak izleri kayar, yere basan ayak karosunda kalır
  const kam = y.yerX - 2.5 * kos, yer = y.yuk, kayma = 100 - 6 - yer - 1, H1: N = [2.5 * kos, kayma], H2: N = [-2.5 * kos, kayma], zem = P([0, kayma + yer])[1];
  const X = (wx: number) => P([wx - kam, 0])[0], omuz: N = [1.5, kayma - 49], salla = (s: number) => { const a = -24 * kos * s + 4, D = topla(omuz, asagi(a, 29)); return { D, el: topla(D, asagi(a + 22 + 10 * kos * -s, 25)), a: a + 22 + 10 * kos * -s }; };
  const kolY = salla(1), kolU = salla(-1), bacak = (H: N, k: typeof y, renk: string) => { const D = topla(H, k.diz), B = topla(H, k.bilek); return <><Siluet yollar={[uyluk(H, D), baldir(D, B)]} dolgu={renk} kenar={KUMAS_CIZGI} /><AyakYan o={B} egim={k.egim} parmak={k.parmak} dolgu={renk === PANTOLON_ARKA ? "#c3ccd7" : PABUC} /></>; };
  const el = (k: typeof kolY) => <Siluet yollar={[onKol(k.D, k.el), uzuv(k.el, topla(k.el, asagi(k.a + 14, 8)), [2.7, 3, 1.6])]} />;
  const karo = 32, gx = w + 34, gw = en - gx - 14, ara = 22, h = (boy - 48 - 3 * ara) / 3, x = (q: number) => gx + (q / 100) * gw;
  const egriler: [string, (q: number) => number, number, number][] = [["Kalça", KALCA, -20, 40], ["Diz", DIZ, -5, 70], ["Ayak bileği", AYAK_BILEGI, -25, 20]];
  return (
    <>
      <clipPath id="yuruyus-yer"><rect x={4} y={0} width={w - 4} height={boy} /></clipPath>
      <g clipPath="url(#yuruyus-yer)">
        {Array.from({ length: 12 }, (_, i) => { const n = Math.floor(kam / karo) - 5 + i; return <rect key={n} x={X(n * karo)} y={zem} width={karo * u} height={12} fill={n % 2 ? KENAR : ACIK} stroke={KENAR} />; })}
        {[-1, 0, 1, 2].flatMap((n) => [[n * 2 * d.a, PANTOLON], [(2 * n + 1) * d.a, PANTOLON_ARKA]] as [number, string][]).map(([wx, r]) => <rect key={wx} x={X(wx + TOPUK)} y={zem + 3} width={(PARMAK_UCU - TOPUK) * u} height={5} rx={2.5} fill={r} />)}
      </g>
      <g transform={g}>
        {el(kolU)}<Siluet yollar={[ustKol(omuz, kolU.D)]} dolgu={GOMLEK_ARKA} kenar={KUMAS_CIZGI} />
        {bacak(H2, z, PANTOLON_ARKA)}{bacak(H1, y, PANTOLON)}
        <Siluet yollar={[uzuv(topla(omuz, [0, -4]), topla(omuz, [2.4, -14]), [5.4, 5, 5.2])]} />
        <Siluet yollar={[uzuv([0, kayma + 3], topla(omuz, [0, -1]), [8.6, 10, 9.6, 11, 10.5, 6], [11, 9.5, 8, 9.5, 10, 6.5])]} dolgu={GOMLEK} kenar={KUMAS_CIZGI} />
        <BasYan o={topla(omuz, [4, -24])} />
        {el(kolY)}<Siluet yollar={[ustKol(omuz, kolY.D)]} dolgu={GOMLEK} kenar={KUMAS_CIZGI} />
      </g>
      {[H1, topla(H1, y.diz), topla(H1, y.bilek)].map((n, i) => <Mafsal key={i} o={P(n)} />)}
      {egriler.map(([ad, f, a, b], i) => {
        const y0 = 22 + i * (h + ara), Y = (v: number) => y0 + ((b - v) / (b - a)) * h, v = f(p % 100);
        return (
          <g key={ad}>
            <rect x={x(0)} y={y0} width={x(62) - x(0)} height={h} fill={MAVI_SOLUK} /><rect x={x(62)} y={y0} width={x(100) - x(62)} height={h} fill={ACIK} opacity={0.6} />
            <Cizgi a={[x(0), Y(0)]} b={[x(100), Y(0)]} />
            {[Math.ceil(a / 20) * 20, Math.floor(b / 20) * 20].filter((q) => q).concat(0).map((q) => <text key={q} x={gx - 5} y={Y(q)} dy=".35em" fontSize={11} textAnchor="end" fill={SOLUK}>{say(q)}</text>)}
            <path d={"M" + Array.from({ length: 101 }, (_, q) => `${x(q).toFixed(1)} ${Y(f(q % 100)).toFixed(1)}`).join("L")} fill="none" stroke={MAVI} strokeWidth={2.5} strokeLinejoin="round" />
            <Yazi x={x(0)} y={y0 - 10} hiza="start" boy={12}>{ad}</Yazi>
            <Nokta x={x(p)} y={Y(v)} r={5.5} />
          </g>
        );
      })}
      <Cizgi a={[x(p), 22]} b={[x(p), 22 + 3 * h + 2 * ara]} renk={SEFTALI} kalin={2} kesikli />
      <Yazi x={x(31)} y={boy - 14} boy={12} renk={MAVI}>duruş</Yazi><Yazi x={x(81)} y={boy - 14} boy={12} renk={SOLUK}>salınım</Yazi>
      <Tutamac x={x(p)} y={22 + 3 * h + 2 * ara + 6} r={6} tasi={(px) => ayarla("p", ((px - gx) / gw) * 100)} />
    </>
  );
}

const CIZIMLER: Record<string, ComponentType<CizimProps>> = {
  "kin/ritim": Ritim, "kin/dirsek": Dirsek, "kin/tenodez": Tenodez, "kin/kavrama": Kavrama, "kin/bel": Bel, "kin/baston": Baston, "kin/denge": Denge, "kin/yuruyus": Yuruyus,
};

export default function Kinezyoloji(p: AracOzellikleri) {
  return <DeneyMasasi {...p} deney={KINEZYOLOJI[p.anahtar]} Cizim={CIZIMLER[p.anahtar]} />;
}
