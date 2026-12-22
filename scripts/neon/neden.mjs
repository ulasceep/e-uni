// Beyaz tahtadaki her işlem adımına "ne yapıldı, neden" satırı yazdırır (Neon yazar, ayrı bir Neon turu denetler).
// Formüllere dokunmaz: yalnızca metnin sonuna {{neden: … ¦ …}} ekler; sayı tutmazsa birim atlanır.
// {{neden: -}}: bakıldı, metin kendini zaten açıklıyor (satır eklenmez).
// Kullanım: node --no-warnings scripts/neon/neden.mjs <işçi sayısı> <dosya deseni…>
// Yarıda kalırsa aynı komut kaldığı yerden sürer (.neon/neden). Durdurmak için: touch .neon/neden/DUR
import { spawn } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, globSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { adimliCoz } from "../../src/lib/formul.ts";
import { birimler } from "../icerik/adimli.mjs";

const [isci, ...desen] = process.argv.slice(2);
const K = path.resolve(process.env.NEDEN_KAYIT ?? ".neon/neden"); mkdirSync(K, { recursive: true });
const AGY = process.env.NEDEN_AGY ?? `${process.env.HOME}/.local/bin/agy`;
const YAZAR = process.env.NEDEN_YAZAR ?? "gemini-4-neon-low", DENETCI = process.env.NEDEN_DENETCI ?? "gemini-4-neon-medium";
const PARTI = Number(process.env.NEDEN_PARTI ?? 200); // bir istekteki adım sayısı
const ozet = (s) => createHash("sha256").update(s).digest("hex").slice(0, 16);
const duz = (s, kodlar) => s.replace(/[\ue000-\ue003]/g, "").replace(/[\ue010-\uf8ff]/g, (c) => kodlar[c.charCodeAt(0) - 0xe010] ?? "");
let kotaBitti = false;
const dur = () => kotaBitti || existsSync(`${K}/DUR`);

const KURAL = `Üniversite öğrencisi bir çözümü okuyor ve "bu satırdan ötekine nasıl geçildi?" diye soruyor. Her birimde bir metin ve o metnin numaralı adımları var.
Her adım için o satırda NE yapıldığını ve gerekiyorsa NEDEN yapıldığını anlatan tek kısa Türkçe cümlecik yaz.
Kurallar:
- 3-14 sözcük, sade ve doğru Türkçe. Emir kipi ya da kısa tespit ("İki tarafın integralini al", "Kuvvetlerin dik bileşenlerini topla"). Sonunda nokta yok.
- Somut ol: hangi kuralın, tanımın ya da verinin kullanıldığını söyle ("Zincir kuralını uygula: önce dış, sonra iç türev"). "Hesapla", "Sonucu bul", "İşlemi yap" gibi boş sözler yazma.
- Yeni sayı, yeni formül, eşittir işareti, ¦ | { } işaretleri YAZMA. Sembol adı geçebilir (x, F_R, ΔH).
- Adımın kendi içinde açıklaması zaten yeterliyse (ör. "Taban basıncı: P = ρgh") ya da adım yalnızca verilen bilgiyse ve söylenecek yeni bir şey yoksa "" yaz. Adımdaki sözleri tekrarlama.
- Emin olmadığın adıma tahmin yazma, "" yaz. Yanlış açıklama, açıklama olmamasından kötüdür.
- Adım sayısı kadar öğe ver; sırayı bozma.`;

function sor(MODEL, istem) {
  return new Promise((coz) => {
    const p = spawn(AGY, ["--model", MODEL, "--sandbox", "--print-timeout", "900s", "-p", istem], { cwd: K, stdio: ["ignore", "pipe", "pipe"] });
    let c = ""; p.stdout.on("data", (d) => (c += d)); p.stderr.on("data", (d) => (c += d));
    p.on("error", () => coz(null));
    p.on("close", () => {
      if (c.length < 3000 && /RESOURCE_EXHAUSTED|usage limit|rate.?limit|quota/i.test(c)) { kotaBitti = true; return coz(null); }
      try { coz(JSON.parse(c.slice(c.indexOf("{"), c.lastIndexOf("}") + 1))); } catch { coz(null); }
    });
  });
}

const rakam = (s) => s.normalize("NFKC").match(/\d+(?:[.,]\d+)?/g) ?? [];
function temiz(s, b) {
  if (typeof s !== "string") return "";
  s = s.replace(/\s+/g, " ").trim().replace(/\.$/, "");
  const kaynak = new Set(rakam(`${b.metin} ${b.baglam}`));
  if (s.length > 130 || s.length < 6 || /[¦{}=≈]|\*\*|`/.test(s) || rakam(s).some((r) => r.length > 1 && !kaynak.has(r))) return "";
  return s;
}

const yaziBirim = (b, i) => `### BİRİM ${i + 1}\n${b.tur === "not" ? "Konu" : "Soru"}: ${b.baglam}\nMetin: ${b.metin}\nAdımlar:\n${b.adimlar.map((a, k) => `${k + 1}) ${a}`).join("\n")}`;

async function parti(ps, ad) {
  const yer = `${K}/${ozet(ps.map((b) => b.metin + b.baglam).join("\u0001"))}.json`;
  if (existsSync(yer)) return JSON.parse(readFileSync(yer, "utf8"));
  const govde = ps.map(yaziBirim).join("\n\n");
  const uygun = (y) => y && ps.filter((b, i) => Array.isArray(y[i + 1]) && y[i + 1].length === b.adimlar.length).length >= ps.length * 0.9;
  const taslak = `${yer}.taslak`; // yazılmış ama kota yüzünden denetlenememiş parti yeniden yazdırılmaz
  let y = existsSync(taslak) ? JSON.parse(readFileSync(taslak, "utf8")) : null;
  for (let d = 0; d < 3 && !uygun(y) && !dur(); d++) y = await sor(YAZAR, `${KURAL}\n\nYanıtın YALNIZCA şu biçimde geçerli JSON olsun: {"1": ["1. adım", "2. adım"], "2": [...]} (anahtar: birim numarası). Dosya okuma, araç kullanma.\n\nDers dosyası: ${ad}\n\n${govde}`);
  if (!uygun(y)) return null;
  writeFileSync(taslak, JSON.stringify(y));
  // Ayrı denetim turu: yanlış ya da boş açıklamalar ayıklanır
  let d = null;
  for (let k = 0; k < 2 && !d && !dur(); k++) d = await sor(DENETCI, `Sen bu dersin titiz bir öğretim üyesisin. Başkasının yazdığı adım açıklamalarını denetle. Her açıklama o adımda gerçekten yapılan işlemi doğru anlatmalı; bir önceki adımdan bu adıma geçişi kendin yeniden kur ve karşılaştır. Yanlış işlem adı, yanlış kural, kaymış sıra (bir önceki ya da sonraki adımı anlatma), adımda olmayan bir işlem, bozuk Türkçe ya da içi boş söz varsa düzelt; düzeltemiyorsan "" yap.\nYazım kuralları:\n${KURAL}\n\nYanıtın YALNIZCA değişmesi gerekenleri içeren geçerli JSON olsun: {"birim no": {"adım no": "yeni açıklama ya da boş"}}. Hepsi doğruysa {} yaz. Dosya okuma, araç kullanma.\n\nDers dosyası: ${ad}\n\n${ps.map((b, i) => `${yaziBirim(b, i)}\nAçıklamalar:\n${(y[i + 1] ?? []).map((a, k) => `${k + 1}) ${a}`).join("\n")}`).join("\n\n")}`);
  if (!d) return null;
  let duzeltme = 0;
  const cik = ps.map((b, i) => {
    const a = y[i + 1];
    if (!Array.isArray(a) || a.length !== b.adimlar.length) return null;
    for (const [n, v] of Object.entries(d[i + 1] ?? {})) if (a[n - 1] !== undefined) { a[n - 1] = v; duzeltme++; }
    return a.map((x) => temiz(x, b));
  });
  writeFileSync(yer, JSON.stringify(cik));
  console.log(`${new Date().toISOString().slice(11, 19)} ${ad}: ${ps.length} birim, denetimde ${duzeltme} düzeltme`);
  return cik;
}

// Partiler bir dersin haftalarını birleştirir: az istek = az kota
const isler = [];
for (const f of desen.flatMap((d) => globSync(d).sort())) {
  const ders = f.split("/").at(-2);
  for (const b of birimler(f, readFileSync(f, "utf8"))) {
    if (b.metin.includes("{{neden:")) continue;
    const { bloklar, kodlar, adimSayisi: n } = adimliCoz(b.metin);
    if (!n) continue;
    const birim = { ...b, f, n, adimlar: bloklar.flatMap((x) => (x.t === "tahta" ? x.adimlar : [])).filter((a) => a.tur === "islem").map((a) => duz(a.s, kodlar)) };
    const o = isler.at(-1);
    if (o?.ders === ders && o.n + n <= PARTI) { o.p.push(birim); o.n += n; } else isler.push({ ders, n, p: [birim] });
  }
}
console.log(`${isler.length} parti, ${isler.reduce((t, x) => t + x.n, 0)} adım`);
let eksik = 0;
await Promise.all(Array.from({ length: Number(isci) || 4 }, async () => {
  for (let x; !dur() && (x = isler.shift()); ) {
    const y = await parti(x.p, x.ders);
    if (!y) { eksik++; console.log(`EKSİK ${x.ders}`); continue; }
    // Açıklamaları birimlerin son satırına ekle (satır sayısı değişmez)
    for (const f of new Set(x.p.map((b) => b.f))) {
      const L = readFileSync(f, "utf8").replace(/\r\n/g, "\n").split("\n");
      x.p.forEach((b, i) => { if (b.f === f && y[i] && b.metin.endsWith(L[b.son].trim().replace(/^([-*]|\d+\.|[=>])\s*/, ""))) L[b.son] = `${L[b.son].trimEnd()} {{neden: ${y[i].some(Boolean) ? y[i].join(" ¦ ") : "-"}}}`; });
      writeFileSync(f, L.join("\n"));
    }
  }
}));
console.log(kotaBitti ? "KOTA BİTTİ" : `bitti, eksik parti: ${eksik}`);
process.exit(kotaBitti ? 3 : eksik ? 1 : 0);
