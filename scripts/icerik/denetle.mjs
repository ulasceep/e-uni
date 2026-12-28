// İçerik denetimi: gösterimi ya da soruyu bozan yazım hatalarını bulur. Kullanım: npm run icerik:denetle [dosya…]
// 1) {{neden}} sayısı adım sayısını tutmuyor (açıklamalar ekranda görünmez)  2) adımlı çözümde açıklama yok
// 3) yıldızı ekranda kalan ya da kodu italiğe çevrilen satır  4) sütun sayısı tutmayan tablo satırı  5) verisini önceki sorudan alan soru
// 6) ```sekil: dosya yok, ölçüsü tutmuyor, anlatımı yok ya da yazısı telefonda okunmayacak kadar küçük
import { existsSync, globSync, readFileSync } from "node:fs";
import { adimliCoz, isaretle, nedenAyir } from "../../src/lib/formul.ts";
import { birimler } from "./adimli.mjs";

const dosyalar = process.argv.length > 2 ? process.argv.slice(2) : globSync("icerik/{ortak,bilgisayar}/*/*.md").sort();
let n = 0;
const bildir = (f, satir, ne) => { n++; console.log(`${f}:${satir} ${ne}`); };
const sutun = (s) => s.trim().replace(/^\||\|$/g, "").split(/(?<!\\)\|/).length;
function sekilDenetle(f, i, s, satirlar) {
  const m = s.trim().match(/^```sekil\s+(\S+)\s+(\d+)x(\d+)\s*\|\s*(.+)$/);
  if (!m) return bildir(f, i + 1, "```sekil satırı `dosya 600x400 | alt yazı` biçiminde değil");
  const yol = `public/sekil/not/${m[1]}`, alt = satirlar[i + 1] ?? "";
  if (!existsSync(yol)) return bildir(f, i + 1, `görsel yok: ${yol}`);
  if (alt.startsWith("kaynak:") || alt.startsWith("```") || alt.length < 30) bildir(f, i + 1, "görselin anlatımı (ekran okuyucu metni) yok ya da çok kısa");
  if (!yol.endsWith(".svg")) return;
  const svg = readFileSync(yol, "utf8"), v = svg.match(/viewBox="0 0 (\d+) (\d+)"/);
  if (!v || v[1] !== m[2] || v[2] !== m[3]) bildir(f, i + 1, `${yol}: viewBox ölçüsü ${m[2]}x${m[3]} değil`);
  const kucuk = [...svg.matchAll(/font-size[:=]\s*"?([\d.]+)/g)].filter((x) => +x[1] < 0.03 * +m[2]);
  if (kucuk.length) bildir(f, i + 1, `${yol}: ${kucuk.length} yazı telefonda okunmaz (en az ${Math.ceil(0.03 * +m[2])})`);
}
for (const f of dosyalar) {
  const metin = readFileSync(f, "utf8"), satirlar = metin.split("\n");
  let kod = false, baslik = 0;
  satirlar.forEach((s, i) => {
    if (s.trim().startsWith("```sekil")) sekilDenetle(f, i, s, satirlar);
    if (s.trim().startsWith("```")) { kod = !kod; return; }
    if (kod) return;
    if (!s.trim().startsWith("|")) baslik = 0;
    else if (/^\|?\s*:?-{3,}/.test(satirlar[i + 1]?.trim() ?? "")) baslik = sutun(satirlar[i + 1]);
    if (baslik && sutun(s) !== baslik) bildir(f, i + 1, `tabloda ${baslik} sütun yerine ${sutun(s)} (hücredeki | işaretini \\| yazın): ${s.slice(0, 80)}`);
    const italik = isaretle(s.replace(/^[*-] /, "")).s.match(/\ue002[^\ue003]*(?:[{}]|[a-z] = )[^\ue003]*\ue003/);
    if (italik) bildir(f, i + 1, `kod italiğe dönüyor (ters tırnak içine alın): ${s.slice(0, 80)}`);
    if (f.includes("/hafta-") && /^(Yukarıdaki|Önceki|Bir önceki)\s[^\d]*$/.test(s)) bildir(f, i + 1, `soru tek başına çözülemiyor: ${s.slice(0, 80)}`);
  });
  for (const b of birimler(f, metin)) {
    if (!f.includes("programlama") && isaretle(nedenAyir(b.metin).govde).s.includes("**")) bildir(f, b.son + 1, `eşleşmeyen **: ${b.metin.slice(0, 80)}`);
    const { adimSayisi } = adimliCoz(b.metin), { nedenler } = nedenAyir(b.metin);
    if (!b.metin.includes("{{neden:")) {
      if (adimSayisi) bildir(f, b.son + 1, `açıklama yok (${adimSayisi} adım): ${b.metin.slice(0, 80)}`);
    } else if (!/\{\{neden:\s*-\s*\}\}/.test(b.metin) && nedenler.length !== adimSayisi) bildir(f, b.son + 1, `adım ${adimSayisi}, açıklama ${nedenler.length}: ${b.metin.slice(0, 80)}`);
  }
}
console.log(n ? `${n} sorun` : `✓ ${dosyalar.length} dosyada sorun yok`);
process.exit(n ? 1 : 0);
