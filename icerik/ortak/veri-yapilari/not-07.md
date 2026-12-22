# Özyineleme

Özyinelemeyi programlamaya girişte gördük; Veri Yapıları'nda ise asıl soru şudur: **özyinelemeli bir algoritma ne kadar hızlıdır?**
Ağaçlar, birleştirmeli sıralama, hızlı sıralama, ikili arama… dersin geri kalanındaki pek çok algoritma özyinelemelidir. Bu hafta
özyinelemeli algoritmaların karmaşıklığını **yineleme bağıntılarıyla** (recurrence) bulmayı, **böl ve yönet** yaklaşımını, sık görülen
bağıntıların çözümlerini ve özyinelemeyi açık bir yığınla döngüye çevirmeyi öğreneceğiz.

## 1. Hatırlatma: özyinelemenin parçaları

1. **Temel durum**: özyinelemesiz çözülen en küçük problem.
2. **Özyinelemeli adım**: problemi küçültüp kendini çağırma.

Her çağrı **çağrı yığınında** bir çerçeve açar; derinlik d ise ek bellek **O(d)**'dir.

## 2. Yineleme bağıntısı (recurrence)

Özyinelemeli bir fonksiyonun maliyeti T(n), kendi daha küçük örneklerinin maliyetiyle ifade edilir:

```c
int topla(int a[], int n) {            // T(n) = T(n − 1) + c
    if (n == 0) return 0;
    return a[n - 1] + topla(a, n - 1);
}
```

Açarak çözme: T(n) = T(n − 1) + c = T(n − 2) + 2c = … = T(0) + n·c ⇒ **O(n)**. {{neden: Yineleme bağıntısını taban duruma ulaşana kadar art arda yerine koy ¦ Sabit katsayı ve T(0) terimini atarak doğrusal karmaşıklığı yaz}}

## 3. Sık görülen bağıntılar

| Bağıntı | Örnek algoritma | Çözüm |
|---|---|---|
| T(n) = T(n − 1) + O(1) | Doğrusal özyineleme, liste gezme | **O(n)** |
| T(n) = T(n − 1) + O(n) | Seçmeli sıralama (özyinelemeli) | **O(n²)** |
| T(n) = T(n/2) + O(1) | İkili arama, hızlı üs | **O(log n)** |
| T(n) = T(n/2) + O(n) | (n + n/2 + n/4 + …) | **O(n)** |
| T(n) = 2T(n/2) + O(1) | Ağaçta gezinme, böl-yönet ile maksimum | **O(n)** |
| T(n) = 2T(n/2) + O(n) | Birleştirmeli sıralama (merge sort) | **O(n log n)** |
| T(n) = 2T(n − 1) + O(1) | Hanoi kuleleri | **O(2ⁿ)** |
| T(n) = T(n − 1) + T(n − 2) + O(1) | Basit Fibonacci | **O(φⁿ)** ≈ O(1,618ⁿ), üstel |

### Örnek: T(n) = 2T(n/2) + n, T(1) = 1

Özyineleme ağacı: her seviyede toplam iş n, seviye sayısı log₂n + 1 ⇒ T(n) = n log₂n + n ⇒ **O(n log n)**.
n = 8 için T = 8 · 3 + 8 = 32; n = 16 için 16 · 4 + 16 = 80. {{neden: Her seviyedeki işi özyineleme ağacının toplam seviye sayısıyla çarp ¦ Baskın terimi seçerek asimptotik karmaşıklığı belirle ¦ Elde edilen kapalı formülde n değerini yerine koy ¦ Aynı kapalı formülde yeni n değerini yerine koy}}

### Ana teorem (Master Theorem) — basit hâli

T(n) = a·T(n/b) + Θ(nᵈ) için (a ≥ 1, b > 1):

| Koşul | Sonuç |
|---|---|
| d > log_b a | Θ(nᵈ) |
| d = log_b a | Θ(nᵈ log n) |
| d < log_b a | Θ(n^(log_b a)) |

- Merge sort: a = 2, b = 2, d = 1 → log₂2 = 1 = d ⇒ Θ(n log n). {{neden: Ana teorem parametrelerini belirleyip log_b(a) ile d değerini karşılaştır ¦ Eşitlik durumu geçerli olduğu için Ana Teorem kuralını uygula}}
- İkili arama: a = 1, b = 2, d = 0 → log₂1 = 0 = d ⇒ Θ(log n). {{neden: Ana teorem parametrelerini belirleyip log_b(a) ile d değerini karşılaştır ¦ Eşitlik durumu geçerli olduğu için Ana Teorem kuralını uygula}}
- T(n) = 2T(n/2) + 1: d = 0 < 1 ⇒ Θ(n). {{neden: Birleştirme maliyeti derecesini log_b(a) değeriyle karşılaştır ¦ d küçük olduğu için Ana Teorem yaprak baskın durumunu uygula}}

## 4. Böl ve yönet (divide and conquer)

1. **Böl**: problemi küçük alt problemlere ayır.
2. **Yönet**: alt problemleri özyinelemeyle çöz.
3. **Birleştir**: alt çözümleri birleştir.

### İkili arama (özyinelemeli)

```c
int ara(int a[], int lo, int hi, int x) {
    if (lo > hi) return -1;
    int m = (lo + hi) / 2;
    if (a[m] == x) return m;
    if (a[m] < x) return ara(a, m + 1, hi, x);
    return ara(a, lo, m - 1, x);
}
```

T(n) = T(n/2) + O(1) ⇒ O(log n). 16 elemanlı {1, 3, 5, …, 31} dizisinde 25 dört çağrıda bulunur; olmayan 4 için beş çağrıdan sonra −1 döner. {{neden: Her adımda arama aralığı yarıya indiği için yineleme bağıntısını kur ¦ Ana Teorem veya açarak çözmeyle logaritmik karmaşıklığı elde et}}

### En büyük eleman (böl ve yönet)

```c
int enb(int a[], int l, int r) {
    if (l == r) return a[l];
    int m = (l + r) / 2;
    int x = enb(a, l, m), y = enb(a, m + 1, r);
    return x > y ? x : y;
}
```

T(n) = 2T(n/2) + O(1) ⇒ O(n) — doğrusal aramayla aynı, ama paralel çalıştırmaya uygundur. {{neden: Diziyi iki yarıya bölüp sonuçları sabit zamanda karşılaştırarak bağıntıyı kur ¦ Ana Teorem yaprak baskın durumuyla doğrusal karmaşıklığı bul}}

### Hızlı üs

```c
long us(long b, int e) {
    if (e == 0) return 1;
    long h = us(b, e / 2);
    return (e % 2) ? h * h * b : h * h;
}
```

T(e) = T(e/2) + O(1) ⇒ O(log e). 2¹³ için yalnızca 5 çağrı (e: 13, 6, 3, 1, 0); basit yöntem 14 çağrı yapar. {{neden: Her çağrıda üs yarıya düştüğü için yineleme bağıntısını kur ¦ Üssün yarılanmasından logaritmik çağrı sayısını elde et}}

> ⚠️ `us(b, e/2) * us(b, e/2)` yazmak (h'yi saklamadan) T(e) = 2T(e/2) + O(1) = O(e) yapar; kazanç kaybolur.

## 5. Üstel özyinelemeler ve memoization

Fibonacci: fib(6) basit özyinelemeyle **25** çağrı yapar; aynı alt problemler tekrar tekrar çözülür. Hesaplanan değerleri bir dizide
saklamak (**memoization**) her alt problemi bir kez çözer ⇒ O(n). Bu, **dinamik programlamanın** temel fikridir.

Merdiven problemi: 1 veya 2 basamak atarak n basamak kaç yolla çıkılır? yol(n) = yol(n − 1) + yol(n − 2) ⇒ n = 5 için 8, n = 10 için 89.

## 6. Özyinelemeyi yinelemeye çevirme

Her özyineleme **açık bir yığınla** döngüye çevrilebilir (çağrı yığınını kendimiz yönetiriz). Kuyruk özyinelemesi (son işlem özyinelemeli
çağrıysa) doğrudan döngüye dönüşür:

```c
int ebob(int a, int b) { return b == 0 ? a : ebob(b, a % b); }   // kuyruk özyinelemesi
int ebob2(int a, int b) { while (b) { int t = a % b; a = b; b = t; } return a; }
```

Derin özyinelemede (ör. 10⁶ elemanlı bağlı listeyi özyinelemeyle gezmek) yığın taşabilir; döngü tercih edilir.

## Sınavda nasıl çıkar?

- Kod → yineleme bağıntısı → Big-O.
- Bağıntıyı açarak veya özyineleme ağacıyla çözme; ana teoremi uygulama.
- İkili aramada çağrı sayısı; hızlı üs çağrı sayısı.
- Böl-ve-yönet adımlarını tanımlama.
- Fibonacci çağrı sayısı, memoization; özyineleme ↔ yineleme dönüşümü.
