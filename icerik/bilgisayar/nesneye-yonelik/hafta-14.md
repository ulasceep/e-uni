# 14. Hafta: Tasarım Desenleri II ve UML

## kolay

? coktan
Bir nesnenin durumu değiştiğinde ona abone olan diğer nesnelerin otomatik bilgilendirilmesini sağlayan desen hangisidir?
- Singleton
- Factory
* Observer (Gözlemci)
- Adapter
- Strategy
> Örnek: bir haber ajansı yeni haber yayınladığında aboneler bildirim alır.

? coktan
Bir algoritma ailesini ayrı sınıflarda tanımlayıp çalışma zamanında birbirinin yerine kullanılabilir yapan desen hangisidir?
- Observer
* Strategy (Strateji)
- Decorator
- Singleton
- Iterator
> Örnek: ödeme yöntemi (kredi kartı, havale) veya sıralama algoritması seçimi.

? coktan
Uyumsuz arayüzlere sahip sınıfların birlikte çalışmasını sağlayan desen hangisidir?
- Decorator
* Adapter (Uyarlayıcı)
- Observer
- Factory
- Composite
> Gerçek hayattaki priz dönüştürücüsü gibi çalışır.

? coktan
UML sınıf diyagramında kalıtım (genelleme) ilişkisi nasıl gösterilir?
* Alt sınıftan üst sınıfa uzanan, ucunda içi boş üçgen ok bulunan düz çizgi
- Kesikli çizgi ve açık ok
- Ucunda içi dolu baklava olan çizgi
- Ucunda içi boş baklava olan çizgi
- Düz çizgi, ok yok
> Arayüz gerçekleme ise kesikli çizgi ve içi boş üçgenle gösterilir.

? coktan
UML sınıf diyagramında "−" ve "+" işaretleri neyi ifade eder?
- Statik ve örnek üyeleri
* private ve public erişimi
- Soyut ve somut metotları
- Alan ve metotları
- final ve değişken üyeleri
> # protected, ~ paket erişimini gösterir.

? dy
Decorator deseni, bir nesneye çalışma zamanında, alt sınıf oluşturmadan yeni sorumluluklar eklemeyi sağlar.
= doğru
> Java da new BufferedReader(new InputStreamReader(System.in)) bir decorator zinciridir.

? dy
UML de birleşim (composition) ilişkisinde parça, bütün yok edildiğinde bağımsız olarak yaşamaya devam eder.
= yanlış
> Birleşimde (dolu baklava) parçanın yaşam süresi bütüne bağlıdır; bağımsız yaşam toplamada (aggregation, boş baklava) mümkündür.

? klasik
Bir e-ticaret sitesinde kargo ücreti hesaplamak için Strategy desenini uygulayınız: `KargoStratejisi` arayüzü, `StandartKargo` (sabit 30 TL) ve `HizliKargo` (kg başına 15 TL) stratejileri ve stratejiyi kullanan `Siparis` sınıfı olsun.
= interface KargoStratejisi { double ucret(double kg); } class StandartKargo implements KargoStratejisi { public double ucret(double kg) { return 30; } } class HizliKargo implements KargoStratejisi { public double ucret(double kg) { return 15 * kg; } } class Siparis { private KargoStratejisi strateji; Siparis(KargoStratejisi s) { strateji = s; } void setStrateji(KargoStratejisi s) { strateji = s; } double kargoUcreti(double kg) { return strateji.ucret(kg); } }. Puanlama: arayüz (2), iki strateji (3), bağlam sınıfında kompozisyon ve devretme (3), çalışma zamanında değiştirebilme (2).
> Lambda ile de verilebilir: new Siparis(kg -> 30).

## orta

? coktan
Observer deseninde "Konu" (Subject) sınıfı hangi işlemleri sağlar?
- Yalnızca durum güncelleme
* Gözlemci ekleme, çıkarma ve tüm gözlemcileri bildirme
- Gözlemcileri oluşturma
- Gözlemcilerin durumunu değiştirme
- Yalnızca tek bir gözlemciye bildirim
> ekle(Gozlemci), cikar(Gozlemci), bildir().

? coktan
Aşağıdaki kodun çıktısı nedir?
```java
interface Kahve { double fiyat(); }
class Sade implements Kahve { public double fiyat() { return 20; } }
class Sutlu implements Kahve {
    private final Kahve k;
    Sutlu(Kahve k) { this.k = k; }
    public double fiyat() { return k.fiyat() + 5; }
}
// main:
System.out.println(new Sutlu(new Sutlu(new Sade())).fiyat());
```
- 25.0
* 30.0
- 20.0
- 35.0
- Derleme hatası
> Decorator zinciri: 20 + 5 + 5.

? coktan
UML de içi boş baklava (◇) ile gösterilen ilişki hangisidir?
- Kalıtım
- Birleşim (composition)
* Toplama (aggregation)
- Bağımlılık
- Gerçekleme
> Örnek: Takım ◇— Oyuncu; oyuncu takımdan bağımsız var olabilir.

? coktan
Java daki Iterator arayüzü hangi tasarım desenini uygular?
- Observer
- Strategy
* Iterator
- Decorator
- Adapter
> Koleksiyonun iç yapısını açığa çıkarmadan elemanlar üzerinde sırayla gezinmeyi sağlar.

? coktan
UML sınıf diyagramında "1..*" çokluk (multiplicity) gösterimi ne anlama gelir?
- Tam olarak bir
- Sıfır veya bir
* En az bir, en fazla sınırsız
- Sıfır veya daha fazla
- Tam olarak sonsuz
> 0..* sıfır veya daha fazla, 0..1 isteğe bağlı tek anlamına gelir.

? dy
Adapter deseni, mevcut bir sınıfın kodunu değiştirmeden onu beklenen bir arayüze uyarlamayı sağlar.
= doğru
> Uyarlayıcı sınıf, hedef arayüzü uygular ve çağrıları uyarlanan nesneye çevirir.

? dy
Strategy ve State desenleri yapısal olarak benzerdir ama State de davranış nesnenin iç durumuna göre kendiliğinden değişir.
= doğru
> Strategy de seçim genellikle istemci tarafından yapılır.

? klasik
Bir hava durumu istasyonu için Observer desenini uygulayınız: `HavaIstasyonu` sıcaklık değiştiğinde kayıtlı tüm `Gosterge` nesnelerine yeni değeri bildirsin. Gözlemci ekleme/çıkarma ve bildirim mekanizmasını yazınız.
= interface Gosterge { void guncelle(double sicaklik); } class HavaIstasyonu { private final List<Gosterge> gozlemciler = new ArrayList<>(); private double sicaklik; void ekle(Gosterge g) { gozlemciler.add(g); } void cikar(Gosterge g) { gozlemciler.remove(g); } void setSicaklik(double s) { sicaklik = s; bildir(); } private void bildir() { for (Gosterge g : gozlemciler) g.guncelle(sicaklik); } } class TelefonGostergesi implements Gosterge { public void guncelle(double s) { System.out.println("Telefon: " + s); } }. Puanlama: Gosterge arayüzü (2), liste ve ekle/çıkar (3), durum değişince bildir (3), somut gözlemci (2).
> Konu, gözlemcilerin somut sınıflarını bilmez; yalnızca arayüze bağımlıdır (gevşek bağlılık).

## zor

? coktan
Aşağıdaki kodun çıktısı nedir?
```java
interface Metin { String yaz(); }
class Duz implements Metin { public String yaz() { return "x"; } }
class Kalin implements Metin { Metin m; Kalin(Metin m) { this.m = m; } public String yaz() { return "<b>" + m.yaz() + "</b>"; } }
class Italik implements Metin { Metin m; Italik(Metin m) { this.m = m; } public String yaz() { return "<i>" + m.yaz() + "</i>"; } }
// main:
System.out.println(new Italik(new Kalin(new Duz())).yaz());
```
- <b><i>x</i></b>
* <i><b>x</b></i>
- <i>x</i><b>x</b>
- x
- <b>x</b>
> En dıştaki decorator en dış etiketi üretir.

? coktan
Observer deseninde bildirim sırasında bir gözlemci kendisini listeden çıkarırsa (for-each ile ArrayList) ne olabilir?
- Hiçbir şey
* ConcurrentModificationException; çözüm olarak listenin kopyası üzerinde gezinmek veya CopyOnWriteArrayList kullanmak
- Bildirim iki kez yapılır
- Derleme hatası
- Konu nesnesi silinir
> Bildirim sırasında listeyi değiştirmek, gezinmekte olan iterator ü geçersiz kılar.

? coktan
Hangi desen, nesneleri ağaç yapısında birleştirip tekil nesneler ile nesne gruplarına aynı şekilde davranılmasını sağlar?
- Decorator
* Composite
- Adapter
- Observer
- Singleton
> Örnek: dosya sistemi; Dosya ve Klasor ortak bir Oge arayüzünü uygular, Klasor.boyut() alt öğelerin boyutlarını toplar.

? coktan
UML de kesikli çizgi ve açık ok (- - ->) hangi ilişkiyi gösterir?
- Kalıtım
- Birleşim
* Bağımlılık (bir sınıfın diğerini, ör. metot parametresi olarak, geçici kullanması)
- Toplama
- Çift yönlü ilişki
> Arayüz gerçekleme de kesikli çizgidir ama ucu içi boş üçgendir.

? coktan
Model-Görünüm-Denetleyici (MVC) mimarisinde Model değiştiğinde Görünüm ün güncellenmesi genellikle hangi desenle sağlanır?
- Singleton
- Factory
* Observer
- Adapter
- Builder
> Görünüm modeli gözlemler; model görünümü doğrudan tanımaz.

? dy
Decorator ile kalıtım karşılaştırıldığında, n farklı ek özelliğin tüm kombinasyonları için kalıtım 2ⁿ sınıf gerektirebilirken decorator ile n sınıf yeterlidir.
= doğru
> Özellikler çalışma zamanında istenen sırada ve sayıda üst üste giydirilebilir.

? dy
UML sınıf diyagramında soyut sınıfların ve soyut metotların adları kalın (bold) yazılır.
= yanlış
> Soyut öğeler italik yazılır veya {abstract} etiketiyle gösterilir.

? klasik
Bir okul sistemi için şu ilişkileri UML sınıf diyagramı gösterimiyle tarif ediniz ve her ilişkinin türünü gerekçelendiriniz: (a) Ogrenci ve Ogretmen, Kisi den türer; (b) Okul, Siniflar ı içerir ve okul kapanınca sınıflar da yok olur; (c) Sinif, Ogrenci leri bir arada tutar ama öğrenciler başka sınıflara geçebilir; (d) Ogretmen, notGir(Ogrenci) metodunda Ogrenci yi kullanır.
= (a) Genelleme (kalıtım): Ogrenci —▷ Kisi ve Ogretmen —▷ Kisi; düz çizgi ve içi boş üçgen; "bir türüdür" ilişkisi. (b) Birleşim (composition): Okul ◆— Sinif (dolu baklava Okul tarafında), çokluk 1 — 1..*; sınıfların yaşamı okula bağlıdır. (c) Toplama (aggregation): Sinif ◇— Ogrenci (boş baklava Sinif tarafında), 1 — 0..*; öğrenciler sınıftan bağımsız var olur. (d) Bağımlılık: Ogretmen - - -> Ogrenci (kesikli çizgi, açık ok); yalnızca metot parametresi olarak geçici kullanım. Puanlama: her ilişki için doğru tür, gösterim ve gerekçe 2,5 puan.
> Baklava her zaman "bütün" tarafına çizilir.
