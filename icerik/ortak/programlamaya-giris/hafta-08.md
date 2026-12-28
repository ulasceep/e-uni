# 8. Hafta: Özyinelemeli Fonksiyonlar

## kolay

? coktan
Özyinelemeli bir fonksiyonun sonsuza kadar kendini çağırmasını engelleyen kısım hangisidir?
- Özyinelemeli adım
* Temel durum (base case)
- Prototip
- Global değişken
- return tipi
> Temel durum, özyinelemeli çağrı yapmadan doğrudan sonuç döndürür.

? coktan
`long fakt(int n) { return n <= 1 ? 1 : n * fakt(n - 1); }` için fakt(5) kaçtır?
- 24
- 15
* 120
- 720
- 5
> 5 · 4 · 3 · 2 · 1 = 120. {{neden: Özyineleme taban duruma inene dek n değerlerini çarp}}

? coktan
`int topla(int n) { return n == 0 ? 0 : n + topla(n - 1); }` için topla(10) kaçtır?
- 45
- 10
- 100
* 55
- 50
> 10 + 9 + … + 1 + 0 = 55. {{neden: Özyineleme sıfıra inene dek azalan n değerlerini topla}}

? coktan
`int us(int b, int e) { return e == 0 ? 1 : b * us(b, e - 1); }` için us(2, 5) kaçtır?
- 10
- 25
- 16
- 64
* 32
> 2⁵ = 32. {{neden: Üs sıfır olana dek tabanı kendisiyle çarp}}

? coktan
Temel durumu olmayan özyinelemeli bir fonksiyon çağrıldığında genellikle ne olur?
* Yığın taşması (stack overflow) ile program çöker
- Derleme hatası
- 0 döndürür
- Fonksiyon bir kez çalışır
- Sonsuz döngüye girer ama bellek harcamaz
> Her çağrı yığında yer kapladığından bellek tükenir.

? coktan
`int fib(int n) { return n < 2 ? n : fib(n - 1) + fib(n - 2); }` için fib(6) kaçtır?
- 5
* 8
- 13
- 6
- 21
> 0, 1, 1, 2, 3, 5, 8 ⇒ fib(6) = 8. {{neden: Önceki iki terimi toplayarak Fibonacci dizisini ilerlet ¦ Dizinin altıncı indeksindeki terimi oku}}

? dy
Her özyinelemeli fonksiyon döngü kullanılarak da yazılabilir.
= doğru
> Gerekirse açık bir yığın veri yapısı kullanılarak her özyineleme yinelemeye çevrilebilir.

? dy
Özyinelemeli çağrılar sırasında her çağrının kendi parametre ve yerel değişkenleri vardır.
= doğru
> Her çağrı yığında ayrı bir çerçeve açar.

? klasik
n'inci faktöriyeli hesaplayan özyinelemeli fonksiyonu yazınız. fakt(4) çağrısının çağrı ve dönüş adımlarını gösteriniz.
=
```c
long fakt(int n) {
    if (n <= 1)
        return 1;
    return n * fakt(n - 1);
}
```
fakt(4) = 4 · fakt(3) → 3 · fakt(2) → 2 · fakt(1) → 1 (temel durum); dönüş: fakt(2) = 2, fakt(3) = 6, fakt(4) = 24. Puanlama: fonksiyon 5, izleme 5.
> Önce çağrılar derinleşir, sonra sonuçlar geriye doğru hesaplanır.

? klasik
1'den n'e kadar sayıların toplamını özyinelemeli olarak hesaplayan fonksiyonu yazınız ve temel durumunu belirtiniz.
=
```c
int topla(int n) {
    if (n == 0)
        return 0;
    return n + topla(n - 1);
}
```
Temel durum: n = 0 için 0 döndürmek. topla(5) = 15. Puanlama: temel durum 4, özyineleme 4, örnek 2.
> Aynı sonuç n(n + 1)/2 formülüyle tek adımda bulunur.

? klasik
Özyinelemeli bir fonksiyonun iki temel parçasını yazarak açıklayınız ve bir örnek üzerinde gösteriniz.
= Temel durum: problemin özyinelemesiz çözüldüğü en küçük hâli (fakt'ta n ≤ 1 → 1). Özyinelemeli adım: problemi küçültüp fonksiyonu yeniden çağırmak (n · fakt(n − 1)); her çağrı temel duruma yaklaşmalıdır. Puanlama: iki parça 3+3, örnek 4.
> Her iki parça da doğru olmadıkça fonksiyon ya sonsuz çağrı yapar ya da yanlış sonuç verir.

? klasik
Bir tabanın tam sayı kuvvetini (bᵉ, e ≥ 0) hesaplayan özyinelemeli fonksiyonu yazınız. us(3, 4) değerini adımlarıyla bulunuz.
=
```c
int us(int b, int e) {
    if (e == 0)
        return 1;
    return b * us(b, e - 1);
}
```
us(3, 4) = 3 · us(3, 3) = 3 · 3 · us(3, 2) = … = 3 · 3 · 3 · 3 · 1 = 81. Puanlama: fonksiyon 6, adımlar 3, sonuç 1.
> b⁰ = 1 olduğu için temel durum e = 0'dır.

? klasik
Aşağıdaki iki fonksiyonun geri(3) ve ileri(3) için çıktılarını bulunuz ve farkın nedenini açıklayınız.
```c
void geri(int n) { if (n == 0) return; printf("%d ", n); geri(n - 1); }
void ileri(int n) { if (n == 0) return; ileri(n - 1); printf("%d ", n); }
```
= geri(3): 3 2 1. ileri(3): 1 2 3. geri'de yazdırma çağrıdan önce olduğu için iniş sırasında yazılır; ileri'de çağrıdan sonra olduğu için en içteki çağrı (n = 1) önce biter, yazdırmalar dönüşte yapılır. Puanlama: çıktılar 3+3, açıklama 4.
> Özyinelemeli çağrıdan sonraki işler ters sırayla yürütülür.

? klasik
Bir sayının basamakları toplamını bulan özyinelemeli fonksiyonu yazınız ve bt(4721) değerini adımlarıyla bulunuz.
=
```c
int bt(int n) {
    if (n < 10)
        return n;
    return n % 10 + bt(n / 10);
}
```
bt(4721) = 1 + bt(472) = 1 + 2 + bt(47) = 1 + 2 + 7 + bt(4) = 1 + 2 + 7 + 4 = 14. Puanlama: fonksiyon 6, adımlar 3, sonuç 1.
> Tek basamaklı sayı temel durumdur.

## orta

? coktan
`int fib(int n) { return n < 2 ? n : fib(n - 1) + fib(n - 2); }` için fib(5) çağrıldığında fib fonksiyonu toplam kaç kez çağrılır (ilk çağrı dahil)?
- 5
- 8
* 15
- 25
- 10
> Çağrı sayısı C(n) = C(n − 1) + C(n − 2) + 1: C(0) = C(1) = 1, C(2) = 3, C(3) = 5, C(4) = 9, C(5) = 15.

? coktan
Aşağıdaki fonksiyonun yaz(5) için çıktısı nedir?
```c
void yaz(int n) {
    if (n > 0) { printf("%d ", n); yaz(n - 2); printf("%d ", n); }
}
```
- 5 3 1
- 1 3 5
- 5 3 1 3 5
* 5 3 1 1 3 5
- 5 4 3 2 1
> İnişte 5 3 1, dönüşte 1 3 5 yazılır.

? coktan
`void ikili(int n) { if (n > 1) ikili(n / 2); printf("%d", n % 2); }` için ikili(13) ne yazar?
- 1011
- 13
- 0110
- 1110
* 1101
> Önce n/2'ler için çağrı yapılır, kalanlar dönüşte en anlamlı basamaktan başlayarak yazılır.

? coktan
`int ebob(int a, int b) { return b == 0 ? a : ebob(b, a % b); }` için ebob(252, 105) kaçtır?
* 21
- 7
- 42
- 105
- 3
> (252, 105) → (105, 42) → (42, 21) → (21, 0) ⇒ 21.

? coktan
3 diskli Hanoi kulesi probleminin çözümü en az kaç hamle gerektirir?
- 3
* 7
- 6
- 8
- 9
> 2ⁿ − 1 = 7. {{neden: Hanoi kulesi en az hamle formülünde n yerine koy}}

? coktan
`int f(int n) { if (n <= 0) return 0; return n % 2 + f(n / 2); }` için f(13) kaçtır?
- 4
- 13
* 3
- 1
- 6
> 13 = 1101₂; fonksiyon ikili gösterimdeki 1'leri sayar: 3.

? dy
Özyinelemeli Fibonacci fonksiyonu aynı değerleri defalarca yeniden hesapladığı için büyük n'lerde çok yavaştır.
= doğru
> Çağrı sayısı n ile üstel olarak artar; döngüyle çözüm doğrusal zamandadır.

? dy
Özyinelemeli çözüm her zaman aynı işi yapan döngüden daha az bellek kullanır.
= yanlış
> Her özyinelemeli çağrı yığında yeni bir çerçeve açar; döngü genellikle sabit bellekle çalışır.

? klasik
Öklid algoritmasını özyinelemeli olarak yazınız ve ebob(252, 105) çağrısını adım adım izleyiniz.
=
```c
int ebob(int a, int b) {
    if (b == 0)
        return a;
    return ebob(b, a % b);
}
```
ebob(252, 105) → ebob(105, 42) → ebob(42, 21) → ebob(21, 0) → 21. Puanlama: fonksiyon 5, izleme 4, sonuç 1.
> Son çağrının sonucu doğrudan yukarı aktarıldığı için bu bir kuyruk özyinelemesidir.

? klasik
Bir sayıyı ikili tabanda yazdıran özyinelemeli fonksiyonu yazınız ve ikili(45) çıktısını açıklayınız.
=
```c
void ikili(int n) {
    if (n > 1)
        ikili(n / 2);
    printf("%d", n % 2);
}
```
45 → 22 → 11 → 5 → 2 → 1; kalanlar dönüşte 1, 0, 1, 1, 0, 1 sırasıyla yazılır ⇒ 101101. Puanlama: fonksiyon 5, açıklama 3, sonuç 2.
> Döngüyle yazarken kalanları dizide saklayıp ters çevirmek gerekirdi; özyineleme bunu kendiliğinden yapar.

? klasik
Fibonacci'nin özyinelemeli ve döngülü sürümlerini yazınız. fib(5) için özyinelemeli sürümde kaç çağrı yapıldığını bulup iki sürümü verimlilik açısından karşılaştırınız.
= Özyinelemeli:
```c
int fib(int n) {
    if (n < 2)
        return n;
    return fib(n - 1) + fib(n - 2);
}
```
Döngülü:
```c
int a = 0, b = 1;
for (i = 0; i < n; i++) {
    t = a + b;
    a = b;
    b = t;
}
return a;
```
fib(5) için 15 çağrı yapılır (fib(3) 2 kez, fib(2) 3 kez hesaplanır). Özyinelemeli sürümün çağrı sayısı üstel artar; döngülü sürüm n adımda biter ve sabit bellek kullanır. Puanlama: iki sürüm 3+3, çağrı sayısı 2, karşılaştırma 2.
> Aynı alt problemlerin tekrar çözülmesi, özyinelemenin en yaygın verimsizliğidir.

? klasik
2 diskli Hanoi kulesi için `hanoi(2, 'A', 'C', 'B')` çağrısının ürettiği hamleleri yazınız (fonksiyon: n − 1 diski yardımcıya, en büyüğü hedefe, n − 1 diski hedefe). 4 disk için hamle sayısını bulunuz.
= Hamleler: A→B, A→C, B→C. Hamle sayısı H(n) = 2H(n − 1) + 1, H(1) = 1 ⇒ H(n) = 2ⁿ − 1; 4 disk için 15. Puanlama: hamleler 5, formül 3, 4 disk 2. {{neden: Üç adımlı algoritmadan özyineleme bağıntısını kur ¦ Kapalı formülü elde edip dört disk için değerlendir}}
> Hanoi, özyinelemenin döngüyle yazmaktan çok daha doğal olduğu klasik bir örnektir.

? klasik
Bir sayının basamak sayısını döndüren özyinelemeli fonksiyonu yazınız. bsay(5) ve bsay(98765) değerlerini veriniz.
=
```c
int bsay(int n) {
    if (n < 10)
        return 1;
    return 1 + bsay(n / 10);
}
```
bsay(5) = 1, bsay(98765) = 5. Puanlama: temel durum 3, özyineleme 4, değerler 3.
> Her çağrı sayıdan bir basamak atar.

? klasik
Aşağıdaki özyinelemeli fonksiyondaki hatayı bulunuz, ne olacağını açıklayınız ve düzeltiniz.
```c
int topla(int n) {
    return n + topla(n - 1);
}
```
= Temel durum yoktur: topla(3) → topla(2) → topla(1) → topla(0) → topla(−1) … sonsuza kadar devam eder, yığın taşar ve program çöker. Düzeltme:
```c
if (n <= 0)
    return 0;
return n + topla(n - 1);
```
Puanlama: hatanın tespiti 3, sonuç açıklaması 3, düzeltme 4.
> Temel durum, özyinelemenin olmazsa olmazıdır.

## zor

? coktan
`int g(int n) { if (n <= 1) return 1; return g(n - 1) + g(n - 2) + 1; }` için g(4) kaçtır?
- 5
- 7
- 11
* 9
- 15
> g(0) = g(1) = 1, g(2) = 3, g(3) = 5, g(4) = 9. {{neden: Taban değerlerden başlayarak özyineleme bağıntısıyla sırayla ilerle}}

? coktan
Aşağıdaki fonksiyon için h(99) kaçtır?
```c
int h(int n) {
    if (n > 100) return n - 10;
    return h(h(n + 11));
}
```
- 89
- 100
- 99
- 110
* 91
> h(99) = h(h(110)) = h(100) = h(h(111)) = h(101) = 91. (Bu fonksiyon n ≤ 100 için her zaman 91 döndürür.) {{neden: Koşula göre iç çağrıları adım adım açıp indirge ¦ }}

? coktan
`int q(int a, int b) { if (a < b) return 0; return 1 + q(a - b, b); }` için q(17, 5) neyi ve kaçı hesaplar?
* Tam sayı bölümünü, 3
- Kalanı, 2
- Çarpımı, 85
- Farkı, 12
- EBOB'u, 1
> Tekrarlı çıkarma ile bölme: 17 → 12 → 7 → 2, üç çıkarma ⇒ 3.

? coktan
Hızlı üs fonksiyonunda `hus(b, e)` için e çiftse `h * h`, tekse `h * h * b` (h = hus(b, e / 2)) döndürülüyor. hus(3, 5) kaçtır ve yaklaşık kaç özyinelemeli çağrı yapılır?
- 125, 5
* 243, yaklaşık log₂5 + 1 ≈ 3–4
- 243, 5
- 81, 2
- 15, 3
> 3⁵ = 243; e her seferinde yarıya indiği için çağrı sayısı logaritmiktir (e: 5 → 2 → 1 → 0).

? coktan
Aşağıdaki fonksiyon pal("kayak", 0, 4) ve pal("kayik", 0, 4) için ne döndürür?
```c
int pal(char *s, int i, int j) {
    if (i >= j) return 1;
    if (s[i] != s[j]) return 0;
    return pal(s, i + 1, j - 1);
}
```
- 0 ve 0
- 1 ve 1
* 1 ve 0
- 0 ve 1
- Derleme hatası
> "kayak" baştan ve sondan aynı okunur (palindrom); "kayik"te s[1] = 'a' ile s[3] = 'i' farklıdır.

? coktan
Ackermann fonksiyonu A(0, n) = n + 1, A(m, 0) = A(m − 1, 1), A(m, n) = A(m − 1, A(m, n − 1)) ile tanımlanır. A(2, 3) kaçtır?
- 7
- 11
- 29
* 9
- 5
> A(1, n) = n + 2 ve A(2, n) = 2n + 3 olduğundan A(2, 3) = 9.

? dy
Özyinelemeli çağrıdan sonra hiçbir işlem yapılmayan (sonucun doğrudan döndürüldüğü) özyinelemeye kuyruk özyinelemesi denir ve derleyiciler bunu döngüye çevirebilir.
= doğru
> ebob(b, a % b) kuyruk özyinelemesidir; fakt'taki n · fakt(n − 1) değildir, çünkü dönüşte çarpma yapılır.

? klasik
fib(n) çağrısındaki toplam çağrı sayısı C(n) için bir özyineleme bağıntısı yazınız (C(0) = C(1) = 1). C(5) ve C(6)'yı hesaplayınız ve neden üstel büyüdüğünü açıklayınız.
= C(n) = C(n − 1) + C(n − 2) + 1. C(2) = 3, C(3) = 5, C(4) = 9, C(5) = 15, C(6) = 25. Her çağrı iki yeni çağrı açar ve aynı alt problemler tekrar tekrar çözülür; çağrı sayısı yaklaşık Fibonacci sayıları gibi (≈ 1,618ⁿ) büyür. Puanlama: bağıntı 3, hesaplar 4, açıklama 3. {{neden: İki alt çağrının toplamına mevcut çağrıyı ekle ¦ Taban durumlardan başlayarak bağıntıyı sırayla uygula}}
> Sonuçları bir dizide saklamak (memoization) çağrı sayısını n'e indirir.

? klasik
Hızlı üs alma fonksiyonunu özyinelemeli yazınız (e çiftse bᵉ = (b^(e/2))², tekse b · (b^(e/2))²). hus(3, 5) çağrısını izleyiniz ve bu yöntemin basit özyinelemeye göre avantajını belirtiniz.
=
```c
int hus(int b, int e) {
    if (e == 0)
        return 1;
    int h = hus(b, e / 2);
    return (e % 2) ? h * h * b : h * h;
}
```
İzleme: hus(3, 5) → hus(3, 2) → hus(3, 1) → hus(3, 0) = 1; hus(3, 1) = 1 · 1 · 3 = 3; hus(3, 2) = 9; hus(3, 5) = 81 · 3 = 243. Basit sürüm e çağrı, hızlı sürüm yaklaşık log₂e çağrı yapar. Puanlama: fonksiyon 5, izleme 3, avantaj 2.
> h'yi bir kez hesaplayıp iki kez kullanmak önemlidir; hus(b, e / 2) · hus(b, e / 2) yazmak kazancı yok eder.

? klasik
3 diskli Hanoi kulesi için hanoi(3, 'A', 'C', 'B') çağrısının ürettiği hamleleri sırayla yazınız ve hamle sayısını doğrulayınız.
= A→C, A→B, C→B, A→C, B→A, B→C, A→C (7 hamle = 2³ − 1). İlk üç hamle 2 diski A'dan B'ye taşır, 4. hamle en büyük diski C'ye taşır, son üç hamle 2 diski B'den C'ye taşır. Puanlama: hamle listesi 6, yapı açıklaması 2, sayı doğrulaması 2.
> Her alt problem, rolleri değişmiş çubuklarla aynı problemdir.

? klasik
Bir karakter dizisinin palindrom olup olmadığını özyinelemeli kontrol eden fonksiyonu yazınız (baş ve son indeksler parametre olarak verilsin). "kayak" için çağrıları izleyiniz.
=
```c
int pal(char *s, int i, int j) {
    if (i >= j)
        return 1;
    if (s[i] != s[j])
        return 0;
    return pal(s, i + 1, j - 1);
}
```
"kayak": pal(0, 4) k = k → pal(1, 3) a = a → pal(2, 2): i ≥ j ⇒ 1. Puanlama: iki temel durum 4, özyineleme 3, izleme 3.
> İki temel durum vardır: ortaya ulaşmak (doğru) ve uyuşmazlık bulmak (yanlış).

? klasik
Aşağıdaki fonksiyonun ne yaptığını bulunuz, f(10) ve f(255) değerlerini hesaplayınız.
```c
int f(int n) {
    if (n <= 0) return 0;
    return n % 2 + f(n / 2);
}
```
= Fonksiyon n'in ikili gösterimindeki 1 bitlerinin sayısını döndürür. 10 = 1010₂ ⇒ 2. 255 = 11111111₂ ⇒ 8. Puanlama: amaç 4, f(10) 3, f(255) 3. {{neden: Sayıyı ikili tabana çevir ¦ Bir bitlerini say ve ikinci sayıyı ikili tabana çevir ¦ İkili gösterimdeki bir bitlerinin sayısını yaz}}
> n % 2 son biti, n / 2 sayıyı bir bit sağa kaydırmayı verir.

? klasik
Bir dizideki en büyük elemanı özyinelemeli olarak bulan fonksiyonu yazınız: `int enb(int a[], int n)` (n eleman sayısı). {3, 9, 2, 7} için çağrıları açıklayınız.
=
```c
int enb(int a[], int n) {
    if (n == 1)
        return a[0];
    int m = enb(a, n - 1);
    return a[n - 1] > m ? a[n - 1] : m;
}
```
enb(a, 4) → enb(a, 3) → enb(a, 2) → enb(a, 1) = 3; enb(a, 2) = max(9, 3) = 9; enb(a, 3) = max(2, 9) = 9; enb(a, 4) = max(7, 9) = 9. Puanlama: temel durum 3, özyineleme 4, izleme 3.
> Problem "ilk n − 1 elemanın en büyüğü ile son elemanın büyüğü" şeklinde küçültülür.

? klasik
Özyineleme ile yinelemeyi kod uzunluğu, bellek kullanımı, hız ve uygun olduğu problemler açısından karşılaştırınız. Her biri için bir örnek veriniz.
= Özyineleme: kod kısa ve tanıma yakındır; her çağrı yığında yer kapladığından bellek fazla, çağrı maliyeti yüzünden genellikle daha yavaştır; ağaç gezme, Hanoi, böl-ve-yönet (birleştirme sıralaması) gibi doğal özyinelemeli problemlerde uygundur. Yineleme: sabit bellekle çalışır, genellikle daha hızlıdır; toplam, faktöriyel, dizi gezme gibi basit tekrarlarda uygundur. Puanlama: dört ölçüt 2'şer, örnekler 2.
> Seçim, problemin yapısına ve performans gereksinimine göre yapılır.

## orta

? klasik
Aşağıdaki döngülü fonksiyonu aynı işi yapan özyinelemeli bir fonksiyona çeviriniz ve f(4) değerini her iki sürümle bulunuz.
```c
int f(int n) {
    int s = 0;
    for (int i = 1; i <= n; i++) s += i * i;
    return s;
}
```
= Fonksiyon 1² + 2² + … + n² toplamını hesaplar. Özyinelemeli:
```c
int f(int n) {
    if (n == 0)
        return 0;
    return n * n + f(n - 1);
}
```
f(4) = 16 + 9 + 4 + 1 = 30. Puanlama: amaç 2, temel durum 3, özyineleme 3, sonuç 2.
> Döngünün başlangıç değeri (s = 0) özyinelemede temel durumun döndürdüğü değer olur.
