import "server-only";
import { unstable_cache } from "next/cache";
import { sql } from "@/lib/db";

/**
 * Öğrenci yorumları (ana sayfa referans alanı).
 * Kurallar: yorum yalnızca kimliği doğrulanmış, en az bir sınav bitirmiş öğrenciden gelir; öğrenci yayın izni verir
 * ve yönetici onaylar. Ana sayfada yalnızca bu üç şartı sağlayan yorumlar görünür. Sahte/elle yorum eklenmez.
 */
export type Yorum = {
  kullaniciId: string; metin: string; puan: number; gorunenAd: string; universite: string; bolum: string;
  sinif: number | null; yayinIzni: boolean; durum: "bekliyor" | "onayli" | "reddedildi"; olusturulma: string;
};

export const YORUM_ETIKETI = "ana-sayfa-yorumlar";
/** Yorum yazabilmek için bitirilmiş olması gereken en az sınav sayısı (siteyi gerçekten kullanmış olmak) */
export const YORUM_ICIN_SINAV = 1;

type Satir = { kullanici_id: string; metin: string; puan: number; gorunen_ad: string; universite: string; bolum: string; sinif: number | null; yayin_izni: boolean; durum: Yorum["durum"]; olusturulma: Date };
const cevir = (r: Satir): Yorum => ({
  kullaniciId: r.kullanici_id, metin: r.metin, puan: r.puan, gorunenAd: r.gorunen_ad, universite: r.universite, bolum: r.bolum,
  sinif: r.sinif, yayinIzni: r.yayin_izni, durum: r.durum, olusturulma: r.olusturulma.toISOString(),
});

/** Ana sayfada gösterilecek onaylı yorumlar (5 dk önbellek; onay/ret anında tazelenir). Tablo yoksa boş liste. */
export const yayindakiYorumlar = unstable_cache(
  async (): Promise<Yorum[]> => {
    const satirlar = await sql()<Satir[]>`
      select * from ogrenci_yorumlari where durum = 'onayli' and yayin_izni order by guncelleme desc limit 9`.catch(() => [] as Satir[]);
    return satirlar.map(cevir);
  },
  ["yayindaki-yorumlar"],
  { revalidate: 300, tags: [YORUM_ETIKETI] },
);

export async function kendiYorumum(kullaniciId: string): Promise<Yorum | null> {
  const [r] = await sql()<Satir[]>`select * from ogrenci_yorumlari where kullanici_id = ${kullaniciId}`.catch(() => [] as Satir[]);
  return r ? cevir(r) : null;
}

export async function bitenSinavSayisi(kullaniciId: string): Promise<number> {
  const [r] = await sql()<{ n: number }[]>`select count(*)::int as n from sinavlar where kullanici_id = ${kullaniciId} and durum = 'bitti'`;
  return r?.n ?? 0;
}

export async function bekleyenYorumlar(): Promise<Yorum[]> {
  const satirlar = await sql()<Satir[]>`select * from ogrenci_yorumlari where durum = 'bekliyor' order by olusturulma limit 50`.catch(() => [] as Satir[]);
  return satirlar.map(cevir);
}

/** "Ayşe Yılmaz" → "Ayşe Y." (öğrenci tam adını değil, baş harfli adını gösterir) */
export function kisaAd(ad: string, soyad: string) {
  const ilk = ad.trim().split(/\s+/)[0] ?? "";
  const s = soyad.trim().charAt(0).toLocaleUpperCase("tr-TR");
  return s ? `${ilk} ${s}.` : ilk;
}
