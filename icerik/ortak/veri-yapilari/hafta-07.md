# 7. Hafta: Özyineleme

## kolay

? coktan
T(n) = T(n − 1) + O(1) bağıntısının çözümü nedir?
- O(1)
- O(log n)
- O(n²)
* O(n)
- O(2ⁿ)
> Açıldığında n tane sabit terim toplanır.

? coktan
İkili aramanın yineleme bağıntısı hangisidir?
- T(n) = 2T(n/2) + O(n)
- T(n) = T(n − 1) + O(1)
- T(n) = 2T(n − 1) + O(1)
- T(n) = T(n − 1) + O(n)
* T(n) = T(n/2) + O(1)
> Her adımda yarıya inilir ve sabit iş yapılır.

? coktan
T(n) = 2T(n/2) + O(n) bağıntısının çözümü nedir?
* O(n log n)
- O(n)
- O(n²)
- O(log n)
- O(2ⁿ)
> Merge sort'un bağıntısıdır.

? coktan
Böl ve yönet yaklaşımının üç adımı hangileridir?
- Sırala, ara, yaz
* Böl, yönet (özyinelemeyle çöz), birleştir
- Oku, işle, yaz
- Ekle, sil, güncelle
- Böl, sırala, ara
> Problem alt problemlere bölünür, çözülür, sonuçlar birleştirilir.

? coktan
Hanoi kulelerinin hamle sayısı için T(n) = 2T(n − 1) + 1 bağıntısının çözümü hangi mertebededir?
- O(n)
- O(n²)
* O(2ⁿ)
- O(n log n)
- O(log n)
> T(n) = 2ⁿ − 1. {{neden: Yineleme bağıntısını açarak kapalı çözümü yaz}}

? coktan
Derinliği d olan özyinelemeli bir fonksiyonun çağrı yığınında kullandığı ek bellek hangi mertebededir?
- O(1)
- O(d²)
- O(log d)
* O(d)
- O(2ᵈ)
> Her seviye bir çerçeve kaplar.

? dy
Her özyinelemeli algoritma açık bir yığın kullanılarak döngüye çevrilebilir.
= doğru
> Çağrı yığını programcı tarafından yönetilir.

? dy
Böl ve yönet ile en büyük elemanı bulmak (T(n) = 2T(n/2) + O(1)) doğrusal aramadan asimptotik olarak daha hızlıdır.
= yanlış
> İkisi de O(n)'dir.

? klasik
Bir dizinin elemanlarını toplayan özyinelemeli fonksiyonu yazınız; yineleme bağıntısını kurup açarak çözünüz.
=
```c
int topla(int a[], int n) {
    if (n == 0)
        return 0;
    return a[n - 1] + topla(a, n - 1);
}
```
T(n) = T(n − 1) + c, T(0) = c₀. Açılım: T(n) = T(n − 2) + 2c = … = T(0) + nc ⇒ O(n). Ek bellek O(n) (çağrı derinliği). Puanlama: fonksiyon 3, bağıntı 3, çözüm 3, bellek 1.
> Döngüyle yazılırsa ek bellek O(1)'e iner.

? klasik
İkili aramayı özyinelemeli olarak yazınız; yineleme bağıntısını ve karmaşıklığını belirtiniz.
=
```c
int ara(int a[], int lo, int hi, int x) {
    if (lo > hi)
        return -1;
    int m = (lo + hi) / 2;
    if (a[m] == x)
        return m;
    if (a[m] < x)
        return ara(a, m + 1, hi, x);
    return ara(a, lo, m - 1, x);
}
```
T(n) = T(n/2) + O(1) ⇒ O(log n). Puanlama: temel durum 2, karşılaştırmalar 4, bağıntı 2, karmaşıklık 2.
> Dizinin sıralı olması gerekir.

? klasik
Böl ve yönet yaklaşımını açıklayınız; bir dizinin en büyük elemanını bu yaklaşımla bulan fonksiyonu yazınız ve karmaşıklığını bulunuz.
= Problem alt problemlere bölünür (böl), alt problemler özyinelemeyle çözülür (yönet), sonuçlar birleştirilir.
```c
int enb(int a[], int l, int r) {
    if (l == r)
        return a[l];
    int m = (l + r) / 2;
    int x = enb(a, l, m), y = enb(a, m + 1, r);
    return x > y ? x : y;
}
```
T(n) = 2T(n/2) + O(1) ⇒ O(n). Puanlama: açıklama 3, fonksiyon 5, karmaşıklık 2.
> {3, 9, 2, 7, 5} için sonuç 9.

? klasik
Aşağıdaki bağıntıların çözümlerini yazınız: (a) T(n) = T(n − 1) + n (b) T(n) = T(n/2) + 1 (c) T(n) = 2T(n/2) + n (d) T(n) = 2T(n − 1) + 1 (e) T(n) = 2T(n/2) + 1
= (a) O(n²) (b) O(log n) (c) O(n log n) (d) O(2ⁿ) (e) O(n). Puanlama: her şık 2.
> (a) n + (n − 1) + … + 1 = n(n + 1)/2. {{neden: Bağıntıyı açıp ardışık sayıların toplam formülünü uygula}}

? klasik
Özyinelemeli algoritmaların bellek (alan) karmaşıklığının nasıl hesaplandığını açıklayınız. Liste gezme (T(n) = T(n − 1) + 1) ve ikili arama özyinelemelerinin ek bellek kullanımlarını karşılaştırınız.
= Her etkin çağrı yığında bir çerçeve kapladığından ek bellek, en derin çağrı zincirinin uzunluğuyla orantılıdır. Liste gezmede derinlik n ⇒ O(n); ikili aramada derinlik log₂n ⇒ O(log n). Puanlama: açıklama 4, iki örnek 3+3.
> Toplam çağrı sayısı ile derinlik farklı kavramlardır (ör. Fibonacci'de çağrı üstel, derinlik n).

? klasik
Fibonacci'nin basit özyinelemeli sürümünde fib(6) için kaç çağrı yapıldığını bulunuz ve neden verimsiz olduğunu açıklayınız; memoization ile çözümü belirtiniz.
= Çağrı sayısı C(n) = C(n − 1) + C(n − 2) + 1, C(0) = C(1) = 1 ⇒ C(6) = 25. Aynı alt problemler (fib(4), fib(3)…) defalarca çözülür; çağrı sayısı üstel büyür. Memoization: hesaplanan fib(k) değerleri bir dizide saklanır, tekrar istendiğinde hesaplanmadan döndürülür ⇒ O(n) zaman. Puanlama: sayı 3, açıklama 4, memoization 3. {{neden: Kök çağrıyı iki alt çağrının toplamına ekleyerek bağıntıyı kur ¦ Bağıntıyı taban durumlardan başlayarak ileri doğru uygula ¦ Her alt problem bir kez çözüldüğünden doğrusal zamanı yaz}}
> Bu, dinamik programlamaya geçişin temel fikridir.

## orta

? coktan
T(n) = 2T(n/2) + n, T(1) = 1 için T(16) kaçtır?
- 32
- 64
- 96
- 256
* 80
> n log₂n + n = 16 · 4 + 16 = 80. {{neden: Bağıntının kapalı çözümünde verilen n değerini yerine koy}}

? coktan
{1, 3, 5, …, 31} (16 eleman) dizisinde özyinelemeli ikili aramayla 25 aranırsa fonksiyon toplam kaç kez çağrılır (mid = (lo + hi) / 2)?
* 4
- 3
- 5
- 2
- 16
> mid indisleri 7 (15), 11 (23), 13 (27), 12 (25): dört çağrı.

? coktan
Hızlı üs (h = us(b, e/2); tekse h·h·b, çiftse h·h) ile 2¹³ hesaplanırken kaç çağrı yapılır?
- 13
* 5
- 14
- 4
- 7
> e: 13, 6, 3, 1, 0.

? coktan
Hızlı üs fonksiyonu `return us(b, e/2) * us(b, e/2);` (değeri saklamadan) yazılırsa karmaşıklık ne olur?
- O(log e)
- O(e²)
* O(e)
- O(1)
- O(2^e)
> T(e) = 2T(e/2) + O(1) ⇒ O(e); hızlı üsün kazancı kaybolur. {{neden: Aynı alt çağrı iki kez yapıldığından yineleme bağıntısını kur ¦ Ana teoremi uygulayarak doğrusal karmaşıklığı bul}}

? coktan
Ana teoreme göre T(n) = 4T(n/2) + n bağıntısının çözümü nedir?
- Θ(n)
- Θ(n log n)
- Θ(n³)
* Θ(n²)
- Θ(log n)
> a = 4, b = 2, d = 1; log₂4 = 2 > 1 ⇒ Θ(n²). {{neden: Ana teorem parametrelerini bağıntıdan oku ¦ Kritik üssü d değeriyle karşılaştır ¦ Özyineleme baskın olduğu için ana teorem sonucunu yaz}}

? coktan
1 veya 2 basamak atlayarak 5 basamaklı merdiven kaç farklı yolla çıkılabilir?
- 5
- 6
- 10
- 13
* 8
> yol(n) = yol(n − 1) + yol(n − 2), yol(0) = yol(1) = 1 ⇒ 1, 1, 2, 3, 5, 8. {{neden: Son adımın bir veya iki basamak olmasına göre bağıntıyı kur ¦ Önceki iki terimi toplayarak istenen basamağa ulaş}}

? dy
Kuyruk özyinelemesi (özyinelemeli çağrının son işlem olduğu durum) doğrudan bir döngüye çevrilebilir.
= doğru
> Örneğin ebob(b, a % b).

? dy
Fibonacci'nin basit özyinelemeli sürümünün çağrı yığını derinliği (en fazla ek bellek) üstel büyür.
= yanlış
> Çağrı sayısı üsteldir ama aynı anda yığında en fazla n çerçeve bulunur (derinlik O(n)).

? klasik
T(n) = 2T(n/2) + n bağıntısını özyineleme ağacı yöntemiyle çözünüz; her seviyedeki iş miktarını ve seviye sayısını gösteriniz. T(1) = 1 için T(8)'i hesaplayınız.
= Kökte n iş; 1. seviyede 2 düğüm, her biri n/2 ⇒ toplam n; i. seviyede 2ⁱ düğüm × n/2ⁱ = n. Seviye sayısı log₂n + 1 (yapraklar dahil). Toplam ≈ n log₂n + n ⇒ O(n log n). T(8) = 8 · 3 + 8 = 32. Puanlama: seviye işi 4, seviye sayısı 3, sonuç 2, T(8) 1. {{neden: Özyineleme ağacının ilk iki seviyesindeki düğüm işlerini yaz ¦ Her seviyedeki toplam işi ve seviye sayısını genelleştir ¦ Seviye işini toplam seviye sayısıyla çarp ¦ Baskın terimi alıp Big-O karmaşıklığını yaz ¦ Bulunan kapalı ifadede n değerini yerine koy}}
> Her seviyede iş sabit kalıyorsa toplam = iş × seviye sayısı.

? klasik
Ana teoremi (basit hâli) yazınız ve şu bağıntılara uygulayınız: (a) T(n) = 2T(n/2) + n (b) T(n) = T(n/2) + 1 (c) T(n) = 4T(n/2) + n (d) T(n) = 2T(n/2) + n².
= T(n) = aT(n/b) + Θ(nᵈ): d > log_b a ⇒ Θ(nᵈ); d = log_b a ⇒ Θ(nᵈ log n); d < log_b a ⇒ Θ(n^(log_b a)). (a) log₂2 = 1 = d ⇒ Θ(n log n). (b) log₂1 = 0 = d ⇒ Θ(log n). (c) log₂4 = 2 > 1 ⇒ Θ(n²). (d) 2 > 1 ⇒ Θ(n²). Puanlama: teorem 2, her şık 2. {{neden: Ana teoremin ilk durum koşulunu yaz ¦ İlk durum sonucunu ve ikinci durum koşulunu yaz ¦ İkinci durum sonucunu ve üçüncü durum koşulunu yaz ¦ Üçüncü durum sonucunu yaz ¦ Kritik üssü hesaplayıp d ile karşılaştır ¦ Eşitlik durumuna göre ana teorem sonucunu yaz ¦ Kritik üssü hesaplayıp d ile karşılaştır ¦ Eşitlik durumuna göre ana teorem sonucunu yaz ¦ Kritik üssü hesaplayıp d ile karşılaştır ¦ Kritik üs büyük olduğundan üçüncü durumu uygula ¦ d değerini kritik üsle karşılaştır ¦ d büyük olduğundan ilk durumu uygula}}
> Ana teorem T(n − 1) biçimindeki bağıntılara uygulanmaz.

? klasik
Hızlı üs alma fonksiyonunu yazınız; yineleme bağıntısını kurunuz ve 2¹³ için çağrıları izleyerek sonucu bulunuz.
=
```c
long us(long b, int e) {
    if (e == 0)
        return 1;
    long h = us(b, e / 2);
    return (e % 2) ? h * h * b : h * h;
}
```
T(e) = T(e/2) + O(1) ⇒ O(log e). Çağrılar e = 13, 6, 3, 1, 0. Dönüşler: us(…, 0) = 1; e = 1: 1 · 1 · 2 = 2; e = 3: 2 · 2 · 2 = 8; e = 6: 8 · 8 = 64; e = 13: 64 · 64 · 2 = 8192. Puanlama: kod 4, bağıntı 2, izleme 3, sonuç 1.
> Basit üs 14 çağrı yapardı.

? klasik
Bir kümenin tüm alt kümelerini üreten özyinelemeli algoritmayı açıklayınız; {1, 2, 3} için alt küme sayısını bulup yineleme bağıntısını ve karmaşıklığını yazınız.
= Her eleman için iki seçenek: dahil et / etme. alt(S) = alt(S − {ilk}) ∪ {ilk eklenmiş hâlleri}. {1, 2, 3} için 2³ = 8 alt küme. T(n) = 2T(n − 1) + O(1) (her alt kümenin oluşturulması da sayılırsa O(n · 2ⁿ)) ⇒ üstel. Puanlama: algoritma 4, sayı 2, bağıntı ve karmaşıklık 4. {{neden: Her eleman için iki dal açıldığından yineleme bağıntısını kur ¦ Her adımda iş ikiye katlandığından karmaşıklık sınıfını belirt}}
> Çıktının kendisi üstel boyutta olduğu için daha hızlı bir algoritma olamaz.

? klasik
ebob fonksiyonunun özyinelemeli (kuyruk özyinelemeli) sürümünü yazıp döngülü sürüme çeviriniz. Kuyruk özyinelemesinin neden kolayca döngüye dönüştüğünü açıklayınız.
=
```c
int ebob(int a, int b) {
    return b == 0 ? a : ebob(b, a % b);
}
```
→
```c
int ebob2(int a, int b) {
    while (b) {
        int t = a % b;
        a = b;
        b = t;
    }
    return a;
}
```
Özyinelemeli çağrı son işlem olduğundan dönüşte yapılacak iş yoktur; parametrelerin yeni değerleri atanıp başa dönülmesi yeterlidir. Ek bellek O(log) → O(1) olur. Puanlama: iki sürüm 3+3, açıklama 4.
> fakt'taki n * fakt(n − 1) kuyruk özyinelemesi değildir; dönüşte çarpma yapılır.

## zor

? coktan
T(n) = T(n − 1) + n, T(1) = 1 için T(10) kaçtır?
* 55
- 10
- 45
- 100
- 1023
> 1 + 2 + … + 10 = 55. {{neden: Yinelemeyi açıp ardışık sayıların toplamını bul}}

? coktan
T(n) = T(n/2) + n bağıntısının çözümü nedir?
- O(n log n)
* O(n)
- O(log n)
- O(n²)
- O(log² n)
> n + n/2 + n/4 + … ≤ 2n. {{neden: Bağıntıyı açıp geometrik seriyi üstten sınırla}}

? coktan
Ana teoreme göre T(n) = 8T(n/2) + n² bağıntısının çözümü nedir?
- Θ(n²)
- Θ(n² log n)
* Θ(n³)
- Θ(n⁸)
- Θ(n log n)
> log₂8 = 3 > 2 ⇒ Θ(n³) (standart böl-yönet matris çarpımı). {{neden: Ana teoremdeki kritik üssü d ile karşılaştır ¦ Kritik üs büyük olduğundan ana teorem sonucunu yaz}}

? coktan
Strassen matris çarpımı T(n) = 7T(n/2) + Θ(n²) bağıntısına sahiptir. Çözümü nedir?
- Θ(n³)
- Θ(n² log n)
- Θ(n²)
* Θ(n^log₂7) ≈ Θ(n^2,81)
- Θ(7ⁿ)
> log₂7 ≈ 2,81 > 2. {{neden: Kritik üssü d ile karşılaştırarak özyinelemenin baskın olduğunu göster}}

? coktan
10 basamaklı merdiven 1 veya 2 basamak atlanarak kaç yolla çıkılır?
- 55
- 144
- 34
- 100
* 89
> Fibonacci dizisinin 11. terimi (yol(0) = yol(1) = 1).

? coktan
Bir bağlı listeyi özyinelemeyle gezen fonksiyon 1 000 000 elemanlı listede çalıştırılırsa en olası sorun nedir?
* Çağrı yığını taşar (stack overflow)
- Sonuç yanlış çıkar
- Bellek sızıntısı
- Sonsuz döngü
- Derleme hatası
> Derinlik n olduğu için yığın sınırı aşılır.

? dy
T(n) = 2T(n/2) + O(n log n) bağıntısının çözümü O(n log n)'dir.
= yanlış
> Her seviyede yaklaşık n log n iş ve log n seviye vardır ⇒ O(n log² n).

? klasik
Fibonacci'yi (a) basit özyineleme, (b) memoization, (c) döngü ile yazınız ve zaman/bellek karmaşıklıklarını karşılaştırınız.
= (a) fib(n) = fib(n − 1) + fib(n − 2): zaman O(φⁿ) üstel, bellek O(n) (derinlik). (b) memo dizisinde hesaplananlar saklanır: zaman O(n), bellek O(n). (c) a, b iki değişkenle n adım: zaman O(n), bellek O(1). Puanlama: üç sürüm 2'şer, karşılaştırma 4.
> Aynı problem için karmaşıklık üstelden doğrusala iner.

? klasik
Aşağıdaki fonksiyonun yineleme bağıntısını yazınız ve çözünüz.
```c
int f(int n) {
    if (n <= 1) return 1;
    int s = 0;
    for (int i = 0; i < n; i++) s += i;
    return f(n / 2) + f(n / 2) + s;
}
```
= Her çağrıda O(n) döngü ve n/2 boyutlu iki çağrı: T(n) = 2T(n/2) + O(n) ⇒ O(n log n). (f(n/2) bir kez hesaplanıp iki kez kullanılsaydı T(n) = T(n/2) + O(n) = O(n) olurdu.) Puanlama: bağıntı 5, çözüm 3, iyileştirme yorumu 2. {{neden: Döngü maliyetini ve özyinelemeli çağrıları bağıntıda birleştir ¦ Ana teoremi uygulayarak karmaşıklığı bul}}
> Aynı özyinelemeli çağrıyı iki kez yapmak bağıntıdaki a katsayısını iki katına çıkarır.

? klasik
Bir dizideki en büyük ve en küçük elemanı böl ve yönet ile aynı anda bulan fonksiyonun karşılaştırma sayısını hesaplayınız (n = 2ᵏ). Doğrusal yöntemin 2(n − 1) karşılaştırmasıyla karşılaştırınız.
= C(2) = 1, C(n) = 2C(n/2) + 2 (iki alt sonucun enb'leri ve enk'leri karşılaştırılır). Çözüm: C(n) = 3n/2 − 2. Örn. n = 8: 2C(4) + 2 = 2(2 · 1 + 2) + 2 = 10 = 3 · 8/2 − 2. Doğrusal yöntem 2(n − 1) = 14. Böl-yönet ≈ %25 daha az karşılaştırma yapar. Puanlama: bağıntı 4, çözüm 3, karşılaştırma 3. {{neden: Yineleme bağıntısının kapalı çözümünü yaz ¦ Bağıntıyı ve kapalı formülü aynı n değerinde doğrula ¦ Aynı n değerini doğrusal yöntem formülünde yerine koy}}
> İkişerli karşılaştırma tekniği aynı sonucu döngüyle de verir.

? klasik
Özyinelemeli bir fonksiyonu (ör. ikili ağacın düğüm sayısı veya dizi toplamı) açık bir yığın kullanarak döngüye çeviriniz; dizideki elemanları özyinelemesiz toplayan "yığın tabanlı" bir sürümü sözde kodla yazınız ve neden işe yaradığını açıklayınız.
= Yığına (0, n − 1) aralığı push edilir. Yığın boşalana kadar: (l, r) pop; l == r ise toplam += a[l]; değilse m = (l + r)/2, (l, m) ve (m + 1, r) push. Çağrı yığınının yaptığı iş (hangi alt problemlerin beklediğini hatırlamak) açık yığınla yapılır; sonuç aynıdır ve derinlik sınırı programcının kontrolündedir. Puanlama: sözde kod 6, açıklama 4.
> Derleyiciler özyinelemeyi tam olarak bu şekilde, yığın çerçeveleriyle gerçekleştirir.

? klasik
T(n) = 3T(n/4) + n bağıntısını ana teoremle çözünüz ve özyineleme ağacındaki seviye işlerinin geometrik olarak azaldığını gösteriniz.
= a = 3, b = 4, d = 1; log₄3 ≈ 0,79 < 1 ⇒ Θ(n). Ağaç: seviye 0'da n, seviye 1'de 3 · n/4 = 3n/4, seviye 2'de 9n/16, … oran 3/4 < 1 olan geometrik seri ⇒ toplam ≤ n / (1 − 3/4) = 4n ⇒ Θ(n). Puanlama: ana teorem 4, seviye işleri 4, toplam 2. {{neden: Ana teorem parametrelerini bağıntıdan çıkar ¦ Kritik üssü d değeriyle karşılaştır ¦ d büyük olduğundan ana teorem sonucunu yaz ¦ Azalan geometrik seri toplam formülünü uygula ¦ Sabit çarpanı atıp asimptotik sonucu yaz}}
> Kökteki iş baskınsa çözüm kökün işiyle aynı mertebededir.

? klasik
Bir string'in tüm permütasyonlarını üreten özyinelemeli algoritmanın yineleme bağıntısını kurup karmaşıklığını bulunuz; "abcd" için kaç permütasyon üretilir?
=
```tahta
Her konuma n seçenek var, geriye n − 1 karakterin permütasyonları kalıyor :: T(n) = n · T(n − 1) + O(n)
Bağıntıyı aç: çarpanlar faktöriyel oluşturur :: çağrıların maliyeti O(n!)
n! permütasyonun her birini yazmak O(n) sürer :: toplam O(n · n!)
Verilen dizge için faktöriyel al :: "abcd": 4! = 24
```
Puanlama: bağıntı 4, çözüm 4, sayı 2.
> Faktöriyel büyüme üstelden bile hızlıdır; n = 12 için ≈ 479 milyon permütasyon.

## kolay

? klasik
Hanoi kuleleri probleminin hamle sayısı için yineleme bağıntısını kurunuz ve açarak çözünüz; 10 disk için hamle sayısını bulunuz.
= n diski taşımak için n − 1 diski iki kez taşıyıp bir hamle yapılır: T(n) = 2T(n − 1) + 1, T(1) = 1. Açılım: T(n) = 2ⁿ⁻¹T(1) + 2ⁿ⁻² + … + 1 = 2ⁿ − 1 ⇒ O(2ⁿ). 10 disk: 1023 hamle. Puanlama: bağıntı 4, çözüm 4, sayı 2. {{neden: Bağıntıyı yineleyerek aç ve geometrik seriyi topla ¦ Sabit terimi atıp üstel karmaşıklığı yaz}}
> Disk sayısı bir artınca hamle sayısı yaklaşık iki katına çıkar.

? klasik
Bir string'i özyinelemeli olarak ters yazdıran fonksiyonu yazınız (yazdır(s) = önce s+1'i yazdır, sonra s[0]); yineleme bağıntısını ve ek bellek kullanımını belirtiniz.
=
```c
void tersYaz(const char *s) {
    if (*s == '\0')
        return;
    tersYaz(s + 1);
    putchar(*s);
}
```
T(n) = T(n − 1) + O(1) ⇒ O(n) zaman; derinlik n ⇒ O(n) ek bellek. "abc" → "cba". Puanlama: fonksiyon 5, bağıntı 3, bellek 2.
> Yazdırma çağrıdan sonra yapıldığı için karakterler ters sırada çıkar.

## orta

? klasik
Aşağıdaki fonksiyonun yineleme bağıntısını kurup çözünüz.
```c
int g(int n) {
    if (n <= 1) return 1;
    return g(n - 1) + g(n - 1);
}
```
Aynı değeri çok daha hızlı hesaplayan bir sürüm öneriniz.
= T(n) = 2T(n − 1) + O(1) ⇒ O(2ⁿ); g(n) = 2ⁿ⁻¹ döndürür. İyileştirme:
```c
int g2(int n) {
    if (n <= 1)
        return 1;
    return 2 * g2(n - 1);
}
```
⇒ T(n) = T(n − 1) + O(1) = O(n) (ya da doğrudan 1 << (n − 1), O(1)). Puanlama: bağıntı 3, çözüm 3, iyileştirme 4.
> Aynı çağrıyı iki kez yapmak yerine sonucu bir kez hesaplayıp kullanmak karmaşıklığı üstelden doğrusala indirir.
