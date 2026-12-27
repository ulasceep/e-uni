import type { KapiTuru } from "@/lib/arac/devre";

/** Kapı çizimleri (sınavda çizilen ANSI biçimleri). Kutu 60 × 44; flip-flop 60 × 60. */
export const KAPI_EN = 60;
export const kapiBoy = (tur: KapiTuru) => (tur === "D" || tur === "T" || tur === "JK" ? 60 : 44);

const VE = "M12 4H28a18 18 0 0 1 0 36H12Z";
const VEYA = "M9 4Q33 4 48 22Q33 40 9 40Q18 22 9 4Z";
const NAND = "M10 4H24a18 18 0 0 1 0 36H10Z";
const NOR = "M8 4Q30 4 43 22Q30 40 8 40Q17 22 8 4Z";

export function KapiSimge({ tur }: { tur: KapiTuru }) {
  const yazi = (x: number, s: string, boy = 10.5) => <text x={x} y={22} dy=".35em" textAnchor="middle" fontSize={boy} fontWeight={700} fill="currentColor" stroke="none">{s}</text>;
  const govde = { fill: "var(--tahta-zemin)", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" as const };
  const top = (cx: number) => <circle cx={cx} cy={22} r={4} {...govde} />;
  const uc = (x: number, y = 22) => <path d={`M${x} ${y}H60`} {...govde} />;
  const giris = (x: number) => <path d={`M0 13H${x}M0 31H${x}`} {...govde} />;
  if (tur === "D" || tur === "T" || tur === "JK") {
    const jk = tur === "JK";
    const harf = (x: number, y: number, s: string) => <text x={x} y={y} dy=".35em" textAnchor="middle" fontSize={11} fontWeight={700} fill="currentColor" stroke="none">{s}</text>;
    return (
      <>
        <path d={jk ? "M0 16H10M0 44H10" : "M0 30H10"} {...govde} />
        {uc(50, 16)}{uc(50, 44)}
        <rect x={10} y={2} width={40} height={56} rx={4} {...govde} />
        {jk ? <>{harf(17, 16, "J")}{harf(17, 44, "K")}</> : harf(17, 30, tur)}
        {harf(42, 16, "Q")}{harf(41, 44, "Q'")}
        <path d="M24 58l5 -7l5 7" fill="none" stroke="currentColor" strokeWidth={1.5} />
      </>
    );
  }
  switch (tur) {
    case "VE": return <>{giris(12)}{uc(46)}<path d={VE} {...govde} />{yazi(28, "VE", 12)}</>;
    case "NAND": return <>{giris(10)}{uc(50)}<path d={NAND} {...govde} />{top(46)}{yazi(25, "NAND", 10)}</>;
    case "VEYA": return <>{giris(13)}{uc(48)}<path d={VEYA} {...govde} />{yazi(28, "VEYA")}</>;
    case "NOR": return <>{giris(12)}{uc(51)}<path d={NOR} {...govde} />{top(47)}{yazi(26, "NOR")}</>;
    case "XOR": return <>{giris(8)}{uc(48)}<path d={VEYA} {...govde} /><path d="M4 4Q13 22 4 40" {...govde} fill="none" />{yazi(28, "XOR")}</>;
    case "XNOR": return <>{giris(8)}{uc(51)}<path d={NOR} {...govde} /><path d="M3 4Q12 22 3 40" {...govde} fill="none" />{top(47)}{yazi(26, "XNOR", 9.5)}</>;
    case "DEGIL": return <><path d="M0 22H14" {...govde} />{uc(48)}<path d="M14 7L40 22L14 37Z" {...govde} />{top(44)}</>;
  }
}
