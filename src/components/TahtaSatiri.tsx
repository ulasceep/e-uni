import type { ReactNode } from "react";

/** anahtar: açıklamanın düz metni (Canlı Tahta seçenekleri ve "Takıldım" kaydı için) */
export type Satir = { aciklama?: ReactNode; anahtar?: string; govde: ReactNode[][]; tur: "soru" | "adim" | "sonuc" | "yazi" | "puan"; ok?: boolean };

export const adimMi = (x: Satir) => x.tur === "adim" || x.tur === "sonuc";

/** Her satırın numarası; tek adımlı tahtada ve soru/yazı satırlarında numara yok */
export function numaralar(ss: Satir[]): (number | null)[] {
  let no = 0;
  const cok = ss.filter(adimMi).length > 1;
  return ss.map((x) => (cok && adimMi(x) ? ++no : null));
}

export default function TahtaSatiri({ x, no, className = "" }: { x: Satir; no: number | null; className?: string }) {
  return (
    <div className={`tahta-satir tahta-${x.tur} ${className}`}>
      {no && <span className="tahta-no">{no}</span>}
      <div className="min-w-0 flex-1">
        {x.aciklama && <p className="tahta-aciklama">{x.aciklama}</p>}
        <div className="tahta-govde">{x.govde.map((g, k) => <div key={k} className={k ? "pl-6" : undefined}>{g}</div>)}</div>
      </div>
    </div>
  );
}
