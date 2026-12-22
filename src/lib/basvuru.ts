/** Başvuru panelinde elle doldurulan alanlar. "taslak" metinlerdeki [köşeli ayraçlar] doldurulmadan alan hazır sayılmaz. */
export type MetinAlani = { anahtar: string; ad: string; yardim: string; taslak: string };
export type Kalem = { ad: string; gerekce: string; tutar: number };

export const FIKIR: MetinAlani[] = [
  { anahtar: "ozgunluk", ad: "Teknik özgünlük", yardim: "Rakiplerde olan özellikleri saymak yerine, geliştirdiğiniz yöntemi ve nasıl ölçtüğünüzü yazın.", taslak:
`e-üni'nin çekirdeği, öğrencinin sınav notunu önceden tahmin eden ve tahmini gerçek notla ölçen bir öğrenme modelidir.

Yöntem: Öğrencinin her haftanın konusundaki düzeyi, çözdüğü soruların tipi (şans payı), zorluğu ve üzerinden geçen süre (unutma) hesaba katılarak kestirilir. Az soru çözülen konularda öğrencinin genel düzeyi önsel bilgi olarak kullanılır. Model bir not aralığı ve en çok puan kazandıracak konuyu verir.

Ölçme: Öğrenci sınavdan sonra gerçek notunu girer. Tahmin yalnızca sınavdan önceki cevaplarla hesaplanır ve sapma otomatik ölçülür. Model katsayıları bu veriyle ayarlanacaktır. Bugünkü durum: [kanıt raporundaki karşılaştırılan sınav sayısı ve ortalama sapma].

Ar-Ge hedefi: Ortalama sapmayı [hedef] puanın altına indirmek. Türkiye'deki ders planlarına bağlı, ders ve hafta düzeyinde etiketli cevap ve gerçek not verisi kullanıcı sayısıyla birikir ve kolay kopyalanamaz.` },
  { anahtar: "telif", ad: "Telif ve doğruluk denetimi", yardim: "Sitedeki İçerik ilkeleri sayfasıyla aynı şeyi söylemeli.", taslak:
`Telif: Kitap, slayt ve hocalara ait sınav soruları kopyalanmaz. Üniversitelerin yayımladığı ders planları yalnızca konu sırası için kullanılır. Hak sahipleri sitedeki formdan bildirim yapabilir; bildirimler yönetimde izlenir. Öğrencinin yüklediği not yalnızca kendisine görünür.

Doğruluk: Her hafta yayından önce, yazımdan ayrı bir denetimden geçer (bilgi hatası, yanlış cevap anahtarı, birden fazla doğru şık, hesap sonucu). Yükleme öncesi otomatik biçim kontrolü çalışır. Öğrenciler her soru için hata bildirebilir.

Sıradaki adım: [Ad, unvan] tarafından örneklem üzerinden akademik kontrol yapılacak ve bulunan hata oranı raporlanacaktır.` },
  { anahtar: "rakip", ad: "Rakip karşılaştırması", yardim: "Her rakibi kendiniz deneyip doldurun; denemediğiniz özellik için iddia yazmayın.", taslak:
`Knowunity: Türkiye App Store sayfasında 25,99 ₺ ile 949,99 ₺ arasında Pro satın alma seçenekleri listeleniyor. Üniversite dersi / haftalık plan desteği: [deneyip yazın].
Studocu: Öğrencilerin yüklediği belgeler. Türkçe içerik ve fiyat: [deneyip yazın].
UniNot: [deneyip yazın].
Acadex: [deneyip yazın].
Dersnot: [deneyip yazın].

Farkımız: Rakiplerin çoğu belge paylaşımına dayanır. e-üni'de içerik okulun ders planına göre haftalara bölünür, her haftanın soruları vardır ve cevaplar not tahminini besler.` },
];

export const PAZAR: MetinAlani[] = [
  { anahtar: "hedefkitle", ad: "Dar ve net hedef kitle", yardim: "“Bütün üniversiteliler” yerine ilk ulaşacağınız grubu yazın.", taslak:
`İlk hedef: Hitit Üniversitesi mühendislik ve hemşirelik bölümlerinin 1. ve 2. sınıf öğrencileri. Bu bölümlerde ortak temel dersler (Matematik, Fizik, Kimya, Anatomi, Biyokimya) kalabalık sınıflarda okunur ve içeriğimiz hazırdır.
Bu gruptaki öğrenci sayısı: [YÖK Atlas'tan bölüm bölüm toplayın].
İkinci adım: Aynı temel dersleri okuyan diğer üniversitelerin mühendislik öğrencileri: [sayı ve kaynak].` },
  { anahtar: "buyukluk", ad: "Pazar büyüklüğü", yardim: "Yukarıdan aşağı değil, ulaşabileceğiniz öğrenci sayısından hesaplayın. Resmî kaynağı ekleyin.", taslak:
`Toplam pazar: YÖK'ün 7 Kasım 2025 açıklamasına göre örgün öğretimde 3.714.449 öğrenci var (2.571.297 lisans, 1.143.152 ön lisans).
Ulaşılabilir pazar: İçeriği hazır bölümlerde okuyan öğrenci sayısı [sayı] x yıllık üyelik [fiyat] = [tutar].
İlk yıl hedefi: [sayı] kayıtlı öğrenci x ölçülen ödeme oranı [kanıt raporundan] = [sayı] üye, [tutar] gelir.
Kaynak: yok.gov.tr` },
  { anahtar: "gelir", ad: "Tek ana gelir modeli", yardim: "Altı kalem saymak yerine bir ana kalemi fiyat ve test sonucuyla anlatın; diğerlerini “sonraki aşama” diye ayırın.", taslak:
`Ana gelir: Öğrenci üyeliği. Güncel fiyatlar: [dönemlik ve yıllık fiyat].
Neden ödesinler: Ücretsiz alternatifler dağınık notlar verir; üyelik okulun planına göre haftalık not, test ve kişisel çalışma planı sunar. Her dersin 1. haftası ücretsizdir.
Fiyat testi: Bekleme listesi anketinde [n] kişiden [n] kişi dönem başına en az [tutar] ödeyeceğini söyledi.
Destekleyici gelir: Akademisyenlerin canlı ders ücretinden %30 pay. Diğer kalemler ilk yıl planına dahil değildir.` },
];

export const EKIP: MetinAlani[] = [
  { anahtar: "kurucu", ad: "Kurucunun görevi ve tecrübesi", yardim: "Meslek ve iş tecrübesi alanını boş bırakmayın: önceki girişimler, projeler, stajlar.", taslak:
`Ad: [ad soyad], Hitit Üniversitesi Bilgisayar Mühendisliği 2. sınıf.
Görev: Ürün yönetimi, yazılım ve [diğer]. Haftalık ayrılan süre: [saat].
Tecrübe: [önceki girişimlerde yaptığınız iş ve sonuç], [proje], [staj].` },
  { anahtar: "ortak", ad: "Kurucu ortağın somut görevi", yardim: "“Ana projenin geliştirilmesi” yerine ölçülebilir teslimler yazın.", taslak:
`Ad: [ad soyad].
Sorumluluk alanı: [ör. not tahmini modeli ve veri analizi].
İlk 3 ayın teslimleri: 1) [teslim, tarih] 2) [teslim, tarih] 3) [teslim, tarih].
Haftalık ayrılan süre: [saat]. Hisse oranı: [oran].` },
  { anahtar: "zaman", ad: "Diğer girişimler ve zaman riski", yardim: "Hakem Monvar Wear ve NFC19'u risk olarak yazdı. Gerçek durumu açıkça anlatın.", taslak:
`Monvar Wear: [devam ediyor / devredildi / durduruldu], haftalık [saat], sorumlu kişi [ad].
NFC19: [devam ediyor / devredildi / durduruldu], haftalık [saat], sorumlu kişi [ad].
Destek döneminde ana iş e-üni olacaktır: haftalık [saat].` },
  { anahtar: "danisman", ad: "Eğitim, içerik ve pazarlama yetkinliği", yardim: "Adını yazacağınız kişiden önce onay alın; mümkünse kısa bir niyet yazısı ekleyin.", taslak:
`Akademik danışman: [unvan, ad, bölüm], görevi: içerik örneklemini kontrol etmek.
İçerik sorumlusu: [ad], görevi: [görev].
Pazarlama sorumlusu: [ad], görevi: Instagram ve öğrenci topluluklarıyla kayıt kazanımı.` },
];

export const HAZIRLIK: MetinAlani[] = [
  { anahtar: "ths", ad: "Teknoloji hazırlık seviyesi (THS) kanıtı", yardim: "Seviyeyi yüksek yazmak yerine belgeleyebildiğiniz seviyeyi yazın.", taslak:
`Çalışan ürün: [site adresi]/ornek-ders (giriş gerekmez).
Beyan edilen seviye: [THS].
THS 4 kanıtı (bileşenler geliştirme ortamında çalışıyor): otomatik uçtan uca test raporu, ekran görüntüleri.
THS 5-6 kanıtı (gerçek ortamda, gerçek kullanıcıyla deneme): [tarih] arasında [n] öğrenciyle yapılan deneme, kanıt raporundaki kullanım ve anket sonuçları.` },
  { anahtar: "deneme", ad: "Kullanıcı testi sonucu", yardim: "Kaç kişi denedi, ne söyledi, siz neyi değiştirdiniz?", taslak:
`Katılımcı: [n] öğrenci, [bölümler], [tarih].
Yapılan: Örnek dersi okudular, soruları çözdüler, anketi doldurdular.
Sonuç: [kanıt raporundan sayılar].
Öğrendiğimiz ve değiştirdiğimiz: 1) [bulgu, değişiklik] 2) [bulgu, değişiklik].` },
];

export const METIN_ALANLARI = [...FIKIR, ...PAZAR, ...EKIP, ...HAZIRLIK];
export const BUTCE_ANAHTARI = "butce";
export const metinHazirMi = (m: string | undefined) => Boolean(m && m.trim().length >= 40 && !/\[[^\]]+\]/.test(m));

export function kalemleriOku(deger: string | undefined): Kalem[] {
  try {
    const l: unknown = JSON.parse(deger ?? "[]");
    return Array.isArray(l) ? l.map((k) => ({ ad: String(k?.ad ?? ""), gerekce: String(k?.gerekce ?? ""), tutar: Number(k?.tutar) || 0 })) : [];
  } catch {
    return [];
  }
}
export const butceHazirMi = (l: Kalem[]) => l.length >= 3 && l.every((k) => k.ad.trim() && k.gerekce.trim() && k.tutar > 0);
