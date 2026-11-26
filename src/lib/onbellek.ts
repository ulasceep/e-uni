import "server-only";

/**
 * İstekler arası kısa süreli bellek önbelleği.
 *
 * Ders listesi, müfredatlar, haftalık soru sayıları ve site ayarları gibi seyrek değişen, herkese aynı
 * görünen veriler için kullanılır; her sayfa açılışında veritabanına gidiş-dönüşü azaltır.
 * Kullanıcıya özel veri (sınavlar, profil, üyelik) ASLA buraya konmaz.
 *
 * - Bu sunucu örneğindeki yazma işlemleri ilgili anahtarı hemen temizler (onbellekTemizle).
 * - Vercel'de birden fazla örnek çalışabildiği için başka örneklerde en fazla SURE kadar eski veri görülebilir.
 * - Aynı anda gelen istekler tek sorguyu paylaşır; hata alan sorgu önbellekte tutulmaz.
 */
const SURE_MS = 60_000;
const EN_FAZLA_KAYIT = 2000;

type Kayit = { deger: Promise<unknown>; bitis: number };
const kayitlar = new Map<string, Kayit>();

export function onbellekli<T>(anahtar: string, getir: () => Promise<T>, sureMs = SURE_MS): Promise<T> {
  const simdi = Date.now();
  const k = kayitlar.get(anahtar);
  if (k && k.bitis > simdi) return k.deger as Promise<T>;
  if (kayitlar.size >= EN_FAZLA_KAYIT) {
    for (const [a, x] of kayitlar) if (x.bitis <= simdi) kayitlar.delete(a);
    if (kayitlar.size >= EN_FAZLA_KAYIT) kayitlar.delete(kayitlar.keys().next().value!);
  }
  const deger = getir();
  const kayit = { deger, bitis: simdi + sureMs };
  kayitlar.set(anahtar, kayit);
  deger.catch(() => { if (kayitlar.get(anahtar) === kayit) kayitlar.delete(anahtar); });
  return deger;
}

/** Verilen öneklerle başlayan anahtarları siler; önek verilmezse tüm önbelleği boşaltır. */
export function onbellekTemizle(...onekler: string[]): void {
  if (!onekler.length) return kayitlar.clear();
  for (const a of [...kayitlar.keys()]) if (onekler.some((o) => a.startsWith(o))) kayitlar.delete(a);
}
