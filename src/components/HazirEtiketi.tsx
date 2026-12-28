export type HazirHafta = { hazir: number; toplam: number };

/** "Hazır" ya da kısmi yayımlanan derste "4/14 hafta hazır" */
export default function HazirEtiketi({ hazir, toplam }: HazirHafta) {
  const tam = hazir >= toplam;
  return <span className={`etiket shrink-0 ${tam ? "bg-nane text-nane-koyu" : "bg-limon text-limon-koyu"}`}>{tam ? "Hazır" : `${hazir}/${toplam} hafta hazır`}</span>;
}
