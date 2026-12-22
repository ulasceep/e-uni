import type { SoruTipi, Zorluk } from "./tipler";

/**
 * Gerçek cevaplardan soru kalitesi. Her öğrencinin yalnızca ilk cevabı sayılır.
 * ayirt: soruyu bilenlerin, sınavın geri kalanındaki başarısı eksi bilmeyenlerinki. Eksi değer, iyi öğrencilerin
 * soruyu yanlış yaptığını gösterir; çoğunlukla cevap anahtarı yanlıştır ya da soru muğlaktır.
 */
export type Olcum = { n: number; basari: number; ayirt: number | null; karar: "dogru" | "kaldirildi" | null };
export const OLCUM_ICIN_CEVAP = 30;

export function olcumYorumu(o: Olcum, tip: SoruTipi): { zorluk: Zorluk | null; supheli: boolean; elendi: boolean } {
  if (o.n < OLCUM_ICIN_CEVAP) return { zorluk: null, supheli: false, elendi: o.karar === "kaldirildi" };
  const sans = tip === "dy" ? 0.5 : 0.2;
  const bilen = (o.basari - sans) / (1 - sans);
  // Doğru cevabı işaretleyen şans düzeyinin belirgin altındaysa ya da iyi öğrenciler yanlış yapıyorsa
  const supheli = bilen <= -0.1 || (o.ayirt !== null && o.ayirt < -0.1);
  return {
    zorluk: bilen > 0.7 ? "kolay" : bilen < 0.4 ? "zor" : "orta",
    supheli,
    elendi: o.karar === "kaldirildi" || (supheli && o.karar === null),
  };
}
