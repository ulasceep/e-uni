// "Sakın açma" karakterleri: düz renk + hafif gölgelendirme.
export type Ifade = "normal" | "uykulu" | "uyuyor" | "saskin" | "merakli" | "gulumse" | "kararli" | "konus";
export type SacStil = "dalgali" | "kisa" | "uzun" | "kep" | "kivircik";

export type Gorunum = {
  ten: string;
  sac: string;
  stil: SacStil;
  ust: string; // kazak / kapüşonlu rengi
  alt: string; // pantolon
};

export const ULAS: Gorunum = { ten: "#f3c6a2", sac: "#3b2a24", stil: "dalgali", ust: "#f08a5d", alt: "#1b3558" };
export const EMRE: Gorunum = { ten: "#e8b38c", sac: "#1f1a1c", stil: "kisa", ust: "#1f6cba", alt: "#24456f" };
export const ZEYNEP: Gorunum = { ten: "#f6d1b5", sac: "#6b3a26", stil: "uzun", ust: "#7fb6e8", alt: "#1b3558" };
export const GOREVLI: Gorunum = { ten: "#dba57f", sac: "#55504c", stil: "kep", ust: "#4d5e78", alt: "#2b3446" };
export const DENIZ: Gorunum = { ten: "#c98f69", sac: "#141014", stil: "kivircik", ust: "#2f9e8f", alt: "#1b3558" };

const golge = (renk: string, oran = 0.82) => {
  const n = parseInt(renk.slice(1), 16);
  const r = Math.round(((n >> 16) & 255) * oran);
  const g = Math.round(((n >> 8) & 255) * oran);
  const b = Math.round((n & 255) * oran);
  return `rgb(${r},${g},${b})`;
};

const GOZ = "#1c2433";

// Kafa: merkez (0,0), yüz ~ 60x64
export const Kafa = ({ g, ifade, kare, isik = 0 }: { g: Gorunum; ifade: Ifade; kare: number; isik?: number }) => {
  const kirp = kare % 97 < 4 && ifade !== "uyuyor" && ifade !== "uykulu";
  const kapali = ifade === "uyuyor" || ifade === "uykulu" || kirp;
  const buyuk = ifade === "saskin";
  const konusAgiz = ifade === "konus" ? (Math.sin(kare * 0.9) > 0 ? 9 : 3) : 0;
  return (
    <g>
      {/* arka saç */}
      {g.stil === "uzun" && <path d="M-72,-8 C-80,-78 80,-78 72,-8 L80,96 C52,110 -52,110 -80,96 Z" fill={golge(g.sac, 0.85)} />}
      {g.stil === "kivircik" && [-58, -30, 0, 30, 58].map((x, i) => <circle key={i} cx={x} cy={-48 - (i % 2) * 14} r={30} fill={g.sac} />)}
      {/* boyun */}
      <rect x={-18} y={40} width={36} height={40} fill={golge(g.ten, 0.86)} />
      {/* kulaklar */}
      <ellipse cx={-60} cy={6} rx={11} ry={14} fill={golge(g.ten, 0.92)} />
      <ellipse cx={60} cy={6} rx={11} ry={14} fill={golge(g.ten, 0.92)} />
      {/* yüz */}
      <ellipse cx={0} cy={0} rx={60} ry={64} fill={g.ten} />
      {/* yüz gölgesi (sağ taraf) */}
      <path d="M30,-56 C58,-36 64,20 34,56 C52,30 54,-20 30,-56 Z" fill={golge(g.ten, 0.9)} />
      {/* ön saç */}
      {g.stil === "dalgali" && (
        <>
          <path d="M-64,-2 C-72,-52 -40,-84 0,-82 C42,-84 72,-52 64,-2 C58,-24 50,-36 38,-40 C30,-26 12,-30 4,-44 C-6,-30 -24,-28 -30,-42 C-42,-32 -56,-24 -64,-2 Z" fill={g.sac} />
          <path d="M-4,-80 C6,-100 26,-102 32,-90 C20,-90 10,-84 6,-74 Z" fill={g.sac} />
          <path d="M-38,-62 C-22,-74 2,-76 18,-70" stroke="#fff" strokeOpacity={0.18} strokeWidth={6} fill="none" strokeLinecap="round" />
        </>
      )}
      {g.stil === "kisa" && <path d="M-62,-12 C-66,-58 -30,-78 2,-76 C36,-76 66,-56 62,-12 C56,-36 32,-46 0,-44 C-30,-46 -54,-38 -62,-12 Z" fill={g.sac} />}
      {g.stil === "uzun" && <path d="M-64,-10 C-62,-66 62,-72 64,-10 C44,-40 12,-48 -8,-30 C-26,-46 -50,-36 -64,-10 Z" fill={g.sac} />}
      {g.stil === "kivircik" && [-44, -16, 14, 42].map((x, i) => <circle key={i} cx={x} cy={-50 + (i % 2) * 6} r={22} fill={g.sac} />)}
      {g.stil === "kep" && (
        <>
          <path d="M-60,-8 C-62,-30 -56,-40 -50,-40 L50,-40 C56,-40 62,-30 60,-8 C48,-20 -48,-20 -60,-8 Z" fill={g.sac} />
          <path d="M-62,-36 C-60,-84 60,-84 62,-36 Z" fill="#2b3446" />
          <rect x={-70} y={-42} width={140} height={14} rx={7} fill="#1f2636" />
          <circle cx={0} cy={-62} r={8} fill="#e9c46a" />
          {/* bıyık */}
          <path d="M-26,24 C-14,16 -4,20 0,24 C4,20 14,16 26,24 C16,32 4,28 0,26 C-4,28 -16,32 -26,24 Z" fill={g.sac} />
        </>
      )}
      {/* kaşlar */}
      {ifade === "merakli" ? (
        <>
          <path d="M-38,-26 Q-24,-34 -10,-28" stroke={golge(g.sac, 0.9)} strokeWidth={6} fill="none" strokeLinecap="round" />
          <path d="M38,-34 Q24,-40 10,-34" stroke={golge(g.sac, 0.9)} strokeWidth={6} fill="none" strokeLinecap="round" />
        </>
      ) : ifade === "kararli" ? (
        <>
          <path d="M-38,-26 L-10,-20" stroke={golge(g.sac, 0.9)} strokeWidth={6} strokeLinecap="round" />
          <path d="M38,-26 L10,-20" stroke={golge(g.sac, 0.9)} strokeWidth={6} strokeLinecap="round" />
        </>
      ) : (
        <>
          <path d={`M-38,${buyuk ? -34 : -24} Q-24,${buyuk ? -42 : -30} -10,${buyuk ? -36 : -26}`} stroke={golge(g.sac, 0.9)} strokeWidth={6} fill="none" strokeLinecap="round" />
          <path d={`M38,${buyuk ? -34 : -24} Q24,${buyuk ? -42 : -30} 10,${buyuk ? -36 : -26}`} stroke={golge(g.sac, 0.9)} strokeWidth={6} fill="none" strokeLinecap="round" />
        </>
      )}
      {/* gözler */}
      {kapali ? (
        <>
          <path d="M-34,-4 Q-24,2 -14,-4" stroke={GOZ} strokeWidth={5} fill="none" strokeLinecap="round" />
          <path d="M34,-4 Q24,2 14,-4" stroke={GOZ} strokeWidth={5} fill="none" strokeLinecap="round" />
        </>
      ) : ifade === "gulumse" ? (
        <>
          <path d="M-34,-2 Q-24,-12 -14,-2" stroke={GOZ} strokeWidth={5} fill="none" strokeLinecap="round" />
          <path d="M34,-2 Q24,-12 14,-2" stroke={GOZ} strokeWidth={5} fill="none" strokeLinecap="round" />
        </>
      ) : (
        <>
          <ellipse cx={-24} cy={-4} rx={buyuk ? 10 : 7.5} ry={buyuk ? 12 : 9} fill={GOZ} />
          <ellipse cx={24} cy={-4} rx={buyuk ? 10 : 7.5} ry={buyuk ? 12 : 9} fill={GOZ} />
          <circle cx={-21} cy={-8} r={buyuk ? 3.5 : 2.5} fill="#fff" />
          <circle cx={27} cy={-8} r={buyuk ? 3.5 : 2.5} fill="#fff" />
        </>
      )}
      {/* burun */}
      <path d="M2,6 Q8,14 0,18" stroke={golge(g.ten, 0.75)} strokeWidth={4} fill="none" strokeLinecap="round" />
      {/* yanaklar */}
      <ellipse cx={-38} cy={20} rx={10} ry={7} fill="#f08a5d" opacity={0.3} />
      <ellipse cx={38} cy={20} rx={10} ry={7} fill="#f08a5d" opacity={0.3} />
      {/* ağız */}
      {g.stil !== "kep" || ifade !== "normal" ? (
        <>
          {(ifade === "normal" || ifade === "merakli" || ifade === "uykulu") && <path d="M-12,32 Q0,37 12,32" stroke={GOZ} strokeWidth={4.5} fill="none" strokeLinecap="round" />}
          {ifade === "uyuyor" && <ellipse cx={4} cy={34} rx={6} ry={4 + Math.abs(Math.sin(kare * 0.12)) * 4} fill={GOZ} />}
          {ifade === "saskin" && <ellipse cx={0} cy={36} rx={9} ry={11} fill={GOZ} />}
          {ifade === "gulumse" && <path d="M-22,26 Q0,50 22,26 Q0,34 -22,26 Z" fill={GOZ} />}
          {ifade === "kararli" && <path d="M-14,34 L14,34" stroke={GOZ} strokeWidth={5} strokeLinecap="round" />}
          {ifade === "konus" && <ellipse cx={0} cy={34} rx={12} ry={konusAgiz} fill={GOZ} />}
        </>
      ) : null}
      {/* ışık (lamba/ay) */}
      {isik > 0 && <ellipse cx={-20} cy={-10} rx={50} ry={56} fill="#ffe2a8" opacity={isik} style={{ mixBlendMode: "screen" }} />}
    </g>
  );
};

// Tam boy: ayak tabanı (0,0), boy ~340
export const Kisi = ({ g, ifade, kare, kosu = false, sallan = false, elde }: { g: Gorunum; ifade: Ifade; kare: number; kosu?: boolean; sallan?: boolean; elde?: React.ReactNode }) => {
  const adim = kosu ? Math.sin(kare * 0.5) : 0;
  const zipla = kosu ? Math.abs(Math.cos(kare * 0.5)) * 8 : sallan ? Math.sin(kare * 0.08) * 2 : 0;
  const ustG = golge(g.ust);
  return (
    <g transform={`translate(0 ${-zipla})`}>
      <ellipse cx={0} cy={2} rx={70} ry={12} fill="#000" opacity={0.18} />
      {[1, -1].map((y, i) => (
        <g key={i} transform={`rotate(${y * adim * 30} 0 -120)`}>
          <rect x={-14} y={-124} width={28} height={112} rx={13} fill={i ? golge(g.alt, 0.85) : g.alt} />
          <path d="M-18,-14 h34 a10,10 0 0 1 10,10 v4 h-48 z" fill={i ? "#d9dee6" : "#fff"} />
        </g>
      ))}
      <g transform={`rotate(${-adim * 38} 0 -228)`}>
        <rect x={-13} y={-236} width={26} height={100} rx={13} fill={ustG} />
        <circle cx={0} cy={-134} r={14} fill={golge(g.ten, 0.92)} />
      </g>
      <path d="M-48,-200 C-48,-238 -30,-254 0,-254 C30,-254 48,-238 48,-200 L48,-126 C48,-116 40,-110 30,-110 L-30,-110 C-40,-110 -48,-116 -48,-126 Z" fill={g.ust} />
      <path d="M18,-250 C40,-240 48,-220 48,-200 L48,-126 C48,-116 40,-110 30,-110 L22,-110 C34,-150 32,-210 18,-250 Z" fill={ustG} />
      <path d="M-22,-252 Q0,-226 22,-252" stroke={ustG} strokeWidth={7} fill="none" />
      <rect x={-28} y={-160} width={56} height={26} rx={10} fill={ustG} opacity={0.6} />
      <g transform={`rotate(${adim * 38} 0 -228)`}>
        <rect x={-13} y={-236} width={26} height={100} rx={13} fill={g.ust} />
        <circle cx={0} cy={-134} r={14} fill={g.ten} />
        {elde && <g transform="translate(0 -134)">{elde}</g>}
      </g>
      <g transform="translate(0 -306) scale(0.86)">
        <Kafa g={g} ifade={ifade} kare={kare} />
      </g>
    </g>
  );
};

// Zarf (ön yüz). Merkez (0,0), genişlik 2*w
export const Zarf = ({ w = 120, yazili = true, kapak = 1, isim = "ULAŞ" }: { w?: number; yazili?: boolean; kapak?: number; isim?: string }) => {
  const h = w * 0.64;
  return (
    <g>
      <rect x={-w} y={-h} width={w * 2} height={h * 2} rx={w * 0.06} fill="#f4ead5" />
      <path d={`M${-w},${h} L0,${h * 0.05} L${w},${h}`} fill="none" stroke="#e2d3b4" strokeWidth={w * 0.03} />
      {/* kapak: 1 kapalı, -1 açık */}
      <path d={`M${-w},${-h} L0,${-h + h * 1.1 * kapak} L${w},${-h} Z`} fill={kapak > 0 ? "#eadcbf" : "#e4d4b3"} />
      {yazili && (
        <g fontFamily="Caveat" textAnchor="middle">
          <text y={h * 0.38} fontSize={w * 0.36} fill="#22314f" fontWeight={700}>{isim}</text>
          <text y={h * 0.78} fontSize={w * 0.24} fill="#c2412d" fontWeight={700}>SAKIN AÇMA</text>
        </g>
      )}
    </g>
  );
};
