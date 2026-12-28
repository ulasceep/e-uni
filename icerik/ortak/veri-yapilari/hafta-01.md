# 1. Hafta: Algoritma Analizi ve Big-O Gösterimi

## kolay

? coktan
T(n) = 3n² + 5n + 7 fonksiyonunun en sade biçimde yazılmış sıkı Big-O karmaşıklığı nedir?
* O(n²)
- O(n)
- O(3n²)
- O(n³)
- O(1)
> Baskın terim n²'dir; sabit çarpan atılır.

? coktan
n elemanlı bir dizide `a[i]` elemanına indisle erişmenin karmaşıklığı nedir?
- O(log n)
* O(1)
- O(n)
- O(n²)
- O(i)
> Adres doğrudan hesaplanır; dizi boyutuna bağlı değildir.

? coktan
Sıralı bir dizide ikili aramanın en kötü durum karmaşıklığı nedir?
- O(1)
- O(n)
* O(log n)
- O(n log n)
- O(n²)
> Her adımda arama aralığı yarıya iner.

? coktan
Aşağıdaki karmaşıklıklardan hangisi en hızlı büyür?
- O(n²)
- O(n log n)
- O(n³)
* O(2ⁿ)
- O(n)
> Üstel fonksiyon her polinomdan hızlı büyür.

? coktan
Sıralanmamış n elemanlı dizide doğrusal aramanın en kötü durum karmaşıklığı en sade biçimde nedir?
- O(1)
- O(log n)
- O(n²)
- O(n/2)
* O(n)
> Aranan eleman sonda veya yoksa n karşılaştırma yapılır.

? coktan
İç içe iki döngü `for (i = 0; i < n; i++) for (j = 0; j < n; j++) x++;` için karmaşıklık nedir?
* O(n²)
- O(n)
- O(2n)
- O(log n)
- O(n log n)
> Gövde n · n kez çalışır.

? dy
Big-O gösterimi bir algoritmanın büyüme hızı için üst sınır belirtir.
= doğru
> T(n) = O(f(n)), yeterince büyük n için T(n) ≤ c·f(n) demektir.

? dy
O(100n) ile O(n) farklı karmaşıklık sınıflarıdır.
= yanlış
> Sabit çarpanlar atılır; ikisi de O(n)'dir.

? klasik
Aşağıdaki fonksiyonların Big-O karmaşıklıklarını yazınız: (a) 5n + 3 (b) n² + 100n + 1000 (c) 2n³ + n² (d) log₂n + 7 (e) n log n + 4n
= (a) O(n) (b) O(n²) (c) O(n³) (d) O(log n) (e) O(n log n). Puanlama: her şık 2.
> Baskın terim kalır, sabit çarpanlar atılır.

? klasik
Yaygın karmaşıklık sınıflarını (O(1), O(log n), O(n), O(n log n), O(n²), O(2ⁿ)) yavaştan hızlıya büyüme sırasıyla yazınız ve her birine bir algoritma örneği veriniz.
= O(1): dizi indisleme; O(log n): ikili arama; O(n): doğrusal arama; O(n log n): merge sort; O(n²): kabarcık sıralama; O(2ⁿ): tüm alt kümeleri deneme. Puanlama: sıralama 4, örnekler 6.
> n büyüdükçe bu sınıflar arasındaki fark muazzam hâle gelir.

? klasik
Doğrusal aramanın en iyi, ortalama ve en kötü durumlarını açıklayıp her birinin karşılaştırma sayısını ve karmaşıklığını yazınız.
= En iyi: aranan ilk elemandadır, 1 karşılaştırma, O(1). Ortalama: rastgele bir konumdadır, ≈ n/2 karşılaştırma, O(n). En kötü: sondadır veya yoktur, n karşılaştırma, O(n). Puanlama: her durum 3, genel 1.
> Analizde genellikle en kötü durum verilir.

? klasik
Çalışma süresini saniye olarak ölçmek yerine neden işlem sayısı ve Big-O kullanıldığını açıklayınız.
= Süre donanıma, derleyiciye, işletim sistemine ve o anki yüke bağlıdır; aynı algoritma farklı makinelerde farklı süre verir. İşlem sayısı ve Big-O, makineden bağımsız olarak algoritmanın girdi büyüdükçe nasıl davrandığını (büyüme hızını) gösterir ve algoritmaların adil karşılaştırılmasını sağlar. Puanlama: süre sorunları 5, Big-O avantajı 5.
> Küçük girdilerde fark görünmeyebilir; Big-O büyük n davranışını anlatır.

? klasik
Aşağıdaki kodun kaç işlem yaptığını yaklaşık T(n) olarak yazıp Big-O karmaşıklığını bulunuz.
```c
int toplam = 0;
for (int i = 0; i < n; i++)
    toplam += a[i];
int ort = toplam / n;
```
= Başlangıç 1, döngü n tur (her turda 1 toplama), son satır 1 ⇒ T(n) ≈ n + 2 ⇒ O(n). Puanlama: T(n) 5, Big-O 5. {{neden: Her kod satırının işlem sayısını ayrı ayrı say ¦ Tüm satırların işlem sayılarını topla ¦ Sabit terimi atıp baskın terimi bırak}}
> Döngü dışındaki sabit sayıda işlem karmaşıklığı değiştirmez.

? klasik
Big-O, Big-Omega ve Big-Theta gösterimlerinin anlamlarını açıklayınız. T(n) = 3n² + 5n için üçünü de yazınız.
= Big-O: üst sınır (en fazla bu hızda büyür). Big-Omega: alt sınır (en az bu hızda büyür). Big-Theta: hem üst hem alt sınır, tam büyüme hızı. T(n) = 3n² + 5n: O(n²), Ω(n²), Θ(n²). (O(n³) de doğrudur ama sıkı değildir.) Puanlama: üç tanım 6, örnek 4.
> Sıkı (en küçük) üst sınır vermek tercih edilir.

## orta

? coktan
`for (i = 1; i < n; i *= 2) x++;` döngüsünün karmaşıklığı nedir?
- O(n)
* O(log n)
- O(n²)
- O(n/2)
- O(1)
> i her turda iki katına çıkar: ≈ log₂n tur.

? coktan
`for (i = 0; i < n; i++) for (j = 0; j < i; j++) x++;` için x++ tam olarak kaç kez çalışır?
- n²
- n(n + 1)/2
* n(n − 1)/2
- n log n
- 2n
> 0 + 1 + … + (n − 1) = n(n − 1)/2 ⇒ O(n²). {{neden: Her i için iç döngü sayılarını aritmetik seriyle topla ¦ En yüksek dereceli terimi al, sabit çarpanı at}}

? coktan
`for (i = 0; i < n; i++) for (j = 0; j < 10; j++) x++;` için karmaşıklık nedir?
- O(n²)
- O(10n²)
- O(log n)
* O(n)
- O(1)
> İç döngü sabit (10) tur; toplam 10n ⇒ O(n).

? coktan
`for (i = 0; i < n; i++) for (j = 1; j < n; j *= 2) x++;` için karmaşıklık nedir?
- O(n)
- O(n²)
- O(log² n)
- O(log n)
* O(n log n)
> Dış döngü n, iç döngü log n tur.

? coktan
Arka arkaya gelen bir O(n) döngüsü ile bir O(n²) iç içe döngü içeren programın en sade biçimde yazılmış sıkı toplam karmaşıklığı nedir?
* O(n²)
- O(n³)
- O(n)
- O(n + 1)
- O(2n²)
> Ardışık bloklar toplanır ve baskın terim alınır: O(n + n²) = O(n²).

? coktan
log₂n ile log₁₀n karmaşıklıkları için doğru ifade hangisidir?
- log₂n daha yavaş büyür
* İkisi de O(log n)'dir; yalnızca sabit çarpanla farklıdırlar
- log₁₀n daha karmaşıktır
- Karşılaştırılamaz
- log₂n = O(1)
> log₂n = log₁₀n / log₁₀2. {{neden: Logaritma taban değiştirme kuralını uygula}}

? dy
Bir algoritmanın en kötü durum karmaşıklığı O(n²) ise, bazı girdilerde O(n) sürede bitmesi mümkündür.
= doğru
> Örneğin erken çıkışlı kabarcık sıralama sıralı dizide O(n)'de biter.

? dy
n = 1000 için O(n log n) bir algoritma, O(n²) bir algoritmadan yaklaşık 100 kat daha az işlem yapar.
= doğru
> n log₂n ≈ 10 000, n² = 1 000 000; oran ≈ 100.

? klasik
Aşağıdaki döngülerin her birinin kaç kez döndüğünü ve karmaşıklığını bulunuz (n = 1024 için tur sayısını da veriniz).
```c
/* (a) */ for (i = 1; i < n; i *= 2) x++;
/* (b) */ for (i = n; i > 0; i /= 2) x++;
/* (c) */ for (i = 0; i < n; i += 2) x++;
```
= (a) ≈ log₂n tur, O(log n); n = 1024 için 10. (b) ≈ log₂n + 1 tur, O(log n); n = 1024 için 11 (1024, 512, …, 1). (c) n/2 tur, O(n); n = 1024 için 512. Puanlama: her şık 3, genel 1. {{neden: i her turda ikiye katlandığından logaritmik tur sayısını bul ¦ i her turda yarıya inip bire ulaştığından tur sayısını belirle ¦ i ikişer arttığından n değerini ikiye böl}}
> Sabit adımla artış doğrusal, çarpanla artış logaritmik döngü verir.

? klasik
Aşağıdaki kodun iç gövdesinin tam olarak kaç kez çalıştığını n cinsinden bulunuz ve Big-O'sunu yazınız. n = 8 için sayıyı hesaplayınız.
```c
for (i = 0; i < n; i++)
    for (j = 0; j < i; j++)
        x++;
```
= i = 0'da 0, i = 1'de 1, …, i = n − 1'de n − 1 kez ⇒ toplam n(n − 1)/2 ⇒ O(n²). n = 8 için 28. Puanlama: toplam formülü 5, Big-O 3, n = 8 2. {{neden: Her dış döngü turunda iç döngünün çalışma sayısını yaz ¦ Ardışık doğal sayıların toplam formülünü uygula ¦ Baskın terimi alıp sabit çarpanı at ¦ Bulunan toplam formülünde n değerini yerine koy}}
> İç döngü sınırı dış değişkene bağlı olsa da karmaşıklık yine karesel çıkar.

? klasik
T(n) = 3n² + 5n + 7 için Big-O tanımını kullanarak T(n) = O(n²) olduğunu gösteriniz (c ve n₀ değerlerini bulunuz).
= n ≥ 1 için 5n ≤ 5n² ve 7 ≤ 7n² olduğundan 3n² + 5n + 7 ≤ 3n² + 5n² + 7n² = 15n². c = 15, n₀ = 1 seçilirse n ≥ n₀ için T(n) ≤ c·n² sağlanır ⇒ O(n²). Puanlama: eşitsizlik 6, c ve n₀ 4. {{neden: Alt dereceli terimleri aynı katsayılı kare terimlerle üstten sınırla ¦ Big-O tanımındaki sabit ve eşik değerlerini belirle ¦ Big-O tanımı sağlandığı için karmaşıklığı yaz}}
> Farklı (c, n₀) çiftleri de geçerlidir; önemli olan en az bir çiftin var olmasıdır.

? klasik
Saniyede 10⁹ işlem yapan bir bilgisayarda n = 10⁶ elemanlı bir veriyi O(n log n) ve O(n²) algoritmalarla işlemenin yaklaşık sürelerini hesaplayınız.
= O(n log n): 10⁶ · log₂10⁶ ≈ 10⁶ · 20 = 2 × 10⁷ işlem ⇒ ≈ 0,02 s. O(n²): 10¹² işlem ⇒ 1000 s ≈ 17 dakika. Puanlama: iki hesap 4+4, yorum 2. {{neden: n değerini karmaşıklık ifadesinde yerine koy ¦ Süreyi bulmak için hıza böl, karesel işlem sayısını yaz ¦ İşlem sayısını hıza bölüp saniyeyi dakikaya çevir}}
> Büyük verilerde algoritma seçimi donanım hızından çok daha belirleyicidir.

? klasik
Aşağıdaki fonksiyonun karmaşıklığını bulunuz ve açıklayınız.
```c
int f(int a[], int n) {
    int s = 0;
    for (int i = 0; i < n; i++)
        s += a[i];
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++)
            if (a[i] == a[j]) s++;
    return s;
}
```
= İlk döngü O(n), iç içe döngü O(n²); ardışık bloklar toplanır: O(n + n²) = O(n²). Puanlama: blokların analizi 6, sonuç 4.
> Toplamda baskın blok belirleyicidir.

? klasik
Bir dizide tekrar eden eleman olup olmadığını bulmanın iki yolunu karmaşıklıklarıyla karşılaştırınız: (a) tüm çiftleri karşılaştırmak, (b) önce sıralayıp komşuları karşılaştırmak.
= (a) Her eleman diğerleriyle karşılaştırılır: n(n − 1)/2 karşılaştırma ⇒ O(n²), ek bellek O(1). (b) O(n log n) sıralama + O(n) komşu taraması ⇒ O(n log n). Büyük n'de (b) çok daha hızlıdır. (Hash tablosuyla ortalama O(n) da mümkündür.) Puanlama: (a) 4, (b) 4, karşılaştırma 2.
> Aynı problem farklı veri yapıları/algoritmalarla çok farklı maliyetlerle çözülür.

## zor

? coktan
Aşağıdaki kodun karmaşıklığı nedir?
```c
for (i = n; i > 0; i /= 2)
    for (j = 0; j < i; j++)
        x++;
```
- O(n log n)
- O(log n)
* O(n)
- O(n²)
- O(log² n)
> n + n/2 + n/4 + … ≤ 2n ⇒ O(n). {{neden: Yarılanarak azalan iç döngü işlerini geometrik seriyle üstten sınırla ¦ Sabit çarpanı atıp Big-O sonucunu yaz}}

? coktan
n = 16 için yukarıdaki (i /= 2 dış, j < i iç) kodda x++ kaç kez çalışır?
- 16
- 64
- 32
* 31
- 80
> 16 + 8 + 4 + 2 + 1 = 31. {{neden: Her dış turda yarıya inen iç döngü tekrarlarını topla}}

? coktan
Aşağıdaki fonksiyonların hangisi O(n²) DEĞİLDİR?
- n²/2 + n
- 5n² − 3n
- n(n − 1)/2
- 100n² + 1000
* n² log n
> n² log n, n²'den hızlı büyür; O(n²) sınırına sığmaz.

? coktan
`for (i = 1; i * i <= n; i++) x++;` döngüsünün karmaşıklığı nedir?
* O(√n)
- O(n)
- O(log n)
- O(n²)
- O(1)
> i, √n'e kadar artar.

? coktan
Bir algoritma n = 1000 için 1 saniye sürüyor ve O(n²) karmaşıklığında. n = 4000 için yaklaşık ne kadar sürer?
- 4 saniye
* 16 saniye
- 8 saniye
- 64 saniye
- 2 saniye
> n 4 katına çıkınca n² 16 katına çıkar.

? coktan
Aynı soru O(n log n) algoritma için (n = 1000'de 1 s, n = 4000) sorulsa en yakın cevap hangisidir?
- 4 saniye
- 16 saniye
* ≈ 4,8 saniye
- 1 saniye
- 12 saniye
> 4000 · log₂4000 / (1000 · log₂1000) ≈ 4 · 11,97 / 9,97 ≈ 4,8. {{neden: Yeni ve eski boyutların karmaşıklık değerlerini oranla}}

? dy
Bir algoritmanın O(n) olması, her girdi boyutunda O(n²) bir algoritmadan daha hızlı olduğu anlamına gelir.
= yanlış
> Big-O büyük n davranışını anlatır; sabit çarpanlar nedeniyle küçük n'de O(n²) algoritma daha hızlı olabilir.

? klasik
Aşağıdaki kodun karmaşıklığını bulunuz. Dış döngünün logaritmik, iç döngünün dış değişkene bağlı olmasına rağmen neden O(n log n) değil O(n) çıktığını açıklayınız; n = 1024 için tam sayıyı hesaplayınız.
```c
for (i = n; i > 0; i /= 2)
    for (j = 0; j < i; j++)
        x++;
```
= İç döngü i kez çalışır ve i her turda yarıya iner: n + n/2 + n/4 + … + 1. Bu geometrik seri 2n'den küçüktür ⇒ O(n). O(n log n) için her dış turda n iş yapılması gerekirdi; burada iş giderek azalır. n = 1024: 1024 + 512 + … + 1 = 2047. Puanlama: seri 4, sonuç 3, açıklama 2, sayı 1. {{neden: Yarılanarak inen terimleri geometrik seriyle topla}}
> Döngü sayılarını çarpmak yalnızca iç döngü sabit sınırlıysa doğrudur.

? klasik
Aşağıdaki iki fonksiyonun karmaşıklıklarını bulunuz ve büyük n için hangisinin tercih edileceğini açıklayınız.
```c
int f1(int n) { int s = 0; for (int i = 1; i <= n; i++) s += i; return s; }
int f2(int n) { return n * (n + 1) / 2; }
```
= f1: n tur ⇒ O(n). f2: sabit sayıda işlem ⇒ O(1). İkisi de aynı sonucu verir; büyük n için f2 tercih edilir. (Çok büyük n'de n·(n+1) taşabilir; long long kullanılmalıdır.) Puanlama: iki karmaşıklık 3+3, tercih 2, taşma notu 2.
> Matematiksel bir kapalı formül çoğu zaman döngüden çok daha verimlidir.

? klasik
Aşağıdaki karmaşıklıkları büyüme hızına göre küçükten büyüğe sıralayınız: n log n, 2ⁿ, log n, n², √n, n!, 1, n³, n.
= 1 < log n < √n < n < n log n < n² < n³ < 2ⁿ < n!. Puanlama: doğru sıralama 10 (her yanlış yer için −1).
> √n = n^0,5 olduğundan log n'den hızlı, n'den yavaş büyür.

? klasik
İkili aramanın neden O(log n) olduğunu açıklayınız. 1 milyon elemanlı sıralı dizide en fazla kaç karşılaştırma gerektiğini hesaplayınız.
= Her karşılaştırmadan sonra arama aralığı yarıya iner: n → n/2 → n/4 → … → 1. k adım sonra n/2ᵏ = 1 ⇒ k = log₂n. 10⁶ için log₂10⁶ ≈ 19,9 ⇒ en fazla 20 karşılaştırma. Puanlama: yarılama açıklaması 5, k = log₂n 3, sayı 2. {{neden: İki tarafın ikilik logaritmasını alıp k değerini çek ¦ Eleman sayısını logaritma formülünde yerine koy ¦ Karşılaştırma sayısı tam sayı olduğundan yukarı yuvarla}}
> Doğrusal arama aynı dizide en kötü 1 000 000 karşılaştırma yapar.

? klasik
Aşağıdaki kodun karmaşıklığını adım adım bulunuz.
```c
for (i = 0; i < n; i++)
    for (j = i; j < n; j++)
        for (k = 0; k < 5; k++)
            x++;
```
= En içteki döngü sabit 5 tur. Orta döngü n − i tur. Toplam: 5 · Σ(n − i) = 5 · n(n + 1)/2 ⇒ O(n²). Puanlama: iç döngü 2, orta döngü toplamı 5, sonuç 3. {{neden: Orta döngü toplamını sabit iç döngüyle çarp ¦ Sabit çarpanları atıp en yüksek dereceli terimi bırak}}
> Sabit sınırlı döngüler karmaşıklığa yalnızca sabit çarpan ekler.

? klasik
Alan (bellek) karmaşıklığını açıklayınız. Bir diziyi ters çevirmenin iki yöntemini zaman ve alan karmaşıklığıyla karşılaştırınız: (a) yeni bir diziye tersten kopyalamak, (b) yerinde takas etmek.
= Alan karmaşıklığı, algoritmanın girdiye ek olarak kullandığı belleğin n'e göre büyümesidir. (a) Zaman O(n), ek alan O(n) (yeni dizi). (b) Zaman O(n) (n/2 takas), ek alan O(1) (tek geçici değişken). Bellek kısıtlıysa (b) tercih edilir. Puanlama: tanım 3, (a) 3, (b) 3, sonuç 1.
> Özyinelemeli çözümler çağrı yığını nedeniyle gizli bir alan maliyeti taşır.

## orta

? klasik
Aşağıdaki kodun karmaşıklığını bulunuz.
```c
for (i = 0; i < n; i++)
    for (j = 0; j < n; j++)
        for (k = 0; k < n; k++)
            c[i][j] += a[i][k] * b[k][j];
```
Bu kod ne hesaplar? n iki katına çıkarsa çalışma süresi yaklaşık kaç katına çıkar?
= İki n×n matrisin çarpımını hesaplar. Üç iç içe n'lik döngü ⇒ n³ çarpma ⇒ O(n³). n iki katına çıkarsa süre 2³ = 8 katına çıkar. Puanlama: amaç 2, karmaşıklık 5, ölçekleme 3. {{neden:  ¦ Üç döngünün tur sayılarını birbiriyle çarp ¦ Karmaşıklığı yaz ve ölçekleme çarpanının küpünü al}}
> Büyüme oranı, n'i k katına çıkarınca sürenin k^(üs) katına çıktığını söyler.

? klasik
Bir dizinin elemanlarının toplamını hesaplamanın zaman ve alan karmaşıklığını (a) döngüyle, (b) özyinelemeli olarak (topla(a, n) = a[n−1] + topla(a, n−1)) bulunuz ve karşılaştırınız.
= (a) Zaman O(n), ek alan O(1). (b) Zaman O(n) (n çağrı), ek alan O(n): her çağrı yığında bir çerçeve kaplar. Büyük n'de (b) yığın taşmasına yol açabilir; (a) tercih edilir. Puanlama: (a) 3, (b) 4, karşılaştırma 3.
> Özyinelemenin alan maliyeti çağrı derinliğiyle orantılıdır.
