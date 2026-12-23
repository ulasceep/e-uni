// Formül ayrıştırıcı denetimi: belirli örnekler + bütün ders notlarında rakam ya da ilişki işareti kaybı olmaması.
import assert from "node:assert/strict";
import { globSync, readFileSync } from "node:fs";
import { adimlar, adimliCoz, ayristir, bol, kodMu, satirlar } from "../../src/lib/formul.ts";
import { birimler } from "../icerik/adimli.mjs";

const yaz = (ds) => ds.map((d) => (d.bosluk ? " " : "") + tek(d)).join("");
const tek = (d) => {
  if (d.t === "grup") return d.ac + yaz(d.ic) + d.kapa;
  if (d.t === "kesir") return `{${yaz(d.pay)}|${yaz(d.payda)}}`;
  if (d.t === "kok") return `√(${yaz(d.ic)})`;
  if (d.t === "matris") return `M(${d.satirlar.map((r) => r.map(yaz).join(",")).join(";")})`;
  if (d.t === "simge") return tek(d.taban) + (d.alt ? `_(${yaz(d.alt)})` : "") + (d.ust ? `^(${yaz(d.ust)})` : "");
  return d.s;
};
const esit = (girdi, beklenen) => assert.equal(yaz(ayristir(girdi)), beklenen, girdi);

esit("(1 + y²)/(1 + x²)", "{1 + y^(2)|1 + x^(2)}");
esit("x²/2 + C₁", "{x^(2)|2} + C_(1)");
esit("e^{x²/2}", "e^({x^(2)|2})");
esit("∂²u/∂x²", "{∂^(2)u|∂x^(2)}");
esit("n = PV/(R_uT)", "n = {PV|R_(u)T}");
esit("41 800/8,314", "{41 800|8,314}");
esit("[1 2; 3 4]", "M(1,2;3,4)");
// Belirsiz yazımlar kesre çevrilmez
for (const s of ["1/2x", "sin x/2", "ln 2/10", "a/b/c", "t = 2,303/6,2 × 10⁻⁴"]) assert.ok(!yaz(ayristir(s)).includes("|"), s);
// Yazı ve kod formül sayılmaz
for (const s of ["Na⁺/K⁺-ATPaz pompası", "ve/veya", "aktin kayar ⇒ kas kısalır", "2025/2026 yılı"]) assert.ok(bol(s).every((p) => p.t === "yazi"), s);
assert.ok(kodMu("for (int i = 0; i < n; i++) x = x + 1;"));
// Zincir adımlara bölünür
const [b] = adimlar("\ue000Örnek 2\ue001: y' = eˣ⁻ʸ. eʸdy = eˣdx ⇒ eʸ = eˣ + C ⇒ \ue000y = ln(eˣ + C)\ue001.");
assert.equal(b.t, "tahta"); assert.equal(b.baslik, "Örnek 2"); assert.equal(b.adimlar.length, 4);
assert.equal(satirlar("dV = 2πrh dr + πr² dh = 50π + 10π = 60π").length, 3);

const T = Object.fromEntries([..."⁰¹²³⁴⁵⁶⁷⁸⁹₀₁₂₃₄₅₆₇₈₉⁺₊⁼₌"].map((c, i) => [c, "01234567890123456789++=="[i]]));
const say = (s) => [...s].map((c) => T[c] ?? c).filter((c) => /[\d=≈+]/.test(c)).sort().join("");
let n = 0;
for (const f of globSync("icerik/**/*-[0-9][0-9].md")) {
  let kod = false;
  for (const l of readFileSync(f, "utf8").split("\n")) {
    if (l.startsWith("```")) kod = !kod;
    if (kod || kodMu(l)) continue;
    const p = bol(l);
    assert.equal(p.map((x) => x.s).join(""), l, f);
    for (const x of p) if (x.t === "formul") { n++; assert.equal(say(yaz(ayristir(x.s))), say(x.s), `${f}: ${x.s}`); }
  }
}
// Adım açıklamaları: her {{neden: …}} kendi metnindeki adım sayısını tutmalı ve metnin içinde görünmemeli
let neden = 0;
for (const f of globSync("icerik/**/{not,hafta}-[0-9][0-9].md")) {
  const md = readFileSync(f, "utf8"), hepsi = birimler(f, md), b = hepsi.filter((x) => x.metin.includes("{{neden:"));
  for (const x of hepsi) assert.ok(b.includes(x) || !adimliCoz(x.metin).adimSayisi, `${f}:${x.son + 1} adımların açıklaması yok (scripts/neon/neden.mjs tamamlar)`);
  assert.equal(b.length, md.split("{{neden:").length - 1, `${f}: {{neden: …}} metnin sonunda değil`);
  for (const x of b) { assert.ok(x.metin.endsWith("{{neden: -}}") || adimliCoz(x.metin).nedenler.length, `${f}:${x.son + 1} açıklama sayısı adım sayısını tutmuyor`); neden++; }
}
console.log(`  ✓ Adım açıklamaları: ${neden} çözümde sayılar tutuyor`);
console.log(`  ✓ Formül ayrıştırıcı: ${n} formülde eksik ya da değişen işaret yok`);
