// OTOMATİK UÇTAN UCA TESTLER (yalnızca yerel, sahte servislerle).
// Doğrudan çalıştırma yerine: npm run test  (scripts/test/calistir.sh sunucuyu ve sahte servisleri kendisi açar)
import { createRequire } from "node:module";
import { createHmac } from "node:crypto";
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
  esit((await ctx.get("/panel")).status(), 200, "üyelikle panel");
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
await test("Sıfırlama bağlantısı olmadan oturumla şifre değiştirilemez", async () => {
  esit((await ctx2.post("/api/sifre-yenile", { data: { sifre: "yeniSifre999" } })).status(), 401, "izinsiz şifre yenileme");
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
await test("Not sonu kontrol soruları deftere işlenir", async () => {
  const sorular = await sql`select id, dogru from sorular where ders_id = ${icerikId} and hafta = 2 and tip = 'coktan' order by id limit 3`;
  dogru(sorular.length === 3, "2. haftada soru yok");
  const r = await ctx.post("/api/yanlislar/kontrol", { data: { dersId, cevaplar: sorular.map((q) => ({ soruId: q.id, secim: (q.dogru + 1) % 5 })) } });
  esit((await r.json()).yanlis, 3, "yanlış sayısı");
  const [k] = await sql`select ders_id from yanlis_defteri where soru_id = ${sorular[0].id} and kullanici_id = (select id from auth.users where email = ${eposta})`;
  esit(k?.ders_id, dersId, "defterdeki ders kimliği (katalog)");
});

console.log("\nKanıt: örnek ders, anketler, bildirim, not tahmini");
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
  esit((await ctx2.post("/api/admin/basvuru", { data: { anahtar: "telif", deger: "x" } })).status(), 401, "öğrencinin başvuru kaydı");
  dogru((await (await ctx.get("/admin/hatalar")).text()).includes(metin), "yönetimde görünmüyor");
  esit((await ctx.post("/api/admin/icerik-bildirimi", { data: { id: b.id, durum: "kapali" } })).status(), 200, "yönetici kapatması");
  dogru((await (await ctx.get("/admin/rapor")).text()).includes("Ödeme isteği"), "kanıt raporu açılmadı");
  esit((await ctx.post("/api/admin/basvuru", { data: { anahtar: "butce", kalemler: [{ ad: "Sunucu", gerekce: "12 ay", tutar: 12000 }] } })).status(), 200, "bütçe kaydı");
  esit((await ctx.post("/api/admin/basvuru", { data: { anahtar: "uydurma", deger: "x" } })).status(), 400, "bilinmeyen alan");
  dogru((await (await ctx.get("/admin/basvuru")).text()).includes("BİGG başvuru paneli"), "başvuru paneli açılmadı");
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
await sql.end();
console.log(`\n${gecen} test geçti, ${kalan} test başarısız.\n`);
process.exit(kalan ? 1 : 0);
