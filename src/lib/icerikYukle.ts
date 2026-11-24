import "server-only";
import path from "node:path";
// Komut satırındaki yükleyiciyle (scripts/icerik/yukle.mjs) aynı ayrıştırıcı kullanılır.
import { dersKlasorleri, dersOku } from "../../scripts/icerik/ayristir.mjs";
import { sql } from "./db";

export type YuklemeSonucu = {
  yuklenen: { dersId: string; soru: number; silinen: number; pasif: number }[];
  atlanan: { klasor: string; neden: string }[];
};

type AyrisanSoru = {
  hafta: number;
  sira: number;
  zorluk: string;
  tip: string;
  metin: string;
  siklar?: string[];
  dogru: number;
  ornekCevap?: string;
  aciklama?: string;
};

// Depodaki icerik/ klasöründen eksiksiz (hatasız ve 14 haftası tam) dersleri veritabanına yükler.
// Yarım kalmış dersler atlanır, böylece taslak içerik öğrencilere görünmez.
export async function hazirIcerigiYukle(): Promise<YuklemeSonucu> {
  const sonuc: YuklemeSonucu = { yuklenen: [], atlanan: [] };
  const db = sql();
  for (const klasor of dersKlasorleri(path.join(process.cwd(), "icerik"))) {
    const d = dersOku(klasor);
    const ad = path.basename(klasor);
    if (d.hatalar.length) { sonuc.atlanan.push({ klasor: ad, neden: `${d.hatalar.length} hata` }); continue; }
    if (d.uyarilar.length) { sonuc.atlanan.push({ klasor: ad, neden: "henüz tamamlanmadı" }); continue; }

    for (const dersId of d.dersler as string[]) {
      const satirlar = (d.sorular as AyrisanSoru[]).map((s) => ({
        id: `${dersId}-h${String(s.hafta).padStart(2, "0")}-${s.zorluk}-${String(s.sira).padStart(2, "0")}`,
        ders_id: dersId,
        hafta: s.hafta,
        zorluk: s.zorluk,
        tip: s.tip,
        metin: s.metin,
        siklar: s.siklar ?? [],
        dogru: Number(s.dogru),
        ornek_cevap: s.ornekCevap ?? "",
        aciklama: s.aciklama ?? "",
      }));
      const idler = satirlar.map((s) => s.id);
      const ozet = await db.begin(async (tx) => {
        await tx`insert into mufredatlar (ders_id, haftalar, kaynak) values (${dersId}, ${tx.json(d.mufredat)}, 'editor')
                 on conflict (ders_id) do update set haftalar = excluded.haftalar, kaynak = 'editor', olusturulma = now()`;
        // Tek sorguda toplu yazım (sunucusuz ortamda yüzlerce ayrı sorgu yavaş olur)
        await tx`
          insert into sorular (id, ders_id, hafta, zorluk, tip, metin, siklar, dogru, ornek_cevap, aciklama, kaynak, aktif)
          select x.id, x.ders_id, x.hafta, x.zorluk, x.tip, x.metin, x.siklar, x.dogru, x.ornek_cevap, x.aciklama, 'editor', true
          from jsonb_to_recordset(${tx.json(satirlar)}) as x(id text, ders_id text, hafta smallint, zorluk text, tip text, metin text,
               siklar text[], dogru smallint, ornek_cevap text, aciklama text)
          on conflict (id) do update set hafta = excluded.hafta, zorluk = excluded.zorluk, tip = excluded.tip, metin = excluded.metin,
            siklar = excluded.siklar, dogru = excluded.dogru, ornek_cevap = excluded.ornek_cevap, aciklama = excluded.aciklama,
            kaynak = 'editor', aktif = true`;
        const silinen = await tx`
          delete from sorular s where s.ders_id = ${dersId} and s.kaynak = 'editor' and not (s.id = any(${idler}::text[]))
            and not exists (select 1 from sinavlar x where s.id = any(x.soru_idleri)) returning id`;
        const pasif = await tx`
          update sorular set aktif = false where ders_id = ${dersId} and kaynak = 'editor' and not (id = any(${idler}::text[])) and aktif returning id`;
        return { silinen: silinen.length, pasif: pasif.length };
      });
      sonuc.yuklenen.push({ dersId, soru: idler.length, ...ozet });
    }
  }
  return sonuc;
}
