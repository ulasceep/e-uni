import "server-only";
import { sql } from "./db";
import type { Oturum } from "./uyelik";

/** Yönetim işlem kaydındaki işlem adları (kayıt sayfasında okunur hâlleri gösterilir) */
export const ISLEM_ADLARI: Record<string, string> = {
  "ayarlar": "Site ayarlarını değiştirdi",
  "bekleme-epostasi": "Bekleme listesine e-posta gönderdi",
  "canli-fiyat": "Canlı ders fiyatını değiştirdi",
  "hoca-karar": "Hoca başvurusu hakkında karar verdi",
  "canli-ders-iptal": "Canlı dersi iptal etti",
  "iade": "Ödemeyi iade edildi olarak işaretledi",
  "hoca-odeme": "Hocaya ödeme yapıldı olarak işaretledi",
  "ders-ekle": "Ders ekledi",
  "konu-basliklari": "Konu başlıklarını değiştirdi",
  "duyuru": "Duyuru gönderdi",
  "icerik-yukle": "İçerik yükledi",
  "eski-icerik-kaldir": "Eski içeriği kaldırdı",
  "indirim-ekle": "İndirim kodu ekledi",
  "indirim-durum": "İndirim kodunu açtı/kapattı",
  "istek-durum": "Ders isteğinin durumunu değiştirdi",
  "kampus-yayinla": "Şikâyet edilen kampüs içeriğini yayında bıraktı",
  "kampus-sil": "Kampüs içeriğini sildi",
  "katalog-istek-kapat": "Katalog isteğini kapattı",
  "kimlik-incelendi": "Kimlik incelemesini kapattı",
  "mufredat-uret": "AI ile müfredat üretti",
  "rol": "Kullanıcı rolünü değiştirdi",
  "ders-secimi-ac": "Öğrencinin paket ders seçimini açtı",
  "okul-duzelt": "Öğrencinin okul bilgisini düzeltti",
  "uyelik-bitir": "Üyeliği sonlandırdı",
  "uyelik-tanimla": "Elle üyelik tanımladı",
  "paket-ekle": "Paket ekledi",
  "paket-guncelle": "Paketi değiştirdi",
  "satis-ayar": "Bölüm satış ayarını değiştirdi",
  "soru-hata": "Soru hata bildirimini güncelledi",
  "icerik-bildirimi": "İçerik/telif bildirimini sonuçlandırdı",
  "yorum": "Öğrenci yorumunu onayladı/reddetti",
  "vapid-uret": "Yeni bildirim anahtarı üretti",
  "odeme-indir": "Ödeme listesini indirdi",
};

/**
 * Yönetimden yapılan bir değişikliği kaydeder. Kayıt hatası yapılan işlemi asla bozmaz
 * (tablo kurulmamışsa — Güncelleme 24 — sessizce geçer).
 */
export async function yonetimKaydi(yonetici: Oturum, islem: string, hedef?: string | null, ayrinti: Record<string, unknown> = {}): Promise<void> {
  try {
    const ad = [yonetici.profil?.ad, yonetici.profil?.soyad].filter(Boolean).join(" ");
    const kim = ad ? `${ad}${yonetici.eposta ? ` (${yonetici.eposta})` : ""}` : yonetici.eposta;
    const db = sql();
    await db`insert into yonetim_kayitlari (yonetici_id, yonetici, islem, hedef, ayrinti)
             values (${yonetici.kullaniciId}, ${kim.slice(0, 200)}, ${islem}, ${hedef ? String(hedef).slice(0, 200) : null}, ${db.json(JSON.parse(JSON.stringify(ayrinti)))})`;
  } catch (e) {
    console.error("Yönetim kaydı yazılamadı:", islem, e);
  }
}

export type YonetimKaydi = { id: number; yonetici: string; islem: string; hedef: string | null; ayrinti: Record<string, unknown>; zaman: string };

/** Son kayıtlar (en yeni önce); islem verilirse yalnızca o işlem */
export async function yonetimKayitlari(p: { sayfa: number; boyut: number; islem?: string }): Promise<{ satirlar: YonetimKaydi[]; toplam: number } | null> {
  try {
    const r = await sql()<{ id: number; yonetici: string; islem: string; hedef: string | null; ayrinti: Record<string, unknown>; zaman: Date; toplam: number }[]>`
      select id, yonetici, islem, hedef, ayrinti, zaman, count(*) over ()::int as toplam from yonetim_kayitlari
      where (${p.islem ?? null}::text is null or islem = ${p.islem ?? null})
      order by zaman desc limit ${p.boyut} offset ${(p.sayfa - 1) * p.boyut}`;
    return { satirlar: r.map((x) => ({ id: Number(x.id), yonetici: x.yonetici, islem: x.islem, hedef: x.hedef, ayrinti: x.ayrinti ?? {}, zaman: x.zaman.toISOString() })), toplam: r[0]?.toplam ?? 0 };
  } catch {
    return null;
  }
}
