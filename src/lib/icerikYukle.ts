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

const kok = () => path.join(process.cwd(), "icerik");

// Yüklenebilecek (hatasız ve 14 haftası tam) dersleri ve atlananları listeler.
// Yarım kalmış dersler atlanır, böylece taslak içerik öğrencilere görünmez.
export function hazirDersleriListele(): { hazir: { klasor: string; dersler: string[]; soru: number }[]; atlanan: { klasor: string; neden: string }[] } {
  const hazir: { klasor: string; dersler: string[]; soru: number }[] = [];
  const atlanan: { klasor: string; neden: string }[] = [];
  for (const klasor of dersKlasorleri(kok())) {
    const d = dersOku(klasor);
    const ad = path.basename(klasor);
    if (d.hatalar.length) atlanan.push({ klasor: ad, neden: `${d.hatalar.length} hata` });
    else if (d.uyarilar.length) atlanan.push({ klasor: ad, neden: "henüz tamamlanmadı" });
    else hazir.push({ klasor: ad, dersler: d.dersler as string[], soru: d.sorular.length });
  }
  return { hazir, atlanan };
}

// Tek bir ders klasörünü (ör. "algoritmalar") veritabanına yazar. Tekrar çalıştırmak güvenlidir.
export async function dersKlasorunuYukle(klasorAdi: string): Promise<YuklemeSonucu["yuklenen"]> {
  const klasor = dersKlasorleri(kok()).find((k) => path.basename(k) === klasorAdi);
  if (!klasor) throw new Error(`İçerik klasörü bulunamadı: ${klasorAdi}`);
  const d = dersOku(klasor);
  if (d.hatalar.length || d.uyarilar.length) throw new Error(`${klasorAdi} yüklemeye hazır değil.`);
  const db = sql();
  const yuklenen: YuklemeSonucu["yuklenen"] = [];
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
      yuklenen.push({ dersId, soru: idler.length, ...ozet });
    }
  return yuklenen;
}
