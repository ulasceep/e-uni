/**
 * "Sınavdan önceki son 1 saat": bir haftanın notundan yalnızca tekrar için gereken parçaları çıkarır.
 *  - "## Özet", "## Sınavda ..." ve "## Vize öncesi özet" bölümlerinin tamamı
 *  - "> 💡 Akılda tutma ..." ve "> ⚠️ Sık yapılan hata ..." kutuları (çözümlü örnek / vaka kutuları hariç)
 * Notta hiçbiri yoksa boş döner.
 */
const BOLUM = /^##\s+(özet|sınavda|vize öncesi özet)/i;
const KUTU = /^>\s*(💡|⚠️)/;
const UZUN_KUTU = /çözümlü|vaka/i;

export function sonBirSaatParcalari(md: string): { kutular: string[]; bolumler: string[] } {
  const satirlar = md.split("\n");
  const kutular: string[] = [];
  const bolumler: string[] = [];
  for (let i = 0; i < satirlar.length; i++) {
    const s = satirlar[i];
    if (BOLUM.test(s)) {
      const parca = [s.replace(/^##/, "####")];
      while (i + 1 < satirlar.length && !/^#{1,2}\s/.test(satirlar[i + 1])) parca.push(satirlar[++i]);
      const metin = parca.join("\n").replace(/\n-{3,}\s*$/g, "").trim();
      if (metin.split("\n").length > 1) bolumler.push(metin);
    } else if (KUTU.test(s)) {
      const parca = [s];
      while (i + 1 < satirlar.length && satirlar[i + 1].startsWith(">")) parca.push(satirlar[++i]);
      if (!UZUN_KUTU.test(s)) kutular.push(parca.join("\n"));
    }
  }
  return { kutular, bolumler };
}
