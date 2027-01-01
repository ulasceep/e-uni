/** Derslerin düz renkli küçük resimleri. Renkler marka paletinden; iki temada da aynı kalır. */
const L = "#1b3558", M = "#3e9bf2", A = "#a9d2ff", S = "#f4a27f", B = "#ffffff";
const ok = (x1: number, y1: number, x2: number, y2: number, renk: string) => {
  const a = Math.atan2(y2 - y1, x2 - x1), u = (d: number) => `${(x2 - 11 * Math.cos(a + d)).toFixed(1)} ${(y2 - 11 * Math.sin(a + d)).toFixed(1)}`;
  return <path d={`M${x1} ${y1}L${x2} ${y2}M${u(0.5)}L${x2} ${y2}L${u(-0.5)}`} stroke={renk} />;
};
const daire = (x: number, y: number, r: number, renk: string) => <circle key={`${x} ${y}`} cx={x} cy={y} r={r} fill={renk} stroke="none" />;

type Resim = { zemin: string; cizim: React.ReactNode };
const RESIMLER: Record<string, Resim> = {
  egri: { zemin: A, cizim: <><path d="M96 92C112 48 130 48 146 92V122H96Z" fill={M} stroke="none" /><path d="M52 26V122H196" stroke={L} /><path d="M58 112C84 112 92 54 120 58S150 108 190 34" stroke={L} /><path d="M82 30 158 86" stroke={S} />{daire(120, 58, 7, B)}</> },
  gul: { zemin: L, cizim: <><path d="M120 18V142M46 80H194" stroke={M} strokeWidth="2" />{[0, 72, 144, 216, 288].map((d) => <path key={d} d="M120 80C100 56 104 26 120 22C136 26 140 56 120 80Z" transform={`rotate(${d} 120 80)`} fill={d % 144 ? A : S} stroke="none" />)}{daire(120, 80, 6, B)}</> },
  matris: { zemin: S, cizim: <><path d="M72 26H58V134H72M168 26H182V134H168" stroke={L} />{[0, 1, 2].flatMap((i) => [0, 1, 2].map((j) => <rect key={`${i}${j}`} x={79 + j * 29} y={37 + i * 30} width="24" height="25" rx="5" fill={i === j ? L : B} stroke="none" />))}</> },
  graf: { zemin: L, cizim: <><path d="M70 50 120 30 172 56 158 118 88 122 70 50 158 118M120 30 88 122" stroke={A} strokeWidth="4" />{[[70, 50, S], [120, 30, B], [172, 56, M], [158, 118, S], [88, 122, B]].map(([x, y, r]) => daire(x as number, y as number, 12, r as string))}</> },
  sarkac: { zemin: A, cizim: <><path d="M76 26H164" stroke={L} strokeWidth="9" /><path d="M120 28 74 104" stroke={L} strokeWidth="4" /><path d="M120 28V122" stroke={L} strokeWidth="3" strokeDasharray="2 9" /><path d="M76 124Q120 142 166 120" stroke={M} />{daire(74, 106, 17, S)}<circle cx="168" cy="106" r="15" stroke={B} strokeWidth="4" strokeDasharray="6 7" /></> },
  alan: { zemin: L, cizim: <><path d="M90 80C100 30 140 30 150 80M90 80C100 130 140 130 150 80M90 80H150M72 66C52 46 48 34 50 20M72 94C52 114 48 126 50 140M168 66C188 46 192 34 190 20M168 94C188 114 192 126 190 140" stroke={A} strokeWidth="4" />{daire(74, 80, 21, S)}{daire(166, 80, 21, M)}<path d="M65 80H83M74 71V89M157 80H175" stroke={B} /></> },
  molekul: { zemin: S, cizim: <><path d="M120 74 78 44M120 74 168 50M120 74 104 124" stroke={L} strokeWidth="9" />{daire(120, 74, 25, L)}{daire(76, 42, 17, B)}{daire(170, 49, 17, M)}{daire(103, 126, 14, B)}</> },
  halka: { zemin: A, cizim: <><path d="M104 36 138 56V96L104 116 70 96V56Z" fill={B} stroke={L} /><path d="M138 56 168 40M138 96 168 112" stroke={L} />{daire(174, 38, 13, S)}{daire(174, 114, 13, M)}<path d="M82 62V90" stroke={M} /></> },
  piston: { zemin: L, cizim: <><path d="M80 34V132H160V34" stroke={B} /><rect x="84" y="84" width="72" height="44" fill={S} stroke="none" /><rect x="84" y="68" width="72" height="15" rx="3" fill={A} stroke="none" /><path d="M120 66V26" stroke={A} strokeWidth="9" />{[[100, 102], [120, 114], [140, 99]].map(([x, y]) => daire(x, y, 5, B))}</> },
  kristal: { zemin: A, cizim: <><path d="M78 58H142V122H78ZM104 34H168V98M78 58 104 34M142 58 168 34M142 122 168 98" stroke={L} strokeWidth="4" />{[[78, 58], [142, 58], [142, 122], [78, 122], [104, 34], [168, 34], [168, 98]].map(([x, y], i) => daire(x, y, 11, i % 2 ? M : S))}{daire(123, 78, 13, L)}</> },
  kiris: { zemin: S, cizim: <><rect x="48" y="74" width="144" height="18" rx="4" fill={L} stroke="none" /><path d="M66 94 52 120H80ZM174 94 160 120H188Z" fill={B} stroke="none" />{ok(120, 22, 120, 68, M)}<path d="M46 126H86M154 126H194" stroke={L} strokeWidth="4" /></> },
  akis: { zemin: L, cizim: <><path d="M40 36C80 36 88 58 120 58S160 36 200 36V124C160 124 152 102 120 102S80 124 40 124Z" fill={M} stroke="none" /><path d="M46 58C84 58 90 70 120 70S156 58 190 58M46 102C84 102 90 90 120 90S156 102 190 102" stroke={A} strokeWidth="4" />{ok(48, 80, 190, 80, B)}</> },
  can: { zemin: A, cizim: <><path d="M44 122C88 122 88 34 120 34S152 122 196 122Z" fill={M} stroke="none" /><path d="M98 122V66C104 46 110 34 120 34S136 46 142 66V122Z" fill={S} stroke="none" /><path d="M40 122H200" stroke={L} /><path d="M120 34V122" stroke={B} strokeWidth="4" strokeDasharray="6 8" /></> },
  kod: { zemin: L, cizim: <><rect x="52" y="28" width="136" height="104" rx="12" fill={B} stroke="none" /><path d="M52 50V40A12 12 0 0 1 64 28H176A12 12 0 0 1 188 40V50Z" fill={S} stroke="none" /><path d="M84 70 70 84 84 98" stroke={L} /><path d="M100 72H150M108 88H166" stroke={M} /><path d="M100 106H134" stroke={S} /></> },
  agac: { zemin: A, cizim: <><path d="M120 36 80 78 58 120M80 78 102 120M120 36 162 78 182 120" stroke={L} strokeWidth="4" />{[[120, 36, L], [80, 78, M], [162, 78, M], [58, 120, S], [102, 120, S], [182, 120, S]].map(([x, y, r]) => daire(x as number, y as number, 14, r as string))}</> },
  kapi: { zemin: S, cizim: <><path d="M44 62H84M44 98H84M158 80H198" stroke={L} /><path d="M84 38H116A42 42 0 0 1 116 122H84Z" fill={B} stroke={L} />{daire(44, 62, 8, M)}{daire(44, 98, 8, M)}{daire(198, 80, 8, L)}</> },
  ekran: { zemin: A, cizim: <><rect x="56" y="28" width="128" height="82" rx="10" fill={L} stroke="none" /><rect x="66" y="38" width="108" height="62" rx="4" fill={B} stroke="none" /><path d="M120 110V126M94 130H146" stroke={L} strokeWidth="9" />{[0, 1, 2, 3].map((i) => <rect key={i} x={76 + i * 24} y={i % 2 ? 50 : 66} width="16" height="24" rx="4" fill={i % 2 ? S : M} stroke="none" />)}</> },
  kemik: { zemin: S, cizim: <g transform="rotate(-32 120 80)"><rect x="76" y="68" width="88" height="24" fill={B} stroke="none" />{[[70, 64], [70, 96], [170, 64], [170, 96]].map(([x, y]) => daire(x, y, 18, B))}<path d="M92 80H148" stroke={A} /></g> },
  hucre: { zemin: A, cizim: <><path d="M70 54C86 26 142 22 166 44S190 112 160 126 88 136 66 112 58 74 70 54Z" fill={B} stroke={M} />{daire(114, 78, 25, S)}{daire(118, 74, 9, L)}<path d="M146 62Q156 70 148 80M80 104Q92 112 104 112M146 104Q154 100 158 92" stroke={M} /></> },
  mikrop: { zemin: L, cizim: <><rect x="74" y="56" width="92" height="48" rx="24" fill={S} stroke="none" /><path d="M74 80C56 72 54 96 38 86M90 54 84 38M120 54V36M150 54 156 38M90 106 84 122M120 106V124M150 106 156 122" stroke={A} strokeWidth="4" />{daire(104, 76, 6, B)}{daire(126, 86, 6, B)}{daire(144, 74, 5, B)}</> },
  kalp: { zemin: A, cizim: <><path d="M120 132C66 96 62 62 80 46 96 32 114 40 120 56 126 40 144 32 160 46 178 62 174 96 120 132Z" fill={S} stroke="none" /><path d="M48 84H96L106 62 120 104 132 78 138 84H192" stroke={L} /></> },
  elma: { zemin: L, cizim: <><path d="M120 60C104 46 72 52 72 86 72 114 92 136 106 134 114 133 116 129 120 129S126 133 134 134C148 136 168 114 168 86 168 52 136 46 120 60Z" fill={S} stroke="none" /><path d="M120 58C120 44 124 34 134 26" stroke={B} /><path d="M126 42C140 44 154 36 158 24 142 20 128 28 126 42Z" fill={A} stroke="none" /><path d="M88 84C88 74 94 68 102 66" stroke={B} /></> },
  bakim: { zemin: S, cizim: <><rect x="74" y="32" width="92" height="104" rx="10" fill={B} stroke="none" /><rect x="100" y="22" width="40" height="20" rx="6" fill={L} stroke="none" /><path d="M120 56V88M104 72H136" stroke={M} strokeWidth="11" /><path d="M92 106H148M92 120H130" stroke={A} /></> },
  baret: { zemin: A, cizim: <><path d="M64 104C64 66 88 44 120 44S176 66 176 104Z" fill={S} stroke="none" /><rect x="110" y="36" width="20" height="52" rx="6" fill={B} stroke="none" /><path d="M50 108H190" stroke={L} strokeWidth="12" /></> },
  eklem: { zemin: L, cizim: <><path d="M68 32 112 84" stroke={B} strokeWidth="19" /><path d="M116 92 184 74" stroke={A} strokeWidth="17" />{daire(112, 88, 17, S)}<path d="M98 50C124 42 150 50 158 68" stroke={S} strokeWidth="4" />{ok(184, 74, 184, 126, M)}</> },
  kitap: { zemin: A, cizim: <><path d="M120 50C104 38 80 36 56 40V118C80 114 104 116 120 128 136 116 160 114 184 118V40C160 36 136 38 120 50Z" fill={B} stroke={L} /><path d="M120 50V126" stroke={L} /><path d="M72 62H102M72 80H102" stroke={M} /><path d="M138 62H168M138 80H158" stroke={S} /></> },
};
const DERS: Record<string, string> = {
  "ortak-matematik-1": "egri", "ortak-diferansiyel-denklemler": "egri", "ortak-sayisal-analiz": "egri", "ortak-matematik-2": "gul", "ortak-lineer-cebir": "matris", "ortak-ayrik-matematik": "graf",
  "ortak-fizik-1": "sarkac", "ortak-fizik-2": "alan", "ortak-genel-kimya": "molekul", "ortak-biyokimya": "halka", "ortak-termodinamik": "piston", "ortak-malzeme-bilimi": "kristal", "ortak-statik": "kiris", "ortak-mukavemet": "kiris",
  "ortak-akiskanlar-mekanigi": "akis", "ortak-olasilik-istatistik": "can", "ortak-programlamaya-giris": "kod", "ortak-programlamaya-giris-python": "kod", "ortak-veri-yapilari": "agac", "ortak-sayisal-tasarim": "kapi",
  "bilgisayar-muhendisligine-giris": "ekran", "ortak-anatomi": "kemik", "ortak-histoloji": "hucre", "ortak-mikrobiyoloji-parazitoloji": "mikrop", "ortak-fizyoloji": "kalp", "ortak-beslenme": "elma", "ortak-hemsirelik-esaslari": "bakim",
  "ortak-saglik-politikalari-ve-hemsirelik": "bakim", "ortak-is-sagligi-ve-guvenligi-1": "baret", "ortak-biyomekanik-ve-kinezyoloji": "eklem",
};

/** icerik: dersin içerik kimliği (icerikKimligi); resmi olmayan derste kitap çizilir */
export default function DersResmi({ icerik, className = "" }: { icerik: string; className?: string }) {
  const r = RESIMLER[DERS[icerik] ?? "kitap"];
  return (
    <svg aria-hidden viewBox="0 0 240 160" fill="none" style={{ backgroundColor: r.zemin }} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" className={className}>
      {r.cizim}
    </svg>
  );
}
