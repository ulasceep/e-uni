"use client";

import type { D } from "@/lib/arac/deney";
import { kenarlar, RESIM, yukseklikler, type Gorunus } from "@/lib/arac/deneyler/resim";
import DeneyMasasi from "../DeneyMasasi";
import type { AracOzellikleri } from "../AracPenceresi";
import { ACIK, KENAR, MAVI, SOLUK, YAZI, Yazi, type CizimProps } from "./ortak";

const ton = (oran: number) => `color-mix(in srgb, ${MAVI} ${oran}%, var(--tahta-zemin))`;
const COS = Math.cos(Math.PI / 6);

/** Parçanın izometrik çizimi: önü sağda, sol yanı solda görünür */
function Izometrik({ h, x, y, u, dokun }: { h: number[][]; x: number; y: number; u: number; dokun: (y: number, x: number) => void }) {
  const N = (a: number, b: number, z: number) => `${(x + (a - b) * COS * u).toFixed(1)} ${(y - (z + (a + b) / 2) * u).toFixed(1)}`;
  const yuz = (k: string, renk: string, ...n: string[]) => <path key={k} d={`M${n.join("L")}Z`} style={{ fill: renk }} stroke={YAZI} strokeWidth={1} strokeLinejoin="round" />;
  // Uzaktaki sütun önce çizilir
  return [2, 1, 0].flatMap((b) => [2, 1, 0].map((a) => (
    <g key={`${a}${b}`} aria-hidden className="cursor-pointer" onClick={() => dokun(b, a)}>
      {Array.from({ length: h[b][a] }, (_, z) => [
        yuz(`o${z}`, ton(30), N(a, b, z), N(a + 1, b, z), N(a + 1, b, z + 1), N(a, b, z + 1)),
        yuz(`s${z}`, ton(50), N(a, b, z), N(a, b + 1, z), N(a, b + 1, z + 1), N(a, b, z + 1)),
      ])}
      {yuz("u", h[b][a] ? ton(12) : "transparent", N(a, b, h[b][a]), N(a + 1, b, h[b][a]), N(a + 1, b + 1, h[b][a]), N(a, b + 1, h[b][a]))}
    </g>
  )));
}

function GorunusCizimi({ h, g, x, y, u, ad }: { h: number[][]; g: Gorunus; x: number; y: number; u: number; ad: string }) {
  return (
    <g>
      <Yazi x={x + 1.5 * u} y={y - 12} renk={SOLUK}>{ad}</Yazi>
      {kenarlar(h, g).sort((a, b) => +b.gizli - +a.gizli).map((k) => (
        <line key={`${k.x1}${k.y1}${k.x2}${k.y2}`} x1={x + k.x1 * u} x2={x + k.x2 * u} y1={y + (3 - k.y1) * u} y2={y + (3 - k.y2) * u} stroke={YAZI} strokeWidth={k.gizli ? 1.5 : 2.5} strokeLinecap={k.gizli ? "butt" : "round"} strokeDasharray={k.gizli ? u / 4 : undefined} strokeDashoffset={u / 8} />
      ))}
    </g>
  );
}

function Parca({ d, en, boy, ayarla, hedef }: CizimProps) {
  const h = yukseklikler(d), bak = yukseklikler((hedef ?? d) as D), dokun = (y: number, x: number) => ayarla(`h${y}${x}`, (h[y][x] + 1) % 4);
  const sol = en * (en < 520 ? 0.44 : 0.48), kare = Math.min(52, Math.max(30, boy * 0.12)), ku = Math.min((sol - 16) / (6 * COS), (boy - 3 * kare - 62) / 6);
  const px = sol / 2 - 1.5 * kare, py = boy - 3 * kare - 26, u = Math.min((en - sol - 40) / 7, (boy - 72) / 7), gx = sol + (en - sol - 7 * u) / 2, gy = (boy - 7 * u - 24) / 2 + 22;
  return (
    <>
      <Izometrik h={h} x={sol / 2} y={py - 20} u={ku} dokun={dokun} />
      {[2, 1, 0].flatMap((y) => [0, 1, 2].map((x) => {
        const ad = `h${y}${x}`, a = RESIM["res/parca"].ayarlar.find((k) => k.ad === ad)!, X = px + x * kare, Y = py + (2 - y) * kare;
        return (
          <g key={ad} role="button" aria-label={`${a.etiket}: ${h[y][x]}`} tabIndex={0} className="arac-uc cursor-pointer" onClick={() => dokun(y, x)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); dokun(y, x); } }}>
            <rect x={X + 1.5} y={Y + 1.5} width={kare - 3} height={kare - 3} rx={8} fill={ACIK} stroke={KENAR} strokeWidth={1.5} />
            <text x={X + kare / 2} y={Y + kare / 2} dy=".35em" textAnchor="middle" fontSize={kare * 0.5} fontWeight={700} fill="currentColor">{h[y][x]}</text>
          </g>
        );
      }))}
      <Yazi x={sol / 2} y={boy - 14} renk={SOLUK}>ön</Yazi>
      <line x1={sol} x2={sol} y1={14} y2={boy - 14} stroke={KENAR} />
      <GorunusCizimi h={bak} g="on" x={gx} y={gy} u={u} ad="önden" />
      <GorunusCizimi h={bak} g="sol" x={gx + 4 * u} y={gy} u={u} ad="soldan" />
      <GorunusCizimi h={bak} g="ust" x={gx} y={gy + 4 * u + 12} u={u} ad="üstten" />
    </>
  );
}

export default function Resim(p: AracOzellikleri) {
  return <DeneyMasasi {...p} deney={RESIM[p.anahtar]} Cizim={Parca} />;
}
