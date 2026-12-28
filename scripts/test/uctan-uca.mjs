// OTOMATİK UÇTAN UCA TESTLER (yalnızca yerel, sahte servislerle).
// Doğrudan çalıştırma yerine: npm run test  (scripts/test/calistir.sh sunucuyu ve sahte servisleri kendisi açar)
import { createRequire } from "node:module";
import { createHmac } from "node:crypto";
import { readdirSync } from "node:fs";
import postgres from "postgres";
const require = createRequire(import.meta.url);
const { request } = require("playwright");

const SITE = process.env.TEST_URL ?? "http://localhost:3199";
const RESEND = "http://localhost:54403";
const sql = postgres(process.env.DATABASE_URL ?? "postgres://postgres:postgres@localhost:5432/euni");
const PAYTR_KEY = process.env.PAYTR_MERCHANT_KEY, PAYTR_SALT = process.env.PAYTR_MERCHANT_SALT;

let gecen = 0, kalan = 0;
async function test(ad, fn) {
  try { await fn(); gecen++; console.log(`  ✔ ${ad}`); }
  catch (e) { kalan++; console.log(`  ✘ ${ad}\n      ${e.message}`); }
}
function esit(gercek, beklenen, ne) { if (gercek !== beklenen) throw new Error(`${ne}: beklenen ${JSON.stringify(beklenen)}, gelen ${JSON.stringify(gercek)}`); }
function dogru(kosul, ne) { if (!kosul) throw new Error(ne); }
/** Her koşuda farklı, algoritmaya uygun T.C. kimlik no (her kimlikle tek hesap kuralı nedeniyle) */
function tcUret() {
  const d = [1 + Math.floor(Math.random() * 9), ...Array.from({ length: 8 }, () => Math.floor(Math.random() * 10))];
  d.push((((d[0] + d[2] + d[4] + d[6] + d[8]) * 7 - (d[1] + d[3] + d[5] + d[7])) % 10 + 10) % 10);
  d.push(d.reduce((a, b) => a + b, 0) % 10);
  return d.join("");
}
const bekle = (ms) => new Promise((r) => setTimeout(r, ms));
const epostalar = async () => (await (await fetch(`${RESEND}/son`)).json());
async function sonEposta(kime, konuIcerir, deneme = 20) {
  for (let i = 0; i < deneme; i++) {
    const e = (await epostalar()).reverse().find((x) => x.to?.[0] === kime && (!konuIcerir || x.subject.includes(konuIcerir)));
    if (e) return e;
    await bekle(250);
  }
  return null;
}

const no = Date.now();
const eposta = `test${no}@ornek.com`;
const sifre = "testsifre123";
const kayitVerisi = { ad: "Test", soyad: "Öğrenci", eposta, sifre, universite: "Hitit Üniversitesi", bolumId: "hemsirelik", sinif: 1, kvkk: true };
const ctx = await request.newContext({ baseURL: SITE, maxRedirects: 0 });
const anonim = await request.newContext({ baseURL: SITE, maxRedirects: 0 });
// Önceki koşulardan kalan hız sayaçları testleri engellemesin
await sql`delete from hiz_sayaclari where anahtar like 'hata-eposta%' or anahtar like 'bekleme%' or anahtar like 'anket%' or anahtar like 'icerik-bildirimi%'`;

console.log("\nGiriş ve kayıt");
await test("Giriş yapmadan panel açılmaz, girişe yönlendirir", async () => {
  const r = await anonim.get("/panel");
  dogru([302, 303, 307, 308].includes(r.status()), `durum ${r.status()}`);
  dogru((r.headers().location ?? "").includes("/giris"), `yönlendirme: ${r.headers().location}`);
});
await test("Akademisyen tanıtım sayfası herkese açık", async () => {
  const r = await anonim.get("/akademisyen");
  esit(r.status(), 200, "akademisyen sayfası");
  const m = await r.text();
  dogru(m.includes("%70") && m.includes("/kayit?tur=hoca"), "pay oranı ya da başvuru bağlantısı yok");
});
await test("Üye ol sayfası öğrenci ve akademisyen seçeneği sunar", async () => {
  const metin = await (await anonim.get("/kayit")).text();
  dogru(metin.includes("Öğrenciyim") && metin.includes("Akademisyenim"), "seçenekler yok");
});
await test("Kayıt: e-postaya kod gider, yanlış kod reddedilir, doğru kodla hesap açılır", async () => {
  let r = await ctx.post("/api/kayit", { data: kayitVerisi });
  esit((await r.json()).durum, "kod", "ilk adım");
  const e = await sonEposta(eposta, "kod");
  dogru(e, "doğrulama e-postası gelmedi");
  const kod = e.text.match(/\b\d{6}\b/)[0];
  r = await ctx.post("/api/kayit", { data: { ...kayitVerisi, kod: kod === "000000" ? "111111" : "000000" } });
  dogru(!r.ok(), "yanlış kod kabul edildi");
  r = await ctx.post("/api/kayit", { data: { ...kayitVerisi, kod } });
  esit(r.status(), 200, "doğru kod");
  // Oturum açık ama üyelik yok: panel açılır ve ücretsiz denemeyi tanıtır
  r = await ctx.get("/panel");
  esit(r.status(), 200, `üyeliksiz panel (${r.headers().location ?? ""})`);
  dogru((await r.text()).includes("Ücretsiz deneme"), "panelde ücretsiz deneme kartı yok");
});

const kilitSayisi = async () => (await (await ctx.get("/uygulamalar/hemsirelik-biyokimya")).text()).split("</main>")[0].match(/<a[^>]+href="\/uyelik\?gerekli=1"/g)?.length ?? 0;
await test("Uygulamalar: ders ders listelenir, üyeliksiz yalnızca ücretsiz hafta açık, başka bölüm kapalı", async () => {
  const liste = await (await ctx.get("/uygulamalar")).text();
  dogru(liste.includes('href="/uygulamalar/hemsirelik-biyokimya"') && liste.includes('href="/uygulamalar/hemsirelik-anatomi"'), "dersler listede yok");
  esit(await kilitSayisi(), 2, "kilitli uygulama");
  esit((await ctx.get("/uygulamalar/makine-statik")).status(), 404, "başka bölümün dersi");
});

console.log("\nBekleme listesi");
await test("Geçerli kayıt alınır, hatalı e-posta reddedilir", async () => {
  let r = await anonim.post("/api/bekleme", { data: { eposta: `bekle${no}@ornek.com`, universite: "Hitit Üniversitesi", bolum: "hemsirelik", izin: true } });
  esit(r.status(), 200, "geçerli kayıt");
  r = await anonim.post("/api/bekleme", { data: { eposta: "yanlis", universite: "Hitit Üniversitesi", bolum: "hemsirelik", izin: true } });
  esit(r.status(), 400, "hatalı e-posta");
});

console.log("\nİndirim kodu ve ödeme");
const KOD = `TEST${String(no).slice(-6)}`;
await sql`insert into indirim_kodlari (kod, oran, aciklama) values (${KOD}, 20, 'otomatik test')`;
await sql`insert into bolum_satis (bolum_id, acik) values ('hemsirelik', true) on conflict (bolum_id) do update set acik = true`;
const [paket] = await sql`select id, fiyat_kurus from paketler where id = 'yil'`;
let siparisNo;
const eskiAyarlar = await sql`select anahtar, deger from site_ayarlari`;
await test("Şirket bilgileri boşken satış başlamaz", async () => {
  const rol = (r) => sql`update profiller set rol = ${r} where id = (select id from auth.users where email = ${eposta})`;
  const ayar = (d) => ctx.patch("/api/admin/ayarlar", { data: d });
  const odeme = { plan: "yil", telefon: "05551234567", adres: "Test Mahallesi Deneme Sokak No:1 Çorum", sozlesme: true, cayma: true };
  await rol("admin");
  esit((await ayar({ unvan: "" })).status(), 200, "ayarı boşalt");
  await rol("ogrenci");
  esit((await ctx.post("/api/odeme/baslat", { data: odeme })).status(), 403, "boş bilgiyle ödeme");
  await rol("admin");
  esit((await ayar({ unvan: "Deneme A.Ş.", adres: "Deneme Mah. No:1 Çorum", vergiDairesi: "Çorum", vergiNo: "1111111111", eposta: "destek@ornek.com", telefon: "0 555 000 00 00" })).status(), 200, "ayarları doldur");
  await rol("ogrenci");
});
await test("Kod önizlemesi %20 indirimi doğru hesaplar, olmayan kod reddedilir", async () => {
  let r = await ctx.post("/api/odeme/kod", { data: { plan: "yil", kod: KOD.toLowerCase() } });
  const j = await r.json();
  esit(r.status(), 200, "önizleme");
  esit(j.odenecekKurus, Math.round(paket.fiyat_kurus * 0.8), "ödenecek tutar");
  r = await ctx.post("/api/odeme/kod", { data: { plan: "yil", kod: "YOKBOYLEKOD" } });
  esit(r.status(), 400, "olmayan kod");
});
await test("Ödeme indirimli tutarla başlar", async () => {
  const r = await ctx.post("/api/odeme/baslat", { data: {
    plan: "yil", telefon: "05551234567", adres: "Test Mahallesi Deneme Sokak No:1 Çorum", sozlesme: true, cayma: true, kod: KOD,
    kimlik: { tc: tcUret(), ad: "Test", soyad: "Öğrenci", dogumYili: 2004, yabanci: false },
  } });
  const j = await r.json();
  esit(r.status(), 200, `başlatma (${j.hata ?? ""})`);
  siparisNo = j.siparisNo;
  const [o] = await sql`select tutar_kurus, indirim_kodu, indirim_kurus from odemeler where merchant_oid = ${siparisNo}`;
  esit(o.tutar_kurus, Math.round(paket.fiyat_kurus * 0.8), "kayıtlı tutar");
  esit(o.indirim_kodu, KOD, "kayıtlı kod");
  const [f] = await sql`select alici_ad, alici_eposta, alici_telefon, alici_adres, sozlesme_onay, cayma_onay, sozlesme_metni from odemeler where merchant_oid = ${siparisNo}`;
  esit([f.alici_ad, f.alici_eposta, f.alici_telefon, f.alici_adres].join("|"), `Test Öğrenci|${eposta}|05551234567|Test Mahallesi Deneme Sokak No:1 Çorum`, "fatura bilgisi");
  dogru(f.sozlesme_onay && f.cayma_onay && f.sozlesme_metni.includes("ÖN BİLGİLENDİRME FORMU") && f.sozlesme_metni.includes("Deneme A.Ş."), "sözleşme kaydı eksik");
});
await test("Ödeme ekranında ön bilgilendirme formu ve ödeme yükümlülüğü düğmesi var; yasal sayfalar açık", async () => {
  const h = await (await ctx.get("/odeme?plan=yil")).text();
  if (h.includes("Ön bilgilendirme formu")) dogru(h.includes("Siparişi onayla ve öde") && h.includes("Deneme A.Ş."), "form eksik");
  else throw new Error("ödeme formu görünmüyor");
  for (const y of ["/sozlesme", "/iletisim", "/iade", "/kvkk"]) {
    const r = await anonim.get(y);
    esit(r.status(), 200, y);
    dogru(!(await r.text()).includes("hukukçu"), `${y}: taslak cümle`);
  }
});
const paytrBildirimi = (oid, tutar, hash) => anonim.post("/api/odeme/bildirim", { form: { merchant_oid: oid, status: "success", total_amount: String(tutar), hash } });
await test("Sahte imzalı ödeme bildirimi reddedilir", async () => {
  const r = await paytrBildirimi(siparisNo, 1, "sahte");
  esit(r.status(), 400, "sahte bildirim");
});
await test("PayTR onayı üyeliği açar ve makbuz e-postası gönderir", async () => {
  dogru(siparisNo, "ödeme başlatılamadığı için atlandı");
  const [o] = await sql`select tutar_kurus from odemeler where merchant_oid = ${siparisNo}`;
  const hash = createHmac("sha256", PAYTR_KEY).update(siparisNo + PAYTR_SALT + "success" + o.tutar_kurus).digest("base64");
  const r = await paytrBildirimi(siparisNo, o.tutar_kurus, hash);
  esit(await r.text(), "OK", "bildirim yanıtı");
  const [u] = await sql`select count(*)::int as n from uyelikler where odeme_oid = ${siparisNo}`;
  esit(u.n, 1, "üyelik satırı");
  const e = await sonEposta(eposta, "makbuz");
  dogru(e, "makbuz e-postası gelmedi");
  dogru(e.text.includes(siparisNo) && e.text.includes(KOD), "makbuzda sipariş no / indirim yok");
  dogru(e.text.includes("MESAFELİ SATIŞ SÖZLEŞMESİ"), "makbuzda sözleşme yok");
  esit((await ctx.get("/panel")).status(), 200, "üyelikle panel");
  esit(await kilitSayisi(), 0, "üyelikle kilitli uygulama");
});
await test("Aynı öğrenci aynı kodu ikinci kez kullanamaz", async () => {
  const r = await ctx.post("/api/odeme/kod", { data: { plan: "yil", kod: KOD } });
  esit(r.status(), 400, "ikinci kullanım");
});

console.log("\nArkadaşını getir");
const eposta2 = `test${no}b@ornek.com`;
const kayit2 = { ...kayitVerisi, ad: "Davetli", eposta: eposta2 };
const ctx2 = await request.newContext({ baseURL: SITE, maxRedirects: 0 });
let davetKodu, siparis2;
await test("Davet bağlantısıyla kaydolan arkadaş davet edene bağlanır", async () => {
  esit((await ctx.get("/profil")).status(), 200, "Hesabım sayfası");
  [{ davet_kodu: davetKodu }] = await sql`select p.davet_kodu from profiller p join auth.users u on u.id = p.id where u.email = ${eposta}`;
  dogru(/^[A-Z2-9]{6}$/.test(davetKodu ?? ""), `davet kodu: ${davetKodu}`);
  const veri = { ...kayit2, kaynak: { davet: davetKodu.toLowerCase() } };
  await ctx2.post("/api/kayit", { data: veri });
  const e = await sonEposta(eposta2, "kod");
  dogru(e, "doğrulama e-postası gelmedi");
  esit((await ctx2.post("/api/kayit", { data: { ...veri, kod: e.text.match(/\b\d{6}\b/)[0] } })).status(), 200, "kayıt");
  const [p] = await sql`select (select email from auth.users where id = p.davet_eden) as eden from profiller p join auth.users u on u.id = p.id where u.email = ${eposta2}`;
  esit(p?.eden, eposta, "davet eden");
});
await test("Arkadaş %10 indirimle öder, davet edenin üyeliğine 30 gün eklenir", async () => {
  const r = await ctx2.post("/api/odeme/baslat", { data: {
    plan: "yil", telefon: "05551234567", adres: "Test Mahallesi Deneme Sokak No:1 Çorum", sozlesme: true, cayma: true,
    kimlik: { tc: tcUret(), ad: "Davetli", soyad: "Öğrenci", dogumYili: 2004, yabanci: false },
  } });
  const j = await r.json();
  esit(r.status(), 200, `başlatma (${j.hata ?? ""})`);
  siparis2 = j.siparisNo;
  const [o] = await sql`select tutar_kurus, indirim_kodu from odemeler where merchant_oid = ${siparis2}`;
  esit(o.indirim_kodu, "DAVET", "indirim işareti");
  esit(o.tutar_kurus, paket.fiyat_kurus - Math.round(paket.fiyat_kurus * 0.1), "indirimli tutar");
  const [once] = await sql`select max(bitis) as b from uyelikler u join auth.users a on a.id = u.kullanici_id where a.email = ${eposta}`;
  const hash = createHmac("sha256", PAYTR_KEY).update(siparis2 + PAYTR_SALT + "success" + o.tutar_kurus).digest("base64");
  esit(await (await paytrBildirimi(siparis2, o.tutar_kurus, hash)).text(), "OK", "bildirim");
  const [sonra] = await sql`select max(bitis) as b from uyelikler u join auth.users a on a.id = u.kullanici_id where a.email = ${eposta}`;
  esit(Math.round((sonra.b - once.b) / 86400000), 30, "eklenen gün");
});
await test("Davet indirimi ikinci üyelikte uygulanmaz", async () => {
  const r = await ctx2.post("/api/odeme/baslat", { data: { plan: "yil", telefon: "05551234567", adres: "Test Mahallesi Deneme Sokak No:1 Çorum", sozlesme: true, cayma: true } });
  const j = await r.json();
  esit(r.status(), 200, `başlatma (${j.hata ?? ""})`);
  const [o] = await sql`select tutar_kurus, indirim_kodu from odemeler where merchant_oid = ${j.siparisNo}`;
  esit(o.indirim_kodu, null, "indirim işareti");
  esit(o.tutar_kurus, paket.fiyat_kurus, "tutar");
});
await test("Aynı ürüne art arda ikinci ödeme başlatılamaz", async () => {
  const r = await ctx2.post("/api/odeme/baslat", { data: { plan: "yil", telefon: "05551234567", adres: "Test Mahallesi Deneme Sokak No:1 Çorum", sozlesme: true, cayma: true } });
  esit(r.status(), 429, "ikinci başlatma");
});
await test("Şifre sıfırlama: kodla yeni şifre belirlenir, eski oturum kapanır, kayıtsız e-posta belli olmaz", async () => {
  const e4 = `test${no}s@ornek.com`, c = await request.newContext({ baseURL: SITE, maxRedirects: 0 });
  const veri = { ...kayitVerisi, ad: "Sifre", eposta: e4 };
  await c.post("/api/kayit", { data: veri });
  await c.post("/api/kayit", { data: { ...veri, kod: (await sonEposta(e4, "doğrulama")).text.match(/\b\d{6}\b/)[0] } });
  esit((await c.get("/panel")).status(), 200, "kayıt sonrası panel");
  esit((await anonim.post("/api/sifre-sifirla", { data: { eposta: `yok${no}@ornek.com` } })).status(), 200, "kayıtsız e-posta");
  esit((await anonim.post("/api/sifre-sifirla", { data: { eposta: e4 } })).status(), 200, "kod isteği");
  const kod = (await sonEposta(e4, "sıfırlama")).text.match(/\b\d{6}\b/)[0];
  const dene = (k, eposta = e4) => anonim.put("/api/sifre-sifirla", { data: { eposta, kod: k, sifre: "yeniSifre999" } });
  const yanlis = await dene(kod === "000000" ? "111111" : "000000"), yok = await dene("123456", `yok${no}@ornek.com`);
  esit(yanlis.status(), 400, "yanlış kod");
  esit(await yanlis.text(), await yok.text(), "kayıtlı ve kayıtsız e-posta yanıtı");
  esit((await dene(kod)).status(), 200, "doğru kod");
  esit((await dene(kod)).status(), 400, "kod ikinci kez");
  esit((await c.get("/panel")).status(), 307, "eski oturum");
  esit((await anonim.post("/api/giris", { data: { eposta: e4, sifre } })).status(), 401, "eski şifre");
  esit((await (await anonim.post("/api/giris", { data: { eposta: e4, sifre: "yeniSifre999" } })).json()).durum, "kod", "yeni şifre");
});
await test("Yönetici ödemeleri Excel'e indirir, öğrenci indiremez", async () => {
  esit((await ctx.get("/api/admin/odemeler/indir")).status(), 403, "öğrenci");
  await sql`update profiller set rol = 'admin' where id = (select id from auth.users where email = ${eposta})`;
  const r = await ctx.get("/api/admin/odemeler/indir?durum=basarili");
  esit(r.status(), 200, "yönetici");
  const metin = await r.text();
  dogru(metin.startsWith("\uFEFF\"Tarih\";"), "başlık satırı");
  dogru(metin.includes(siparis2) && metin.includes("\"DAVET\""), "davet ödemesi listede yok");
});

const basariBildir = async (oid) => {
  const [o] = await sql`select tutar_kurus from odemeler where merchant_oid = ${oid}`;
  return paytrBildirimi(oid, o.tutar_kurus, createHmac("sha256", PAYTR_KEY).update(oid + PAYTR_SALT + "success" + o.tutar_kurus).digest("base64"));
};
const uyelikAcik = async (oid) => (await sql`select 1 from uyelikler where odeme_oid = ${oid} and bitis > now()`).length;
const [{ id: ogrenci2 }] = await sql`select id from auth.users where email = ${eposta2}`;
await test("Önce başarısız, sonra başarılı gelen ödeme üyeliği açar; iade üyeliği kapatır, diğerine dokunmaz", async () => {
  const [{ merchant_oid: oid }] = await sql`select merchant_oid from odemeler where kullanici_id = ${ogrenci2} and durum = 'bekliyor'`;
  const hash = createHmac("sha256", PAYTR_KEY).update(oid + PAYTR_SALT + "failed" + "0").digest("base64");
  await anonim.post("/api/odeme/bildirim", { form: { merchant_oid: oid, status: "failed", total_amount: "0", hash } });
  esit((await sql`select durum from odemeler where merchant_oid = ${oid}`)[0].durum, "basarisiz", "ilk bildirim");
  await basariBildir(oid);
  esit(await uyelikAcik(oid), 1, "başarı sonrası üyelik");
  esit((await ctx2.post("/api/admin/canli", { data: { islem: "iade", siparisNo: oid } })).status(), 401, "öğrenci iade işaretleyemez");
  esit((await ctx.post("/api/admin/canli", { data: { islem: "iade", siparisNo: oid } })).status(), 200, "iade");
  esit(await uyelikAcik(oid), 0, "iade sonrası üyelik");
  esit(await uyelikAcik(siparis2), 1, "diğer üyelik");
});
await test("İlk paket iade edilince sıradaki üyelik hemen başlar", async () => {
  const ver = async () => { await ctx.post("/api/admin/uyelik", { data: { kullaniciId: ogrenci2, paket: "yil" } }); return (await sql`select odeme_oid from uyelikler where kullanici_id = ${ogrenci2} order by olusturulma desc limit 1`)[0].odeme_oid; };
  const oid = await ver();
  await ctx.post("/api/admin/canli", { data: { islem: "iade", siparisNo: siparis2 } });
  const [u] = await sql`select baslangic <= now() as basladi, round(extract(epoch from bitis - now()) / 86400)::int as gun from uyelikler where odeme_oid = ${oid}`;
  dogru(u.basladi && Math.abs(u.gun - 365) <= 1, `başladı: ${u.basladi}, kalan gün: ${u.gun}`);
});
await test("Elle üyelik verilince bekleyen sipariş kapanır; geç gelen onay ikinci üyelik açmaz, yöneticiye haber gider", async () => {
  const oid = `EUTEST${no}`;
  await sql`insert into odemeler (merchant_oid, kullanici_id, plan, paket_ad, gun, tutar_kurus) values (${oid}, ${ogrenci2}, 'yil', 'Yıllık', 365, 1000)`;
  esit((await ctx.post("/api/admin/uyelik", { data: { kullaniciId: ogrenci2, paket: "yil" } })).status(), 200, "elle üyelik");
  esit((await sql`select durum from odemeler where merchant_oid = ${oid}`)[0].durum, "basarisiz", "bekleyen sipariş");
  esit(await (await basariBildir(oid)).text(), "OK", "geç bildirim");
  esit(await uyelikAcik(oid), 0, "ikinci üyelik");
  dogru((await sonEposta("hata@ornek.com", "Ödeme alındı"))?.text.includes(oid), "yönetici uyarısı gelmedi");
});
// 10 dakikadaki ödeme denemesi sınırı sonraki testleri engellemesin
await sql`update odemeler set olusturulma = olusturulma - interval '1 hour' where kullanici_id = ${ogrenci2}`;

console.log("\nCanlı dersler");
const eposta3 = `test${no}h@ornek.com`;
const kayit3 = { ...kayitVerisi, ad: "Hoca", soyad: "Deneme", eposta: eposta3 };
const ctx3 = await request.newContext({ baseURL: SITE, maxRedirects: 0 });
const basvuru = { unvan: "Dr. Öğr. Üyesi", kurum: "Hitit Üniversitesi", bolumId: "hemsirelik", kurumEposta: "hoca@hitit.edu.tr", yokProfil: "https://akademik.yok.gov.tr/AkademikArama/deneme", ozgecmis: "Histoloji ve embriyoloji alanında 10 yıllık ders deneyimi." };
const BAGLANTI = `https://meet.google.com/test-${no}`;
const canliDers = { dersId: "hemsirelik-histoloji", baslik: "Vize öncesi histoloji tekrarı", aciklama: "", sureDk: 60, kapasite: 20, baglanti: BAGLANTI };
let canliId, canliSiparis;
await test("Akademisyen başvurur; onaydan önce ders açamaz", async () => {
  await ctx3.post("/api/kayit", { data: kayit3 });
  const e = await sonEposta(eposta3, "kod");
  dogru(e, "hoca kayıt kodu gelmedi");
  esit((await ctx3.post("/api/kayit", { data: { ...kayit3, tur: "hoca", kod: e.text.match(/\b\d{6}\b/)[0] } })).status(), 200, "hoca kaydı");
  const [p] = await sql`select hesap_turu from profiller p join auth.users u on u.id = p.id where u.email = ${eposta3}`;
  esit(p?.hesap_turu, "hoca", "hesap türü");
  dogru(((await ctx3.get("/panel")).headers().location ?? "").includes("/hoca"), "hoca girişte hoca paneline gitmeli");
  esit((await ctx3.post("/api/hoca/basvuru", { data: { ...basvuru, yokProfil: "https://ornek.com/profil" } })).status(), 400, "YÖK dışı bağlantı");
  esit((await ctx3.post("/api/hoca/basvuru", { data: basvuru })).status(), 200, "başvuru");
  const r = await ctx3.post("/api/hoca/ders", { data: { ...canliDers, baslangic: new Date(Date.now() + 2 * 3600e3).toISOString() } });
  esit(r.status(), 403, "onaysız ders açma");
});
await test("Yönetici onaylar ve fiyatı belirler; hoca ders açar", async () => {
  const [{ id: hocaId }] = await sql`select id from auth.users where email = ${eposta3}`;
  esit((await ctx2.post("/api/admin/canli", { data: { islem: "fiyat", tl: 150 } })).status(), 401, "öğrenci fiyat belirleyemez");
  esit((await ctx.post("/api/admin/canli", { data: { islem: "fiyat", tl: 150 } })).status(), 200, "fiyat");
  esit((await ctx.post("/api/admin/canli", { data: { islem: "karar", kullaniciId: hocaId, durum: "onayli", not: null } })).status(), 200, "onay");
  esit((await ctx3.post("/api/hoca/ders", { data: { ...canliDers, baslangic: new Date(Date.now() + 10 * 60e3).toISOString() } })).status(), 400, "çok yakın tarih");
  const r = await ctx3.post("/api/hoca/ders", { data: { ...canliDers, baslangic: new Date(Date.now() + 2 * 3600e3).toISOString() } });
  const j = await r.json();
  esit(r.status(), 200, `ders açma (${j.hata ?? ""})`);
  canliId = j.id;
});
await test("Paketli öğrenci 150 ₺ öder, kaydolur; hocaya %70 ayrılır", async () => {
  dogru(canliId, "ders açılamadığı için atlandı");
  const sayfa = await (await ctx2.get(`/canli/${canliId}`)).text();
  dogru(sayfa.includes(canliDers.baslik) && !sayfa.includes(BAGLANTI), "kayıtsız öğrenci bağlantıyı görmemeli");
  const r = await ctx2.post("/api/odeme/baslat", { data: { canli: canliId, telefon: "05551234567", adres: "Test Mahallesi Deneme Sokak No:1 Çorum", sozlesme: true, cayma: true } });
  const j = await r.json();
  esit(r.status(), 200, `başlatma (${j.hata ?? ""})`);
  canliSiparis = j.siparisNo;
  const [o] = await sql`select tutar_kurus, canli_ders_id, plan from odemeler where merchant_oid = ${canliSiparis}`;
  esit(o.tutar_kurus, 15000, "tutar");
  esit(o.canli_ders_id, canliId, "ders bağı");
  const hash = createHmac("sha256", PAYTR_KEY).update(canliSiparis + PAYTR_SALT + "success" + o.tutar_kurus).digest("base64");
  esit(await (await paytrBildirimi(canliSiparis, o.tutar_kurus, hash)).text(), "OK", "bildirim");
  const [k] = await sql`select tutar_kurus, hoca_pay_kurus from canli_katilimlar where odeme_oid = ${canliSiparis}`;
  esit(k?.hoca_pay_kurus, 10500, "hoca payı");
  const [{ n }] = await sql`select count(*)::int as n from uyelikler where odeme_oid = ${canliSiparis}`;
  esit(n, 0, "canlı ders üyelik açmamalı");
  const tekrar = await ctx2.post("/api/odeme/baslat", { data: { canli: canliId, telefon: "05551234567", adres: "Test Mahallesi Deneme Sokak No:1 Çorum", sozlesme: true, cayma: true } });
  esit(tekrar.status(), 400, "ikinci kayıt");
  esit((await ctx3.post("/api/odeme/baslat", { data: { canli: canliId, telefon: "05551234567", adres: "Test Mahallesi Deneme Sokak No:1 Çorum", sozlesme: true, cayma: true } })).status(), 400, "hoca kendi dersine");
});
await test("Bağlantı yalnızca dersten 30 dk önce açılır; iptalde iade listesine düşer", async () => {
  dogru(canliSiparis, "ödeme yapılamadığı için atlandı");
  dogru(!(await (await ctx2.get(`/canli/${canliId}`)).text()).includes(BAGLANTI), "2 saat kala bağlantı görünmemeli");
  await sql`update canli_dersler set baslangic = now() + interval '10 minutes' where id = ${canliId}`;
  dogru((await (await ctx2.get(`/canli/${canliId}`)).text()).includes(BAGLANTI), "10 dk kala bağlantı görünmeli");
  esit((await ctx3.patch("/api/hoca/ders", { data: { id: canliId, iptal: true } })).status(), 200, "iptal");
  dogru((await (await ctx.get("/admin/canli")).text()).includes(canliSiparis), "iade listesinde sipariş yok");
  dogru(await sonEposta(eposta2, "iptal"), "öğrenciye iptal e-postası gitmedi");
  esit((await ctx.post("/api/admin/canli", { data: { islem: "iade", siparisNo: canliSiparis } })).status(), 200, "iade işareti");
  dogru(!(await (await ctx.get("/admin/canli")).text()).includes(canliSiparis), "iade edilen sipariş listede kalmamalı");
});

await test("İade işareti yönetim kaydına ve ödemeler sayfasındaki iade süzgecine düşer", async () => {
  dogru(canliSiparis, "ödeme yapılamadığı için atlandı");
  const [{ n }] = await sql`select count(*)::int as n from yonetim_kayitlari where islem = 'iade' and hedef = ${canliSiparis}`;
  esit(n, 1, "iade kaydı");
  const sayfa = await (await ctx.get("/admin/odemeler?durum=iade")).text();
  dogru(sayfa.includes(canliSiparis) && sayfa.includes("İade edildi"), "iade süzgecinde sipariş yok");
  const kayitlar = await ctx.get("/admin/kayitlar?islem=iade");
  esit(kayitlar.status(), 200, "işlem kaydı sayfası");
  dogru((await kayitlar.text()).includes(canliSiparis), "işlem kaydı sayfasında sipariş yok");
  esit((await ctx2.get("/admin/kayitlar")).status() === 200, false, "öğrenci işlem kaydını açamaz");
});
let canliId2;
await test("Ders 24 saat içindeyse hatırlatma e-postası bir kez gider", async () => {
  const r = await ctx3.post("/api/hoca/ders", { data: { ...canliDers, baslik: "Final öncesi histoloji soru çözümü", baslangic: new Date(Date.now() + 3 * 3600e3).toISOString() } });
  canliId2 = (await r.json()).id;
  esit(r.status(), 200, "ikinci ders");
  const b = await ctx2.post("/api/odeme/baslat", { data: { canli: canliId2, telefon: "05551234567", adres: "Test Mahallesi Deneme Sokak No:1 Çorum", sozlesme: true, cayma: true } });
  const sip = (await b.json()).siparisNo;
  const hash = createHmac("sha256", PAYTR_KEY).update(sip + PAYTR_SALT + "success" + 15000).digest("base64");
  esit(await (await paytrBildirimi(sip, 15000, hash)).text(), "OK", "bildirim");
  const c = await anonim.get("/api/cron/hatirlatma", { headers: { authorization: "Bearer test-cron" } });
  esit(c.status(), 200, "cron");
  dogru((await c.json()).canli?.eposta >= 1, "hatırlatma sayısı");
  const e = await sonEposta(eposta2, "Hatırlatma");
  dogru(e && e.text.includes("calendar.google.com"), "takvim bağlantılı hatırlatma gelmedi");
  const tekrar = await (await anonim.get("/api/cron/hatirlatma", { headers: { authorization: "Bearer test-cron" } })).json();
  esit(tekrar.canli?.ders ?? 0, 0, "ikinci çalıştırmada tekrar gönderim");
});
await test("Yönetici hocaya ödemeyi işaretler; hoca panelinde ödendi görünür", async () => {
  dogru(canliId2, "ders açılamadığı için atlandı");
  const [{ id: hocaId }] = await sql`select id from auth.users where email = ${eposta3}`;
  const [{ ay }] = await sql`select to_char(baslangic at time zone 'Europe/Istanbul', 'YYYY-MM') as ay from canli_dersler where id = ${canliId2}`;
  esit((await ctx2.post("/api/admin/canli", { data: { islem: "hocaOdeme", hocaId, ay, aciklama: "" } })).status(), 401, "öğrenci işaretleyemez");
  esit((await ctx.post("/api/admin/canli", { data: { islem: "hocaOdeme", hocaId, ay, aciklama: "Dekont 123" } })).status(), 200, "ödeme işareti");
  const [o] = await sql`select coalesce(sum(tutar_kurus), 0)::int as n from hoca_odemeleri where hoca_id = ${hocaId} and ay = ${ay}`;
  esit(o.n, 10500, "ödenen tutar (iade edilen kayıt hariç)");
  esit((await ctx.post("/api/admin/canli", { data: { islem: "hocaOdeme", hocaId, ay, aciklama: "" } })).status(), 400, "mükerrer ödeme");
  dogru((await (await ctx3.get("/hoca")).text()).includes("Ödendi"), "hoca panelinde ödendi yok");
});

console.log("\nSınav ve yanlış defteri");
// Katalogdaki ders kimliği ve soruların saklandığı ortak içerik kimliği
const dersId = "hemsirelik-histoloji", icerikId = "ortak-histoloji";
await test("Sınav oluşturulur ve bitirilince yanlışlar deftere girer", async () => {
  let r = await ctx.post("/api/sinav", { data: { dersId, haftalar: [1], zorluk: "kolay", sayi: 10, sureDk: 30, tipler: ["coktan", "dy"] } });
  const j = await r.json();
  esit(r.status(), 200, `sınav oluşturma (${j.hata ?? ""})`);
  const [s] = await sql`select soru_idleri from sinavlar where id = ${j.id}`;
  const dogrular = new Map((await sql`select id, dogru, siklar from sorular where id = any(${s.soru_idleri})`).map((x) => [x.id, x]));
  // Hepsini yanlış cevapla
  const cevaplar = s.soru_idleri.map((id) => ({ soruId: id, secim: (dogrular.get(id).dogru + 1) % dogrular.get(id).siklar.length }));
  // Sınav sırasında cevaplar sunucuya taslak olarak kaydedilir ve geri okunur
  const taslak = Object.fromEntries(cevaplar.slice(0, 3).map((c) => [c.soruId, c]));
  esit((await ctx.put(`/api/sinav/${j.id}/taslak`, { data: { cevaplar: { ...taslak, sahte: { soruId: "sahte", secim: 1 } } } })).status(), 200, "taslak kaydı");
  esit((await ctx2.get(`/api/sinav/${j.id}/taslak`)).status(), 404, "başkasının taslağı");
  const geri = await (await ctx.get(`/api/sinav/${j.id}/taslak`)).json();
  esit(Object.keys(geri.cevaplar ?? {}).length, 3, "taslaktaki cevap sayısı (geçersiz soru atılır)");
  r = await ctx.post(`/api/sinav/${j.id}/bitir`, { data: { cevaplar } });
  esit(r.status(), 200, "sınav bitirme");
  const [{ t }] = await sql`select count(*)::int as t from sinav_taslaklari where sinav_id = ${j.id}`;
  esit(t, 0, "bitince taslak silinmeli");
  esit((await ctx.put(`/api/sinav/${j.id}/taslak`, { data: { cevaplar: taslak } })).status(), 409, "bitmiş sınava taslak");
  const [{ n }] = await sql`select count(*)::int as n from yanlis_defteri y join auth.users u on u.id = y.kullanici_id where u.email = ${eposta}`;
  esit(n, s.soru_idleri.length, "defterdeki soru sayısı");
});
await test("Süresi dolmuş sınava dönen öğrencinin kayıtlı cevapları sayılır", async () => {
  const j = await (await ctx2.post("/api/sinav", { data: { dersId, haftalar: [2], zorluk: "kolay", sayi: 10, sureDk: 30, tipler: ["coktan"] } })).json();
  const [s] = await sql`select soru_idleri from sinavlar where id = ${j.id}`;
  const dogrular = await sql`select id, dogru from sorular where id = any(${s.soru_idleri})`;
  const cevaplar = Object.fromEntries(dogrular.slice(0, 4).map((x) => [x.id, { soruId: x.id, secim: x.dogru }]));
  esit((await ctx2.put(`/api/sinav/${j.id}/taslak`, { data: { cevaplar } })).status(), 200, "taslak");
  await sql`update sinavlar set baslangic = now() - interval '2 hours', bitis = now() - interval '1 hour' where id = ${j.id}`;
  esit((await ctx2.post(`/api/sinav/${j.id}/bitir`, { data: { cevaplar: [] } })).status(), 200, "geç teslim");
  const [{ sonuclar }] = await sql`select sonuclar from sinavlar where id = ${j.id}`;
  esit(sonuclar.filter((x) => x.dogruMu).length, 4, "sayılan doğru");
});
await test("Not sonu kontrol soruları deftere işlenir", async () => {
  const sorular = await sql`select id, dogru from sorular where ders_id = ${icerikId} and hafta = 2 and tip = 'coktan' order by id limit 3`;
  dogru(sorular.length === 3, "2. haftada soru yok");
  const r = await ctx.post("/api/yanlislar/kontrol", { data: { dersId, cevaplar: sorular.map((q) => ({ soruId: q.id, secim: (q.dogru + 1) % 5 })) } });
  esit((await r.json()).yanlis, 3, "yanlış sayısı");
  const [k] = await sql`select ders_id from yanlis_defteri where soru_id = ${sorular[0].id} and kullanici_id = (select id from auth.users where email = ${eposta})`;
  esit(k?.ders_id, dersId, "defterdeki ders kimliği (katalog)");
});

console.log("\nKanıt: örnek ders, anketler, bildirim, not tahmini");
await test("İçeriği olmayan ders rehberde not vaat etmez", async () => {
  const t = await (await anonim.get("/rehber/bilgisayar/bilgisayar-mimarisi")).text();
  dogru(t.includes("Bu ders hazırlanıyor") && /name="robots" content="noindex/.test(t) && !t.includes("1. hafta testleri ücretsiz"), "hazırlanan ders sayfası");
  dogru((await (await anonim.get("/rehber/bilgisayar/veri-yapilari")).text()).includes("Bu derse hazırlan"), "hazır ders sayfası");
});
await test("Örnek ders ve içerik ilkeleri girişsiz açılır", async () => {
  const r = await anonim.get("/ornek-ders");
  esit(r.status(), 200, "örnek ders");
  dogru((await r.text()).includes("Sayılar, Eşitsizlikler"), "örnek ders içeriği yok");
  esit((await anonim.get("/icerik-ilkeleri?adres=Matematik")).status(), 200, "içerik ilkeleri");
});
await test("Bekleme anketi isimsiz kaydedilir, deneme isteği listeye yazılır, geçersiz cevap reddedilir", async () => {
  esit((await anonim.post("/api/bekleme", { data: { eposta: `pilot${no}@ornek.com`, universite: "Hitit Üniversitesi", bolum: "hemsirelik", izin: true, pilot: true } })).status(), 200, "pilot kaydı");
  esit((await sql`select pilot from bekleme_listesi where eposta = ${`pilot${no}@ornek.com`}`)[0].pilot, true, "pilot işareti");
  esit((await anonim.post("/api/anket", { data: { tur: "bekleme", yollar: ["slayt"], odeme: "600" } })).status(), 200, "anket");
  esit((await anonim.post("/api/anket", { data: { tur: "bekleme", yollar: ["uydurma"], odeme: "600" } })).status(), 400, "geçersiz seçenek");
  esit((await anonim.post("/api/anket", { data: { tur: "memnuniyet", uzuntu: "cok" } })).status(), 401, "girişsiz memnuniyet");
});
await test("Telif bildirimi iletişim bilgisi ister ve yönetimde kapatılır; öğrenci kapatamaz", async () => {
  esit((await anonim.post("/api/icerik-bildirimi", { data: { tur: "telif", aciklama: "Kitabımdan alınmış bölüm" } })).status(), 400, "iletişimsiz telif");
  const metin = `Kitabımdan alınmış bölüm ${no}`;
  esit((await anonim.post("/api/icerik-bildirimi", { data: { tur: "telif", aciklama: metin, ad: "Yazar", eposta: "yazar@ornek.com" } })).status(), 200, "telif bildirimi");
  const [b] = await sql`select id from icerik_bildirimleri where aciklama = ${metin}`;
  esit((await ctx2.post("/api/admin/icerik-bildirimi", { data: { id: b.id, durum: "kapali" } })).status(), 401, "öğrenci kapatması");
  dogru((await (await ctx.get("/admin/hatalar")).text()).includes(metin), "yönetimde görünmüyor");
  esit((await ctx.post("/api/admin/icerik-bildirimi", { data: { id: b.id, durum: "kapali" } })).status(), 200, "yönetici kapatması");
  dogru((await (await ctx.get("/admin/rapor")).text()).includes("Ödeme isteği"), "kanıt raporu açılmadı");
});
await test("Gerçek not yalnızca geçmiş sınava girilir; tahmin sınavdan sonraki cevapları saymaz", async () => {
  const [{ id: kim }] = await sql`select id from auth.users where email = ${eposta}`;
  const ekle = async (gun) => (await sql`insert into sinav_takvimi (kullanici_id, ders_id, tur, tarih, haftalar) values (${kim}, ${dersId}, 'vize', now() + make_interval(days => ${gun}), ${[1]}::smallint[]) returning id`)[0].id;
  const [gelecek, gecmis] = [await ekle(5), await ekle(-1)];
  dogru((await (await ctx.get("/takvim")).text()).includes("Tahmini notun"), "yaklaşan sınavda tahmin yok");
  esit((await ctx.patch("/api/takvim", { data: { id: gelecek, not: 70 } })).status(), 404, "gelecek sınava not");
  esit((await ctx.patch("/api/takvim", { data: { id: gecmis, not: 170 } })).status(), 400, "aralık dışı not");
  esit((await ctx2.patch("/api/takvim", { data: { id: gecmis, not: 70 } })).ok(), false, "başkasının sınavı");
  let r = await ctx.patch("/api/takvim", { data: { id: gecmis, not: 70 } });
  esit(r.status(), 200, "not kaydı");
  esit((await r.json()).tahmin, null, "bugünkü cevaplar dünkü sınavın tahminine girmemeli");
  await sql`update sinavlar set teslim = teslim - interval '3 days' where kullanici_id = ${kim}`;
  r = await (await ctx.patch("/api/takvim", { data: { id: gecmis, not: 70 } })).json();
  dogru(r.tahmin !== null && r.tahmin < 40, `hepsi yanlış çözülen haftanın tahmini düşük olmalı (gelen ${r.tahmin})`);
});

console.log("\nÖzgün özellikler: eksik konu, hocanın tarzı, soru ölçümü, akademisyen onayı, çözüm kontrolü");
/** Bitmiş sınav kaydı: sorular = [{ id, dogru }] */
async function bitmisSinav(kim, ders, hafta, sorular) {
  const cevaplar = sorular.map((q) => ({ soruId: q.id, secim: 0 }));
  const sonuclar = sorular.map((q) => ({ soruId: q.id, dogruMu: q.dogru, puan: q.dogru ? 10 : 0 }));
  await sql`insert into sinavlar (id, kullanici_id, ders_id, haftalar, zorluk, sure_dk, soru_idleri, baslangic, bitis, durum, teslim, cevaplar, sonuclar)
    values (gen_random_uuid(), ${kim}, ${ders}, ${[hafta]}::smallint[], 'kolay', 30, ${sorular.map((q) => q.id)}::text[], now(), now() + interval '30 minutes', 'bitti', now(), ${sql.json(cevaplar)}, ${sql.json(sonuclar)})`;
}
const cron = () => anonim.get("/api/cron/hatirlatma", { headers: { authorization: "Bearer test-cron" } });
await test("Zayıf konunun kökündeki eksik konu bulunur ve oraya yönlendirilir", async () => {
  const [{ id: kim }] = await sql`select id from auth.users where email = ${eposta}`;
  // Histoloji haritası: 3. hafta → 2. hafta → 1. hafta; üçü de zayıf olunca kök 1. haftadır
  for (const h of [2, 3]) {
    const q = await sql`select id from sorular where ders_id = ${icerikId} and hafta = ${h} and tip = 'coktan' order by id limit 5`;
    await bitmisSinav(kim, dersId, h, q.map((x) => ({ id: x.id, dogru: false })));
  }
  const html = await (await ctx.get("/asistan")).text();
  const bolum = html.split("Takılmanın asıl nedeni")[1]?.split("Sana önerilerim")[0] ?? "";
  dogru(bolum.includes(`/dersler/hemsirelik/${dersId}/hafta/1"`), "kök konu 1. hafta değil");
  dogru(!bolum.includes(`/dersler/hemsirelik/${dersId}/hafta/2"`), "ara konu kök sanıldı");
});
await test("Sınav, girilen hoca tarzındaki soru dağılımıyla hazırlanır; geçersiz dağılım reddedilir", async () => {
  esit((await ctx.put("/api/hoca-tarzi", { data: { dersId, coktan: 0, dy: 0, klasik: 0, agirlikli: [] } })).status(), 400, "boş tarz");
  esit((await ctx.put("/api/hoca-tarzi", { data: { dersId, coktan: 6, dy: 3, klasik: 2, agirlikli: [2] } })).status(), 200, "tarz kaydı");
  dogru((await (await ctx.get(`/testler?ders=${dersId}`)).text()).includes("Bu tarzda hazırla"), "kayıtlı tarz görünmüyor");
  const govde = { dersId, haftalar: [1, 2, 3], zorluk: "karisik", sayi: 10, sureDk: 30, tipler: ["coktan"] };
  esit((await ctx.post("/api/sinav", { data: { ...govde, tarz: { dagilim: { coktan: 30, dy: 11, klasik: 0 }, agirlikli: [] } } })).status(), 400, "41 soru");
  const r = await ctx.post("/api/sinav", { data: { ...govde, tarz: { dagilim: { coktan: 6, dy: 3, klasik: 2 }, agirlikli: [2] } } });
  const j = await r.json();
  esit(r.status(), 200, `sınav (${j.hata ?? ""})`);
  const t = Object.fromEntries((await sql`select s.tip, count(*)::int as n from sinavlar x join sorular s on s.id = any(x.soru_idleri) where x.id = ${j.id} group by 1`).map((x) => [x.tip, x.n]));
  esit(JSON.stringify([t.coktan, t.dy, t.klasik]), "[6,3,2]", "soru dağılımı");
});
await test("İyi öğrencilerin yanlış yaptığı soru havuzdan çıkar; yönetici geri koyabilir", async () => {
  // Az sorulu bir havuz: 4. haftanın d/y soruları. İlk soru ters çalışıyor (iyi öğrenci yanlış yapıyor).
  const q = (await sql`select id from sorular where aktif and ders_id = ${icerikId} and hafta = 4 and tip = 'dy' order by id limit 6`).map((x) => x.id);
  esit(q.length, 6, "4. hafta d/y soruları");
  await sql`delete from soru_olcumleri where soru_id = any(${q}::text[])`;
  const kisiler = (await sql`insert into auth.users (email) select 'olcum' || g || '-' || ${String(no)} || '@ornek.com' from generate_series(1, 32) g returning id`).map((x) => x.id);
  await sql`insert into profiller (id, ad, soyad, universite, bolum_id, sinif, kvkk_onay) select unnest(${kisiler}::uuid[]), 'Ölçüm', 'Test', 'Hitit Üniversitesi', 'hemsirelik', 1, now()`;
  try {
    for (const [i, kim] of kisiler.entries()) { const iyi = i % 2 === 0; await bitmisSinav(kim, dersId, 4, q.map((id, k) => ({ id, dogru: k === 0 ? !iyi : iyi || k === 1 }))); }
    esit((await cron()).status(), 200, "gece görevi");
    const [o] = await sql`select n, basari, ayirt from soru_olcumleri where soru_id = ${q[0]}`;
    dogru(o?.n >= 32 && o.ayirt < -0.5, `ölçüm beklenmedik (${JSON.stringify(o)})`);
    const sinavda = async () => {
      const [{ n }] = await sql`select count(*)::int as n from sorular where aktif and ders_id = ${icerikId} and hafta = 4 and tip = 'dy'`;
      const j = await (await ctx.post("/api/sinav", { data: { dersId, haftalar: [4], zorluk: "karisik", sayi: 10, sureDk: 30, tipler: ["dy"], tarz: { dagilim: { coktan: 0, dy: Math.min(n, 40), klasik: 0 }, agirlikli: [] } } })).json();
      return (await sql`select soru_idleri from sinavlar where id = ${j.id}`)[0].soru_idleri.includes(q[0]);
    };
    esit(await sinavda(), false, "şüpheli soru sınava girdi");
    dogru((await (await ctx.get("/admin/hatalar")).text()).includes(q[0]), "yönetim listesinde yok");
    esit((await ctx2.post("/api/admin/soru-karari", { data: { soruId: q[0], karar: "dogru" } })).status(), 401, "öğrenci kararı");
    esit((await ctx.post("/api/admin/soru-karari", { data: { soruId: q[0], karar: "dogru" } })).status(), 200, "yönetici kararı");
    esit(await sinavda(), true, "geri konan soru sınavda yok");
  } finally {
    await sql`delete from auth.users where id = any(${kisiler}::uuid[])`;
    await sql`delete from soru_olcumleri where soru_id = any(${q}::text[])`;
  }
});
await test("Hoca notu onaylar, öğrenci rozeti görür; not değişince ya da düzeltme istenince rozet kalkar", async () => {
  const sayfa = async () => (await (await ctx.get(`/dersler/hemsirelik/${dersId}/hafta/5`)).text()).includes("Bu notu akademisyen kontrol etti");
  const [{ id: hocaId }] = await sql`select id from auth.users where email = ${eposta3}`;
  await sql`delete from hafta_onaylari where icerik_id = ${icerikId} and hafta = 5`;
  esit(await sayfa(), false, "onaysız haftada rozet");
  esit((await ctx2.post("/api/hoca/onay", { data: { islem: "onay", dersId, hafta: 5, adGoster: true } })).status(), 403, "öğrenci onayı");
  dogru((await (await ctx3.get(`/hoca/icerik?ders=${dersId}&hafta=5`)).text()).includes("Notun tamamını okudum"), "hocanın not sayfası");
  esit((await ctx3.post("/api/hoca/onay", { data: { islem: "onay", dersId, hafta: 5, adGoster: false } })).status(), 200, "onay");
  esit(await sayfa(), true, "rozet yok");
  await sql`update hafta_onaylari set ozet = 'eski-not' where hoca_id = ${hocaId}`;
  esit(await sayfa(), false, "not değişince rozet");
  await ctx3.post("/api/hoca/onay", { data: { islem: "onay", dersId, hafta: 5, adGoster: true } });
  const metin = `Üçüncü başlıktaki tanım eksik ${no}`;
  esit((await ctx3.post("/api/hoca/onay", { data: { islem: "duzeltme", dersId, hafta: 5, aciklama: metin } })).status(), 200, "düzeltme isteği");
  esit(await sayfa(), false, "düzeltme istenince rozet");
  dogru((await (await ctx.get("/admin/hatalar")).text()).includes(metin), "düzeltme yönetimde yok");
});
await test("Ders notunda formüller matematik olarak, işlem zinciri beyaz tahtada adım adım çizilir", async () => {
  const h = await (await ctx.get("/dersler/bilgisayar/bilgisayar-diferansiyel-denklemler/hafta/2")).text();
  dogru(h.includes("<mfrac>") || h.includes("mfrac"), "kesir çizilmedi");
  // Sonraki sayfaların tahtaları sayfa verisinde satır türleriyle gelir
  dogru(/tur\\?":\\?"soru/.test(h) && /tur\\?":\\?"sonuc/.test(h), "beyaz tahta yok");
});
await test("Etkileşimli araçlar yalnızca Uygulamalar'da çıkar, ders notunda çıkmaz", async () => {
  dogru((await (await ctx.get("/uygulamalar/sayisal-tasarim")).text()).includes("sayisal-tasarim:3"), "Uygulamalar'da devre masası yok");
  const not = await ctx.get("/dersler/bilgisayar/sayisal-tasarim/hafta/3");
  esit(not.status(), 200, "ders notu");
  dogru(!(await not.text()).includes("Devre masası"), "notta araç duruyor");
});
await test("Canlı Tahta: çözüm kapalı gelir; Takıldım yalnızca notta yazan adımı bir kez kaydeder", async () => {
  const ders = "bilgisayar-diferansiyel-denklemler";
  const h = await (await ctx.get("/")).text();
  dogru(h.includes("Sıradaki adım ne?") && h.includes("tahta-gizli"), "çözüm baştan açık");
  dogru(/kapali\\?":true/.test(await (await ctx.get(`/dersler/bilgisayar/${ders}/hafta/2`)).text()), "notta örnek kapalı gelmiyor");
  const [{ id: kisi }] = await sql`select id from auth.users where email = ${eposta}`;
  const yolla = (c, adim, hafta = 2) => c.post("/api/takildim", { data: { dersId: ders, hafta, adim } });
  const adim = "İki tarafın integralini al";
  esit((await yolla(anonim, adim)).status(), 401, "girişsiz");
  esit((await yolla(ctx, "notta olmayan uydurma adım")).status(), 404, "uydurma adım");
  esit((await yolla(ctx, adim)).status(), 200, "kayıt");
  esit((await yolla(ctx, adim)).status(), 200, "ikinci kez");
  esit((await sql`select 1 from adim_takilmalari where kullanici_id = ${kisi} and adim = ${adim}`).length, 1, "kayıt sayısı");
  dogru((await (await ctx.get("/admin/hatalar")).text()).includes(adim), "yönetimde yok");
});

await test("Kâğıt çözüm fotoğrafı satır satır kontrol edilir; bozuk dosya ve başkasının sorusu reddedilir", async () => {
  const [{ id: soruId }] = await sql`select s.id from sinavlar x join auth.users u on u.id = x.kullanici_id join sorular s on s.id = any(x.soru_idleri) where u.email = ${eposta} and x.durum = 'bitti' and s.tip = 'coktan' limit 1`;
  const foto = await require("sharp")({ create: { width: 200, height: 120, channels: 3, background: "#fff" } }).jpeg().toBuffer();
  const gonder = (c, buffer) => c.post("/api/cozum", { multipart: { soruId, dosya: { name: "c.jpg", mimeType: "image/jpeg", buffer } } });
  esit((await gonder(anonim, foto)).status(), 401, "girişsiz");
  esit((await gonder(ctx, Buffer.from("fotoğraf değil"))).status(), 400, "bozuk dosya");
  dogru([402, 404].includes((await gonder(ctx2, foto)).status()), "başka öğrenci kontrol ettirebildi");
  const r = await gonder(ctx, foto);
  const j = await r.json();
  esit(r.status(), 200, `kontrol (${j.hata ?? ""})`);
  esit(j.satirlar[1].durum, "hatali", "ikinci satır");
  esit((await ctx2.patch("/api/cozum", { data: { id: j.id, dogru: false } })).status(), 404, "başkasının kaydı");
  esit((await ctx.patch("/api/cozum", { data: { id: j.id, dogru: false } })).status(), 200, "okuma geri bildirimi");
});

console.log("\nYönetim sayfaları gizliliği");
await test("Öğrenci hiçbir yönetim sayfasının ham yanıtında veri göremez", async () => {
  const [{ id }] = await sql`select id from auth.users where email = ${eposta}`;
  const klasor = new URL("../../src/app/admin", import.meta.url).pathname;
  const yollar = readdirSync(klasor, { recursive: true }).filter((y) => /(^|\/)page\.tsx$/.test(y))
    .map((y) => `/admin/${y.replace(/\/?page\.tsx$/, "")}`.replace(/\/$/, "").replace("[id]", id));
  dogru(yollar.length >= 17, `yalnızca ${yollar.length} sayfa bulundu`);
  for (const yol of yollar) for (const headers of [{}, { RSC: "1" }]) {
    const r = await ctx2.get(yol, { headers });
    const govde = await r.text();
    const sizan = (govde.match(/(?!destek@)\b[\w.+-]+@(ornek\.com|demo\.co)/g) ?? []);
    dogru(!sizan.length, `${yol}: ${sizan.length} e-posta sızdı`);
    dogru(r.status() !== 200 || govde.includes("NEXT_REDIRECT"), `${yol}: yönlendirme yok (${r.status()})`);
  }
});

console.log("\nHata takibi ve zamanlanmış görevler");
await test("Sunucu hatasında yöneticiye tek e-posta gider (tekrarında gitmez)", async () => {
  const once = (await epostalar()).filter((e) => e.to?.[0] === "hata@ornek.com").length;
  esit((await ctx.get("/api/deneme-hata")).status(), 500, "hata rotası");
  await bekle(1500);
  esit((await ctx.get("/api/deneme-hata")).status(), 500, "hata rotası (2)");
  await bekle(1500);
  const sonra = (await epostalar()).filter((e) => e.to?.[0] === "hata@ornek.com");
  esit(sonra.length - once, 1, "hata e-postası sayısı");
  dogru(sonra.at(-1).subject.includes("Deneme hatası"), "konu");
});
await test("Zamanlanmış görev gizli anahtarsız çalışmaz", async () => {
  esit((await anonim.get("/api/cron/icerik")).status(), 401, "anahtarsız");
  esit((await anonim.get("/api/cron/hatirlatma", { headers: { authorization: "Bearer yanlis" } })).status(), 401, "yanlış anahtar");
});

await sql`delete from indirim_kodlari where kod = ${KOD}`;
await sql`delete from site_ayarlari`;
if (eskiAyarlar.length) await sql`insert into site_ayarlari ${sql(eskiAyarlar)}`;
await sql.end();
console.log(`\n${gecen} test geçti, ${kalan} test başarısız.\n`);
process.exit(kalan ? 1 : 0);
