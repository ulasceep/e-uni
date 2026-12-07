// icerik/ klasöründeki ders dosyalarını okur, ayrıştırır ve doğrular.
// Format: icerik/README.md
import { readdirSync, readFileSync, existsSync, statSync } from "node:fs";
import path from "node:path";

export const ZORLUKLAR = ["kolay", "orta", "zor"];
const EN_AZ_KLASIK = 30;
// Her haftada en az bu kadar klasik soru hedeflenir (eksikse bilgi verilir, yükleme engellenmez)
const HAFTALIK_KLASIK = 20;
const HEDEF_ZORLUK_BASI = 8;

export function haftaAyristir(metin, dosya) {
  const hatalar = [];
  const sorular = [];
  const satirlar = metin.replace(/\r\n/g, "\n").split("\n");
  let zorluk = null;
  let s = null; // aktif soru
  let kod = false;
  let bolum = "metin"; // metin | cevap | aciklama
  const bitir = () => {
    if (!s) return;
    s.metin = s.metin.join("\n").trim();
    s.ornekCevap = s.ornekCevap.join("\n").trim();
    s.aciklama = s.aciklama.join("\n").trim();
    sorular.push(s);
    s = null;
  };
  satirlar.forEach((ham, i) => {
    const no = i + 1;
    const satir = ham.trimEnd();
    if (s && satir.trim().startsWith("```")) { kod = !kod; s[bolum === "metin" ? "metin" : bolum === "cevap" ? "ornekCevap" : "aciklama"].push(satir); return; }
    if (kod && s) { s[bolum === "metin" ? "metin" : bolum === "cevap" ? "ornekCevap" : "aciklama"].push(satir); return; }
    if (/^#\s/.test(satir)) return; // hafta başlığı
    const z = satir.match(/^##\s+(kolay|orta|zor)\s*$/i);
    if (z) { bitir(); zorluk = z[1].toLowerCase(); return; }
    if (/^##\s/.test(satir)) { hatalar.push(`${dosya}:${no} bilinmeyen bölüm "${satir}" (kolay/orta/zor olmalı)`); return; }
    const q = satir.match(/^\?\s*(coktan|dy|klasik)\s*$/);
    if (q) {
      bitir();
      if (!zorluk) hatalar.push(`${dosya}:${no} soru bir "## kolay/orta/zor" başlığı altında olmalı`);
      s = { tip: q[1], zorluk, satir: no, metin: [], siklar: [], dogru: -1, dogruSayisi: 0, ornekCevap: [], aciklama: [] };
      bolum = "metin";
      return;
    }
    if (!s) { if (satir.trim()) hatalar.push(`${dosya}:${no} soru dışında beklenmeyen satır: "${satir.slice(0, 40)}"`); return; }
    if (/^>\s?/.test(satir)) { bolum = "aciklama"; s.aciklama.push(satir.replace(/^>\s?/, "").replace(/^Açıklama:\s*/i, "")); return; }
    // Açıklamadan sonra gelen şık satırı: soru bozuk (şık açıklamanın parçası sanılmasın)
    if (s.tip === "coktan" && /^[-*](\s|$)/.test(satir) && bolum === "aciklama") {
      hatalar.push(`${dosya}:${no} açıklamadan (">") sonra şık satırı var; şıklar açıklamadan önce yazılmalı`);
      return;
    }
    if (s.tip === "coktan" && /^[-*](\s|$)/.test(satir) && bolum !== "aciklama") {
      if (!satir.slice(2).trim()) hatalar.push(`${dosya}:${no} boş şık`);
      if (satir[0] === "*") { s.dogru = s.siklar.length; s.dogruSayisi++; }
      s.siklar.push(satir.slice(2).trim());
      bolum = "siklar";
      return;
    }
    if (/^=\s?/.test(satir) && bolum !== "aciklama") {
      const deger = satir.replace(/^=\s?/, "");
      if (s.tip === "dy") {
        const d = deger.trim().toLocaleLowerCase("tr-TR");
        if (d === "doğru" || d === "dogru") { s.dogru = 0; s.dogruSayisi++; }
        else if (d === "yanlış" || d === "yanlis") { s.dogru = 1; s.dogruSayisi++; }
        else hatalar.push(`${dosya}:${no} doğru/yanlış cevabı "= doğru" veya "= yanlış" olmalı`);
      } else { bolum = "cevap"; s.ornekCevap.push(deger); }
      return;
    }
    if (bolum === "metin") s.metin.push(satir);
    else if (bolum === "cevap") s.ornekCevap.push(satir);
    else if (bolum === "aciklama") s.aciklama.push(satir);
    else if (satir.trim()) hatalar.push(`${dosya}:${no} şıklardan sonra beklenmeyen satır: "${satir.slice(0, 40)}"`);
  });
  bitir();

  for (const s of sorular) {
    const yer = `${dosya}:${s.satir}`;
    // Yazım sırasında bırakılmış taslak notları yayına çıkmasın
    const tumu = [s.metin, ...(s.siklar ?? []), s.aciklama, s.ornekCevap].flat().join(" ").toLocaleLowerCase("tr-TR");
    if (/düzeltilecek|düzeltilmeli|\btodo\b|taslak not|\.\.\.[^.]{0,30} yerine|…[^.]{0,30} yerine/.test(tumu)) hatalar.push(`${yer} taslak notu kalmış ("düzeltilecek" vb.)`);
    if (!s.metin) hatalar.push(`${yer} soru metni boş`);
    if (!s.aciklama) hatalar.push(`${yer} açıklama (">") eksik`);
    if (s.tip === "coktan") {
      if (s.siklar.length !== 5) hatalar.push(`${yer} çoktan seçmeli soruda tam 5 şık olmalı (${s.siklar.length} var)`);
      if (s.dogruSayisi !== 1) hatalar.push(`${yer} tam bir doğru şık (*) işaretlenmeli (${s.dogruSayisi} var)`);
      if (new Set(s.siklar.map((x) => x.trim())).size !== s.siklar.length) hatalar.push(`${yer} aynı şık iki kez yazılmış`);
    }
    if (s.tip === "dy") { if (s.dogruSayisi !== 1) hatalar.push(`${yer} doğru/yanlış sorusunda tek bir "= doğru|yanlış" satırı olmalı`); s.siklar = ["Doğru", "Yanlış"]; }
    if (s.tip === "klasik") { if (!s.ornekCevap) hatalar.push(`${yer} klasik soruda "=" ile örnek cevap yazılmalı`); s.dogru = -1; }
  }
  return { sorular, hatalar };
}

/** icerik/ altındaki tüm ders klasörlerini bulur (ders.json içerenler) */
export function dersKlasorleri(kok) {
  const sonuc = [];
  const gez = (d) => {
    for (const ad of readdirSync(d)) {
      const p = path.join(d, ad);
      if (statSync(p).isDirectory()) { if (existsSync(path.join(p, "ders.json"))) sonuc.push(p); else gez(p); }
    }
  };
  if (existsSync(kok)) gez(kok);
  return sonuc.sort();
}

// Ortak dersler (Matematik I, Fizik I, Türk Dili…) her bölümde "<bölüm>-<ortak>" kimliğiyle bulunur.
// ders.json'da "ortak": "matematik-1" yazılırsa içerik bu dersi alan tüm bölümlere uygulanır.
const HER_BOLUMDE = ["turk-dili-1", "turk-dili-2", "ataturk-ilkeleri-1", "ataturk-ilkeleri-2"];
const ELLE_BOLUMLER = ["bilgisayar", "elektrik-elektronik", "makine", "endustri", "insaat"];
export function ortakDersKimlikleri(ortak) {
  const idler = new Set();
  let kataloglar = [];
  try { kataloglar = JSON.parse(readFileSync(path.resolve(path.dirname(new URL(import.meta.url).pathname), "../../src/lib/bolumKataloglari.json"), "utf8")); }
  catch { /* katalog yoksa yalnızca elle girilen bölümler */ }
  for (const b of kataloglar) {
    if (HER_BOLUMDE.includes(ortak) || b.dersler.some((d) => d.ortak === ortak)) idler.add(`${b.bolum}-${ortak}`);
  }
  // Elle girilen bölümler (katalogda olmayanlar); sistemde olmayan kimlikler yükleyicide elenir
  for (const b of ELLE_BOLUMLER) if (!kataloglar.some((k) => k.bolum === b)) idler.add(`${b}-${ortak}`);
  return [...idler].sort();
}

/** ders.json'daki "ortak" ya da "dersler" alanından içeriğin uygulanacağı ders kimlikleri */
export function dersKimlikleri(ders) {
  const ortak = typeof ders.ortak === "string" && /^[a-z0-9-]{2,60}$/.test(ders.ortak) ? ders.ortak : null;
  // "ekDersler": katalogda farklı adla geçen aynı ders (ör. "Genel Fizik I" → fizik-1)
  const ek = ortak && Array.isArray(ders.ekDersler) ? ders.ekDersler : [];
  const dersler = ortak ? [...new Set([...ortakDersKimlikleri(ortak), ...ek])] : Array.isArray(ders.dersler) ? ders.dersler : [];
  return { ortak, dersler };
}

/** icerik/ortak/<klasör> → "ortak-<klasör>" (tek kopya içerik kimliği); diğer klasörler için null */
export function ortakIcerikKimligi(klasor) {
  return path.basename(path.dirname(klasor)) === "ortak" ? `ortak-${path.basename(klasor)}` : null;
}

export function dersOku(klasor) {
  const hatalar = [];
  const uyarilar = [];
  const anahtar = path.basename(klasor);
  let ders;
  try { ders = JSON.parse(readFileSync(path.join(klasor, "ders.json"), "utf8")); }
  catch (e) { return { anahtar, hatalar: [`${klasor}/ders.json okunamadı: ${e.message}`], uyarilar, sorular: [], mufredat: [], dersler: [], tanim: null }; }
  const { ortak, dersler } = dersKimlikleri(ders);
  // icerik/ortak/ altındaki dersler veritabanına bir kez yazılır; bölümlerdeki dersler bu tek kopyayı okur
  const icerikId = ortakIcerikKimligi(klasor);
  if (!dersler.length) hatalar.push(`${anahtar}: ders.json içinde "dersler" listesi boş`);
  for (const id of dersler) if (typeof id !== "string" || !/^[a-z0-9-]{2,80}$/.test(id)) hatalar.push(`${anahtar}: ders kimliği geçersiz: ${JSON.stringify(id)} (küçük harf, rakam ve tire)`);

  // Sistemde olmayan yeni bir ders için tanım (bölüm, kod, ad, sınıf, dönem); yükleyici dersi kendisi oluşturur
  let tanim = null;
  if (ders.tanim !== undefined) {
    const t = ders.tanim;
    const sorun = [];
    if (!t || typeof t !== "object") sorun.push("nesne olmalı");
    else {
      if (typeof t.bolum !== "string" || !/^[a-z0-9-]{2,60}$/.test(t.bolum)) sorun.push('"bolum" bölüm kimliği olmalı (ör. "bilgisayar")');
      if (typeof t.kod !== "string" || !t.kod.trim() || t.kod.length > 20) sorun.push('"kod" gerekli (ör. "BIL305")');
      if (typeof t.ad !== "string" || t.ad.trim().length < 2 || t.ad.length > 120) sorun.push('"ad" gerekli');
      if (![1, 2, 3, 4].includes(t.sinif)) sorun.push('"sinif" 1-4 arası olmalı');
      if (!["Güz", "Bahar"].includes(t.donem)) sorun.push('"donem" "Güz" veya "Bahar" olmalı');
    }
    if (sorun.length) hatalar.push(`${anahtar}: tanim ${sorun.join("; ")}`);
    else if (dersler.length !== 1) hatalar.push(`${anahtar}: "tanim" yalnızca tek ders kimliği içeren ders.json'da kullanılabilir`);
    else tanim = { bolum: t.bolum, kod: t.kod.trim(), ad: t.ad.trim(), sinif: t.sinif, donem: t.donem };
  }
  const mufredat = Array.isArray(ders.mufredat) ? ders.mufredat : [];
  if (mufredat.length !== 14 || mufredat.some((h, i) => h.hafta !== i + 1)) hatalar.push(`${anahtar}: müfredat 1'den 14'e sıralı 14 hafta içermeli`);
  for (const h of mufredat) {
    if (!h.baslik || !Array.isArray(h.altKonular) || !h.altKonular.length || !Array.isArray(h.ogrenmeHedefleri) || !h.ogrenmeHedefleri.length)
      hatalar.push(`${anahtar}: ${h.hafta}. hafta başlık/altKonular/ogrenmeHedefleri eksik`);
    // İsteğe bağlı ders videoları: [{ "baslik": "...", "url": "https://..." }]
    if (h.videolar !== undefined) {
      if (!Array.isArray(h.videolar)) hatalar.push(`${anahtar}: ${h.hafta}. hafta "videolar" liste olmalı`);
      else for (const v of h.videolar) {
        if (!v || typeof v.baslik !== "string" || !v.baslik.trim()) hatalar.push(`${anahtar}: ${h.hafta}. hafta videosunun "baslik" alanı eksik`);
        let gecerli = false;
        try { gecerli = new URL(v?.url).protocol === "https:"; } catch { gecerli = false; }
        if (!gecerli) hatalar.push(`${anahtar}: ${h.hafta}. hafta video adresi https:// ile başlamalı: ${JSON.stringify(v?.url)}`);
      }
    }
  }

  // Haftalık ders notları: not-01.md … not-14.md (isteğe bağlı, Markdown)
  for (const h of mufredat) {
    const notDosyasi = path.join(klasor, `not-${String(h.hafta).padStart(2, "0")}.md`);
    if (!existsSync(notDosyasi)) continue;
    const metin = readFileSync(notDosyasi, "utf8").replace(/\r\n/g, "\n").trim();
    if (metin.length < 50) hatalar.push(`${anahtar}: ${h.hafta}. hafta notu çok kısa`);
    else if (metin.length > 120_000) hatalar.push(`${anahtar}: ${h.hafta}. hafta notu çok uzun (en fazla 120.000 karakter)`);
    else if (/<\s*(script|iframe|style)/i.test(metin)) hatalar.push(`${anahtar}: ${h.hafta}. hafta notunda HTML etiketi kullanılamaz`);
    else h.not = metin;
  }

  const sorular = [];
  const bilgiler = [];
  for (let hafta = 1; hafta <= 14; hafta++) {
    const dosya = path.join(klasor, `hafta-${String(hafta).padStart(2, "0")}.md`);
    if (!existsSync(dosya)) { uyarilar.push(`${anahtar}: ${hafta}. hafta soru dosyası yok`); continue; }
    const r = haftaAyristir(readFileSync(dosya, "utf8"), path.relative(process.cwd(), dosya));
    hatalar.push(...r.hatalar);
    const sayac = { kolay: 0, orta: 0, zor: 0 };
    for (const s of r.sorular) {
      sayac[s.zorluk] = (sayac[s.zorluk] ?? 0) + 1;
      sorular.push({ ...s, hafta, sira: sayac[s.zorluk] });
    }
    for (const z of ZORLUKLAR) if (sayac[z] < HEDEF_ZORLUK_BASI) uyarilar.push(`${anahtar}: ${hafta}. hafta ${z}: ${sayac[z]}/${HEDEF_ZORLUK_BASI} soru`);
    const haftaKlasik = r.sorular.filter((s) => s.tip === "klasik").length;
    if (haftaKlasik < HAFTALIK_KLASIK) bilgiler.push(`${hafta}. hafta: ${haftaKlasik}/${HAFTALIK_KLASIK} klasik`);
  }
  const gorulen = new Map();
  for (const s of sorular) {
    const k = s.metin.toLocaleLowerCase("tr-TR").replace(/\s+/g, " ");
    if (gorulen.has(k)) hatalar.push(`${anahtar}: aynı soru iki kez: ${s.hafta}. hafta satır ${s.satir} ve ${gorulen.get(k)}`);
    else gorulen.set(k, `${s.hafta}. hafta satır ${s.satir}`);
  }
  // "kismi": true → yalnızca soruları hazır olan haftalar yayınlanır; eksik haftalar öğrenciye "yakında" görünür
  const kismi = ders.kismi === true;
  // Her tamamlanmış derste en az 30 klasik (açık uçlu) soru bulunur
  const klasik = sorular.filter((s) => s.tip === "klasik").length;
  if (!kismi && klasik < EN_AZ_KLASIK) uyarilar.push(`${anahtar}: ders genelinde ${klasik}/${EN_AZ_KLASIK} klasik soru`);
  if (kismi && !sorular.length) hatalar.push(`${anahtar}: "kismi" ders için en az bir haftanın soruları hazır olmalı`);
  return { anahtar, dersler, icerikId, tanim, mufredat, sorular, hatalar, uyarilar, kismi, ortak, bilgiler };
}
