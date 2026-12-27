"use client";

import { useMemo, type ComponentType } from "react";
import { bag, carnot, daldirma, dizilim, ELEMENT, gazP, KATI, MADDE, ORBITALLER, otto, perlit, pH, reynolds, SIVI, venturi, yarilanma } from "@/lib/arac/deneyler/madde";
import { rastgele } from "@/lib/arac/deneyler/istatistik";
import DeneyMasasi from "../DeneyMasasi";
import type { AracOzellikleri } from "../AracPenceresi";
import { ACIK, Cizgi, Egri, Grafik, KENAR, MAVI, MAVI_SOLUK, Nokta, Ok, say, SEFTALI, SEFTALI_SOLUK, SOLUK, Tutamac, YAZI, Yazi, ZEMIN, type CizimProps } from "./ortak";

const SIVI_RENK = [MAVI, "#d9a441", SOLUK];
const kirik = (n: number[][], x: number) => { const i = Math.max(1, n.findIndex(([a]) => a >= x)), [a, b] = [n[i - 1], n[i]]; return a[1] + ((x - a[0]) / (b[0] - a[0])) * (b[1] - a[1]); };

function Gaz({ d, en, boy, ayarla }: CizimProps) {
  const w = Math.min(230, en * 0.44), x = en * 0.36 - w / 2 + 6, dip = boy - 28, u = (boy - 100) / 50, h = d.V * u, P = gazP(d), sayi = Math.round(d.n * 30);
  const p = useMemo(() => { const r = rastgele(5); return Array.from({ length: 90 }, () => [r(), r(), r() * 2 * Math.PI]); }, []);
  const hiz = Math.sqrt(d.T) * 0.55, ibre = -120 + Math.min(1, P / 15) * 240, gx = en * 0.8, gy = boy * 0.45, R = Math.min(62, en * 0.13);
  return (
    <>
      <path d={`M${x} 30V${dip}H${x + w}V30`} fill="none" stroke={YAZI} strokeWidth={4} />
      <rect x={x + 2} y={dip - h} width={w - 4} height={h - 2} fill={MAVI_SOLUK} />
      <rect x={x + 3} y={dip - h - 14} width={w - 6} height={14} fill={SOLUK} /><rect x={x + w / 2 - 5} y={8} width={10} height={Math.max(0, dip - h - 22)} fill={SOLUK} />
      {p.slice(0, sayi).map(([a, b, t], i) => { const cx = x + 12 + a * (w - 24), cy = dip - 8 - b * (h - 18); return <g key={i}><Cizgi a={[cx, cy]} b={[cx - Math.cos(t) * hiz, cy - Math.sin(t) * hiz]} renk={SEFTALI} /><circle cx={cx} cy={cy} r={3.5} fill={MAVI} /></g>; })}
      <Tutamac x={x + w} y={dip - h - 7} r={7} tasi={(_, py) => ayarla("V", (dip - 7 - py) / u)} />
      <circle cx={gx} cy={gy} r={R} fill={ZEMIN} stroke={YAZI} strokeWidth={3} />
      {Array.from({ length: 11 }, (_, i) => { const a = ((-120 + i * 24 - 90) * Math.PI) / 180; return <Cizgi key={i} a={[gx + Math.cos(a) * R * 0.82, gy + Math.sin(a) * R * 0.82]} b={[gx + Math.cos(a) * R * 0.95, gy + Math.sin(a) * R * 0.95]} />; })}
      <g transform={`rotate(${ibre} ${gx} ${gy})`}><path d={`M${gx - 4} ${gy}L${gx} ${gy - R * 0.72}L${gx + 4} ${gy}Z`} fill={SEFTALI} /></g><circle cx={gx} cy={gy} r={5} fill={YAZI} />
      <Yazi x={gx} y={gy + R + 18}>basınç</Yazi>
    </>
  );
}

function Titrasyon({ d, en, boy, ayarla }: CizimProps) {
  const p = pH(d.V), w = en < 480 ? 92 : 170, cx = w / 2 + 6, u = boy - 26, pembe = p > 8.2;
  return (
    <>
      <rect x={cx - 7} y={12} width={14} height={boy * 0.42} fill={ZEMIN} stroke={SOLUK} strokeWidth={2} /><rect x={cx - 6} y={12 + (d.V / 50) * boy * 0.4} width={12} height={boy * 0.42 - (d.V / 50) * boy * 0.4} fill={MAVI_SOLUK} />
      <path d={`M${cx} ${12 + boy * 0.42}v14`} stroke={SOLUK} strokeWidth={3} />
      <path d={`M${cx - 24} ${u - 74}L${cx - 42} ${u}H${cx + 42}L${cx + 24} ${u - 74}Z`} fill={pembe ? "#e58bb0" : MAVI_SOLUK} />
      <path d={`M${cx - 13} ${u - 112}V${u - 88}L${cx - 44} ${u}Q${cx - 44} ${u + 6} ${cx - 38} ${u + 6}H${cx + 38}Q${cx + 44} ${u + 6} ${cx + 44} ${u}L${cx + 13} ${u - 88}V${u - 112}`} fill="none" stroke={YAZI} strokeWidth={2.5} strokeLinejoin="round" />
      <g transform={`translate(${w} 0)`}>
        <Grafik en={en - w} boy={boy} x={[0, 50]} y={[0, 14]} xAd="NaOH (mL)" yAd="pH">
          {({ X, Y, yol, ters }) => (
            <>
              <rect x={X(0)} width={X(50) - X(0)} y={Y(10)} height={Y(8.2) - Y(10)} fill="#e58bb0" opacity={0.25} /><Cizgi a={[X(0), Y(7)]} b={[X(50), Y(7)]} kesikli />
              <Egri d={yol(pH, 0, 24.999)} /><Egri d={yol(pH, 25.001, 50)} /><Cizgi a={[X(25), Y(pH(24.999))]} b={[X(25), Y(pH(25.001))]} renk={MAVI} kalin={3} />
              <Tutamac x={X(d.V)} y={Y(p)} tasi={(px) => ayarla("V", ters(px, 0)[0])} />
            </>
          )}
        </Grafik>
      </g>
    </>
  );
}

function Elektron({ d, en, boy }: CizimProps) {
  const s = dizilim(d.Z), u = Math.min(34, (en - 90) / 9.4), h = Math.min(50, (boy - 20) / 7), ork = { s: 1, p: 3, d: 5 } as Record<string, number>;
  // Enerji sırası aşağıdan yukarı
  return (
    <>
      <Yazi x={en - 56} y={42} boy={44} renk={MAVI}>{ELEMENT[d.Z - 1]}</Yazi><Yazi x={en - 56} y={78} renk={SOLUK}>{`Z = ${d.Z}`}</Yazi>
      {ORBITALLER.map(([ad], i) => {
        const y = boy - 12 - (i + 1) * h + 4, n = ork[ad[1]], x = 54 + (ad[1] === "s" ? 0 : u * 1.4), e = s[i];
        return (
          <g key={ad}>
            <Yazi x={26} y={y + h / 2 - 4} renk={e ? YAZI : SOLUK}>{ad}</Yazi>
            {Array.from({ length: n }, (_, k) => (
              <g key={k}>
                <rect x={x + k * u} y={y} width={u} height={h - 8} fill={e > k ? ACIK : "none"} stroke={e ? MAVI : KENAR} strokeWidth={1.75} />
                {e > k && <Ok a={[x + k * u + u * 0.34, y + h - 12]} b={[x + k * u + u * 0.34, y + 4]} renk={MAVI} kalin={2.5} />}
                {e > n + k && <Ok a={[x + k * u + u * 0.68, y + 4]} b={[x + k * u + u * 0.68, y + h - 12]} renk={SEFTALI} kalin={2.5} />}
              </g>
            ))}
          </g>
        );
      })}
    </>
  );
}

function Hiz({ d, en, boy, ayarla }: CizimProps) {
  return (
    <Grafik en={en} boy={boy} x={[0, 62]} y={[0, 106]} xAd="t (dk)" yAd="kalan (%)">
      {({ X, Y, yol, ters }) => (
        <>
          {[1, 2, 3, 4].filter((k) => k * d.y < 62).map((k) => <g key={k}><Cizgi a={[X(k * d.y), Y(0)]} b={[X(k * d.y), Y(100 / 2 ** k)]} kesikli /><Cizgi a={[X(0), Y(100 / 2 ** k)]} b={[X(k * d.y), Y(100 / 2 ** k)]} kesikli /></g>)}
          <Egri d={yol((t) => yarilanma({ ...d, t }))} />
          <Tutamac x={X(d.t)} y={Y(yarilanma(d))} tasi={(px) => ayarla("t", ters(px, 0)[0])} />
        </>
      )}
    </Grafik>
  );
}

function Bag({ d, en, boy, ayarla }: CizimProps) {
  const u = Math.min(150, (en - 80) / 1), cx = en / 2, y = 46, g = d.r * u, F = d.r - 0.28;
  return (
    <>
      <circle cx={cx - g} cy={y} r={26} fill={MAVI} opacity={0.85} /><circle cx={cx + g} cy={y} r={26} fill={SEFTALI} opacity={0.85} />
      {Math.abs(F) > 0.003 && [-1, 1].map((k) => { const s = F > 0 ? -k : k, x = cx + k * g; return <Ok key={k} a={[x, y]} b={[x + s * (18 + Math.min(26, Math.abs(F) * 200)), y]} renk={YAZI} kalin={4} />; })}
      <g transform="translate(0 84)">
        <Grafik en={en} boy={boy - 84} x={[0.18, 0.82]} y={[-9, 6]} xAd="r (nm)" yAd="E (eV)">
          {({ X, Y, yol, ters }) => <><Egri d={yol((r) => bag(r, 0.28, d.U))} /><Cizgi a={[X(d.r), Y(0)]} b={[X(d.r), Y(bag(d.r, 0.28, d.U))]} kesikli /><Tutamac x={X(d.r)} y={Y(Math.min(5.6, bag(d.r, 0.28, d.U)))} tasi={(px) => ayarla("r", ters(px, 0)[0])} /></>}
        </Grafik>
      </g>
    </>
  );
}

function Kaldirac({ d, en, boy, ayarla }: CizimProps) {
  return (
    <Grafik en={en} boy={boy} x={[18, 58]} y={[1180, 1320]} xAd="% Ni" yAd="T (°C)" sol={46}>
      {({ X, Y, yol, ters }) => {
        const y = Y(1250), W = (d.C - 31.5) / 11;
        return (
          <>
            <Egri d={yol((x) => kirik(SIVI, x))} /><Egri d={yol((x) => kirik(KATI, x))} renk={SEFTALI} />
            <Yazi x={X(24)} y={Y(1290)} renk={MAVI}>sıvı</Yazi><Yazi x={X(51)} y={Y(1206)} renk={SEFTALI}>katı (α)</Yazi>
            <Cizgi a={[X(31.5), y]} b={[X(d.C), y]} renk={SEFTALI} kalin={6} /><Cizgi a={[X(d.C), y]} b={[X(42.5), y]} renk={MAVI} kalin={6} />
            <Nokta x={X(31.5)} y={y} renk={MAVI} /><Nokta x={X(42.5)} y={y} />
            <circle cx={X(31.5)} cy={y - 34} r={6 + (1 - W) * 18} fill={MAVI} opacity={0.35} /><circle cx={X(42.5)} cy={y - 34} r={6 + W * 18} fill={SEFTALI} opacity={0.45} />
            <path d={`M${X(d.C)} ${y + 5}l9 17h-18z`} fill={YAZI} /><Yazi x={X(d.C)} y={y + 36}>C₀</Yazi>
            <Tutamac x={X(d.C)} y={y} r={7} tasi={(px) => ayarla("C", ters(px, 0)[0])} />
          </>
        );
      }}
    </Grafik>
  );
}

function Celik({ d, en, boy, ayarla }: CizimProps) {
  const yan = en >= 520, R = yan ? Math.min(boy * 0.4, en * 0.17) : 0, w = yan ? en - 2 * R - 30 : en, p = perlit(d.C), cx = en - R - 14, cy = boy / 2;
  // Mikroyapı: tanelerin perlit oranı kadarı çizgili
  const tane = useMemo(() => { const r = rastgele(11), l = []; for (let i = -4; i <= 4; i++) for (let j = -4; j <= 4; j++) l.push([i + (j % 2 ? 0.5 : 0) + (r() - 0.5) * 0.3, j * 0.87 + (r() - 0.5) * 0.3, r(), r() * 180]); return l.sort((a, b) => a[2] - b[2]).map((t, i, a) => [...t, i / a.length]); }, []);
  const T = (x: number) => (x <= 0.76 ? 912 - ((912 - 727) * x) / 0.76 : 727 + ((1147 - 727) * (x - 0.76)) / 1.38);
  return (
    <>
      <Grafik en={w} boy={boy} x={[0, 2.2]} y={[550, 1150]} xAd="% C" yAd="T (°C)" sol={46}>
        {({ X, Y, yol, ters }) => (
          <>
            <Egri d={yol(T, 0, 2.14)} /><Cizgi a={[X(0.022), Y(727)]} b={[X(2.2), Y(727)]} renk={MAVI} kalin={3} />
            <Yazi x={X(1)} y={Y(1010)}>γ (ostenit)</Yazi><Yazi x={X(0.36)} y={Y(650)}>α + perlit</Yazi><Yazi x={X(1.5)} y={Y(650)}>perlit + Fe₃C</Yazi>
            <Cizgi a={[X(d.C), Y(1150)]} b={[X(d.C), Y(550)]} renk={SEFTALI} kalin={2.5} kesikli /><Tutamac x={X(d.C)} y={Y(590)} tasi={(px) => ayarla("C", ters(px, 0)[0])} />
          </>
        )}
      </Grafik>
      {yan && (
        <>
          <clipPath id="mikro"><circle cx={cx} cy={cy} r={R} /></clipPath>
          <g clipPath="url(#mikro)">
            <rect x={cx - R} y={cy - R} width={2 * R} height={2 * R} fill={d.C > 0.76 ? YAZI : ACIK} />
            {tane.map(([x, y, , a, s], i) => { const g = R / 3.4, px = cx + x * g, py = cy + y * g, per = s < p; return <g key={i} transform={`rotate(${a} ${px} ${py})`}><path d={Array.from({ length: 6 }, (_, k) => `${k ? "L" : "M"}${px + g * (d.C > 0.76 ? 0.5 : 0.58) * Math.cos((k * Math.PI) / 3)} ${py + g * (d.C > 0.76 ? 0.5 : 0.58) * Math.sin((k * Math.PI) / 3)}`).join("") + "Z"} fill={per ? MAVI_SOLUK : d.C > 0.76 ? YAZI : ZEMIN} stroke={SOLUK} strokeWidth={0.75} />{per && [-2, -1, 0, 1, 2].map((k) => <Cizgi key={k} a={[px - g * 0.42, py + (k * g) / 5]} b={[px + g * 0.42, py + (k * g) / 5]} renk={MAVI} kalin={2} />)}</g>; })}
          </g>
          <circle cx={cx} cy={cy} r={R} fill="none" stroke={YAZI} strokeWidth={2.5} /><Yazi x={cx} y={cy + R + 18}>mikroskopta</Yazi>
        </>
      )}
    </>
  );
}

function Basinc({ d, en, boy }: CizimProps) {
  const dip = boy - 36, u = (boy - 90) / 200, h = d.h * u, x = Math.min(en * 0.56, en - 190), g = 22, orta = dip - (boy - 90) * 0.12, r = SIVI_RENK[d.s], s1 = orta, s2 = orta - h;
  return (
    <>
      <rect x={en * 0.12} y={s1 - 74} width={en * 0.24} height={64} rx={14} fill={ACIK} stroke={YAZI} strokeWidth={2.5} /><Yazi x={en * 0.24} y={s1 - 42}>gaz</Yazi>
      <path d={`M${x} ${s1}V${dip}H${x + 90 + g}V${s2}H${x + 90}V${dip - g}H${x + g}V${s1}Z`} fill={r} opacity={0.75} />
      <path d={`M${en * 0.36} ${s1 - 52}H${x + g}V${dip - g}H${x + 90}V14M${en * 0.36} ${s1 - 30}H${x}V${dip}H${x + 90 + g}V14`} fill="none" stroke={YAZI} strokeWidth={2.5} />
      <Cizgi a={[x + 90 + g + 8, s2]} b={[x + 90 + g + 34, s2]} /><Cizgi a={[x + g + 4, s1]} b={[x + 90 + g + 34, s1]} kesikli />
      {h > 4 && <Cizgi a={[x + 90 + g + 24, s2]} b={[x + 90 + g + 24, s1]} renk={SEFTALI} kalin={3} />}<Yazi x={x + 90 + g + 32} y={(s1 + s2) / 2} hiza="start">{`${say(d.h)} cm`}</Yazi>
      <Yazi x={x + 90 - 10} y={20} hiza="end" renk={SOLUK}>atmosfer</Yazi>
    </>
  );
}

function Is({ d, en, boy, ayarla }: CizimProps) {
  const V2 = 0.5 * (1 + d.r), f = (V: number) => (d.y ? 100 / V : 200);
  return (
    <Grafik en={en} boy={boy} x={[0, 2.2]} y={[0, 260]} xAd="V (m³)" yAd="P (kPa)" sol={42}>
      {({ X, Y, yol, ters }) => (
        <>
          {V2 > 0.5 && <path d={`${yol(f, 0.5, V2)}L${X(V2)} ${Y(0)}L${X(0.5)} ${Y(0)}Z`} fill={SEFTALI_SOLUK} />}
          <Egri d={yol(d.y ? () => 200 : (V) => 100 / V, 0.5, V2)} renk={KENAR} kalin={2} kesikli />
          <Egri d={yol(f, 0.5, V2)} />
          <Nokta x={X(0.5)} y={Y(200)} renk={MAVI} /><Yazi x={X(0.5)} y={Y(200) - 18}>1</Yazi><Yazi x={X(V2) + 4} y={Y(f(V2)) - 22}>2</Yazi>
          {d.r > 0.4 && <Yazi x={X(0.5 + (V2 - 0.5) * 0.4)} y={Y(60)}>W</Yazi>}
          <Tutamac x={X(V2)} y={Y(f(V2))} tasi={(px) => ayarla("r", ters(px, 0)[0] / 0.5 - 1)} />
        </>
      )}
    </Grafik>
  );
}

function Carnot({ d, en, boy }: CizimProps) {
  const e = carnot(d), cx = en / 2, w = Math.min(130, en * 0.24), k = 26, y0 = 56, y1 = boy - 56, m = boy / 2, wi = w * e, wa = w - wi;
  return (
    <>
      <rect x={cx - w} y={12} width={2 * w} height={44} rx={10} fill={SEFTALI} /><text x={cx} y={34} dy=".35em" textAnchor="middle" fontWeight={700} fontSize={15} fill="#1b1b1b">{`${say(d.Th)} K`}</text>
      <rect x={cx - w} y={y1} width={2 * w} height={44} rx={10} fill={MAVI} /><text x={cx} y={y1 + 22} dy=".35em" textAnchor="middle" fontWeight={700} fontSize={15} fill={ZEMIN}>{`${say(d.Ts)} K`}</text>
      <path d={`M${cx - w / 2} ${y0}H${cx + w / 2}V${m - wi / 2}H${cx + w / 2 + 60}V${m + wi / 2}H${cx - w / 2 + wa}V${y1}H${cx - w / 2}Z`} fill={SEFTALI_SOLUK} stroke={SEFTALI} strokeWidth={2} strokeLinejoin="round" />
      <path d={`M${cx + w / 2 + 60} ${m - wi / 2 - 10}L${cx + w / 2 + 60 + k} ${m}L${cx + w / 2 + 60} ${m + wi / 2 + 10}Z`} fill={SEFTALI} />
      <Yazi x={cx} y={y0 + 22}>Q<tspan dy={4} fontSize={10}>H</tspan></Yazi><Yazi x={cx - w / 2 + wa / 2} y={y1 - 20}>Q<tspan dy={4} fontSize={10}>L</tspan></Yazi><Yazi x={cx + w / 2 + 34} y={m}>{en > 420 ? "W (iş)" : "W"}</Yazi>
    </>
  );
}

function Otto({ d, en, boy, ayarla }: CizimProps) {
  const yan = en >= 520, w = yan ? en * 0.52 : 0, r = d.r, P2 = r ** 1.4, P3 = P2 * 2.2, f12 = (v: number) => (r / v) ** 1.4, f34 = (v: number) => 2.2 * (r / v) ** 1.4;
  return (
    <>
      {yan && (
        <Grafik en={w} boy={boy} x={[0, r * 1.15]} y={[0, P3 * 1.1]} xAd="V" yAd="P" sayisiz sol={16}>
          {({ X, Y, yol }) => <><path d={`${yol(f34, 1, r)}L${X(r)} ${Y(1)}${Array.from({ length: 40 }, (_, i) => { const v = r - ((r - 1) * (i + 1)) / 40; return `L${X(v)} ${Y(f12(v))}`; }).join("")}Z`} fill={SEFTALI_SOLUK} stroke={MAVI} strokeWidth={3} strokeLinejoin="round" /></>}
        </Grafik>
      )}
      <g transform={`translate(${w} 0)`}>
        <Grafik en={en - w} boy={boy} x={[1, 14.5]} y={[0, 80]} xAd="r" yAd="verim (%)">
          {({ X, Y, yol, ters }) => <><Egri d={yol((x) => otto(x) * 100, 1.001)} /><Cizgi a={[X(1), Y(otto(r) * 100)]} b={[X(r), Y(otto(r) * 100)]} kesikli /><Tutamac x={X(r)} y={Y(otto(r) * 100)} tasi={(px) => ayarla("r", ters(px, 0)[0])} /></>}
        </Grafik>
      </g>
    </>
  );
}

function Yuzme({ d, en, boy }: CizimProps) {
  const x0 = en * 0.14, w = en * 0.72, yuz = boy * 0.36, dip = boy - 20, k = Math.min(110, boy * 0.34), o = daldirma(d), bat = o > 1 + 1e-9, asili = Math.abs(o - 1) < 1e-9, y = bat ? dip - k - 2 : asili ? (yuz + dip) / 2 - k / 2 : yuz - k * (1 - o), cx = en / 2, kal = Math.min(1, o);
  return (
    <>
      <rect x={x0} y={yuz} width={w} height={dip - yuz} fill={SIVI_RENK[d.s]} opacity={0.35} /><path d={`M${x0} ${yuz - 40}V${dip}H${x0 + w}V${yuz - 40}`} fill="none" stroke={YAZI} strokeWidth={3} />
      <rect x={cx - k / 2} y={y} width={k} height={k} rx={6} fill={SEFTALI} stroke={YAZI} strokeWidth={2} />
      <Cizgi a={[x0, yuz]} b={[x0 + w, yuz]} renk={SIVI_RENK[d.s]} kalin={2.5} />
      <Ok a={[cx - 16, y + k / 2]} b={[cx - 16, y + k / 2 + 58]} renk={YAZI} kalin={4} /><Yazi x={cx - k / 2 - 10} y={y + k / 2 + 30} hiza="end">ağırlık</Yazi>
      <Ok a={[cx + 16, y + k / 2]} b={[cx + 16, y + k / 2 - 58 * Math.min(1, kal / o)]} renk={MAVI} kalin={4} /><Yazi x={cx + k / 2 + 10} y={y + k / 2 - 30} hiza="start">kaldırma</Yazi>
    </>
  );
}

function Venturi({ d, en, boy }: CizimProps) {
  const { v2, dP } = venturi(d), u = Math.min(9, boy / 34), y = boy * 0.68, R = (d.D * u) / 2, r = (d.d * u) / 2, a = en * 0.32, b = en * 0.44, c = en * 0.6, e = en * 0.76;
  const kenar = (k: number) => `M0 ${y + k * R}H${a}C${a + 30} ${y + k * R} ${b - 30} ${y + k * r} ${b} ${y + k * r}H${c}C${c + 40} ${y + k * r} ${e - 40} ${y + k * R} ${e} ${y + k * R}H${en}`;
  // Tüpteki su yüksekliği: 1 kPa ≈ 10,2 cm; gösterim ölçeklidir
  const h1 = boy * 0.34, h2 = Math.max(0, h1 - Math.min(h1, dP * (h1 / 40)));
  const tup = (x: number, ust: number, h: number) => <g key={x}><rect x={x - 6} y={ust - h} width={12} height={h} fill={MAVI} opacity={0.6} /><path d={`M${x - 7} 12V${ust}M${x + 7} 12V${ust}`} stroke={YAZI} strokeWidth={2} /></g>;
  return (
    <>
      <path d={`${kenar(-1)}V${y + R}${`H${e}C${e - 40} ${y + R} ${c + 40} ${y + r} ${c} ${y + r}H${b}C${b - 30} ${y + r} ${a + 30} ${y + R} ${a} ${y + R}H0Z`}`} fill={MAVI_SOLUK} />
      <path d={kenar(-1)} fill="none" stroke={YAZI} strokeWidth={3} /><path d={kenar(1)} fill="none" stroke={YAZI} strokeWidth={3} />
      {tup(en * 0.17, y - R, Math.min(h1, y - R - 16))}{tup((b + c) / 2, y - r, Math.min(h2, y - r - 16))}
      {[-0.55, 0, 0.55].map((k) => <g key={k}><Ok a={[en * 0.05, y + k * R]} b={[en * 0.05 + 12 + d.v * 9, y + k * R]} renk={MAVI} kalin={2.5} /><Ok a={[b + 4, y + k * r]} b={[b + 4 + Math.min(c - b + 50, 12 + v2 * 5), y + k * r]} renk={SEFTALI} kalin={2.5} /></g>)}
      <Yazi x={en * 0.17 + 14} y={24} hiza="start">P₁</Yazi><Yazi x={(b + c) / 2 + 14} y={24} hiza="start">P₂</Yazi>
    </>
  );
}

function Reynolds({ d, en, boy }: CizimProps) {
  const Re = reynolds(d), R = Math.max(26, Math.min(boy * 0.36, d.D * 1.5)), y = boy / 2, kar = Re <= 2300 ? 0 : Re < 4000 ? (Re - 2300) / 1700 : 1 + Math.min(1, Math.log10(Re / 4000));
  const iz = useMemo(() => { const r = rastgele(9); return Array.from({ length: 7 }, () => Array.from({ length: 5 }, () => [r() * 6.3, 0.4 + r() * 1.6, r()])); }, []);
  return (
    <>
      <rect x={0} y={y - R} width={en} height={2 * R} fill={d.s ? "#d9a441" : MAVI} opacity={0.14} />
      <Cizgi a={[0, y - R]} b={[en, y - R]} renk={YAZI} kalin={3} /><Cizgi a={[0, y + R]} b={[en, y + R]} renk={YAZI} kalin={3} />
      {iz.map((f, i) => {
        const y0 = y + ((i - 3) / 3.6) * R;
        return <Egri key={i} renk={i === 3 ? SEFTALI : MAVI} kalin={i === 3 ? 3.5 : 2} d={"M" + Array.from({ length: Math.ceil(en / 5) + 1 }, (_, k) => { const x = k * 5, s = Math.max(0, x / en - 0.12); const dy = kar * s * R * 0.42 * f.reduce((t, [faz, fr, g]) => t + g * Math.sin(faz + (x / 40) * fr * (1 + kar)), 0); return `${x} ${Math.max(y - R + 3, Math.min(y + R - 3, y0 + dy)).toFixed(1)}`; }).join("L")} />;
      })}
      <Ok a={[14, y - R - 18]} b={[14 + 20 + d.v * 30, y - R - 18]} renk={YAZI} />
    </>
  );
}

const CIZIMLER: Record<string, ComponentType<CizimProps>> = {
  "kim/gaz": Gaz, "kim/titrasyon": Titrasyon, "kim/elektron": Elektron, "kim/hiz": Hiz, "mal/bag": Bag, "mal/kaldirac": Kaldirac, "mal/celik": Celik,
  "ter/basinc": Basinc, "ter/is": Is, "ter/carnot": Carnot, "ter/otto": Otto, "aki/yuzme": Yuzme, "aki/venturi": Venturi, "aki/reynolds": Reynolds,
};

export default function Madde(p: AracOzellikleri) {
  return <DeneyMasasi {...p} deney={MADDE[p.anahtar]} Cizim={CIZIMLER[p.anahtar]} />;
}
