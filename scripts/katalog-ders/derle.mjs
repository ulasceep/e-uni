// icerik/bolum-kataloglari/*.json → src/lib/bolumKataloglari.json (sitenin okuduğu sade biçim)
//   node scripts/katalog-ders/derle.mjs
// Denetimler: ders kimlikleri tekil, her dersin adı/sınıfı/dönemi geçerli; konu başlığı olmayan dersler raporlanır.
import fs from "node:fs";
import path from "node:path";

const kok = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const klasor = path.join(kok, "icerik/bolum-kataloglari");
const kimlikler = new Set();
const cikti = [];
// Konu olmayan haftalar (sınav, sunum, tanıtım, bayram) sitede konu başlığı diye görünmesin
const KONU_DEGIL = [
  /^(ara|son|dönem( ?sonu| içi)?|sene sonu|yarı ?yıl( ?sonu| içi)?|yıl(ı)? ?(sonu|içi)|kısa|sözlü|bitirme|ödev|laboratuvar( uygulama)?|küçük|genel)?[ -]*(sınav|arsınav|arasınav|vize|final|quiz|midterm)[ıi]?( ?-?\d+| sınavı| haftası)?\.?$/,
  /^(proje|ödev|dönem (ödevi|projesi)|öğrenci|öğrencilerin dönem ödevi|yıl ?sonu|bilimsel makale)?( proje)? ?(sunum|sunumu|sunumlar|sunumları)( ve genel (değerlendirme|tekrar))?( - i+)?$/,
  /^ders(in)? tanıtım[ıi]?$/, /çocuk bayramı/, /^bahar tatili$/, /beykent üniversitesi|öğrenci işleri daire/,
];
const konuMu = (k) => !KONU_DEGIL.some((r) => r.test(k.trim().toLocaleLowerCase("tr-TR")));
let konusuz = 0;
for (const f of fs.readdirSync(klasor).filter((f) => f.endsWith(".json")).sort()) {
  const k = JSON.parse(fs.readFileSync(path.join(klasor, f), "utf8"));
  const dersler = k.dersler.map((d) => {
    if (d.ortak) return { ortak: d.ortak };
    if (kimlikler.has(d.id)) throw new Error(`${f}: tekrar eden ders kimliği ${d.id}`);
    if (!d.ad || !(d.sinif >= 1 && d.sinif <= 6) || !["Güz", "Bahar"].includes(d.donem)) throw new Error(`${f}: geçersiz ders ${JSON.stringify(d)}`);
    kimlikler.add(d.id);
    const konular = d.konuBasliklari.filter(konuMu);
    if (!konular.length) konusuz++;
    return { id: d.id, kod: d.kod, ad: d.ad, sinif: d.sinif, donem: d.donem, konuBasliklari: konular };
  });
  cikti.push({ bolum: k.bolum, dersler });
}
fs.writeFileSync(path.join(kok, "src/lib/bolumKataloglari.json"), JSON.stringify(cikti));
console.log(`${cikti.length} bölüm, ${kimlikler.size} ders (${konusuz} dersin haftalık konusu yok) → src/lib/bolumKataloglari.json`);
