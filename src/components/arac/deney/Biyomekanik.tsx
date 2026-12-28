"use client";

import { useEffect, useRef, type ComponentType } from "react";
import { aktif, BIYOMEKANIK, DUZLEMLER, EKSENLER, gerilme, HAREKETLER, hareketAcisi, hizCarpani, kaldirac, kas, kasilma, kayma, moment, ONKOL_KM, ORNEKLER, pasif, SINIR, YARICAP } from "@/lib/arac/deneyler/biyomekanik";
import DeneyMasasi from "../DeneyMasasi";
import type { AracOzellikleri } from "../AracPenceresi";
import { Cizgi, Egri, Grafik, MAVI, MAVI_SOLUK, Nokta, Ok, say, SEFTALI, SEFTALI_SOLUK, SOLUK, Tutamac, YAZI, Yazi, Zemin, ZEMIN, type CizimProps } from "./ortak";

type N = [number, number];
type V = [number, number, number];
const der = Math.PI / 180;
const YESIL = "#2f9e77", MOR = "#8d78c9", KIRMIZI = "#d0554f", KEMIK = "#f3e6cf", KEMIK_C = "#8a7a5c", KAS = "#d9776a", KAS_C = "#a94b40", TEN = "#ecc4a2", TEN_C = "#b98460", KIKIRDAK = "#a9d3e8", GIYSI = "#7fa8d3", GIYSI_C = "#4b76a5";

/** Noktalardan geçen yumuşak eğri (Catmull-Rom); `kapali`: son nokta başa bağlanır */
function yumusak(p: N[], kapali = true): string {
  const n = p.length, al = (i: number) => (kapali ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let s = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
  for (let i = 0; i < (kapali ? n : n - 1); i++) {
    const [a, b, c, e] = [al(i - 1), al(i), al(i + 1), al(i + 2)];
    s += `C${[b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6, c[0], c[1]].map((x) => x.toFixed(1)).join(" ")}`;
  }
  return s + (kapali ? "Z" : "");
}
/** Eksen boyunca (uzaklık, alt yarı kalınlık, üst yarı kalınlık) verilen uzvun dış çizgisi */
const uzuv = (l: [number, number, number][]): N[] => [...l.map(([s, , u]): N => [s, u]), ...[...l].reverse().map(([s, a]): N => [s, -a])];
const Sekil = ({ p, P, dolgu, cizgi, opak }: { p: N[]; P: (a: number, b: number) => N; dolgu: string; cizgi: string; opak?: number }) => <path d={yumusak(p.map(([a, b]) => P(a, b)))} fill={dolgu} stroke={cizgi} strokeWidth={1.6} strokeLinejoin="round" opacity={opak} />;

// ---- Düzlem ve eksen: üç boyutlu figür (cm; x: kişinin solu, y: yukarı, z: ön) ----
type Halka = [y: number, rx: number, rz: number, ox?: number, oz?: number];
type Renk = [number, number, number];
type Parca = { yuz: { k: V[]; r: Renk }[]; T: (p: V) => V };
const ten3: Renk = [236, 194, 160], giysi3: Renk = [104, 152, 206], sort3: Renk = [62, 88, 130], sac3: Renk = [84, 60, 48];
const ara = (l: Halka[]) => l.slice(0, -1).flatMap((h, i) => [0, 1].map((k): Halka => {
  const t = k / 2, a = l[Math.max(0, i - 1)], c = l[i + 1], e = l[Math.min(l.length - 1, i + 2)];
  const g = (j: number) => { const [p, q, r, s] = [a[j] ?? 0, h[j] ?? 0, c[j] ?? 0, e[j] ?? 0]; return q + 0.5 * t * (r - p + t * (2 * p - 5 * q + 4 * r - s + t * (3 * (q - r) + s - p))); };
  return [h[0] + (c[0] - h[0]) * t, Math.max(0.05, g(1)), Math.max(0.05, g(2)), g(3), g(4)];
})).concat([l[l.length - 1]]);
/** Halkalardan kapalı yüzey; halkalar yukarıdan aşağıya sıralı */
function boru(halkalar: Halka[], renk: Renk | ((p: V) => Renk), n = 20): Parca["yuz"] {
  const l = ara(halkalar).map(([y, rx, rz, ox = 0, oz = 0]) => Array.from({ length: n }, (_, i): V => { const t = (i / n) * 2 * Math.PI; return [ox + rx * Math.cos(t), y, oz + rz * Math.sin(t)]; }));
  return l.slice(1).flatMap((h, i) => h.map((_, j) => { const j2 = (j + 1) % n, k = [l[i][j], l[i][j2], h[j2], h[j]]; return { k, r: typeof renk === "function" ? renk(k[0]) : renk }; }));
}
/** Ortak köşeler bir kez dönüştürülür */
const bellekli = <T,>(f: (p: V) => T) => { const m = new Map<V, T>(); return (p: V): T => { let q = m.get(p); if (q === undefined) m.set(p, (q = f(p))); return q; }; };
const yer = (yuz: Parca["yuz"], T: (p: V) => V) => { const t = bellekli(T); return yuz.map((f) => ({ ...f, k: f.k.map(t) })); };
const topla = (a: V, b: V): V => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const don = (eksen: 0 | 1 | 2, aci: number, o: V) => {
  const c = Math.cos(aci * der), s = Math.sin(aci * der);
  return ([x, y, z]: V): V => { const [a, b, e] = [x - o[0], y - o[1], z - o[2]]; return topla(o, eksen === 0 ? [a, b * c - e * s, b * s + e * c] : eksen === 1 ? [a * c + e * s, b, e * c - a * s] : [a * c - b * s, a * s + b * c, e]); };
};
const BAS = boru([[177, 0.1, 0.1, 0, -1], [176, 3.6, 4.8, 0, -1], [172, 6.5, 8.4, 0, -0.6], [167, 7.6, 9.6], [162, 7.1, 9, 0, 0.6], [157, 5.9, 7.6, 0, 1.6], [153.5, 4.1, 5.6, 0, 3], [152, 1.6, 2.4, 0, 4], [151.8, 0.1, 0.1, 0, 4]], ([x, y, z]) => (y > 171.5 || (z < 3 - (y < 163 ? (163 - y) * 0.8 : 0) && y > 154 && Math.abs(x) >= 0 && z < (y - 158) * 0.5) ? sac3 : ten3), 28);
const BURUN = boru([[165.5, 0.5, 0.5, 0, 9.3], [162, 1.1, 1.5, 0, 9.9], [160.2, 1.5, 1.7, 0, 10.2], [159.4, 0.2, 0.2, 0, 9.4]], ten3, 10);
const KULAK = [-1, 1].flatMap((s) => boru([[165.5, 0.2, 0.3, 7.4 * s, 0], [164, 1, 1.8, 7.7 * s, -0.4], [160.5, 0.8, 1.4, 7.2 * s, 0.2], [159, 0.2, 0.3, 6.8 * s, 0.6]], ten3, 10));
const GOVDE = boru([[156, 0.1, 0.1, 0, 0.5], [155.8, 5, 5.4, 0, 0.5], [150, 5.5, 5.8], [147.5, 9, 6.4], [145, 15, 7.6], [140, 18, 9.4], [133, 17.6, 11], [124, 16.4, 11, 0, 0.4], [113, 14.2, 9.6, 0, 0.4], [105, 14, 9.6, 0, 0.3], [97, 16, 10.6, 0, -0.4], [90, 17.4, 11.6, 0, -1.2], [83, 16.6, 10.8, 0, -0.8], [78, 11, 8], [77, 0.1, 0.1]], ([, y]) => (y > 148.5 ? ten3 : y > 98 ? giysi3 : sort3), 28);
const UST_KOL = boru([[5.6, 0.1, 0.1, -1.6], [5, 2.4, 3, -1.4], [3, 4.7, 5.2, -0.6], [-1.5, 6, 6.4], [-7, 5.9, 6.1], [-13, 5, 5.6], [-13.4, 4.5, 5], [-22, 4.1, 4.5], [-29, 3.9, 3.9], [-32, 2.8, 2.8], [-33, 0.1, 0.1]], ([, y]) => (y > -13.2 ? giysi3 : ten3));
const parmak = (x: number, y: number, b: number) => boru([[y, 0.9, 0.9, x], [y - b * 0.55, 0.85, 0.85, x, 0.5], [y - b, 0.65, 0.65, x, 1], [y - b - 0.4, 0.1, 0.1, x, 1]], ten3, 8);
/** Sol önkol ve el, avuç öne (anatomik duruş): başparmak dışta (+x) */
const ONKOL = [...boru([[3, 0.1, 0.1], [2.6, 2.6, 2.6], [0, 3.9, 3.9], [-5, 4.7, 4.3], [-12, 4, 3.6], [-20, 2.9, 2.3], [-25, 2.7, 1.9], [-28.5, 3.9, 1.7], [-33, 4.2, 1.6], [-35, 3.6, 1.3], [-35.6, 0.1, 0.1]], ten3),
  ...parmak(-3, -34, 6), ...parmak(-1, -34.6, 7.4), ...parmak(1, -34.6, 7.8), ...parmak(3, -34, 7), ...boru([[-27, 1.3, 1.2, 2.6, 0.3], [-31, 1.2, 1.1, 5.4, 1], [-35, 0.9, 0.9, 6.6, 1.4], [-36, 0.1, 0.1, 6.8, 1.4]], ten3, 8)];
const UYLUK = boru([[7, 0.1, 0.1], [6, 6, 7], [0, 9, 10], [-10, 9, 9.6], [-21, 7.9, 8.6], [-21.4, 7.3, 8], [-32, 6.1, 6.7, 0, 0.3], [-40, 5.4, 5.8, 0, 0.4], [-45, 4.4, 4.6], [-46, 0.1, 0.1]], ([, y]) => (y > -21.2 ? sort3 : ten3));
const BACAK = boru([[4, 0.1, 0.1], [3.4, 4, 4], [0, 5.2, 5.4, 0, 0.4], [-7, 5.1, 5.5, 0, -0.7], [-13, 5.2, 6, 0, -1.4], [-22, 4.2, 4.7, 0, -1], [-31, 3, 3.4, 0, -0.4], [-38, 3, 3.5], [-41, 2.6, 3], [-42, 0.1, 0.1]], ten3);
/** Ayak bileği merkezinden; ekseni öne uzanır */
const AYAK = yer(boru([[-6.6, 0.1, 0.1, 0, 2], [-6, 2.4, 2.2, 0, 2], [-2, 3.3, 3.6, 0, 1.1], [3, 3.4, 3.7, 0, 1], [8, 4, 2.7, 0.3, 2.1], [13, 4.6, 1.9, 0.5, 3], [17, 4.2, 1.4, 0.5, 3.4], [19.4, 2.6, 0.9, 0.2, 3.9], [20, 0.1, 0.1, 0, 4]], ten3, 16), ([x, y, z]) => [x, -z - 0.3, y]);
const ayna = (yuz: Parca["yuz"]) => yer(yuz, ([x, y, z]) => [-x, y, z]).map((f) => ({ ...f, k: f.k.reverse() }));
const [SAG_UST, SAG_ON, SAG_UYLUK, SAG_BACAK, SAG_AYAK] = [UST_KOL, ONKOL, UYLUK, BACAK, AYAK].map(ayna);
const OMUZ: V = [19, 140, 0], KALCA: V = [9.5, 89, 0], DIZ = -43;
/** Görünen yükseklik aralığı ve hareketin merkezi, izi sürülen nokta */
const SAHNE: { y: N; o: V; uc: V }[] = [
  { y: [66, 184], o: [22, 111, 0], uc: [28, 74, 1] }, { y: [-6, 118], o: [9.5, 46, 0], uc: [9.5, 0, 14] }, { y: [66, 216], o: OMUZ, uc: [29, 68, 0] }, { y: [-6, 130], o: KALCA, uc: [9.5, 0, 6] },
  { y: [62, 186], o: [0, 96, 0], uc: [0, 180, 0] }, { y: [116, 186], o: [0, 158, 0], uc: [0, 158, 20] }, { y: [62, 186], o: [0, 122, 0], uc: [0, 122, 26] }, { y: [70, 186], o: OMUZ, uc: [20, 111, 44] },
];
function pozisyon(h: number, aci: number) {
  const dirsek = h === 0 ? aci : h === 7 ? 90 : 4, acik = h === 2 ? aci + 8 : h === 7 ? 4 : 8, ayir = h === 3 ? aci : 3;
  // Gövde: rotasyonda yukarı doğru artan burulma, yana eğilmede yay boyunca bükülme
  const govde = h === 6 ? (p: V) => don(1, aci * Math.max(0, Math.min(1, (p[1] - 90) / 45)), [0, 0, 0])(p)
    : h === 4 && aci > 0 ? ([x, y, z]: V): V => { const s = Math.min(46, Math.max(0, y - 94)), f = (aci * der * s) / 46, R = 46 / (aci * der); return [R * (1 - Math.cos(f)) + x * Math.cos(f) + (y - 94 - s) * Math.sin(f), 94 + R * Math.sin(f) - x * Math.sin(f) + (y - 94 - s) * Math.cos(f), z]; }
    : (p: V) => p;
  const kolu = (sol: boolean) => {
    const a = sol ? acik : 8, b = sol ? dirsek : 4, dis = sol && h === 7 ? aci : 0, om = don(2, a, OMUZ), dr = don(1, dis, OMUZ), e = don(0, -b, [OMUZ[0], OMUZ[1] - 29, 0]);
    return { ust: (p: V) => om(dr(topla(p, OMUZ))), on: (p: V) => om(dr(e(topla(p, [OMUZ[0], OMUZ[1] - 29, 0])))) };
  };
  const bacagi = (sol: boolean) => { const k = don(2, sol ? ayir : 3, KALCA), dz: V = [KALCA[0], KALCA[1] + DIZ, 0], b = don(0, sol && h === 1 ? aci : 0, dz); return { u: (p: V) => k(topla(p, KALCA)), b: (p: V) => k(b(topla(p, dz))), a: (p: V) => k(b(topla(p, [dz[0], dz[1] - 40.5, 0]))) }; };
  const bas = (p: V) => govde(don(1, h === 5 ? aci : 0, [0, 0, 0])(p));
  const [k1, k2, b1, b2] = [kolu(true), kolu(false), bacagi(true), bacagi(false)], ayn = (T: (p: V) => V) => ([x, y, z]: V): V => { const q = T([-x, y, z]); return govde([-q[0], q[1], q[2]]); }, g = (T: (p: V) => V) => (p: V) => govde(T(p));
  const parcalar: Parca[] = [
    { yuz: GOVDE, T: govde }, { yuz: BAS, T: bas }, { yuz: BURUN, T: bas }, { yuz: KULAK, T: bas },
    { yuz: UST_KOL, T: g(k1.ust) }, { yuz: ONKOL, T: g(k1.on) }, { yuz: SAG_UST, T: ayn(k2.ust) }, { yuz: SAG_ON, T: ayn(k2.on) },
    { yuz: UYLUK, T: b1.u }, { yuz: BACAK, T: b1.b }, { yuz: AYAK, T: b1.a }, { yuz: SAG_UYLUK, T: ayn(b2.u) }, { yuz: SAG_BACAK, T: ayn(b2.b) }, { yuz: SAG_AYAK, T: ayn(b2.a) },
  ];
  // İzi sürülen nokta
  const uc = ((): V => {
    if (h === 0) return k1.on([1, -40, 0.5]);
    if (h === 7) return k1.on([1, -44, 0.5]);
    if (h === 2) return k1.on([1, -44, 0.5]);
    if (h === 1 || h === 3) return b1.a([0, -5, 6]);
    return (h === 5 ? bas : govde)(SAHNE[h].uc);
  })();
  return { parcalar, uc, bas };
}
/** Çokgenin düzlemin s tarafında kalan bölümü */
const kes = (k: V[], e: number, o: number, s: number): V[] => k.every((a) => (a[e] - o) * s >= 0) ? k : k.every((a) => (a[e] - o) * s <= 0) ? [] : k.flatMap((a, i) => {
  const b = k[(i + 1) % k.length], da = (a[e] - o) * s, db = (b[e] - o) * s, c = da * db < 0 ? [a.map((x, j) => x + ((b[j] - x) * da) / (da - db)) as V] : [];
  return da >= 0 ? [a, ...c] : c;
});
function Duzlem({ d, en, boy }: CizimProps) {
  const s = SAHNE[d.h], aci = hareketAcisi(d), { parcalar, uc, bas } = pozisyon(d.h, aci), P = 14 * der, B = d.b * der;
  const u = Math.min((boy - 8) / (s.y[1] - s.y[0]), en / 118), my = (s.y[0] + s.y[1]) / 2;
  const bak = ([x, y, z]: V): V => { const a = x * Math.cos(B) - z * Math.sin(B), b = x * Math.sin(B) + z * Math.cos(B); return [a, y * Math.cos(P) - b * Math.sin(P), y * Math.sin(P) + b * Math.cos(P)]; };
  const taban = bak([0, my, 0])[1], kay = bak(s.o)[0] * 0.5, X = (p: V): N => { const q = bak(p); return [en / 2 + (q[0] - kay) * u, boy / 2 - (q[1] - taban) * u]; };
  const nEks = [0, 2, 1][d.d], goz: V = [Math.sin(B) * Math.cos(P), Math.sin(P), Math.cos(B) * Math.cos(P)], yakinTaraf = goz[nEks] >= 0 ? 1 : -1;
  const isik: V = [Math.sin(B - 0.6) * 0.75, 0.55, Math.cos(B - 0.6) * 0.75];
  const cizilecek = parcalar.map(({ yuz, T }) => {
    const tasi = bellekli(T), nokta = bellekli((v) => X(v).map((t) => t.toFixed(1)).join(" "));
    const on = new Map<string, string>(), arka = new Map<string, string>();
    let derin = 0;
    for (const f of yuz) {
      const k = f.k.map(tasi);
      derin += bak(k[0])[2];
      const [a, b, c] = [k[0], k[1], k[2]], e = k[3], p = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], q = [e[0] - b[0], e[1] - b[1], e[2] - b[2]];
      const n = [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]], l = Math.hypot(...n) || 1;
      if (n[0] * goz[0] + n[1] * goz[1] + n[2] * goz[2] <= 0) continue;
      const g = Math.round((0.72 + 0.34 * Math.max(-0.4, (n[0] * isik[0] + n[1] * isik[1] + n[2] * isik[2]) / l)) * 32) / 32, renk = `rgb(${f.r.map((x) => Math.min(255, Math.round(x * g))).join()})`;
      for (const [m, taraf] of [[on, yakinTaraf], [arka, -yakinTaraf]] as const) { const c2 = kes(k, nEks, s.o[nEks], taraf); if (c2.length > 2) m.set(renk, (m.get(renk) ?? "") + "M" + c2.map(nokta).join("L") + "Z"); }
    }
    return { on, arka, derin: derin / yuz.length };
  }).map((c, i) => ({ ...c, derin: c.derin + (i === 2 || i === 3 ? 6 : 0) })).sort((a, b) => a.derin - b.derin);
  const ciz = (taraf: "on" | "arka") => cizilecek.map((c, i) => <g key={i}>{[...c[taraf]].map(([r, yol]) => <path key={r} d={yol} fill={r} stroke={r} strokeWidth={0.8} />)}</g>);
  // Seçilen düzlem ve eksen, hareketin merkezinden geçer
  const g = (s.y[1] - s.y[0]) * 0.4, [i1, i2] = [0, 1, 2].filter((i) => i !== nEks), kose = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => { const p = [...s.o] as V; p[i1] += a * g; p[i2] += b * g; return X(p); });
  const eI = [0, 2, 1][d.e], ek = (t: number): V => { const p = [...s.o] as V; p[eI] += t * g * 1.12; return p; }, eY = goz[eI] >= 0 ? 1 : -1, m = X(s.o), uz = X(ek(-eY)), yk = X(ek(eY));
  const iz = Array.from({ length: 31 }, (_, i) => X(pozisyonUc(d.h, i / 30))), k = d.a / 100, ucP = X(uc), yapilan = Array.from({ length: 31 }, (_, i) => X(pozisyonUc(d.h, (i / 30) * k)));
  const cizgi = (l: N[]) => "M" + l.map((p) => p.map((t) => t.toFixed(1)).join(" ")).join("L"), sinirla = (x: number, w: number) => Math.max(w, Math.min(en - w, x));
  const ustKose = kose.reduce((a, b) => ((d.d === 2 ? b[0] < a[0] : b[1] < a[1] - 1 || (Math.abs(b[1] - a[1]) <= 1 && b[0] < a[0])) ? b : a)), dikey = d.e === 2, ucEtiket = yk[1] < uz[1] - 20 ? yk : Math.abs(yk[0] - m[0]) > 4 ? yk : uz, dE = Math.hypot(ucEtiket[0] - m[0], ucEtiket[1] - m[1]) || 1;
  const gozler = [-1, 1].map((t) => { const p = bas([2.9 * t, 164.6, 8.9]), q = bas([4.4 * t, 164.6, 17]); return { p: X(p), gor: (q[0] - p[0]) * goz[0] + (q[1] - p[1]) * goz[1] + (q[2] - p[2]) * goz[2] > 2.2, on: (p[nEks] - s.o[nEks]) * yakinTaraf >= 0 }; });
  const goz_ = (on: boolean) => gozler.map((q, i) => q.gor && q.on === on && <circle key={i} cx={q.p[0]} cy={q.p[1]} r={0.95 * u} fill="#2b2320" />);
  return (
    <>
      <Ok a={m} b={uz} renk={MOR} kalin={4} />{dikey && <Ok a={m} b={yk} renk={MOR} kalin={4} />}
      {ciz("arka")}{goz_(false)}
      <path d={`M${kose.map((p) => p.join(" ")).join("L")}Z`} fill={MAVI} fillOpacity={0.26} stroke={MAVI} strokeWidth={2} strokeLinejoin="round" />
      {ciz("on")}{goz_(true)}
      {dikey ? <Cizgi a={uz} b={yk} renk={MOR} kalin={2} kesikli /> : <Ok a={m} b={yk} renk={MOR} kalin={4} />}
      <circle cx={m[0]} cy={m[1]} r={5} fill={MOR} stroke="#fff" strokeWidth={1.5} />
      <path d={cizgi(iz)} fill="none" stroke={SEFTALI} strokeWidth={2} strokeDasharray="4 5" /><path d={cizgi(yapilan)} fill="none" stroke={SEFTALI} strokeWidth={4} strokeLinecap="round" /><Nokta x={ucP[0]} y={ucP[1]} />
      <Yazi x={sinirla(ustKose[0], 40)} y={Math.max(12, ustKose[1] - (d.d === 2 ? 16 : 12))} renk={MAVI}>{DUZLEMLER[d.d].toLocaleLowerCase("tr")}</Yazi>
      <Yazi x={dikey ? ucEtiket[0] + 10 : sinirla(ucEtiket[0] + ((ucEtiket[0] - m[0]) / dE) * 12, 50)} y={Math.max(14, Math.min(boy - 12, ucEtiket[1] + (dikey ? 6 : 18)))} hiza={dikey ? "start" : "middle"} renk={MOR}>{EKSENLER[d.e].toLocaleLowerCase("tr")}</Yazi>
    </>
  );
}
const pozisyonUc = (h: number, k: number) => { const H = HAREKETLER[h]; return pozisyon(h, H.aci * (H.ters ? 1 - k : k)).uc; };

// ---- Yandan kol: dirsek merkezi o, u piksel/cm, a fleksiyon açısı; yapisma: bicepsin dirsekten uzaklığı (cm) ----
const omuzYuk = 30;
function Kol({ o, u, a, yapisma = 4.5, omuz = true }: { o: N; u: number; a: number; yapisma?: number; omuz?: boolean }) {
  const s = Math.sin(a * der), c = Math.cos(a * der);
  const U = (t: number, n: number): N => [o[0] + n * u, o[1] - t * u]; // üst kol: t yukarı, n öne
  const F = (t: number, n: number): N => [o[0] + (t * s + n * c) * u, o[1] + (t * c - n * s) * u]; // önkol: t ele doğru, n avuç yüzüne
  const w = 1 + 0.35 * s, bag = F(yapisma, 1.1), pazu: N[] = [U(omuzYuk - 3, 1.2), U(24, 3.2 * w), U(17, 4.6 * w), U(10, 3.9 * w), [(U(6, 2.2)[0] + bag[0]) / 2 + u * 0.7 * s, (U(6, 2.2)[1] + bag[1]) / 2 - u * 0.6 * s], bag, [(U(5, 1.2)[0] + bag[0]) / 2, (U(5, 1.2)[1] + bag[1]) / 2], U(10, 1.1), U(17, 0.9), U(24, 0.8)];
  return (
    <>
      <Sekil P={U} p={uzuv([[-3.4, 1.4, 1], [-1, 3.9, 2.6], [4, 4.3, 3.6], [12, 5, 5], [20, 5.4, 5.6], [27, 5.6, 6], [32, 5, 5.4], [35, 2.4, 2.6]])} dolgu={TEN} cizgi={TEN_C} />
      <Sekil P={F} p={uzuv([[-3.2, 1.2, 0.8], [-1, 3.6, 2.4], [4, 4, 4.2], [9, 3.9, 4.4], [16, 3.2, 3.4], [23, 2.4, 2.5], [27, 2.4, 2.6], [31, 3.4, 3.2], [36, 3.7, 3.4], [39, 2.6, 2.6]])} dolgu={TEN} cizgi={TEN_C} />
      <Sekil P={U} p={uzuv([[-1.5, 1.4, 1.3], [0.4, 1.9, 1.9], [3, 1.3, 1.2], [8, 1, 1], [22, 1.1, 1.1], [27, 1.6, 1.7], [30, 2.4, 2.4], [32, 1.4, 1.4]])} dolgu={KEMIK} cizgi={KEMIK_C} />
      <Sekil P={F} p={[[-2.3, 0.6], [-1.6, -2.2], [2, -2.3], [10, -1.9], [20, -1.5], [25, -1.2], [25.2, -0.1], [18, -0.4], [9, -0.7], [2.4, -0.6], [1.7, -1.5], [0, -2], [-1.4, -1.1]]} dolgu={KEMIK} cizgi={KEMIK_C} />
      <Sekil P={F} p={[[1.9, -0.6], [1.9, 1.2], [3.2, 1.1], [4.6, 1.3], [8, 0.8], [16, 0.8], [22, 0.9], [25.4, 1.3], [25.5, -0.1], [20, -0.1], [10, -0.1], [4, 0.1]]} dolgu={KEMIK} cizgi={KEMIK_C} />
      <path d={yumusak(pazu)} fill={KAS} fillOpacity={0.88} stroke={KAS_C} strokeWidth={1.4} />
      {/* Yumruk: dört parmak ve başparmak */}
      {[0, 1, 2, 3].map((i) => <Sekil key={i} P={F} p={uzuv([[30.4 + i * 2.1, -1.4 + i * 0.1, 4.2 - i * 0.25], [31.4 + i * 2.1, -0.6, 4.7 - i * 0.25], [32.5 + i * 2.1, -1.4 + i * 0.1, 4 - i * 0.25]])} dolgu={TEN} cizgi={TEN_C} />)}
      {omuz && <Sekil P={U} p={[[17, -6.3], [19, 6.6], [26, 7], [32, 6.2], [36.5, 2.5], [37.5, -3], [33, -7], [25, -7]]} dolgu={GIYSI} cizgi={GIYSI_C} />}
    </>
  );
}
/** Yandan gövde ve boyun, omuz merkezi (0, 0); cm, y yukarı */
const YAN_GOVDE: N[] = [[-4, 7], [-8, 4], [-12, -1], [-14, -8], [-13, -20], [-10, -32], [-12, -44], [-14, -56], [12, -56], [11.5, -44], [11, -32], [12.5, -20], [13, -10], [10, -1], [6.5, 4], [5, 7]];

const YAN_BAS: N[] = [[-5.6, -18], [-5.4, -10], [-7, -4], [-10, 1], [-10.7, 6.5], [-8.6, 12.4], [-3, 15.4], [3, 15], [7.2, 11.8], [8.8, 8], [8.5, 5.4], [9.6, 3.4], [10.9, 1.6], [9.4, 0.7], [9.9, -0.9], [9.2, -2], [9.7, -3.2], [9, -4.6], [9.2, -6.4], [7.2, -7.6], [3.8, -7], [3, -10], [3.6, -18]];

function Agirlik({ x, y, r, kg }: { x: number; y: number; r: number; kg: number }) {
  return <><circle cx={x} cy={y} r={r} fill="#5d6b7e" stroke={ZEMIN} strokeWidth={2} /><circle cx={x} cy={y} r={r * 0.72} fill="none" stroke="#fff" strokeOpacity={0.3} /><text x={x} y={y} dy=".35em" textAnchor="middle" fontSize={Math.max(11, Math.min(14, r * 0.75))} fontWeight={700} fill="#fff">{`${say(kg)} kg`}</text></>;
}

function Moment({ d, en, boy, ayarla }: CizimProps) {
  const grafik = en > 620, w = grafik ? en * 0.56 : en, u = Math.min(boy / 82, w / 78), o: N = [w / 2 - 15 * u, boy * 0.36], s = Math.sin(d.a * der), c = Math.cos(d.a * der), F = (t: number, n = 0): N => [o[0] + (t * s + n * c) * u, o[1] + (t * c - n * s) * u];
  const m = moment(d), elde = d.r >= 32, p = F(d.r, elde ? 1.2 : 0), km = F(ONKOL_KM), R = 11 + d.m * 0.6, kolY = o[1], boyu = (kg: number) => u * (2.5 + kg * 0.5), okP = p[1] + (elde ? R : 8) + boyu(d.m), G = (x: number, y: number): N => [o[0] + x * u, o[1] - (omuzYuk + y) * u];
  const manset = [[-2, -4.6], [-2, 4.8], [2, 4.6], [2, -4.4]].map(([t, n]) => F(d.r + t, n));
  const topl = (a: number) => { const k = moment({ ...d, a }); return k.yuk + k.onkol; }, enc = Math.max(6, topl(90) * 1.25);
  return (
    <>
      <svg width={w} height={boy}>
        <Sekil P={G} p={[...YAN_BAS.map(([x, y]): N => [x + 1, y + 23])]} dolgu={TEN} cizgi={TEN_C} />
        <Sekil P={G} p={YAN_GOVDE} dolgu={GIYSI} cizgi={GIYSI_C} opak={0.75} />
        <Kol o={o} u={u} a={d.a} />
        {d.m > 0 && !elde && <path d={`M${manset.map((q) => q.join(" ")).join("L")}Z`} fill="#5d6b7e" stroke="#5d6b7e" strokeWidth={5} strokeLinejoin="round" />}
        {d.m > 0 && elde && <Agirlik x={p[0]} y={p[1]} r={R} kg={d.m} />}
        <Cizgi a={[km[0], Math.min(km[1], kolY)]} b={[km[0], Math.max(km[1], kolY)]} renk={SOLUK} kesikli />
        <Ok a={km} b={[km[0], km[1] + boyu(0.022 * d.v) + 6]} renk={YAZI} kalin={2.5} />
        {d.m > 0 && <><Cizgi a={[p[0], Math.min(p[1], kolY) - 6]} b={[p[0], Math.max(p[1], kolY) + 6]} renk={SOLUK} kesikli /><Ok a={[p[0], p[1] + (elde ? R : 0)]} b={[p[0], okP]} renk={YAZI} kalin={4} />{!elde && <Yazi x={p[0] + 10} y={okP - 4} hiza="start">{`${say(d.m)} kg`}</Yazi>}</>}
        {m.kol > 1 && <line x1={o[0]} x2={p[0]} y1={kolY} y2={kolY} stroke={YESIL} strokeWidth={4} strokeDasharray="8 5" />}
        {m.kol > 1 && <Yazi x={o[0] + Math.max(m.kol * u, 60) / 2} y={kolY + (d.a > 75 && d.a < 105 ? 8.5 * u + (d.a > 90 ? 0 : 6) : d.a > 90 ? 16 : -14)} renk={YESIL}>{`d = ${say(m.kol, 1)} cm`}</Yazi>}
        <Nokta x={o[0]} y={o[1]} renk={MOR} />
        <Tutamac x={F(43)[0]} y={F(43)[1]} r={6} tasi={(x, y) => { const a = Math.atan2(x - o[0], y - o[1]) / der; ayarla("a", a < -90 ? 140 : Math.max(0, a)); }} />
      </svg>
      {grafik && (
        <g transform={`translate(${w} 0)`}>
          <Grafik en={en - w} boy={boy} x={[0, 145]} y={[0, enc]} xAd="açı (°)" yAd="Dış moment (N·m)">
            {({ X, Y, yol }) => (
              <>
                <Egri d={yol((a) => moment({ ...d, a }).onkol, 0, 140)} renk={SOLUK} kalin={2} kesikli /><Egri d={yol(topl, 0, 140)} />
                <Cizgi a={[X(d.a), Y(0)]} b={[X(d.a), Y(topl(d.a))]} kesikli /><Nokta x={X(d.a)} y={Y(topl(d.a))} />
                <Yazi x={X(70)} y={Y(moment({ ...d, a: 70 }).onkol) - 13} renk={SOLUK} boy={12}>önkol + el</Yazi>
              </>
            )}
          </Grafik>
        </g>
      )}
    </>
  );
}

function Kaldirac({ d, en, boy, ayarla, gorevde }: CizimProps) {
  // Örnek seçilince o örneğin ölçüleri yüklenir; görevde ölçüleri görev verir
  const once = useRef(d.o);
  useEffect(() => { if (once.current === d.o) return; once.current = d.o; const l = ORNEKLER[d.o]; if (l && !gorevde) for (const [a, v] of Object.entries(l)) ayarla(a, v); }, [d.o, gorevde, ayarla]);
  const k = kaldirac(d), u = Math.min((en - 40) / 42, boy / 34), x0 = en / 2 - 20 * u, X = (x: number) => x0 + x * u, egim = d.o === 2 ? Math.tan(20 * der) : 0;
  const alt = boy - 54, Y0 = [boy * 0.44, boy * 0.48, boy * 0.63, boy * 0.52][d.o], B = (x: number): N => [X(x), Y0 - (d.e - x) * u * egim], [e, y, f] = [B(d.e), B(d.y), B(d.f)];
  const L = Math.min(alt - Y0 - 20, boy * 0.28), enc = Math.max(d.W, Number.isFinite(k.F) ? k.F : 0, Number.isFinite(k.R) ? Math.abs(k.R) : 0), uz = (F: number) => (F > 0 ? Math.max(16, (F / enc) * L) : 0);
  const S = (a: number, b: number): N => [e[0] + a * u, e[1] - b * u], t = 20 * der, A = (a: number, b: number): N => S(a * Math.cos(t) - b * Math.sin(t) * -1, b * Math.cos(t) - a * Math.sin(t));
  const sonlu = Number.isFinite(k.F), kasY = d.o ? "kas" : "kuvvet", yukUstten = d.o === 2, aynaR = k.R < 0;
  const satir = (p: number, yy: number, ad: string) => { const yazi = `${ad} ${say(Math.abs(p - d.e))} cm`; return Math.abs(p - d.e) > 0.2 && (
    <g><line x1={X(d.e)} x2={X(p)} y1={yy} y2={yy} stroke={YESIL} strokeWidth={3} strokeDasharray="7 5" />{[d.e, p].map((q) => <Cizgi key={q} a={[X(q), yy - 5]} b={[X(q), yy + 5]} renk={YESIL} kalin={2} />)}
      {Math.abs(X(p) - X(d.e)) > 150 ? <Yazi x={(X(d.e) + X(p)) / 2} y={yy} renk={YESIL} boy={12}>{yazi}</Yazi> : Math.max(X(p), X(d.e)) + 125 < en ? <Yazi x={Math.max(X(p), X(d.e)) + 9} y={yy} hiza="start" renk={YESIL} boy={12}>{yazi}</Yazi> : <Yazi x={Math.min(X(p), X(d.e)) - 9} y={yy} hiza="end" renk={YESIL} boy={12}>{yazi}</Yazi>}</g>); };
  // Yakın etiketler birbirinden uzağa yaslanır
  const yasla = (p: number, q: number) => { const f = p - q; return f && Math.abs(f) < 56 ? { hiza: f > 0 ? "start" as const : "end" as const, k: f > 0 ? -8 : 8 } : { hiza: "middle" as const, k: 0 }; };
  const [hy, hf] = [yasla(y[0], e[0]), yasla(f[0], e[0])], he = yasla(e[0], Math.abs(y[0] - e[0]) < Math.abs(f[0] - e[0]) ? y[0] : f[0]);
  return (
    <>
      {d.o === 1 && <><Sekil P={S} p={YAN_BAS} dolgu={TEN} cizgi={TEN_C} />
        <Sekil P={S} p={[[-1.6, -0.6], [-5, 0.2], [-8.6, 2], [-9.4, 6.5], [-7.6, 11.3], [-2.8, 14], [2.6, 13.6], [6.4, 10.6], [7.8, 7.4], [7.3, 4.6], [6.6, 2], [7.4, 0], [7.2, -1.6], [4, -1.6], [2, -0.4]]} dolgu={KEMIK} cizgi={KEMIK_C} opak={0.85} />
        <Sekil P={S} p={[[7.6, -2.4], [8.2, -5.6], [6.4, -6.6], [2.6, -4.6], [1.2, -0.4], [2.6, 0.2], [3.6, -2.6]]} dolgu={KEMIK} cizgi={KEMIK_C} opak={0.85} />
        <path d={yumusak([S(5, 6.8), S(7, 7), S(7, 4.6), S(5.2, 4.4)])} fill={TEN_C} opacity={0.55} />
        {[0, 1, 2, 3, 4, 5].map((i) => <Sekil key={i} P={S} p={[[-1.4, -1.4 - i * 2.7], [1.5, -1.2 - i * 2.7], [1.6, -3.2 - i * 2.7], [-1.4, -3.4 - i * 2.7], [-3.6, -3.6 - i * 2.7], [-3.2, -2.3 - i * 2.7]]} dolgu={KEMIK} cizgi={KEMIK_C} />)}
        <path d={yumusak([[f[0] - 0.7 * u, f[1] - 0.2 * u], [f[0] + 0.7 * u, f[1] - 0.2 * u], S(-3.6, -7), S(-3.4, -17.5), S(-5.2, -17.5), S(-5.3, -9)])} fill={KAS} fillOpacity={0.9} stroke={KAS_C} strokeWidth={1.4} /></>}
      {d.o === 2 && <><Zemin x1={e[0] - 22 * u} x2={e[0] + 9 * u} y={e[1] + 2.4 * u} />
        <Sekil P={(a, b) => [a, b]} p={[S(7, -1.2), S(6.4, 0.2), S(3, 1.6), A(-1, 3), A(-5, 4.6), A(-8.6, 7.4), S(-6.6, 14), S(-6, 22), S(-5, 34), S(-15.5, 34), S(-16.4, 26), S(-14.6, 18), S(-13.6, 13), A(-17, 5.6), A(-18.8, 2), A(-18.4, -1.6), A(-15, -2.6), A(-10, -1.4), A(-5, -1.6), S(-1.4, -2.2), S(3, -2.3), S(6.6, -2.3)]} dolgu={TEN} cizgi={TEN_C} />
        <Sekil P={S} p={[[-13.2, 11.4], [-9.4, 11], [-9.2, 14], [-10, 22], [-9.4, 34], [-12.4, 34], [-12.4, 22]]} dolgu={KEMIK} cizgi={KEMIK_C} />
        <Sekil P={A} p={[[-18, 0.4], [-17.4, 3.2], [-14, 3.6], [-11, 2.6], [-10.6, -0.2], [-14, -0.8], [-17, -1.6]]} dolgu={KEMIK} cizgi={KEMIK_C} />
        <Sekil P={A} p={[[-14.6, 3.6], [-14, 6.4], [-11, 6.4], [-9, 4.6], [-9.4, 2.6], [-12, 2.6]]} dolgu={KEMIK} cizgi={KEMIK_C} />
        <Sekil P={A} p={[[-10, 0.8], [-9, 4.4], [-6.6, 4], [-3, 1.6], [0, 1.3], [0.9, 0], [0, -1.3], [-3, -0.4], [-7, 0.2]]} dolgu={KEMIK} cizgi={KEMIK_C} />
        <Sekil P={S} p={[[1.2, 0.9], [3, 0.4], [5.6, -0.4], [5.8, -1.4], [3, -1.3], [1.2, -1]]} dolgu={KEMIK} cizgi={KEMIK_C} />
        <path d={yumusak([[f[0] - 0.8 * u, f[1] - u], [f[0] + 0.6 * u, f[1] - 1.4 * u], S(-13, 17), S(-12.8, 25), S(-13, 34), S(-15.4, 34), S(-16, 26), S(-14.6, 18)])} fill={KAS} fillOpacity={0.9} stroke={KAS_C} strokeWidth={1.4} /></>}
      {d.o === 3 && <><Kol o={e} u={u * 0.92} a={90} yapisma={Math.max(1, (d.f - d.e) / 0.92)} omuz={false} /><circle cx={y[0]} cy={y[1]} r={2 * u} fill="#5d6b7e" stroke={ZEMIN} strokeWidth={2} /></>}
      <line x1={d.o ? B(Math.min(d.e, d.y, d.f))[0] : X(0) - 8} y1={d.o ? B(Math.min(d.e, d.y, d.f))[1] : Y0} x2={d.o ? B(Math.max(d.e, d.y, d.f))[0] : X(40) + 8} y2={d.o ? B(Math.max(d.e, d.y, d.f))[1] : Y0} stroke={MAVI} strokeWidth={d.o ? 6 : 12} strokeLinecap="round" />
      {!d.o && <path d={`M${e[0]} ${e[1] + 7}l15 26h-30z`} fill={ZEMIN} stroke={YAZI} strokeWidth={2.5} strokeLinejoin="round" />}
      {sonlu && Math.abs(k.R) > 0.5 && <><Ok a={[e[0], e[1] + (aynaR ? -1 : 1) * (uz(Math.abs(k.R)) + 6)]} b={[e[0], e[1] + (aynaR ? -6 : 6)]} renk={MOR} kalin={5} /><Yazi x={e[0] + he.k} hiza={he.hiza} y={e[1] + (aynaR ? -1 : 1) * Math.max(d.o ? 0 : 46, uz(Math.abs(k.R)) + 16)} renk={MOR}>eksen</Yazi></>}
      {yukUstten ? <Ok a={[y[0], y[1] - uz(d.W) - 6]} b={[y[0], y[1] - 6]} renk={YAZI} kalin={5} /> : <Ok a={y} b={[y[0], y[1] + uz(d.W)]} renk={YAZI} kalin={5} />}
      <Yazi x={y[0] + hy.k} hiza={hy.hiza} y={yukUstten ? y[1] - uz(d.W) - 16 : y[1] + uz(d.W) + 11}>yük</Yazi>
      {sonlu && k.F > 0 && <Ok a={f} b={[f[0], f[1] + (k.yukari ? -1 : 1) * uz(k.F)]} renk={SEFTALI} kalin={5} />}
      <Yazi x={f[0] + hf.k} hiza={hf.hiza} y={f[1] + (k.yukari ? -1 : 1) * ((sonlu ? uz(k.F) : 10) + 12)} renk={SEFTALI}>{kasY}</Yazi>
      {satir(d.f, boy - 34, "kuvvet kolu")}{satir(d.y, boy - 13, "yük kolu")}
      <Nokta x={e[0]} y={e[1]} renk={MOR} r={5} />
      {([["e", e], ["y", y], ["f", f]] as const).map(([ad, p]) => <Tutamac key={ad} x={p[0]} y={p[1]} r={5} tasi={(px) => ayarla(ad, (px - x0) / u)} />)}
    </>
  );
}

function Doku({ d, en, boy, ayarla }: CizimProps) {
  const sh = Math.min(170, boy * 0.36), cy = sh / 2 + 4, x1 = Math.max(46, en * 0.1), taban = (en - 2 * x1) * 0.66, x2 = x1 + taban * (1 + Math.min(d.e, 12) * 0.04), kopuk = d.e >= 10;
  // Kopan lif sayısı mikro bölgede artar; tendon çiziminde uzama 4 kat büyütülmüştür
  const n = 11, kop = d.e < 4 ? 0 : d.e < 8 ? 1 + Math.floor((d.e - 4) * 1.5) : d.e < 10 ? 9 : n, sira = [6, 2, 9, 4, 0, 7, 10, 3, 8, 1, 5], kiv = Math.max(0, 1 - d.e / 2), yari = sh * 0.3;
  const dalga = (i: number, a: number, b: number, serbest = 0) => { const y = cy - yari + (i / (n - 1)) * 2 * yari, k = 160; return Array.from({ length: k + 1 }, (_, j) => { const x = a + ((b - a) * j) / k, uc = serbest < 0 ? 1 - j / k : j / k, kivr = serbest ? Math.max(0, uc - 0.5) * 9 * Math.sin((x - x1) * 0.45 + i) : 0; return `${j ? "L" : "M"}${x.toFixed(1)} ${(y + kiv * 4.2 * Math.sin((j / k) * 9 * 2 * Math.PI) + kivr).toFixed(1)}`; }).join(""); };
  return (
    <>
      <rect x={x1} width={x2 - x1} y={cy - yari - 7} height={2 * yari + 14} rx={8} fill={KIKIRDAK} opacity={kopuk ? 0.12 : 0.3} />
      {Array.from({ length: n }, (_, i) => {
        const s = sira.indexOf(i);
        if (s >= kop) return <path key={i} d={dalga(i, x1, x2)} fill="none" stroke="#c9a27a" strokeWidth={Math.max(3, yari / 7)} strokeLinecap="round" />;
        const yr = x1 + (x2 - x1) * (kopuk ? 0.5 + ((i * 5) % 7) * 0.018 - 0.05 : 0.22 + ((i * 5) % 11) * 0.055), bos = kopuk ? (x2 - x1) * 0.09 : 9 + (d.e - 4) * 2.2;
        return <g key={i} fill="none" stroke={KIRMIZI} strokeWidth={Math.max(2.5, yari / 8)} strokeLinecap="round"><path d={dalga(i, x1, yr - bos, 1)} /><path d={dalga(i, yr + bos, x2, -1)} /></g>;
      })}
      <path d={yumusak([[-20, cy - yari * 1.5], [x1 - 14, cy - yari * 1.55], [x1 + 6, cy - yari * 1.2], [x1 + 3, cy], [x1 + 6, cy + yari * 1.2], [x1 - 14, cy + yari * 1.55], [-20, cy + yari * 1.5]])} fill={KEMIK} stroke={KEMIK_C} strokeWidth={2} />
      <path d={yumusak([[x2 - 6, cy - yari * 1.05], [x2 + 34, cy - yari * 1.45], [en + 60, cy - yari * 1.6], [en + 60, cy + yari * 1.6], [x2 + 34, cy + yari * 1.45], [x2 - 6, cy + yari * 1.05], [x2 + 4, cy]])} fill={KAS} stroke={KAS_C} strokeWidth={2} />
      <text x={x1 / 2 - 2} y={cy} dy=".35em" textAnchor="middle" fontSize={12} fontWeight={700} fill="#4d4330">kemik</text><text x={Math.min(en - 22, x2 + 40)} y={cy} dy=".35em" textAnchor="middle" fontSize={12} fontWeight={700} fill="#fff">kas</text>
      {d.e > 0 && !kopuk && <Ok a={[x2 + 14, cy + 20]} b={[Math.min(en - 4, x2 + 32 + d.e * 5), cy + 20]} renk="#fff" kalin={4} />}
      <g transform={`translate(0 ${sh})`}>
        <Grafik en={en} boy={boy - sh} x={[0, 12]} y={[0, 98]} xAd="gerinim (%)" yAd="Gerilme (MPa)">
          {({ X, Y, yol, ters }) => (
            <>
              {([[0, 2, MAVI, "toe"], [2, 4, YESIL, "doğrusal"], [4, 8, "#d9a441", "mikro yırtık"], [8, 12, KIRMIZI, "kopma"]] as const).map(([a, b, r, ad]) => <g key={ad}><rect x={X(a)} width={X(b) - X(a)} y={0} height={Y(0)} fill={r} opacity={0.15} /><Yazi x={(X(a) + X(b)) / 2} y={Y(0) - (a ? 12 : 32)} boy={12}>{ad}</Yazi></g>)}
              {d.h !== 1 && <Egri d={yol((e) => gerilme(e), 0, 10)} renk={SOLUK} kalin={2} kesikli />}
              <Egri d={yol((e) => gerilme(e, d.h), 0, 10)} />
              <Tutamac x={X(d.e)} y={Y(gerilme(d.e, d.h))} r={7} tasi={(px) => ayarla("e", ters(px, 0)[0])} />
            </>
          )}
        </Grafik>
      </g>
    </>
  );
}

function Kayma({ d, en, boy, ayarla }: CizimProps) {
  const k = kayma(d), omuz = d.e === 0, R = YARICAP[d.e], [x1, x2, y1, y2] = omuz ? [-92, 112, -98, 74] : [-104, 112, -112, 72], u = Math.min(en / (x2 - x1), boy / (y2 - y1));
  const S = (x: number, y: number): N => [en / 2 + (x - (x1 + x2) / 2) * u, boy / 2 - (y - (y1 + y2) / 2) * u], a = d.a * der, kot = k.sapma >= SINIR[d.e], yon = d.y === 0 ? 1 : -1, bitis = kot ? KIRMIZI : YESIL;
  const etiketli = (o: N, v: N, mm: number, renk: string, ad: string, hiza: "start" | "end" | "middle", kx: number, ky: number) => mm > 2 && <g><Ok a={o} b={[o[0] + v[0] * mm * u, o[1] - v[1] * mm * u]} renk={renk} kalin={5} /><Yazi x={o[0] + v[0] * mm * u + kx} y={o[1] - v[1] * mm * u + ky} renk={renk} hiza={hiza}>{ad}</Yazi></g>;
  if (omuz) {
    // Baş, glenoidde yukarı kayar; akromiyona dayanınca durur. Glenoid başa göre daha düz çizilir.
    const ust: N[] = [[-8, -22], [2, -36], [6, -62], [7, -150], [26, -150], [27, -62], [28, -34], [28, -8], [27, 6], [22, 15], [13, 19.5], [0, 10]];
    const tepe = Math.max(R, ...ust.map(([x, y]) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)]).filter(([x]) => x > -20 && x < 30).map(([, y]) => y));
    const cik = Math.min(35.5 - tepe, k.sapma), Rg = 62, c: N = [-(Rg - R) * (1 - Math.cos(cik / (Rg - R))) * -1, cik], H = (x: number, y: number): N => S(c[0] + x * Math.cos(a) - y * Math.sin(a), c[1] + x * Math.sin(a) + y * Math.cos(a));
    const yuz = [-17, -9, 0, 9, 17].map((y): N => [Rg - R - Math.sqrt(Rg * Rg - y * y), y]);
    const govde = yumusak(ust.map(([x, y]) => H(x, y))), m = S(...c);
    return (
      <>
        <path d={yumusak([S(-140, 74), S(-70, 66), S(-10, 62), S(26, 52), S(44, 30), S(50, 0), S(44, -30), S(-30, -52), S(-40, -140), S(-140, -140)])} fill={TEN} opacity={0.35} />
        <path d={yumusak([[-4, -30], [-8, -70], [-6, -160], [46, -160], [48, -70], [52, -20], [46, 12], [28, 30], [6, 26]].map(([x, y]) => H(x, y)))} fill={TEN} opacity={0.35} />
        <path d={yumusak([...yuz, [-30, 21], [-40, 24], [-46, 32], [-20, 37], [6, 36.5], [22, 36], [27, 41], [20, 48], [-16, 53], [-60, 50], [-130, 44], [-130, -120], [-92, -112], [-66, -60], [-44, -26], [-32, -21]].map(([x, y]) => S(x, y)))} fill={KEMIK} stroke={KEMIK_C} strokeWidth={2} />
        <path d={govde} fill={KEMIK} stroke={KEMIK_C} strokeWidth={2} /><circle cx={m[0]} cy={m[1]} r={R * u} fill={KEMIK} stroke={KEMIK_C} strokeWidth={2} /><path d={govde} fill={KEMIK} />
        <path d={Array.from({ length: 21 }, (_, i) => { const t = (75 + i * 7.5) * der, q = H((R - 1) * Math.cos(t), (R - 1) * Math.sin(t)); return `${i ? "L" : "M"}${q[0]} ${q[1]}`; }).join("")} fill="none" stroke={KIKIRDAK} strokeWidth={3.5 * u} strokeLinecap="round" />
        <path d={yumusak(yuz.map(([x, y]) => S(x - 1.2, y)), false)} fill="none" stroke={KIKIRDAK} strokeWidth={3 * u} strokeLinecap="round" />
        {/* Glenoidin ortası ile başın merkezi arasındaki fark */}
        <Cizgi a={S(-20, 0)} b={S(70, 0)} renk={SOLUK} kesikli /><Nokta x={m[0]} y={m[1]} renk={bitis} />
        {kot && <><path d={`M${S(-14, 35.5).join(" ")}L${S(20, 35).join(" ")}`} stroke={KIRMIZI} strokeWidth={5} strokeLinecap="round" /><Yazi x={S(4, 45)[0]} y={S(4, 44)[1]} renk={KIRMIZI}>sıkışma</Yazi></>}
        {!kot && <Yazi x={S(-4, 45)[0]} y={S(-4, 45)[1]} renk={YAZI} boy={12}>akromiyon</Yazi>}
        {etiketli(S(-62, 0), [0, 1], k.yuv, MAVI, "yuvarlanma", "middle", 0, -10)}
        {etiketli(S(-76, 0), [0, yon], k.kay, SEFTALI, "kayma", yon > 0 ? "end" : "middle", yon > 0 ? -6 : 0, yon > 0 ? 14 : 11)}
        <Tutamac x={H(17, -74)[0]} y={H(17, -74)[1]} r={7} tasi={(px, py) => { const t = (Math.atan2(px - m[0], py - m[1]) / der) - 13; ayarla("a", Math.max(0, Math.min(90, t < -90 ? 90 : t))); }} />
      </>
    );
  }
  // Diz: femur sabit ve yatay, bacak 90° fleksiyondan ekstansiyona gelir. Tibia yüzeyi temas noktasına göre geride kalabilir.
  const s = Math.min(34, k.sapma), dus = Math.max(0, s - 22) * 0.9, T = (x: number, y: number): N => { const X = x - s, Y = -R - 3.5 - dus + y; return S(X * Math.cos(a) - Y * Math.sin(a), X * Math.sin(a) + Y * Math.cos(a)); };
  const pat = (18 + d.a * 0.55) * der, pk = (r: number, t: number): N => S(r * Math.cos(t), r * Math.sin(t)), tem = S(R * Math.sin(a), -R * Math.cos(a)), t: N = [Math.cos(a), Math.sin(a)], bagi = T(23, -24);
  const kaydirP = (n: number): N => S((R + n) * Math.sin(a), -(R + n) * Math.cos(a));
  return (
    <>
      <path d={yumusak([[-160, 40], [-60, 42], [0, 42], [26, 30], [38, 6], [30, -16], [-14, -40], [-60, -42], [-160, -44]].map(([x, y]) => S(x, y)))} fill={TEN} opacity={0.35} />
      <path d={yumusak([[-34, 6], [-40, -30], [-36, -80], [-28, -160], [28, -160], [32, -80], [34, -30], [34, 8], [0, 14]].map(([x, y]) => T(x + s * 0.4, y)))} fill={TEN} opacity={0.35} />
      <path d={yumusak([pk(30, pat - 0.36), bagi, T(20, -30), pk(24.5, pat - 0.3)])} fill="#d8c3a5" stroke={KEMIK_C} />
      <path d={yumusak([pk(31, pat + 0.35), S(-2, 38), S(-60, 36), S(-160, 38), S(-160, 22), S(-60, 21), S(-10, 25), pk(25, pat + 0.35)])} fill={KAS} fillOpacity={0.9} stroke={KAS_C} />
      <path d={yumusak([[-160, 15], [-60, 14], [-26, 17], [-8, 20], [4, 19.6], [14, 14.3], [19.4, 5], [19.7, -4], [15, -13.2], [6, -19.1], [-4, -19.6], [-13, -16], [-20, -11], [-34, -11], [-60, -12], [-160, -13]].map(([x, y]) => S(x, y)))} fill={KEMIK} stroke={KEMIK_C} strokeWidth={2} />
      <path d={Array.from({ length: 25 }, (_, i) => { const v = (-115 + i * 7.6) * der, q = S(18.4 * Math.cos(v), 18.4 * Math.sin(v)); return `${i ? "L" : "M"}${q[0]} ${q[1]}`; }).join("")} fill="none" stroke={KIKIRDAK} strokeWidth={3 * u} strokeLinecap="round" />
      <path d={yumusak([[-24, 3.4], [-12, 0.6], [0, -0.2], [12, 0.6], [24, 3.4], [27, -6], [24, -20], [17, -36], [13, -70], [12, -170], [-10, -170], [-10, -70], [-14, -34], [-25, -16], [-27, -5]].map(([x, y]) => T(x, y)))} fill={KEMIK} stroke={KEMIK_C} strokeWidth={2} />
      <path d={yumusak([[-23, 2.8], [-12, 0.2], [0, -0.8], [12, 0.2], [23, 2.8]].map(([x, y]) => T(x, y + 0.6)), false)} fill="none" stroke={KIKIRDAK} strokeWidth={3 * u} strokeLinecap="round" />
      <path d={yumusak([pk(22.5, pat - 0.42), pk(30, pat - 0.42), pk(34, pat), pk(31.5, pat + 0.4), pk(23, pat + 0.42), pk(21.5, pat)])} fill={KEMIK} stroke={KEMIK_C} strokeWidth={2} />
      <Nokta x={tem[0]} y={tem[1]} renk={YAZI} r={4} /><Nokta x={T(0, -4)[0]} y={T(0, -4)[1]} renk={bitis} />
      {etiketli(kaydirP(20), t, k.yuv, MAVI, "yuvarlanma", d.a > 45 ? "end" : "start", 6, d.a > 45 ? -11 : 0)}
      {etiketli(kaydirP(33), [t[0] * yon, t[1] * yon], k.kay, SEFTALI, "kayma", d.a > 45 || yon > 0 ? "start" : "end", d.a > 45 ? -4 : yon * 6, d.a > 45 ? yon * -11 : 0)}
      {kot && <Yazi x={S(-52, -56)[0]} y={S(-52, -56)[1]} renk={KIRMIZI}>{k.sapma > 22 ? "yüzeyden düşüyor" : "geride kalıyor"}</Yazi>}
      <Yazi x={S(-66, 1)[0]} y={S(-66, 1)[1]} boy={12}>femur</Yazi>
      <Tutamac x={S(78 * Math.sin(a), -78 * Math.cos(a))[0]} y={S(78 * Math.sin(a), -78 * Math.cos(a))[1]} r={7} tasi={(px, py) => { const m = S(0, 0), q = Math.atan2(px - m[0], py - m[1]) / der; ayarla("a", q < -90 ? 90 : q); }} />
    </>
  );
}

/** Sarkomer: Z çizgileri, aktin (1,27 µm), miyozin (1,6 µm) ve titin yayları */
function Sarkomer({ d, en, sh }: { d: CizimProps["d"]; en: number; sh: number }) {
  const u = Math.min(150, (en - 70) / 4.3), cx = en / 2, cy = sh / 2 + 6, z = (d.b / 2) * u, satir = [-1, 0, 1].map((i) => i * sh * 0.24), ince = [-1.5, -0.5, 0.5, 1.5].map((i) => i * sh * 0.24), yari = 0.8 * u, akt = 1.27 * u;
  const bas = Array.from({ length: 9 }, (_, i) => (0.12 + i * 0.08) * u), kisalir = d.v > 0, guc = Math.min(30, Math.abs(d.v) * 0.3 + 6);
  return (
    <>
      <rect x={cx - z - 12} width={2 * z + 24} y={cy - sh * 0.42} height={sh * 0.84} rx={10} fill={KAS} opacity={0.14} />
      {satir.map((y) => <g key={y}>
        {[-1, 1].map((s) => { const a = cx + s * z, b = cx + s * yari, n = 9; return z > yari + 2 && <path key={s} d={`M${a} ${cy + y}` + Array.from({ length: n }, (_, i) => `L${(a + ((b - a) * (i + 0.5)) / n).toFixed(1)} ${cy + y + (i % 2 ? -4 : 4) * Math.max(0.15, Math.min(1, (3.9 - d.b) / 1.6))}`).join("") + `L${b} ${cy + y}`} fill="none" stroke={YESIL} strokeWidth={1.8} />; })}
        <line x1={cx - Math.min(yari, z)} x2={cx + Math.min(yari, z)} y1={cy + y} y2={cy + y} stroke={KIRMIZI} strokeWidth={Math.max(5, sh * 0.055)} strokeLinecap="round" />
        {[-1, 1].flatMap((s) => bas.map((x, i) => { const px = cx + s * x, ortus = x > z - akt && x < z, yu = i % 2 ? 1 : -1; return x < z && <path key={`${s}${i}`} d={`M${px} ${cy + y}l${s * 4} ${yu * sh * (ortus ? 0.088 : 0.062)}`} stroke={ortus ? KIRMIZI : KAS} strokeOpacity={ortus ? 1 : 0.55} strokeWidth={ortus ? 3.4 : 2.4} strokeLinecap="round" />; }))}
      </g>)}
      {ince.flatMap((y, i) => [-1, 1].map((s) => <line key={`${i}${s}`} x1={cx + s * z} x2={cx + s * (z - akt)} y1={cy + y + (z < akt ? s * 2 : 0)} y2={cy + y + (z < akt ? s * 2 : 0)} stroke={MAVI} strokeWidth={3} strokeLinecap="round" />))}
      {[-1, 1].map((s) => <path key={s} d={"M" + Array.from({ length: 9 }, (_, i) => `${cx + s * z + (i % 2 ? 4 : -4)} ${cy - sh * 0.41 + (i / 8) * sh * 0.82}`).join("L")} fill="none" stroke={YAZI} strokeWidth={3.5} strokeLinejoin="round" />)}
      {d.v !== 0 && [-1, 1].map((s) => { const x = cx + s * (z + 16); return <Ok key={s} a={[x + (kisalir ? s * guc : 0), cy]} b={[x + (kisalir ? 0 : s * guc), cy]} renk={SEFTALI} kalin={5} />; })}
    </>
  );
}
function Kas({ d, en, boy, ayarla }: CizimProps) {
  const sh = Math.min(170, boy * 0.36), k = kas(d), c = hizCarpani(d.v), pay = aktif(d.b) / 100, renkler: [string, string][] = d.g ? [] : [[MAVI, "aktif"], [YESIL, "pasif"], [SEFTALI, "toplam"]];
  return (
    <>
      <Sarkomer d={d} en={en} sh={sh} />
      <g transform={`translate(0 ${sh})`}>
        {d.g === 0 ? (
          <Grafik en={en} boy={boy - sh} x={[1.2, 4.4]} y={[0, Math.max(125, 100 * c * 1.12)]} xAd="sarkomer (µm)" yAd="Kuvvet (%)">
            {({ X, Y, yol, ters }) => (
              <>
                <rect x={X(2.64)} width={X(2.81) - X(2.64)} y={0} height={Y(0)} fill={MAVI_SOLUK} />
                <Egri d={yol((b) => aktif(b) * c)} /><Egri d={yol(pasif, 1.4, 4.24)} renk={YESIL} /><Egri d={yol((b) => aktif(b) * c + pasif(b), 1.4, 4.24)} renk={SEFTALI} kesikli />
                <Cizgi a={[X(d.b), Y(0)]} b={[X(d.b), Y(k.t)]} kesikli /><Nokta x={X(d.b)} y={Y(k.a)} renk={MAVI} r={5} /><Nokta x={X(d.b)} y={Y(k.p)} renk={YESIL} r={5} />
                <Tutamac x={X(d.b)} y={Y(k.t)} r={7} tasi={(px) => ayarla("b", ters(px, 0)[0])} />
              </>
            )}
          </Grafik>
        ) : (
          <Grafik en={en} boy={boy - sh} x={[-105, 105]} y={[0, 165]} xAd="hız (%)" yAd="Aktif kuvvet (%)">
            {({ X, Y, yol, ters }) => (
              <>
                <rect x={X(-105)} width={X(0) - X(-105)} y={0} height={Y(0)} fill={SEFTALI_SOLUK} opacity={0.6} /><rect x={X(0)} width={X(105) - X(0)} y={0} height={Y(0)} fill={MAVI_SOLUK} />
                <Cizgi a={[X(-105), Y(100 * pay)]} b={[X(105), Y(100 * pay)]} kesikli />
                <Egri d={yol((v) => 100 * pay * hizCarpani(v), -100, 100)} />
                <Yazi x={X(-52)} y={Y(14)}>eksantrik</Yazi><Yazi x={X(48)} y={Y(125)}>konsantrik</Yazi>
                <Tutamac x={X(d.v)} y={Y(k.a)} r={7} tasi={(px) => ayarla("v", ters(px, 0)[0])} />
              </>
            )}
          </Grafik>
        )}
        {renkler.map(([r, ad], i) => <g key={ad}><line x1={en - 214 + i * 68} x2={en - 200 + i * 68} y1={4} y2={4} stroke={r} strokeWidth={4} /><Yazi x={en - 196 + i * 68} y={4} hiza="start" boy={12}>{ad}</Yazi></g>)}
      </g>
      {d.v !== 0 && <Yazi x={en / 2} y={9} renk={SEFTALI}>{kasilma(d.v)}</Yazi>}
    </>
  );
}

const CIZIMLER: Record<string, ComponentType<CizimProps>> = { "biy/duzlem": Duzlem, "biy/moment": Moment, "biy/kaldirac": Kaldirac, "biy/doku": Doku, "biy/kayma": Kayma, "biy/kas": Kas };

export default function Biyomekanik(p: AracOzellikleri) {
  return <DeneyMasasi {...p} deney={BIYOMEKANIK[p.anahtar]} Cizim={CIZIMLER[p.anahtar]} />;
}
