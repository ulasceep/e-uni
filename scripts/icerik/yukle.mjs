// İçerik dosyalarını doğrular ve veritabanına yükler.
//   node scripts/icerik/yukle.mjs --kontrol      → sadece doğrula (veritabanına dokunmaz)
//   node scripts/icerik/yukle.mjs                → doğrula ve yükle (DATABASE_URL gerekli)
//   node scripts/icerik/yukle.mjs veri-yapilari  → sadece belirtilen ders klasör(ler)i
import path from "node:path";
import postgres from "postgres";
import { dersKlasorleri, dersOku } from "./ayristir.mjs";

const argv = process.argv.slice(2);
const sadeceKontrol = argv.includes("--kontrol");
const filtre = argv.filter((a) => !a.startsWith("--"));
const klasorler = dersKlasorleri(path.resolve("icerik")).filter((k) => !filtre.length || filtre.includes(path.basename(k)));
if (!klasorler.length) { console.error("İçerik klasörü bulunamadı."); process.exit(1); }

const okunan = klasorler.map(dersOku);
let hataVar = false;
let toplamSoru = 0;
for (const d of okunan) {
  const tip = d.sorular.reduce((t, s) => ({ ...t, [s.tip]: (t[s.tip] ?? 0) + 1 }), {});
  toplamSoru += d.sorular.length;
  console.log(`\n■ ${d.anahtar} → ${d.dersler.join(", ")}\n  ${d.sorular.length} soru (çoktan ${tip.coktan ?? 0}, d/y ${tip.dy ?? 0}, klasik ${tip.klasik ?? 0})`);
  for (const h of d.hatalar) console.log(`  ✗ ${h}`);
  if (d.uyarilar.length > 6) console.log(`  ! ${d.uyarilar.length} uyarı (eksik soru sayıları), ilk 6:`);
  for (const u of d.uyarilar.slice(0, 6)) console.log(`  ! ${u}`);
  if (d.bilgiler?.length) console.log(`  ℹ Klasik soru hedefi (haftada 20): ${d.bilgiler.join(" · ")}`);
  if (d.hatalar.length) hataVar = true;
}
console.log(`\nToplam: ${okunan.length} içerik, ${toplamSoru} soru`);
if (hataVar) { console.error("\nHatalar düzeltilmeden yükleme yapılmaz."); process.exit(1); }
if (sadeceKontrol) { console.log("Kontrol tamam ✓"); process.exit(0); }

if (!process.env.DATABASE_URL) { console.error("DATABASE_URL tanımlı değil."); process.exit(1); }
const sql = postgres(process.env.DATABASE_URL, { prepare: false, max: 1 });
try {
  for (const d of okunan) {
    // Sistemde olmayan yeni ders: ders.json'daki "tanim" ile oluşturulur (koddaki hazır dersler değişmez)
    if (d.tanim) {
      const basliklar = d.mufredat.map((h) => h.baslik);
      await sql`
        insert into ek_dersler (id, bolum_id, kod, ad, sinif, donem, konu_basliklari)
        values (${d.dersler[0]}, ${d.tanim.bolum}, ${d.tanim.kod}, ${d.tanim.ad}, ${d.tanim.sinif}, ${d.tanim.donem}, ${basliklar}::text[])
        on conflict (id) do update set bolum_id = excluded.bolum_id, kod = excluded.kod, ad = excluded.ad,
          sinif = excluded.sinif, donem = excluded.donem, konu_basliklari = excluded.konu_basliklari`;
    }
    // icerik/ortak/ dersleri tek kopya yazılır ("ortak-<klasör>"); bölümler onu src/lib/ortakIcerik.json ile okur
    for (const dersId of d.icerikId ? [d.icerikId] : d.dersler) {
      await sql.begin(async (tx) => {
        await tx`insert into mufredatlar (ders_id, haftalar, kaynak) values (${dersId}, ${tx.json(d.mufredat)}, 'editor')
                 on conflict (ders_id) do update set haftalar = excluded.haftalar, kaynak = 'editor', olusturulma = now()`;
        const idler = [];
        for (const s of d.sorular) {
          const id = `${dersId}-h${String(s.hafta).padStart(2, "0")}-${s.zorluk}-${String(s.sira).padStart(2, "0")}`;
          idler.push(id);
          await tx`
            insert into sorular (id, ders_id, hafta, zorluk, tip, metin, siklar, dogru, ornek_cevap, aciklama, kaynak, aktif)
            values (${id}, ${dersId}, ${s.hafta}, ${s.zorluk}, ${s.tip}, ${s.metin}, ${s.siklar}::text[], ${s.dogru}, ${s.ornekCevap}, ${s.aciklama}, 'editor', true)
            on conflict (id) do update set hafta = excluded.hafta, zorluk = excluded.zorluk, tip = excluded.tip, metin = excluded.metin,
              siklar = excluded.siklar, dogru = excluded.dogru, ornek_cevap = excluded.ornek_cevap, aciklama = excluded.aciklama, kaynak = 'editor', aktif = true`;
        }
        // Dosyadan çıkarılan sorular: sınavlarda kullanılmadıysa silinir, kullanıldıysa pasifleşir
        const silinen = await tx`
          delete from sorular s where s.ders_id = ${dersId} and s.kaynak = 'editor' and not (s.id = any(${idler}::text[]))
            and not exists (select 1 from sinavlar x where s.id = any(x.soru_idleri)) returning id`;
        const pasif = await tx`
          update sorular set aktif = false where ders_id = ${dersId} and kaynak = 'editor' and not (id = any(${idler}::text[])) and aktif returning id`;
        console.log(`✓ ${dersId}: ${idler.length} soru yüklendi${silinen.length ? `, ${silinen.length} silindi` : ""}${pasif.length ? `, ${pasif.length} pasifleştirildi` : ""}`);
      });
    }
    if (d.icerikId) {
      // Bölümlere tek tek yazılmış eski kopyalar yayından kalkar
      await sql`delete from mufredatlar where ders_id = any(${d.dersler}::text[]) and kaynak = 'editor'`;
      await sql`update sorular set aktif = false where ders_id = any(${d.dersler}::text[]) and kaynak = 'editor' and aktif`;
      console.log(`  → ${d.dersler.length} bölüm dersi bu ortak içeriği kullanıyor`);
    }
  }
} finally {
  await sql.end();
}
