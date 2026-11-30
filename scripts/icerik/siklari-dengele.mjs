// Çoktan seçmeli sorularda doğru şıkkın yerini A–E arasında eşit dağıtır.
// Sınav ekranı şıkları dosyadaki sırayla gösterdiği için, yazarken doğru cevabın hep A/B'de toplanması
// öğrencinin "hep B'yi işaretle" diye puan almasına yol açar. Bu araç her soruda doğru şıkkı sırayla
// 1., 2., … 5. konuma taşır; diğer şıkların kendi aralarındaki sırası korunur. Soru kimlikleri değişmez
// (kimlik hafta/zorluk/sıraya bağlıdır, şık sırasına değil).
//   node scripts/icerik/siklari-dengele.mjs icerik/ortak/matematik-1
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const klasor = process.argv[2];
if (!klasor) { console.error("Kullanım: node scripts/icerik/siklari-dengele.mjs <ders klasörü>"); process.exit(1); }

const dagilim = [0, 0, 0, 0, 0];
let sayac = 0;
for (const ad of readdirSync(klasor).filter((f) => /^hafta-\d+\.md$/.test(f)).sort()) {
  const yol = path.join(klasor, ad);
  const satirlar = readFileSync(yol, "utf8").split("\n");
  const cikti = [];
  for (let i = 0; i < satirlar.length; i++) {
    cikti.push(satirlar[i]);
    if (satirlar[i].trim() !== "? coktan") continue;
    // Soru metni (şıklara kadar), sonra ardışık 5 şık satırı
    let j = i + 1;
    while (j < satirlar.length && !/^[-*] /.test(satirlar[j])) cikti.push(satirlar[j++]);
    const siklar = [];
    while (j < satirlar.length && /^[-*] /.test(satirlar[j])) siklar.push(satirlar[j++]);
    if (siklar.length === 5 && siklar.filter((s) => s.startsWith("* ")).length === 1) {
      const dogru = siklar.find((s) => s.startsWith("* "));
      const digerleri = siklar.filter((s) => s !== dogru);
      const hedef = sayac++ % 5;
      digerleri.splice(hedef, 0, dogru);
      siklar.splice(0, 5, ...digerleri);
      dagilim[hedef]++;
    }
    cikti.push(...siklar);
    i = j - 1;
  }
  writeFileSync(yol, cikti.join("\n"));
}
console.log("Doğru şık dağılımı (A–E):", dagilim.join(" / "));
