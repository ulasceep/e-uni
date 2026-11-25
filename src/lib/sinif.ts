/** Programın en yüksek sınıfı: önlisans 2; Tıp, Diş Hekimliği, Eczacılık, Veteriner 5-6; diğer lisans 4 (hazırlık hariç) */
export function enFazlaSinif(bolum: { ad: string; duzey: "lisans" | "onlisans" } | undefined | null): number {
  if (!bolum) return 4;
  if (bolum.duzey === "onlisans") return 2;
  if (/^Tıp\b|Tıp \(|Tıp Fakültesi|^Tıp$/.test(bolum.ad)) return 6;
  if (/Diş Hekimliği|Eczacılık|Veteriner/.test(bolum.ad)) return 5;
  return 4;
}
