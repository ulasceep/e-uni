import "server-only";
import { cache } from "react";
import { sql } from "./db";
import { onbellekli, onbellekTemizle } from "./onbellek";

/** Yönetim > Ayarlar'dan doldurulan şirket ve iletişim bilgileri (yasal metinlerde ve site altında kullanılır) */
export const AYAR_ALANLARI = [
  { anahtar: "unvan", ad: "Şirket / işletme unvanı", ornek: "Ad Soyad – e-üni Eğitim Hizmetleri (şahıs şirketi)", zorunlu: true },
  { anahtar: "adres", ad: "Adres", ornek: "Mahalle, cadde, no, ilçe / il", zorunlu: true, cok: true },
  { anahtar: "vergiDairesi", ad: "Vergi dairesi", ornek: "Kadıköy", zorunlu: true },
  { anahtar: "vergiNo", ad: "Vergi / T.C. kimlik no (şahıs şirketinde)", ornek: "1234567890", zorunlu: true },
  { anahtar: "mersis", ad: "MERSİS no (varsa)", ornek: "0123456789012345", zorunlu: false },
  { anahtar: "eposta", ad: "İletişim e-postası", ornek: "destek@alanadi.com", zorunlu: true },
  { anahtar: "telefon", ad: "Telefon", ornek: "0 (5xx) xxx xx xx", zorunlu: true },
  { anahtar: "kep", ad: "KEP adresi (varsa)", ornek: "unvan@hs01.kep.tr", zorunlu: false },
  { anahtar: "etbis", ad: "ETBİS kayıt no (varsa)", ornek: "", zorunlu: false },
  { anahtar: "iade", ad: "İade politikası", ornek: "", zorunlu: true, cok: true },
] as const;
export type AyarAnahtari = (typeof AYAR_ALANLARI)[number]["anahtar"];
export type SiteAyarlari = Record<AyarAnahtari, string>;

/** Hiç değiştirilmemişse kullanılan, mevzuata uygun başlangıç iade politikası (hukukçu kontrolü önerilir) */
export const VARSAYILAN_IADE =
  "Üyelik, ödeme onayıyla birlikte anında başlayan dijital bir hizmettir; Mesafeli Sözleşmeler Yönetmeliği m.15/1-ğ gereği ifaya başlandıktan sonra cayma hakkı bulunmaz. " +
  "Buna rağmen öğrenci memnuniyeti için: ödeme tarihinden itibaren 7 gün içinde ve bölümüne ait içeriklerden hiç test çözülmemişse, iletişim e-postamıza yazarak ücretin tamamının iadesini isteyebilirsin. " +
  "Teknik bir sorun nedeniyle hizmetten yararlanamazsan, sorun giderilene kadar geçen süre üyeliğine eklenir ya da kalan süre için kısmi iade yapılır. İadeler, ödemenin yapıldığı karta 7 iş günü içinde gönderilir.";

export const siteAyarlari = cache(async (): Promise<SiteAyarlari> => {
  const bos = Object.fromEntries(AYAR_ALANLARI.map((a) => [a.anahtar, ""])) as SiteAyarlari;
  const r = await onbellekli("ayarlar", () => sql()<{ anahtar: string; deger: string }[]>`select anahtar, deger from site_ayarlari`).catch(() => []);
  for (const x of r) if (x.anahtar in bos) bos[x.anahtar as AyarAnahtari] = x.deger;
  if (!bos.iade.trim()) bos.iade = VARSAYILAN_IADE;
  return bos;
});

/** Satışa başlamadan doldurulması zorunlu olup boş kalan alanlar */
export async function eksikAyarlar(): Promise<string[]> {
  const a = await siteAyarlari();
  return AYAR_ALANLARI.filter((x) => x.zorunlu && !a[x.anahtar].trim()).map((x) => x.ad);
}

export async function ayarlariKaydet(degerler: Partial<SiteAyarlari>): Promise<void> {
  const satirlar = Object.entries(degerler).map(([anahtar, deger]) => ({ anahtar, deger: (deger ?? "").trim() }));
  if (!satirlar.length) return;
  await sql()`
    insert into site_ayarlari (anahtar, deger)
    select x.anahtar, x.deger from jsonb_to_recordset(${sql().json(satirlar)}) as x(anahtar text, deger text)
    on conflict (anahtar) do update set deger = excluded.deger, guncelleme = now()`;
  onbellekTemizle("ayarlar");
}

/** Boş alan yasal metinde köşeli parantezle görünür (yöneticinin fark etmesi için) */
export const goster = (deger: string, yerTutucu: string) => deger.trim() || `[${yerTutucu}]`;

/** Örnek/deneme değeri gibi görünen alanlar (canlıya çıkmadan gerçek bilgiyle değiştirilmeli) */
export async function ornekGibiAyarlar(): Promise<string[]> {
  const a = await siteAyarlari();
  const ornek = /ornek\.com|example\.|alanadi|000 00 00|xxx|ali veli|deneme|test|1234567890/i;
  return AYAR_ALANLARI.filter((x) => x.anahtar !== "iade" && a[x.anahtar].trim() && ornek.test(a[x.anahtar])).map((x) => x.ad);
}
