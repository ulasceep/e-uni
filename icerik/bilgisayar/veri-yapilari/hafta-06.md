# 6. Hafta: Özyineleme (Recursion)

## kolay

? coktan
Özyinelemeli bir fonksiyonun sonsuza kadar çalışmasını önleyen kısım hangisidir?
- Özyinelemeli çağrı
* Taban durum (base case)
- Global değişken
- Döngü
- Dönüş tipi
> Taban durum, fonksiyonun kendini çağırmadan doğrudan sonuç döndürdüğü durumdur.

? coktan
Aşağıdaki fonksiyon f(4) için ne döndürür?
```c
int f(int n) {
    if (n == 0) return 1;
    return n * f(n - 1);
}
```
- 4
- 10
* 24
- 16
- 1
> f(4) = 4·3·2·1·1 = 24; fonksiyon faktöriyel hesaplar.

? coktan
Özyinelemeli çağrılar sırasında her çağrının yerel değişkenleri ve dönüş adresi nerede saklanır?
- Heap bellekte
* Çağrı yığınında (call stack)
- Disk üzerinde
- Global değişkenlerde
- İşlemci önbelleğinde kalıcı olarak
> Her çağrı için çağrı yığınına bir çerçeve (stack frame) eklenir.

? coktan
Aşağıdaki fonksiyon g(5) için ne döndürür?
```c
int g(int n) {
    if (n <= 0) return 0;
    return n + g(n - 2);
}
```
- 15
* 9
- 6
- 5
- 8
> g(5) = 5 + g(3) = 5 + 3 + g(1) = 5 + 3 + 1 + g(−1) = 9.

? coktan
Taban durumu olmayan özyinelemeli bir fonksiyon çalıştırıldığında genellikle ne olur?
- Derleme hatası verir
* Yığın taşması (stack overflow) hatası oluşur
- 0 döndürür
- Program sonsuza kadar hata vermeden çalışır
- İşletim sistemi fonksiyonu döngüye çevirir
> Her çağrı yığında yer kaplar; sınırsız çağrı yığın belleğini tüketir.

? dy
Özyinelemeli faktöriyel hesabı f(n) için n + 1 adet fonksiyon çağrısı yapar.
= doğru
> f(n), f(n−1), …, f(0) çağrılır: toplam n + 1 çağrı.

? dy
Özyinelemeli çözümler her zaman döngüyle yazılan çözümlerden daha hızlıdır.
= yanlış
> Özyineleme çağrı maliyeti ve yığın kullanımı getirir; çoğu zaman eşdeğer döngü daha hızlıdır.

? klasik
Bir tam sayının basamaklarının toplamını özyinelemeli olarak hesaplayan fonksiyonu yazınız. Taban durumunu ve özyinelemeli adımı belirtiniz.
= toplam(n): n < 10 ise n döndür (taban durum). Değilse (n % 10) + toplam(n / 10) döndür (özyinelemeli adım: son basamak + geri kalan sayının basamak toplamı). Örnek: toplam(472) = 2 + toplam(47) = 2 + 7 + toplam(4) = 13. Basamak sayısı d ise O(d) = O(log n) çağrı. Puanlama: doğru taban durum (3), doğru özyinelemeli adım (5), örnek veya karmaşıklık (2).
> Negatif sayılar için mutlak değer alınması ayrıca belirtilebilir.

## orta

? coktan
Naif özyinelemeli Fibonacci (fib(n) = fib(n−1) + fib(n−2)) fonksiyonunun zaman karmaşıklığı yaklaşık nedir?
- O(n)
- O(n log n)
- O(n²)
* O(2ⁿ) (daha kesin olarak O(φⁿ), φ ≈ 1,618)
- O(log n)
> Çağrı ağacı her seviyede yaklaşık ikiye dallanır; aynı alt problemler tekrar tekrar hesaplanır.

? coktan
T(n) = T(n − 1) + 1, T(0) = 1 bağıntısının çözümü nedir?
- O(1)
- O(log n)
* O(n)
- O(n²)
- O(2ⁿ)
> Her adımda n bir azalır ve sabit iş yapılır: n adım.

? coktan
T(n) = T(n/2) + 1, T(1) = 1 bağıntısının çözümü nedir?
- O(1)
* O(log n)
- O(n)
- O(n log n)
- O(√n)
> Problem her adımda yarıya iner; log₂ n adımda tabana ulaşılır (ikili aramanın bağıntısı).

? coktan
Aşağıdaki fonksiyonun h(3) için ekrana yazdırdığı çıktı nedir?
```c
void h(int n) {
    if (n == 0) return;
    h(n - 1);
    printf("%d ", n);
}
```
- 3 2 1
* 1 2 3
- 3 2 1 0
- 0 1 2 3
- 3
> printf özyinelemeli çağrıdan sonra olduğu için en derindeki çağrı (n=1) önce yazar.

? coktan
Memoization (önbelleğe alma) kullanılarak yazılan özyinelemeli Fibonacci fonksiyonunun zaman karmaşıklığı nedir?
- O(2ⁿ)
- O(n²)
* O(n)
- O(log n)
- O(1)
> Her fib(k) yalnızca bir kez hesaplanır ve saklanır; n farklı alt problem vardır.

? dy
Kuyruk özyinelemesinde (tail recursion) özyinelemeli çağrı, fonksiyonun yaptığı son işlemdir.
= doğru
> Çağrıdan sonra yapılacak iş kalmadığından derleyici bunu döngüye çevirebilir (tail call optimization).

? dy
return n * f(n − 1); şeklindeki faktöriyel fonksiyonu kuyruk özyinelemelidir.
= yanlış
> Çağrı döndükten sonra n ile çarpma yapılır; son işlem çarpmadır, çağrı değil.

? klasik
x^n değerini O(log n) çarpma ile hesaplayan özyinelemeli bir fonksiyon yazınız ve karmaşıklığını bağıntı kurarak gösteriniz.
= us(x, n): n == 0 ise 1. y = us(x, n/2) hesaplanır. n çift ise y·y, tek ise x·y·y döndürülür. Bağıntı: T(n) = T(n/2) + O(1) → T(n) = O(log n). Önemli: y yalnızca bir kez hesaplanmalıdır; us(x,n/2)·us(x,n/2) yazılırsa T(n) = 2T(n/2) + 1 = O(n) olur. Puanlama: doğru algoritma (5), tek/çift ayrımı (2), bağıntı ve çözüm (3).
> Bu yöntem "hızlı üs alma" veya "kare alarak üs alma" olarak bilinir.

## zor

? coktan
T(n) = 2T(n/2) + n bağıntısının çözümü nedir?
- O(n)
* O(n log n)
- O(n²)
- O(log n)
- O(n² log n)
> Master teoremi: a = 2, b = 2, f(n) = n = n^(log_b a); ikinci durum → Θ(n log n). Merge sort un bağıntısıdır.

? coktan
T(n) = 2T(n − 1) + 1, T(0) = 0 bağıntısının çözümü nedir?
- O(n)
- O(n²)
* O(2ⁿ)
- O(n log n)
- O(n!)
> Açılım: T(n) = 2ⁿ − 1. Hanoi kuleleri probleminin hamle sayısıdır.

? coktan
Aşağıdaki fonksiyonun çağrı sayısı n için nasıl büyür?
```c
int f(int n) {
    if (n <= 1) return 1;
    return f(n / 2) + f(n / 2);
}
```
- O(log n)
* O(n)
- O(n log n)
- O(2ⁿ)
- O(1)
> T(n) = 2T(n/2) + 1 → Θ(n). Aynı çağrı iki kez yapıldığı için log n yerine n olur.

? coktan
n disk için Hanoi kuleleri probleminin en az hamle sayısı nedir?
- n²
- 2n − 1
* 2ⁿ − 1
- n!
- 2ⁿ⁻¹
> Üstteki n−1 diski yardımcıya taşı (T(n−1)), en büyüğü taşı (1), n−1 diski üstüne taşı (T(n−1)): T(n) = 2T(n−1) + 1.

? coktan
Derinliği n olan doğrusal bir özyinelemenin (ör. f(n) → f(n−1)) çağrı yığını için ek alan karmaşıklığı nedir?
- O(1)
- O(log n)
* O(n)
- O(n²)
- O(2ⁿ)
> Aynı anda yığında n çerçeve bulunur; her biri sabit alan kullanır.

? dy
Naif özyinelemeli Fibonacci fonksiyonu zaman olarak üstel olsa da çağrı yığını derinliği yalnızca O(n) dir.
= doğru
> Çağrı ağacında herhangi bir anda yalnızca kökten yaprağa giden yol yığındadır; bu yol en fazla n uzunluktadır.

? dy
T(n) = 3T(n/2) + n bağıntısının çözümü Θ(n log n) dir.
= yanlış
> a = 3, b = 2: n^(log₂3) ≈ n^1,585, f(n) = n bundan polinom olarak küçüktür; Master teoremi 1. durum → Θ(n^log₂3).

? klasik
Bir dizinin tüm permütasyonlarını yazdıran özyinelemeli algoritmayı açıklayınız. Algoritmanın zaman karmaşıklığını ve çağrı yığını derinliğini belirtiniz.
= perm(a, k): k == n ise a yazdırılır. Değilse i = k … n−1 için: a[k] ile a[i] yer değiştirilir, perm(a, k+1) çağrılır, sonra a[k] ile a[i] geri değiştirilir (geri izleme). n! permütasyon üretilir ve her birinin yazdırılması O(n) sürer: toplam O(n·n!). Çağrı yığını derinliği n (her seviyede k bir artar), ek alan O(n). Puanlama: doğru takas-özyineleme-geri alma (5), taban durum (1), zaman karmaşıklığı (2), yığın derinliği (2).
> Geri değiştirme (backtrack) adımı unutulursa bazı permütasyonlar tekrar eder, bazıları hiç üretilmez.
