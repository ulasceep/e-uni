# Öncelik Kuyrukları ve Heap

Hastanenin acil servisinde hastalar geliş sırasına göre değil **aciliyetine** göre muayene edilir. **Öncelik kuyruğu**, her zaman en
yüksek (veya en düşük) öncelikli elemanı çıkaran bir ADT'dir. Bunu verimli gerçeklemenin standart yolu **ikili heap**'tir: ekleme ve
çıkarma **O(log n)**, en öncelikli elemana bakma **O(1)**. Bu hafta heap özelliğini, dizi gösterimini, yukarı/aşağı taşıma (heapify)
işlemlerini, **O(n)'de heap oluşturmayı** ve **heap sort**'u öğreneceğiz.

## 1. Öncelik kuyruğu ADT

| İşlem | Anlamı |
|---|---|
| `ekle(x)` | Elemanı önceliğiyle ekle |
| `enKucukCikar()` (veya en büyük) | En öncelikliyi çıkar ve döndür |
| `enKucuk()` | En öncelikliye bak |

Olası gerçeklemeler:

| Gerçekleme | Ekleme | Çıkarma |
|---|---|---|
| Sırasız dizi | O(1) | O(n) |
| Sıralı dizi | O(n) | O(1) |
| Dengeli BST | O(log n) | O(log n) |
| **İkili heap** | **O(log n)** | **O(log n)** |

## 2. İkili heap

İki özelliği vardır:

1. **Yapı özelliği**: **tam ikili ağaçtır** (son seviye hariç dolu, son seviye soldan sağa dolu) ⇒ yükseklik ⌊log₂n⌋.
2. **Heap özelliği**:
   - **Min-heap**: her düğüm çocuklarından **küçük veya eşittir** ⇒ en küçük eleman kökte.
   - **Max-heap**: her düğüm çocuklarından **büyük veya eşittir** ⇒ en büyük eleman kökte.

> ⚠️ Heap **sıralı değildir** ve BST değildir: kardeşler arasında bir sıra yoktur; yalnızca ebeveyn-çocuk ilişkisi garantilidir.

## 3. Dizi gösterimi

Tam ağaç olduğu için **dizide boşluksuz** saklanır (0'dan indisli):

| İlişki | İndis |
|---|---|
| Sol çocuk | 2i + 1 |
| Sağ çocuk | 2i + 2 |
| Ebeveyn | ⌊(i − 1)/2⌋ |

Min-heap [3, 4, 8, 20, 10, 15]:

```
          3
        /   \
       4     8
      / \   /
    20  10 15
```

İşaretçi gerekmez; bellek verimli ve önbellek dostudur.

## 4. Ekleme: yukarı taşıma (sift-up / percolate up)

1. Elemanı dizinin **sonuna** ekle (tam ağaç korunur).
2. Ebeveyninden küçükse (min-heap) **yer değiştir**; köke ulaşana veya düzelene kadar tekrarla.

```c
void ekle(int h[], int *n, int x) {
    int i = (*n)++;
    h[i] = x;
    while (i > 0 && h[i] < h[(i - 1) / 2]) {
        int p = (i - 1) / 2;
        int t = h[i]; h[i] = h[p]; h[p] = t;
        i = p;
    }
}
```

10, 4, 15, 20, 3, 8 sırayla boş min-heap'e eklenince: **[3, 4, 8, 20, 10, 15]**. En fazla yükseklik kadar takas ⇒ O(log n).

## 5. En küçüğü çıkarma: aşağı taşıma (sift-down / heapify)

1. Kökü (en küçük) sakla.
2. **Son elemanı köke** taşı, boyutu bir azalt.
3. Kök, **küçük olan çocuğundan** büyükse onunla yer değiştir; yaprağa ulaşana veya düzelene kadar devam et.

```c
void asagi(int h[], int n, int i) {
    while (1) {
        int l = 2 * i + 1, r = 2 * i + 2, k = i;
        if (l < n && h[l] < h[k]) k = l;
        if (r < n && h[r] < h[k]) k = r;
        if (k == i) break;
        int t = h[i]; h[i] = h[k]; h[k] = t;
        i = k;
    }
}
```

[3, 4, 8, 20, 10, 15]'ten çıkarma: 3 döner; 15 köke gelir; 4 ile yer değiştirir; sonra 10 ile ⇒ **[4, 10, 8, 20, 15]**.

> ⚠️ Aşağı taşırken **daha küçük** çocukla (max-heap'te daha büyük) yer değiştirilmelidir; aksi hâlde heap özelliği bozulur.

## 6. Heap oluşturma (build-heap) — O(n)

n elemanı tek tek eklemek O(n log n)'dir. Daha iyisi: diziyi olduğu gibi al, **son iç düğümden (⌊n/2⌋ − 1) köke doğru** her düğüme
aşağı taşıma uygula.

- [4, 10, 3, 5, 1] → max-heap: **[10, 5, 3, 4, 1]**
- [9, 5, 2, 7, 1, 8] → min-heap: **[1, 5, 2, 7, 9, 8]**

Toplam maliyet **O(n)**'dir: düğümlerin çoğu yapraklara yakındır ve az aşağı iner (Σ h·n/2^(h+1) = O(n)).

## 7. Heap sort

1. Diziden **max-heap** oluştur — O(n).
2. n − 1 kez: kökü (en büyük) dizinin sonundaki elemanla takas et, heap boyutunu bir azalt, kökte aşağı taşıma yap — her biri O(log n).

[4, 10, 3, 5, 1] → max-heap [10, 5, 3, 4, 1] → adımlar: [5, 4, 3, 1 | 10] → [4, 1, 3 | 5, 10] → [3, 1 | 4, 5, 10] → [1 | 3, 4, 5, 10].

- Karmaşıklık **O(n log n)** (en iyi, ortalama, en kötü), **yerinde** (O(1) ek bellek).
- **Kararlı değildir** (eşit elemanların sırası değişebilir).

## 8. Uygulamalar

- İşletim sisteminde öncelikli süreç zamanlama; olay simülasyonu.
- **Dijkstra** en kısa yol ve **Prim** algoritmaları.
- **Huffman kodlaması** (sıkıştırma).
- Akışta **en büyük k eleman** (boyutu k olan min-heap ile O(n log k)), **ortanca bulma** (iki heap).
- Hazır yapılar: C++ `priority_queue`, Python `heapq` (min-heap), Java `PriorityQueue`.

## Sınavda nasıl çıkar?

- Bir dizinin min/max-heap olup olmadığı.
- Ekleme sırası verilip heap'in dizi hâli; çıkarma sonrası dizi.
- Build-heap adımları ve sonucu; neden O(n).
- Heap sort adımları; karmaşıklık, kararlılık.
- Dizi gösteriminde çocuk/ebeveyn indisleri; öncelik kuyruğu gerçeklemelerinin karşılaştırılması.
