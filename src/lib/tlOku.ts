/**
 * Yönetim formlarındaki TL tutarını okur; Türkçe yazımı anlar: "1.500" → 1500, "1.500,50" → 1500.5, "12,5" → 12.5.
 * Virgül yoksa ve noktadan sonra tam 3 hane geliyorsa nokta binlik ayırıcı sayılır ("12.5" → 12.5).
 */
export function tlOku(metin: string): number {
  const s = metin.replace(/\s|₺/g, "");
  if (s.includes(",")) return Number(s.replace(/\./g, "").replace(",", "."));
  if (/^\d{1,3}(\.\d{3})+$/.test(s)) return Number(s.replace(/\./g, ""));
  return Number(s);
}
