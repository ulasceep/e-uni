/**
 * Bir konuda takılan öğrencinin asıl eksiğini ön koşul haritasında geriye doğru arar.
 * Düğüm: "içerik kimliği:hafta". Zayıf çıkan ön koşulun da ön koşullarına bakılır; sağlam konuda durulur.
 *  - "eksik": cevaplarla gösterilmiş en derindeki zayıf ön koşul
 *  - "bilinmiyor": zayıf ön koşul yok ama hiç denenmemiş ön koşul var; önce orası yoklanır
 */
export type Duzey = { cozulen: number; oran: number | null };
export type Kok = { tur: "eksik" | "bilinmiyor"; zincir: string[] }; // zincir: kökten takılınan konuya

export const EN_AZ_SORU = 3;
export const SAGLAM_ORAN = 60;

/** duzey: null dönerse öğrencinin o derse erişimi yoktur, konu atlanır */
export function kokBul(hedef: string, onkosullar: Record<string, string[]>, duzey: (dugum: string) => Duzey | null): Kok | null {
  const gorulen = new Set([hedef]);
  let katman = [[hedef]];
  let kok: string[] | null = null;
  let bilinmeyen: string[] | null = null;
  while (katman.length) {
    const sonraki: { zincir: string[]; oran: number }[] = [];
    for (const zincir of katman) {
      for (const p of onkosullar[zincir[0]] ?? []) {
        if (gorulen.has(p)) continue;
        gorulen.add(p);
        const d = duzey(p);
        if (!d) continue;
        if (d.cozulen < EN_AZ_SORU || d.oran === null) bilinmeyen ??= [p, ...zincir];
        else if (d.oran < SAGLAM_ORAN) sonraki.push({ zincir: [p, ...zincir], oran: d.oran });
      }
    }
    sonraki.sort((a, b) => a.oran - b.oran);
    if (sonraki.length) kok = sonraki[0].zincir;
    katman = sonraki.map((s) => s.zincir);
  }
  return kok ? { tur: "eksik", zincir: kok } : bilinmeyen ? { tur: "bilinmiyor", zincir: bilinmeyen } : null;
}
