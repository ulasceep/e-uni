// Mete: düz renkli çizgi film karakteri. Marka renkleri: lacivert #1b3558, mavi #1f6cba, şeftali #f08a5d
export type Ifade = "uykulu" | "normal" | "panik" | "gulumse";

const TEN = "#f6c9a6";
const SAC = "#2a2230";
const LACI = "#1b3558";
const MAVI = "#1f6cba";
const SEFTALI = "#f08a5d";

// Kafa tek başına (yakın planlar için). Merkez (0,0), yarıçap ~60.
export const MeteKafa = ({ ifade, kare, terler = false }: { ifade: Ifade; kare: number; terler?: boolean }) => {
  // Her ~3 saniyede bir göz kırpma
  const kirp = kare % 95 < 4;
  const gozY = ifade === "uykulu" || kirp ? 1.5 : ifade === "panik" ? 11 : 8;
  const terY = terler ? ((kare * 1.2) % 40) : 0;
  return (
    <g>
      {/* kulaklar */}
      <circle cx={-60} cy={6} r={12} fill={TEN} />
      <circle cx={60} cy={6} r={12} fill={TEN} />
      <circle cx={0} cy={0} r={60} fill={TEN} />
      {/* saç */}
      <path d="M-62,-6 C-66,-58 -20,-78 10,-72 C44,-70 70,-46 62,-6 C52,-30 30,-38 8,-34 C-14,-44 -40,-34 -62,-6 Z" fill={SAC} />
      {/* kaşlar */}
      {ifade === "panik" ? (
        <>
          <path d="M-36,-22 L-12,-28" stroke={SAC} strokeWidth={6} strokeLinecap="round" />
          <path d="M36,-22 L12,-28" stroke={SAC} strokeWidth={6} strokeLinecap="round" />
        </>
      ) : (
        <>
          <path d="M-36,-22 Q-24,-28 -12,-24" stroke={SAC} strokeWidth={6} fill="none" strokeLinecap="round" />
          <path d="M36,-22 Q24,-28 12,-24" stroke={SAC} strokeWidth={6} fill="none" strokeLinecap="round" />
        </>
      )}
      {/* gözler */}
      <ellipse cx={-24} cy={-4} rx={7} ry={gozY} fill={LACI} />
      <ellipse cx={24} cy={-4} rx={7} ry={gozY} fill={LACI} />
      {ifade === "panik" && !kirp && (
        <>
          <circle cx={-22} cy={-7} r={2.5} fill="#fff" />
          <circle cx={26} cy={-7} r={2.5} fill="#fff" />
        </>
      )}
      {/* yanaklar */}
      <circle cx={-38} cy={16} r={9} fill={SEFTALI} opacity={0.35} />
      <circle cx={38} cy={16} r={9} fill={SEFTALI} opacity={0.35} />
      {/* ağız */}
      {ifade === "uykulu" && <ellipse cx={0} cy={28} rx={8} ry={10} fill={LACI} />}
      {ifade === "normal" && <path d="M-12,28 Q0,32 12,28" stroke={LACI} strokeWidth={5} fill="none" strokeLinecap="round" />}
      {ifade === "panik" && <path d="M-16,34 Q-8,24 0,32 Q8,24 16,34" stroke={LACI} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
      {ifade === "gulumse" && <path d="M-20,22 Q0,44 20,22 Z" fill={LACI} />}
      {/* ter damlası */}
      {terler && <path d={`M58,${-30 + terY} q8,14 0,20 q-8,-6 0,-20 Z`} fill="#8fd0ff" opacity={1 - terY / 40} />}
    </g>
  );
};

// Ayakta tam boy Mete. Ayak tabanı (0,0); boy ~330px. kosu: koşma adımı için kare sayısı (yoksa duruyor).
export const Mete = ({ ifade, kare, kosu = false, terler = false, cantali = true }: { ifade: Ifade; kare: number; kosu?: boolean; terler?: boolean; cantali?: boolean }) => {
  const adim = kosu ? Math.sin(kare * 0.55) : 0;
  const zipla = kosu ? Math.abs(Math.cos(kare * 0.55)) * 10 : 0;
  const bacak = (aci: number) => `rotate(${aci} 0 -120)`;
  return (
    <g transform={`translate(0 ${-zipla})`}>
      {/* çanta (arkada) */}
      {cantali && <rect x={-62} y={-232} width={44} height={86} rx={16} fill={SEFTALI} />}
      {/* bacaklar */}
      <g transform={bacak(adim * 32)}>
        <rect x={-14} y={-124} width={26} height={110} rx={12} fill={LACI} />
        <ellipse cx={6} cy={-12} rx={22} ry={12} fill="#fff" stroke={LACI} strokeWidth={4} />
      </g>
      <g transform={bacak(-adim * 32)}>
        <rect x={-14} y={-124} width={26} height={110} rx={12} fill="#24456f" />
        <ellipse cx={6} cy={-12} rx={22} ry={12} fill="#fff" stroke={LACI} strokeWidth={4} />
      </g>
      {/* arka kol */}
      <g transform={`rotate(${-adim * 40} 0 -225)`}>
        <rect x={-12} y={-232} width={24} height={96} rx={12} fill="#195c9f" />
        <circle cx={0} cy={-134} r={13} fill={TEN} />
      </g>
      {/* gövde: kapüşonlu */}
      <rect x={-46} y={-250} width={92} height={136} rx={30} fill={MAVI} />
      <path d="M-20,-250 Q0,-226 20,-250" stroke="#fff" strokeWidth={5} fill="none" opacity={0.7} />
      {cantali && <rect x={-36} y={-246} width={12} height={110} rx={6} fill={SEFTALI} />}
      {/* ön kol */}
      <g transform={`rotate(${adim * 40} 0 -225)`}>
        <rect x={-12} y={-232} width={24} height={96} rx={12} fill={MAVI} />
        <circle cx={0} cy={-134} r={13} fill={TEN} />
      </g>
      {/* kafa */}
      <g transform="translate(0 -300) scale(0.85)">
        <MeteKafa ifade={ifade} kare={kare} terler={terler} />
      </g>
    </g>
  );
};
