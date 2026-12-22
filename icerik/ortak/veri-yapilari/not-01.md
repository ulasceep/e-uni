# Algoritma Analizi ve Big-O Gösterimi

Aynı problemi çözen iki program düşünün: biri 1 milyon kayıtta 1 saniyede, diğeri 3 saatte sonuç veriyor. Fark donanımda değil
**algoritmada**dır. Veri Yapıları dersinin temel sorusu şudur: "Bu yapı/algoritma, veri büyüdükçe ne kadar yavaşlar?" Bu hafta işlem
saymayı, en iyi/ortalama/en kötü durumu, **Big-O** gösterimini ve döngülerin karmaşıklığını bulmayı öğreneceğiz. Dönem boyunca her veri
yapısını bu dille değerlendireceğiz.

## 1. Neden süre ölçmek yetmez?

Çalışma süresi bilgisayara, derleyiciye, o anki yüke bağlıdır. Bunun yerine **girdi boyutu n'e göre yapılan temel işlem sayısını**
sayarız: karşılaştırma, atama, aritmetik işlem gibi.

```c
int toplam = 0;                 // 1 işlem
for (int i = 0; i < n; i++)     // n tur
    toplam += a[i];             // her turda 1 işlem
```

İşlem sayısı yaklaşık **T(n) = n + 1** → büyüme hızı **doğrusal**.

## 2. En iyi, ortalama ve en kötü durum

Doğrusal aramada (n elemanlı dizide x'i aramak):

| Durum | Ne zaman? | Karşılaştırma |
|---|---|---|
| En iyi | x ilk elemanda | 1 → O(1) |
| Ortalama | x rastgele bir yerde | ≈ n/2 → O(n) |
| En kötü | x sonda veya yok | n → O(n) |

Genellikle **en kötü durum** verilir: algoritmanın garanti ettiği sınırdır.

## 3. Asimptotik gösterimler

- **Big-O (O)**: Üst sınır. T(n) = O(f(n)) ⇔ yeterince büyük n için T(n) ≤ c·f(n) olacak bir c > 0 ve n₀ vardır.
  "En fazla bu hızda büyür."
- **Big-Omega (Ω)**: Alt sınır. "En az bu hızda büyür."
- **Big-Theta (Θ)**: Hem üst hem alt sınır; tam büyüme hızı.

Örnek: T(n) = 3n² + 5n + 7 için **O(n²)** (ayrıca Ω(n²), Θ(n²)). Kanıt: n ≥ 1 için 3n² + 5n + 7 ≤ 3n² + 5n² + 7n² = 15n² (c = 15, n₀ = 1). {{neden: Baskın terim n² olduğu için asimptotik sınıfı belirle ¦ Alt dereceli terimleri n² ile üstten sınırlayarak Big-O tanımını doğrula}}

### Sadeleştirme kuralları

1. **Sabit çarpanlar atılır**: 5n → O(n), n/2 → O(n).
2. **Baskın terim kalır**: n³ + 100n² + n → O(n³); n + log n → O(n).
3. Taban önemsizdir: log₂n ile log₁₀n yalnızca sabit çarpanla farklıdır → O(log n).

## 4. Yaygın karmaşıklık sınıfları

| Sınıf | Adı | Örnek | n = 1000 için yaklaşık |
|---|---|---|---|
| O(1) | Sabit | Dizide a[i] erişimi | 1 |
| O(log n) | Logaritmik | İkili arama | 10 |
| O(n) | Doğrusal | Doğrusal arama, toplam | 1 000 |
| O(n log n) | Doğrusal-logaritmik | Merge sort, heap sort | ~10 000 |
| O(n²) | Karesel | Kabarcık sıralama, iç içe iki döngü | 1 000 000 |
| O(n³) | Kübik | Standart matris çarpımı | 10⁹ |
| O(2ⁿ) | Üstel | Tüm alt kümeleri denemek | astronomik |

Sıralama (küçükten büyüğe): **O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(n³) < O(2ⁿ) < O(n!)**

## 5. Kodlardan karmaşıklık bulma

### Ardışık bloklar: topla, baskını al

```c
for (i = 0; i < n; i++) …           // O(n)
for (i = 0; i < n; i++)
    for (j = 0; j < n; j++) …       // O(n²)
// toplam: O(n + n²) = O(n²)
```

### İç içe döngüler: çarp

| Kod | İç gövde sayısı | Karmaşıklık |
|---|---|---|
| `for i<n: for j<n` | n² | O(n²) |
| `for i<n: for j<i` | 0 + 1 + … + (n−1) = n(n−1)/2 | O(n²) |
| `for i<n: for j<10` | 10n | O(n) |

### Logaritmik döngüler

```c
for (i = 1; i < n; i *= 2) …   // i: 1, 2, 4, …  → ≈ log₂n tur → O(log n)
for (i = n; i > 0; i /= 2) …   // yarıya bölme → O(log n)
```

n = 1024 için `i *= 2` döngüsü 10 tur döner.

```c
for (i = 0; i < n; i++)
    for (j = 1; j < n; j *= 2) …   // n · log n → O(n log n)
```

### Dikkat: azalan iç döngü

```c
for (i = n; i > 0; i /= 2)
    for (j = 0; j < i; j++) …      // n + n/2 + n/4 + … ≈ 2n → O(n)  (O(n log n) DEĞİL)
```

## 6. Neden önemli? Bir hesap

Bir bilgisayar saniyede 10⁹ işlem yapsın, n = 10⁶ olsun:

- O(n log n): ≈ 2 × 10⁷ işlem → **0,02 saniye**
- O(n²): 10¹² işlem → **≈ 17 dakika**

Doğru veri yapısını seçmek, programı "kullanılabilir" ile "kullanılamaz" arasında ayırır.

## 7. Bellek (alan) karmaşıklığı

Aynı gösterim kullanılan **ek bellek** için de geçerlidir: n elemanlı diziyi kopyalamak O(n) ek alan, yerinde takas O(1) ek alan ister.
Özyinelemeli fonksiyonlar çağrı yığınında yer kaplar (derinlik d ise O(d)).

## Sınavda nasıl çıkar?

- Verilen T(n) ifadesinin Big-O'su; karmaşıklık sınıflarını sıralama.
- Kod parçasının karmaşıklığı: iç içe, logaritmik, bağımlı döngüler.
- Döngünün tam olarak kaç kez döndüğü (ör. n(n−1)/2).
- En iyi / en kötü durum ayrımı (doğrusal arama, ikili arama).
- Big-O tanımıyla c ve n₀ bulma.
