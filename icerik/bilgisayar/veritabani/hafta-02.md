# 2. Hafta: Veri Modelleri ve ER Modeli

## kolay

? coktan
Varlık-İlişki (ER) modelinde "varlık (entity)" nedir?
* Bağımsız olarak var olan ve hakkında veri tutulan nesne veya kavram (ör. öğrenci, ders)
- Bir tablo sütunu
- Bir SQL komutu
- Bir indeks
- Bir kullanıcı
> Aynı türdeki varlıklar bir varlık kümesi (entity set) oluşturur.

? coktan
ER diyagramında varlık kümeleri hangi şekille gösterilir?
- Elips
* Dikdörtgen
- Eşkenar dörtgen
- Çift elips
- Üçgen
> Nitelikler elips, ilişkiler eşkenar dörtgen ile gösterilir (Chen gösterimi).

? coktan
Çok değerli (multivalued) nitelik örneği hangisidir?
- Doğum tarihi
* Bir öğrencinin birden çok telefon numarası
- Öğrenci numarası
- Yaş
- Ad
> Çift çizgili elips ile gösterilir.

? coktan
Türetilmiş (derived) nitelik örneği hangisidir?
- Ad
- Soyad
* Doğum tarihinden hesaplanan yaş
- TC kimlik numarası
- Adres
> Kesikli elips ile gösterilir; genellikle saklanmaz, hesaplanır.

? coktan
Bileşik (composite) nitelik örneği hangisidir?
* Ad soyad (ad ve soyad alt niteliklerinden oluşur) veya adres (sokak, şehir, posta kodu)
- Yaş
- Öğrenci numarası
- Telefon numaraları
- Not ortalaması
> Alt niteliklere ayrılabilen niteliktir.

? dy
ER modelinde anahtar nitelik, bir varlık kümesindeki her varlığı benzersiz biçimde tanımlar ve diyagramda altı çizili gösterilir.
= doğru
> Örneğin öğrenci numarası.

? dy
Kavramsal veri modeli, verilerin diskte nasıl saklanacağının ayrıntılarını içerir.
= yanlış
> Bu fiziksel modelin konusudur; kavramsal model kullanıcıya yakın, uygulamadan bağımsız üst düzey bir tasarımdır.

? klasik
Bir kütüphane sisteminde üyeler kitap ödünç almaktadır. Üyenin üye numarası, adı (ad ve soyad), birden çok telefon numarası ve doğum tarihi vardır; yaşı doğum tarihinden hesaplanır. Kitabın ISBN numarası, başlığı ve yazarları vardır. Ödünç almada alma ve iade tarihleri tutulur. Varlıkları, nitelikleri (türleriyle) ve ilişkiyi belirleyerek ER diyagramını tanımlayınız.
= Varlık Uye: uye_no (anahtar, altı çizili), ad_soyad (bileşik: ad, soyad), telefon (çok değerli, çift elips), dogum_tarihi (basit), yas (türetilmiş, kesikli elips). Varlık Kitap: isbn (anahtar), baslik (basit), yazar (çok değerli). İlişki OduncAlir (Uye — Kitap): ilişki nitelikleri alma_tarihi ve iade_tarihi. Kardinalite: bir üye birden çok kitap alabilir, bir kitap zaman içinde birden çok üyeye verilebilir (M:N). Puanlama: varlıklar ve anahtarlar (3), nitelik türleri (4), ilişki ve ilişki nitelikleri (3).
> İlişki nitelikleri (tarihler) varlıklara değil ilişkiye aittir.

## orta

? coktan
Bir ilişkinin derecesi (degree) neyi ifade eder?
- İlişkideki kayıt sayısını
* İlişkiye katılan varlık kümesi sayısını (ikili, üçlü vb.)
- Kardinalite oranını
- Niteliklerin sayısını
- Anahtar sayısını
> En yaygın olanı ikili (binary) ilişkilerdir.

? coktan
Aynı varlık kümesinin bir ilişkide farklı rollerle iki kez yer alması (ör. bir çalışanın başka bir çalışanın yöneticisi olması) nasıl adlandırılır?
- Zayıf ilişki
* Özyinelemeli (recursive/unary) ilişki
- Üçlü ilişki
- Türetilmiş ilişki
- Kimlik ilişkisi
> Roller (yonetici, ast) diyagramda belirtilir.

? coktan
"Ders ile Öğrenci arasındaki Kayıt ilişkisinde not" niteliği nereye yerleştirilmelidir?
- Ders varlığına
- Öğrenci varlığına
* Kayıt ilişkisine
- Ayrı bir varlığa zorunlu olarak
- Hiçbir yere
> Not, belirli bir öğrenci-ders eşleşmesine özgüdür.

? coktan
Varlık türü ile varlık örneği arasındaki fark nedir?
* Varlık türü ortak niteliklere sahip varlıkların şablonudur (ör. Öğrenci); örnek tek bir somut varlıktır (ör. 2021001 numaralı Ayşe)
- İkisi aynıdır
- Örnek şemadır, tür veridir
- Tür yalnızca SQL de vardır
- Örnek hiçbir nitelik içermez
> İlişkisel modelde tür tabloya, örnek satıra karşılık gelir.

? coktan
Hangisi kavramsal tasarım sürecinin doğru sırasıdır?
- Fiziksel tasarım → kavramsal tasarım → gereksinim analizi
* Gereksinim analizi → kavramsal tasarım (ER) → mantıksal tasarım (tablolar) → fiziksel tasarım
- Mantıksal tasarım → gereksinim analizi → kavramsal tasarım
- Kodlama → test → gereksinim analizi
- Fiziksel tasarım → mantıksal tasarım → kavramsal tasarım
> Her adım bir öncekinin çıktısını kullanır.

? dy
Bir ilişki kümesinin de nitelikleri olabilir.
= doğru
> Örneğin "çalışır" ilişkisinde başlangıç tarihi.

? dy
Çok değerli nitelikler ilişkisel modelde doğrudan tek bir sütunda saklanmalıdır.
= yanlış
> 1NF gereği ayrı bir tabloya (anahtar + değer) taşınır.

? klasik
Bir şirkette çalışanlar departmanlarda çalışmaktadır; her departmanın bir yöneticisi (bir çalışan) vardır; çalışanlar projelerde haftalık belirli saatlerle görev alır; bir çalışan başka bir çalışanı denetleyebilir. Varlıkları, ilişkileri, ilişki niteliklerini ve özyinelemeli ilişkiyi belirleyiniz.
= Varlıklar: Calisan (calisan_no, ad, maas), Departman (dep_no, dep_adi), Proje (proje_no, proje_adi). İlişkiler: CalisirDepartmanda (Calisan N : 1 Departman), Yonetir (Calisan 1 : 1 Departman; nitelik: baslangic_tarihi), GorevAlir (Calisan M : N Proje; nitelik: haftalik_saat), Denetler (Calisan 1 : N Calisan; roller: denetci, denetlenen) — özyinelemeli ilişki. Puanlama: varlıklar ve anahtarlar (3), ilişkiler ve kardinaliteler (4), ilişki nitelikleri (1), özyinelemeli ilişki ve roller (2).
> Bu örnek Elmasri-Navathe ŞİRKET veritabanının basitleştirilmiş hâlidir.

## zor

? coktan
Üçlü (ternary) bir ilişki her zaman üç ikili ilişkiyle eşdeğer olarak ifade edilebilir mi?
- Evet, her zaman
* Hayır; üç ikili ilişki üçlü ilişkinin taşıdığı "hangi üçlünün birlikte geçtiği" bilgisini kaybedebilir
- Yalnızca 1:1 ilişkilerde hayır
- Üçlü ilişkiler ER modelinde tanımlı değildir
- Evet, ama yalnızca SQL de
> Örneğin Tedarikçi-Parça-Proje: ikili ilişkilerden hangi tedarikçinin hangi projeye hangi parçayı verdiği çıkarılamayabilir.

? coktan
Bir niteliğin varlık mı yoksa nitelik mi olarak modellenmesi gerektiğine nasıl karar verilir?
- Her zaman nitelik olarak modellenir
* Kendi nitelikleri varsa veya birden çok varlıkla ilişkiliyse varlık olarak modellenmesi uygundur
- Her zaman varlık olarak modellenir
- Rastgele karar verilir
- Veri tipine göre
> Örneğin "şehir" yalnızca ad ise nitelik; nüfus ve plaka kodu da tutulacaksa varlık olabilir.

? coktan
Bileşik ve çok değerli bir nitelik (ör. birden çok adres, her biri sokak ve şehirden oluşan) ER de nasıl gösterilir?
* Çift elips içinde alt niteliklere ayrılan bir nitelik olarak (karmaşık nitelik)
- Tek elips olarak
- Kesikli elips olarak
- Ayrı bir ilişki olarak zorunlu
- Gösterilemez
> İlişkisel modelde ayrı bir tabloya dönüşür.

? coktan
Hangisi ER modelinin sınırlılıklarından biridir?
- Varlıkları gösterememesi
* Bazı karmaşık iş kurallarını (ör. "bir öğrenci aynı dönemde en fazla 40 kredi alabilir") doğrudan ifade edememesi
- İlişki göstermemesi
- Anahtar nitelik göstermemesi
- Kardinalite göstermemesi
> Bu tür kurallar ayrıca belgelenir veya tetikleyici/kısıtlarla uygulanır.

? coktan
UML sınıf diyagramı ile ER diyagramı karşılaştırıldığında hangisi doğrudur?
- UML veritabanı tasarımında kullanılamaz
* UML sınıfları varlıklara, ilişkiler (association) ilişkilere ve çokluklar (multiplicity) kardinalitelere karşılık gelir; UML ayrıca işlemleri (metotlar) içerebilir
- ER diyagramı metotları da gösterir
- UML de kardinalite yoktur
- İkisi tamamen aynıdır
> Crow's foot gösterimi de yaygın bir alternatif ER gösterimidir.

? dy
Türetilmiş nitelikler her zaman veritabanında saklanmalıdır.
= yanlış
> Genellikle hesaplanır; performans için bilinçli olarak saklanabilir ama tutarlılık sorunu doğurur.

? dy
Bir ilişkinin anahtarı, genellikle ilişkiye katılan varlıkların anahtarlarının birleşiminden (ve kardinaliteye bağlı olarak bir kısmından) oluşur.
= doğru
> M:N ilişkide iki anahtarın birleşimi, 1:N ilişkide N tarafının anahtarı yeterlidir.

? klasik
Bir hastanede hastalar doktorlar tarafından muayene edilir ve her muayenede ilaçlar reçete edilir. Aynı hasta aynı doktora farklı tarihlerde birden çok kez gidebilir. Bunu (a) üçlü ilişki ile, (b) muayeneyi bir varlık yaparak modelleyiniz. Hangi tasarımın daha uygun olduğunu tartışınız.
= (a) Üçlü ilişki Recete (Hasta, Doktor, Ilac) ve nitelikler tarih, doz. Sorun: aynı hasta-doktor-ilaç üçlüsü farklı tarihlerde tekrar edebileceğinden tarih de anahtara girmelidir; muayeneye ait (ilaçsız) bilgiler (tanı, şikayet) bu ilişkide ifade edilemez veya her ilaç için tekrarlanır. (b) Muayene varlığı (muayene_no, tarih, tani); Hasta 1:N Muayene, Doktor 1:N Muayene, Muayene M:N Ilac (ilişki niteliği: doz). Bu tasarım muayeneyi bağımsız tanımlar, ilaçsız muayeneleri ve muayene bilgilerini tekrar etmeden saklar. Uygun olan (b) dir; bir olayın kendi nitelikleri ve kimliği varsa varlık olarak modellenmesi (reification) tercih edilir. Puanlama: (a) 3, (b) 4, karşılaştırma (3).
> Muayene_no yerine (hasta, doktor, tarih) bileşik anahtarı da kullanılabilir.
