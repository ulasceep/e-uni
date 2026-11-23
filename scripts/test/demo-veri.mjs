// SADECE YEREL DEMO: uygulama API'leri üzerinden örnek öğrenci, admin, üyelik, sınav ve konu görüntüleme verisi oluşturur.
// Önkoşul: uygulama (PORT, varsayılan 3100) ve sahte servisler çalışıyor olmalı.
// Kullanım: node scripts/test/demo-veri.mjs
import { createRequire } from "node:module";
import postgres from "postgres";
const require = createRequire(import.meta.url);
const { request } = require("playwright");

const URL_ = process.env.DEMO_URL ?? "http://localhost:3100";
const sql = postgres(process.env.DATABASE_URL ?? "postgres://postgres:postgres@localhost:5432/euni");

async function ogrenci(veri) {
  const ctx = await request.newContext({ baseURL: URL_ });
  let r = await ctx.post("/api/kayit", { data: { sifre: "demo1234", universite: "Yıldız Teknik Üniversitesi", bolumId: "bilgisayar", sinif: 2, kvkk: true, ...veri } });
  if (!r.ok()) {
    r = await ctx.post("/api/giris", { data: { eposta: veri.eposta, sifre: "demo1234" } });
    if (!r.ok()) throw new Error(`${veri.eposta}: ${await r.text()}`);
  }
  return ctx;
}

// Sınav çöz: hedef başarı oranını haftaya göre ayarla (doğru cevabı veritabanından bilerek)
async function sinavCoz(ctx, haftalar, basari, zorluk = "orta", tipler = ["coktan", "dy"]) {
  const r = await ctx.post("/api/sinav", { data: { dersId: "veri-yapilari", haftalar, zorluk, sayi: 10, sureDk: 30, tipler } });
  if (!r.ok()) throw new Error(await r.text());
  const { id } = await r.json();
  const [s] = await sql`select soru_idleri from sinavlar where id = ${id}`;
  const { ornekSorular } = await import("../../src/lib/tohumSorular.ts").catch(() => ({ ornekSorular: null }));
  const dogrular = new Map((await sql`select id, dogru, hafta from sorular where id = any(${s.soru_idleri})`).map((x) => [x.id, x]));
  const cevaplar = s.soru_idleri.map((sid) => {
    const bilgi = dogrular.get(sid) ?? ornekSorular?.find((o) => o.id === sid);
    const oran = typeof basari === "function" ? basari(bilgi?.hafta) : basari;
    const dogru = bilgi?.dogru ?? 0;
    const sec = Math.random() < oran ? dogru : (dogru + 1) % (dogru > 1 ? 5 : 2);
    return { soruId: sid, secim: sec };
  });
  const b = await ctx.post(`/api/sinav/${id}/bitir`, { data: { cevaplar } });
  if (!b.ok()) throw new Error(await b.text());
}

(async () => {
  const admin = await ogrenci({ tc: "10000000146", ad: "Ayşe", soyad: "Yılmaz", dogumYili: 2000, eposta: "admin@demo.co" });
  await sql`update profiller set rol = 'admin' where id = (select id from auth.users where email = 'admin@demo.co')`;
  const mehmet = await ogrenci({ tc: "23456789138", ad: "Mehmet", soyad: "Demir", dogumYili: 2004, eposta: "mehmet@demo.co" });
  await ogrenci({ tc: "34567891238", ad: "Zeynep", soyad: "Kaya", dogumYili: 2005, eposta: "zeynep@demo.co" });

  // Mehmet'e admin üzerinden yıllık üyelik
  const r = await admin.post("/api/admin/uyelik", { data: { eposta: "mehmet@demo.co", paket: "yil" } });
  console.log("üyelik:", r.status());

  // Konu görüntüleme: 1,2,3,5 haftalar
  for (const h of [1, 2, 3, 5, 5]) await mehmet.post("/api/takip", { data: { dersId: "veri-yapilari", hafta: h, tur: "mufredat" } });
  await sql`update konu_goruntulemeler set son = now() - interval '1 hour'`;

  // Sınavlar: 1-2 güçlü, 4 zayıf, 6 gelişiyor
  const profil = (h) => ({ 1: 0.9, 2: 0.85, 3: 0.65, 4: 0.25, 5: 0.6, 6: 0.55, 7: 0.7 })[h] ?? 0.5;
  for (let i = 0; i < 3; i++) await sinavCoz(mehmet, [1, 2, 3, 4, 5, 6], profil);
  await sinavCoz(mehmet, [4, 6, 7], profil);
  // Sınavları geçmiş günlere yay (seri hesabı için)
  await sql`update sinavlar s set baslangic = baslangic - make_interval(days => x.n), bitis = bitis - make_interval(days => x.n), teslim = teslim - make_interval(days => x.n)
            from (select id, (row_number() over (order by baslangic desc) - 1)::int as n from sinavlar) x where x.id = s.id`;
  console.log("demo verisi hazır: admin@demo.co / mehmet@demo.co / zeynep@demo.co (şifre: demo1234)");
  await sql.end();
})().catch(async (e) => { console.error(e); await sql.end(); process.exit(1); });
