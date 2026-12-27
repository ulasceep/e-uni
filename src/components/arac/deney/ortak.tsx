"use client";

import { useId, type PointerEvent, type ReactNode } from "react";
import type { D } from "@/lib/arac/deney";

/** Bütün deney çizimlerinin aldığı bilgiler. `ayarla` çizimdeki tutamaçlardan sürgüyü oynatır. */
export type CizimProps = { d: D; en: number; boy: number; ayarla: (ad: string, deger: number) => void; hedef?: D; gorevde?: boolean };

export const MAVI = "rgb(var(--mavi-600))", MAVI_SOLUK = "rgb(var(--mavi-600) / .16)";
export const SEFTALI = "rgb(var(--marka-seftali))", SEFTALI_SOLUK = "rgb(var(--marka-seftali) / .25)";
export const SOLUK = "var(--tahta-soluk)", YAZI = "var(--tahta-yazi)", KENAR = "var(--tahta-kenar)", CIZGI = "var(--tahta-cizgi)", ZEMIN = "var(--tahta-zemin)", ACIK = "var(--tahta-soru)";

/** Türkçe sayı: ondalık virgül, gerçek eksi işareti; en çok 4 anlamlı basamak */
export function say(x: number, basamak?: number): string {
  if (!Number.isFinite(x)) return "–";
  const a = Math.abs(x), b = basamak ?? (a >= 1000 ? 0 : a >= 100 ? 1 : a >= 10 ? 2 : a >= 1 || a < 1e-9 ? 3 : 4);
  return x.toLocaleString("tr-TR", { maximumFractionDigits: b, useGrouping: a >= 10000 }).replace("-", "−").replace(/^−0$/, "0");
}

/** Ölçüm ve sürgü değeri: birim önünde ya da arkasında */
export const birimli = (v: number, birim?: string) => (birim === "%" ? `%${say(v)}` : `${say(v)}${birim ? (birim === "°" ? "°" : `\u00a0${birim}`) : ""}`);

export type Olcek = { X: (x: number) => number; Y: (y: number) => number; x: [number, number]; y: [number, number]; yol: (f: (x: number) => number, a?: number, b?: number) => string; ters: (px: number, py: number) => [number, number] };

function aralik(genis: number, piksel: number): number {
  const ham = genis / Math.max(2, piksel / 64), us = 10 ** Math.floor(Math.log10(ham));
  return us * ([1, 2, 5].find((k) => k * us >= ham) ?? 10);
}
const isaretler = (a: number, b: number, s: number) => { const l = []; for (let t = Math.ceil(a / s - 1e-9) * s; t <= b + s * 1e-9; t += s) l.push(Math.abs(t) < s / 1e6 ? 0 : t); return l; };

/** Kareli çizim alanı: eksenler, sayılar ve taşanı kesen çerçeve. `esit`: iki eksende birim aynı uzunlukta, `yTers`: artı yön aşağı, `tabanli`: sol alt köşe yerinde kalır. */
export function Grafik({ en, boy, x, y, esit, xAd, yAd, sol = 38, alt = 30, sag = 14, ust = 14, sayisiz, ySayisiz, yTers, tabanli, children }: {
  en: number; boy: number; x: [number, number]; y: [number, number]; esit?: boolean; xAd?: string; yAd?: string; sol?: number; alt?: number; sag?: number; ust?: number; sayisiz?: boolean; ySayisiz?: boolean; yTers?: boolean; tabanli?: boolean; children: (o: Olcek) => ReactNode;
}) {
  const id = useId(), w = Math.max(40, en - sol - sag), h = Math.max(40, boy - ust - alt);
  if (esit) {
    const k = Math.max((x[1] - x[0]) / w, (y[1] - y[0]) / h), dx = (k * w - (x[1] - x[0])) / 2, dy = (k * h - (y[1] - y[0])) / 2;
    x = tabanli ? [x[0], x[1] + 2 * dx] : [x[0] - dx, x[1] + dx]; y = tabanli ? [y[0], y[1] + 2 * dy] : [y[0] - dy, y[1] + dy];
  }
  const X = (v: number) => sol + ((v - x[0]) / (x[1] - x[0])) * w, Y = (v: number) => ust + ((y[1] - v) / (y[1] - y[0])) * h;
  const yol = (f: (x: number) => number, a = x[0], b = x[1]) => {
    let s = "", kalem = false;
    const n = Math.max(80, Math.round(w / 3)), tasma = (y[1] - y[0]) * 3;
    for (let i = 0; i <= n; i++) {
      const v = a + ((b - a) * i) / n, u = f(v);
      if (!Number.isFinite(u)) { kalem = false; continue; }
      s += `${kalem ? "L" : "M"}${X(v).toFixed(1)} ${Y(Math.max(y[0] - tasma, Math.min(y[1] + tasma, u))).toFixed(1)}`;
      kalem = true;
    }
    return s;
  };
  const sx = aralik(x[1] - x[0], w), sy = esit ? sx : aralik(y[1] - y[0], h * 1.3);
  const sifirX = x[0] <= 0 && x[1] >= 0, sifirY = y[0] <= 0 && y[1] >= 0;
  return (
    <>
      <clipPath id={id}><rect x={sol} y={ust} width={w} height={h} /></clipPath>
      <g stroke={CIZGI}>
        {isaretler(x[0], x[1], sx).map((t) => <line key={`x${t}`} x1={X(t)} x2={X(t)} y1={ust} y2={ust + h} />)}
        {isaretler(y[0], y[1], sy).map((t) => <line key={`y${t}`} x1={sol} x2={sol + w} y1={Y(t)} y2={Y(t)} />)}
      </g>
      <g stroke={SOLUK} strokeWidth={1.25}>
        <line x1={sol} x2={sol + w} y1={sifirY ? Y(0) : ust + h} y2={sifirY ? Y(0) : ust + h} />
        <line y1={ust} y2={ust + h} x1={sifirX ? X(0) : sol} x2={sifirX ? X(0) : sol} />
      </g>
      {!sayisiz && (
        <g fontSize={12} fill={SOLUK}>
          {isaretler(x[0], x[1], sx).filter((t) => !xAd || X(t) < sol + w - xAd.length * 7 - 14).map((t) => <text key={t} x={X(t)} y={ust + h + 17} textAnchor="middle">{say(t)}</text>)}
          {!ySayisiz && isaretler(y[0], y[1], sy).filter((t) => !yAd || Y(t) > ust + 20).map((t) => <text key={t} x={sol - 6} y={Y(t)} dy=".35em" textAnchor="end">{say(yTers ? -t : t)}</text>)}
        </g>
      )}
      {xAd && <text x={sol + w} y={ust + h + 17} textAnchor="end" fontSize={13} fontWeight={600} fill={YAZI}>{xAd}</text>}
      {yAd && <text x={sol + 6} y={ust + 12} fontSize={13} fontWeight={600} fill={YAZI} stroke={ZEMIN} strokeWidth={4} paintOrder="stroke">{yAd}</text>}
      <g clipPath={`url(#${id})`}>{children({ X, Y, x, y, yol, ters: (px, py) => [x[0] + ((px - sol) / w) * (x[1] - x[0]), y[1] - ((py - ust) / h) * (y[1] - y[0])] })}</g>
    </>
  );
}

/** Eğri çizgisi */
export function Egri({ d, renk = MAVI, kesikli, kalin = 3 }: { d: string; renk?: string; kesikli?: boolean; kalin?: number }) {
  return <path d={d} fill="none" stroke={renk} strokeWidth={kalin} strokeLinejoin="round" strokeLinecap="round" strokeDasharray={kesikli ? "7 7" : undefined} />;
}
export function Cizgi({ a, b, renk = SOLUK, kalin = 1.5, kesikli }: { a: [number, number]; b: [number, number]; renk?: string; kalin?: number; kesikli?: boolean }) {
  return <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={renk} strokeWidth={kalin} strokeLinecap="round" strokeDasharray={kesikli ? "5 5" : undefined} />;
}
/** Ucu üçgen ok (piksel koordinatları); çok kısaysa çizilmez */
export function Ok({ a, b, renk = MAVI, kalin = 3, kesikli }: { a: [number, number]; b: [number, number]; renk?: string; kalin?: number; kesikli?: boolean }) {
  const dx = b[0] - a[0], dy = b[1] - a[1], u = Math.hypot(dx, dy);
  if (u < 3) return null;
  const bas = Math.min(12, u * 0.6), ux = dx / u, uy = dy / u, k = [b[0] - ux * bas, b[1] - uy * bas], g = bas * 0.5;
  return (
    <g>
      <line x1={a[0]} y1={a[1]} x2={k[0]} y2={k[1]} stroke={renk} strokeWidth={kalin} strokeDasharray={kesikli ? "6 5" : undefined} />
      <path d={`M${b[0]} ${b[1]}L${k[0] - uy * g} ${k[1] + ux * g}L${k[0] + uy * g} ${k[1] - ux * g}Z`} fill={renk} />
    </g>
  );
}
/** Çizimin üstünde okunur yazı (çevresi tahta renginde) */
export function Yazi({ x, y, children, renk = YAZI, hiza = "middle", boy = 13, kalin = 600 }: { x: number; y: number; children: ReactNode; renk?: string; hiza?: "start" | "middle" | "end"; boy?: number; kalin?: number }) {
  return <text x={x} y={y} dy=".35em" textAnchor={hiza} fontSize={boy} fontWeight={kalin} fill={renk} stroke={ZEMIN} strokeWidth={4} strokeLinejoin="round" paintOrder="stroke">{children}</text>;
}
export function Nokta({ x, y, renk = SEFTALI, r = 6, bos }: { x: number; y: number; renk?: string; r?: number; bos?: boolean }) {
  return <circle cx={x} cy={y} r={r} fill={bos ? ZEMIN : renk} stroke={bos ? renk : ZEMIN} strokeWidth={bos ? 2.5 : 2} />;
}
/** Sürüklenebilir nokta. Klavye için sürgüler var, bu yüzden ekran okuyucuya kapalı. */
export function Tutamac({ x, y, tasi, r = 9 }: { x: number; y: number; tasi: (px: number, py: number) => void; r?: number }) {
  const oynat = (e: PointerEvent<SVGGElement>) => {
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const k = e.currentTarget.ownerSVGElement!.getBoundingClientRect();
    tasi(e.clientX - k.left, e.clientY - k.top);
  };
  return (
    <g aria-hidden className="cursor-grab touch-none active:cursor-grabbing" onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); }} onPointerMove={oynat}>
      <circle cx={x} cy={y} r={24} fill="transparent" />
      <circle cx={x} cy={y} r={r + 5} fill={SEFTALI_SOLUK} />
      <circle cx={x} cy={y} r={r} fill={SEFTALI} stroke={ZEMIN} strokeWidth={2} />
    </g>
  );
}
/** Taranmış zemin/duvar çizgisi */
export function Zemin({ x1, x2, y, ters }: { x1: number; x2: number; y: number; ters?: boolean }) {
  const n = Math.floor((x2 - x1) / 10), k = ters ? -8 : 8;
  return <path d={`M${x1} ${y}H${x2}${Array.from({ length: n }, (_, i) => `M${x1 + 8 + i * 10} ${y}l-7 ${k}`).join("")}`} stroke={SOLUK} strokeWidth={1.5} fill="none" />;
}
/** Sarmal yay (yatay ya da düşey) */
export function yay(a: number, b: number, sabit: number, dikey = false, kat = 10, g = 9): string {
  const p = [[a, 0]], u = (b - a) / (kat + 2);
  p.push([a + u, 0]);
  for (let i = 0; i < kat; i++) p.push([a + u * (1.5 + i), i % 2 ? -g : g]);
  p.push([b - u, 0], [b, 0]);
  return "M" + p.map(([t, s]) => (dikey ? `${sabit + s} ${t}` : `${t} ${sabit + s}`)).join("L");
}
