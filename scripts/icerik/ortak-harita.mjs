// icerik/ortak/ altındaki derslerin hangi bölüm derslerinde açılacağını src/lib/ortakIcerik.json'a yazar.
// Ortak içerik veritabanında tek kopya ("ortak-<klasör>") olarak durur; site bölüm dersini bu haritayla eşler.
// "npm run build" öncesinde kendiliğinden çalışır (prebuild).
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { dersKimlikleri, dersKlasorleri, ortakIcerikKimligi } from "./ayristir.mjs";

const harita = {};
for (const klasor of dersKlasorleri(path.resolve("icerik"))) {
  const icerikId = ortakIcerikKimligi(klasor);
  if (!icerikId) continue;
  const { dersler } = dersKimlikleri(JSON.parse(readFileSync(path.join(klasor, "ders.json"), "utf8")));
  for (const id of dersler) {
    if (harita[id] && harita[id] !== icerikId) throw new Error(`${id} iki ortak derste birden var: ${harita[id]}, ${icerikId}`);
    harita[id] = icerikId;
  }
}
const sirali = Object.fromEntries(Object.entries(harita).sort(([a], [b]) => a.localeCompare(b)));
writeFileSync(path.resolve("src/lib/ortakIcerik.json"), JSON.stringify(sirali, null, 1) + "\n");
console.log(`ortak içerik haritası: ${Object.keys(sirali).length} bölüm dersi → ${new Set(Object.values(sirali)).size} ortak ders`);
