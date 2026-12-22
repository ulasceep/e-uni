# Sıralama Algoritmaları ve Final Tekrarı

Sıralama, bilgisayar biliminin en çok çalışılan problemidir: arama, birleştirme, tekrar bulma, ortanca hesaplama gibi pek çok işlem sıralı
veride çok daha kolaydır. Bu hafta basit sıralamaları (kabarcık, seçmeli, **eklemeli**), böl-yönet sıralamalarını (**birleştirmeli** ve
**hızlı sıralama**), karşılaştırmasız sıralamayı (sayma sıralaması) ve algoritmaların **kararlılık**, **yerinde olma** ve karmaşıklık
karşılaştırmasını öğreneceğiz. Sonda dönemin tamamını kapsayan **final tekrarı** var.

## 1. Temel kavramlar

- **Kararlı (stable)**: eşit anahtarlı elemanların ilk sıradaki göreli yeri korunur. Önemli olduğu yer: önce ada, sonra nota göre sıralamak.
- **Yerinde (in-place)**: O(1) (veya O(log n)) ek bellek kullanır.
- **Karşılaştırma tabanlı** sıralamaların en kötü durumda **Ω(n log n)** karşılaştırmadan daha hızlı olamayacağı kanıtlanmıştır
  (n! olası sıralamayı ayırt etmek için log₂(n!) ≈ n log n karşılaştırma gerekir).

## 2. Basit sıralamalar — O(n²)

### Kabarcık (bubble)

Komşuları karşılaştırıp takas eder; her geçişte en büyük sona yerleşir. [5, 1, 4, 2, 8] → 1. geçiş [1, 4, 2, 5, 8] → 2. geçiş [1, 2, 4, 5, 8].
Takas olmayan geçişte durursa en iyi durum O(n). **Kararlı**, yerinde.

### Seçmeli (selection)

Her adımda kalan kısmın en küçüğünü bulup başa takas eder. [64, 25, 12, 22, 11] → [11, 25, 12, 22, 64] → [11, 12, 25, 22, 64] → [11, 12, 22, 25, 64].
Her durumda O(n²) karşılaştırma ama **en fazla n − 1 takas**. **Kararlı değil**, yerinde.

### Eklemeli (insertion)

Kartları elde sıralamak gibi: her elemanı solundaki sıralı kısımda doğru yere kaydırarak yerleştirir.

```c
for (int i = 1; i < n; i++) {
    int k = a[i], j = i - 1;
    while (j >= 0 && a[j] > k) { a[j + 1] = a[j]; j--; }
    a[j + 1] = k;
}
```

[5, 2, 4, 6, 1, 3] geçişleri: [2, 5, 4, 6, 1, 3] → [2, 4, 5, 6, 1, 3] → [2, 4, 5, 6, 1, 3] → [1, 2, 4, 5, 6, 3] → [1, 2, 3, 4, 5, 6].

- Sıralı dizide **O(n)** (5 elemanda 4 karşılaştırma), ters sıralıda O(n²) (10 karşılaştırma).
- **Kararlı**, yerinde; küçük veya neredeyse sıralı dizilerde çok hızlıdır (gerçek kütüphaneler küçük parçalar için kullanır).

## 3. Birleştirmeli sıralama (merge sort) — O(n log n)

Böl-yönet: diziyi ikiye böl, iki yarıyı özyinelemeyle sırala, iki sıralı yarıyı **birleştir** (merge).

T(n) = 2T(n/2) + O(n) ⇒ **O(n log n)** her durumda. {{neden: Diziyi ikiye bölüp doğrusal zamanda birleştirerek yineleme bağıntısını kur ¦ Ana Teorem eşitlik durumundan her durum için karmaşıklığı elde et}}

[38, 27, 43, 3, 9, 82, 10]:

```
[38, 27, 43]  [3, 9, 82, 10]
[38] [27, 43]  [3, 9] [82, 10]
       ↓          ↓      ↓
[27, 38, 43]  [3, 9, 10, 82]
      → [3, 9, 10, 27, 38, 43, 82]
```

- **Kararlı** (birleştirmede eşitlikte soldaki önce alınırsa).
- Dizilerde **O(n) ek bellek** ister (yerinde değil); bağlı listelerde ve çok büyük (diskteki) verilerde idealdir.

## 4. Hızlı sıralama (quicksort)

Bir **pivot** seç, diziyi pivottan küçükler ve büyükler olarak **böl (partition)**, iki parçayı özyinelemeyle sırala.

**Lomuto bölme** (pivot = son eleman):

```c
int bol(int a[], int lo, int hi) {
    int p = a[hi], i = lo - 1;
    for (int j = lo; j < hi; j++)
        if (a[j] <= p) { i++; takas(&a[i], &a[j]); }
    takas(&a[i + 1], &a[hi]);
    return i + 1;               // pivotun son yeri
}
```

[10, 80, 30, 90, 40, 50, 70], pivot 70 → [10, 30, 40, 50, **70**, 90, 80]; pivot indisi 4 (artık kesin yerinde).

| Durum | Ne zaman? | Karmaşıklık |
|---|---|---|
| En iyi / ortalama | Pivot diziyi yaklaşık ikiye böler | **O(n log n)** |
| En kötü | Pivot hep en küçük/en büyük (ör. sıralı dizi + son eleman pivot) | **O(n²)** |

- Yerinde (özyineleme yığını O(log n) ortalama), **kararlı değil**.
- Pratikte genellikle en hızlı karşılaştırmalı sıralamadır (önbellek dostu, küçük sabitler).
- En kötü durumdan kaçınmak için: **rastgele pivot** veya **üçün ortancası** (ilk, orta, son elemanın ortancası).

## 5. Heap sort (11. hafta)

Max-heap oluştur (O(n)), kökü sona taşıyarak n − 1 kez aşağı taşı ⇒ **O(n log n) her durumda**, yerinde, kararlı değil.

## 6. Karşılaştırmasız sıralama: sayma sıralaması (counting sort)

Değerler küçük bir aralıkta (0 … k) ise: her değerin kaç kez geçtiğini say, sonra sırayla yaz.
[4, 2, 2, 8, 3, 3, 1] → sayaçlar → [1, 2, 2, 3, 3, 4, 8]. **O(n + k)**; karşılaştırma yapmadığı için n log n sınırına tabi değildir.
Kararlı sürümü vardır; radix sort'un temelidir.

## 7. Karşılaştırma tablosu

| Algoritma | En iyi | Ortalama | En kötü | Ek bellek | Kararlı |
|---|---|---|---|---|---|
| Kabarcık | O(n) | O(n²) | O(n²) | O(1) | Evet |
| Seçmeli | O(n²) | O(n²) | O(n²) | O(1) | Hayır |
| Eklemeli | O(n) | O(n²) | O(n²) | O(1) | Evet |
| Birleştirmeli | O(n log n) | O(n log n) | O(n log n) | O(n) | Evet |
| Hızlı | O(n log n) | O(n log n) | O(n²) | O(log n) | Hayır |
| Heap | O(n log n) | O(n log n) | O(n log n) | O(1) | Hayır |
| Sayma | O(n + k) | O(n + k) | O(n + k) | O(n + k) | Evet |

## 8. Final tekrarı: dönemin özeti

| Hafta | Konu | Anahtar noktalar |
|---|---|---|
| 1 | Big-O | Baskın terim; iç içe döngü çarpılır; i *= 2 → log n |
| 2 | Diziler, ADT | Erişim O(1), araya ekleme O(n); ikiye katlama → amortize O(1) |
| 3 | Tek yönlü liste | Başa ekleme O(1); silmede önceki gerekir; ters çevirme |
| 4 | Çift yönlü / dairesel | Düğümü O(1) silme; Josephus; nöbetçi düğüm |
| 5 | Yığın | LIFO; parantez dengesi; infix → postfix; postfix değerlendirme |
| 6 | Kuyruk | FIFO; dairesel dizi (mod N); dolu/boş ayrımı |
| 7 | Özyineleme | Yineleme bağıntıları; ana teorem; böl-yönet |
| 8 | Ağaçlar | Pre/in/post/seviye gezinme; yeniden kurma; 2^(h+1) − 1 |
| 9 | BST | Inorder sıralı; silmenin üç durumu; en kötü O(n) |
| 10 | AVL | DF ∈ {−1, 0, 1}; LL, RR, LR, RL dönmeleri; O(log n) |
| 11 | Heap | Tam ağaç, dizi; yukarı/aşağı taşıma; build-heap O(n); heap sort |
| 12 | Hash | h(k) = k mod m; zincirleme, doğrusal/karesel/çift hash; α |
| 13 | Graflar | Matris O(n²), liste O(n + m); BFS (kuyruk), DFS (yığın); topolojik sıra |
| 14 | Sıralama | n log n sınırı; merge (kararlı, O(n) bellek), quick (en kötü n²) |

> 💡 Final stratejisi: "Hangi yapıyı seçerdiniz?" sorularında önce **hangi işlemin sık yapıldığını** belirleyin (erişim mi, ekleme mi, en
> küçük mü, sıralı gezinme mi, anahtarla arama mı), sonra tablodaki karmaşıklıklara göre karar verin. Simülasyon sorularında (AVL, heap,
> hash, BFS) her adımı ayrı ayrı yazın — kısmi puanın çoğu adımlardan gelir.

## Sınavda nasıl çıkar?

- Bir dizinin belirli bir algoritmanın k'inci geçişinden sonraki hâli.
- Lomuto bölme sonucu; merge sort'ta birleştirme adımları.
- Karmaşıklık, kararlılık, yerinde olma karşılaştırması; senaryoya göre algoritma seçimi.
- Neden karşılaştırmalı sıralama n log n'den hızlı olamaz; sayma sıralaması.
- Final: tüm yapıların işlem karmaşıklıkları ve uygun yapı seçimi.
