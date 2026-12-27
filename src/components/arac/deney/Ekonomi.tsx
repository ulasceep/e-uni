"use client";

import type { ComponentType } from "react";
import { arz, basit, bilesik, bugunku, EKONOMI, kar, nbd, talep } from "@/lib/arac/deneyler/ekonomi";
import DeneyMasasi from "../DeneyMasasi";
import type { AracOzellikleri } from "../AracPenceresi";
import { Cizgi, Egri, Grafik, MAVI, MAVI_SOLUK, Nokta, SEFTALI, SEFTALI_SOLUK, SOLUK, Tutamac, Yazi, YAZI, type CizimProps } from "./ortak";

function Faiz({ d, en, boy, ayarla, gorevde }: CizimProps) {
  const tavan = Math.max(bilesik(d) * 1.35, d.P * 2.6) / 1000;
  return (
    <Grafik en={en} boy={boy} x={[0, 15]} y={[0, tavan]} xAd="yıl" yAd="bin ₺">
      {({ X, Y, yol, ters }) => (
        <>
          <Egri d={yol((t) => basit(d, t) / 1000)} renk={SOLUK} kesikli kalin={2} />
          <Egri d={yol((t) => bilesik(d, t) / 1000)} />
          {gorevde && <Cizgi a={[X(0), Y((2 * d.P) / 1000)]} b={[X(15), Y((2 * d.P) / 1000)]} kesikli />}
          <Cizgi a={[X(d.n), Y(0)]} b={[X(d.n), Y(bilesik(d) / 1000)]} renk={SEFTALI} kesikli />
          <Nokta x={X(d.n)} y={Y(basit(d) / 1000)} renk={SOLUK} r={4} />
          <Tutamac x={X(d.n)} y={Y(bilesik(d) / 1000)} tasi={(px) => ayarla("n", ters(px, 0)[0])} />
        </>
      )}
    </Grafik>
  );
}

function Nbd({ d, en, boy }: CizimProps) {
  const ust = Math.max(d.I, d.A) / 1000, yillar = Array.from({ length: d.n }, (_, i) => i + 1), deger = nbd(d) / 1000;
  return (
    <Grafik en={en} boy={boy} x={[-0.6, d.n + 1.6]} y={[-ust * 1.15, ust * 1.15]} yAd="bin ₺" sayisiz sol={14} alt={14}>
      {({ X, Y }) => {
        const g = (X(1) - X(0)) * 0.6, cubuk = (x: number, a: number, b: number, renk: string, cerceve?: string) => <rect x={X(x) - g / 2} width={g} y={Y(Math.max(a, b))} height={Math.max(1, Math.abs(Y(a) - Y(b)))} rx={3} fill={renk} stroke={cerceve} strokeDasharray={cerceve ? "4 4" : undefined} />;
        return (
          <>
            {cubuk(0, 0, -d.I / 1000, SEFTALI)}<Yazi x={X(0)} y={Y(0) - 12}>yatırım</Yazi>
            {yillar.map((t) => <g key={t}>{cubuk(t, 0, d.A / 1000, "none", SOLUK)}{cubuk(t, 0, bugunku(d, t) / 1000, MAVI)}<Yazi x={X(t)} y={Y(0) + 14} renk={SOLUK}>{t}</Yazi></g>)}
            {cubuk(d.n + 1, 0, deger, deger < 0 ? SEFTALI_SOLUK : MAVI_SOLUK, deger < 0 ? SEFTALI : MAVI)}<Yazi x={X(d.n + 1)} y={deger < 0 ? Y(0) - 12 : Y(0) + 14}>NBD</Yazi>
          </>
        );
      }}
    </Grafik>
  );
}

function Basabas({ d, en, boy, ayarla }: CizimProps) {
  const tavan = Math.max(d.p * 600, d.F + d.v * 600) / 1000, gelir = (q: number) => (d.p * q) / 1000, gider = (q: number) => (d.F + d.v * q) / 1000;
  return (
    <Grafik en={en} boy={boy} x={[0, 640]} y={[0, tavan * 1.08]} xAd="adet" yAd="bin ₺">
      {({ X, Y, ters }) => (
        <>
          <path d={`M${X(d.q)} ${Y(gelir(d.q))}V${Y(gider(d.q))}`} stroke={kar(d) < 0 ? SEFTALI : MAVI} strokeWidth={10} opacity={0.4} />
          <Cizgi a={[X(0), Y(d.F / 1000)]} b={[X(640), Y(d.F / 1000)]} kesikli />
          <Cizgi a={[X(0), Y(gider(0))]} b={[X(640), Y(gider(640))]} renk={SEFTALI} kalin={3} />
          <Cizgi a={[X(0), Y(0)]} b={[X(640), Y(gelir(640))]} renk={MAVI} kalin={3} />
          <Yazi x={X(540) - 14} y={Y(gelir(540))} hiza="end" renk={MAVI}>gelir</Yazi><Yazi x={X(540) + 8} y={Y(gider(540)) + 18} hiza="start">gider</Yazi>
          <Nokta x={X(d.q)} y={Y(gider(d.q))} r={4} /><Tutamac x={X(d.q)} y={Y(gelir(d.q))} tasi={(px) => ayarla("q", ters(px, 0)[0])} />
        </>
      )}
    </Grafik>
  );
}

function ArzTalep({ d, en, boy, ayarla }: CizimProps) {
  const a = arz(d), t = talep(d);
  return (
    <Grafik en={en} boy={boy} x={[0, 120]} y={[0, 125]} xAd="miktar" yAd="fiyat (₺)">
      {({ X, Y, ters }) => (
        <>
          <Cizgi a={[X(0), Y(d.T)]} b={[X(d.T), Y(0)]} renk={MAVI} kalin={3} /><Yazi x={X(d.T - 30) + 12} y={Y(30) - 6} renk={MAVI} hiza="start">talep</Yazi>
          <Cizgi a={[X(0), Y(d.s)]} b={[X(120), Y(d.s + 120)]} renk={SEFTALI} kalin={3} /><Yazi x={X(105 - d.s) - 12} y={Y(105)} hiza="end">arz</Yazi>
          <Cizgi a={[X(0), Y(d.P)]} b={[X(120), Y(d.P)]} renk={YAZI} kesikli />
          {a !== t && <path d={`M${X(a)} ${Y(d.P)}H${X(t)}`} stroke={a > t ? MAVI : SEFTALI} strokeWidth={8} opacity={0.5} />}
          <Nokta x={X(t)} y={Y(d.P)} renk={MAVI} /><Nokta x={X(a)} y={Y(d.P)} />
          <Tutamac x={X(0) + 16} y={Y(d.P)} tasi={(_, py) => ayarla("P", ters(0, py)[1])} />
        </>
      )}
    </Grafik>
  );
}

const CIZIMLER: Record<string, ComponentType<CizimProps>> = { "eko/faiz": Faiz, "eko/nbd": Nbd, "eko/basabas": Basabas, "eko/arztalep": ArzTalep };

export default function Ekonomi(p: AracOzellikleri) {
  return <DeneyMasasi {...p} deney={EKONOMI[p.anahtar]} Cizim={CIZIMLER[p.anahtar]} />;
}
