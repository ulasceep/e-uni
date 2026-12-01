# Çift Yönlü ve Dairesel Bağlı Listeler

Tek yönlü listede iki zayıflık gördük: geriye doğru gidilemez ve bir düğümü silmek için **öncekini** bulmak gerekir. **Çift yönlü
listede** her düğüm hem sonrakini hem öncekini bilir. **Dairesel listede** ise son düğüm başa bağlanır; liste "sonu olmayan" bir halka
olur. Bu hafta iki yapıyı, ekleme/silme işlemlerini, nöbetçi (kukla) düğümü ve dairesel listenin klasik uygulaması **Josephus
problemini** inceleyeceğiz.

## 1. Çift yönlü bağlı liste

```c
typedef struct D {
    int veri;
    struct D *onceki;
    struct D *sonraki;
} D;
```

```
NULL ← [10] ⇄ [20] ⇄ [30] → NULL
```

- İlk düğümün `onceki`'si, son düğümün `sonraki`'si NULL'dır.
- Her iki yönde gezilebilir.
- Düğüm başına **iki işaretçi** ek yükü (64 bit'te tipik 24 bayt/düğüm).

### Başa ekleme

```c
void basaEkle(D **bas, int x) {
    D *d = yeni(x);
    d->sonraki = *bas;
    if (*bas) (*bas)->onceki = d;   // liste boş değilse eski başın öncekini güncelle
    *bas = d;
}
```

### Verilen düğümü silme — O(1)

```c
void sil(D **bas, D *p) {
    if (p->onceki) p->onceki->sonraki = p->sonraki;
    else *bas = p->sonraki;                    // baş siliniyor
    if (p->sonraki) p->sonraki->onceki = p->onceki;
    free(p);
}
```

Tek yönlü listede bu işlem öncekini bulmak için O(n) idi; çift yönlüde **O(1)**.

### p'den sonra ekleme — dört bağlantı

```c
d->onceki = p;
d->sonraki = p->sonraki;
if (p->sonraki) p->sonraki->onceki = d;
p->sonraki = d;
```

> ⚠️ Çift yönlü listede her ekleme/silmede **iki yönü de** güncellemeyi unutmayın; bir bağlantıyı unutmak geriye gezinmeyi bozar.

## 2. Dairesel bağlı liste

Son düğüm NULL yerine **ilk düğümü** gösterir:

```
[1] → [2] → [3] → [4]
 ↑                  │
 └──────────────────┘
```

- Gezinmede `while (p != NULL)` **sonsuz döngüye** yol açar; başa geri dönülünce durulmalıdır:

```c
D *p = bas;
if (p) do {
    printf("%d ", p->veri);
    p = p->sonraki;
} while (p != bas);
```

- Genellikle **son (tail)** işaretçisi tutulur: `son->sonraki` zaten baştır. Böylece hem başa hem sona ekleme O(1) olur.
- Kullanım: işletim sisteminde süreçlere sırayla zaman dilimi verme (round-robin), çok oyunculu oyunda sıra, müzik çalar "tekrarla".

## 3. Josephus problemi

n kişi bir çemberde durur; 1'den başlayarak her k'inci kişi çıkarılır. Son kalan kimdir?

Dairesel listeyle doğal bir simülasyon:

```c
D *p = son;                         // p, sayılacak kişiden bir önceki
while (kalan > 1) {
    for (int i = 0; i < k - 1; i++) p = p->sonraki;
    D *x = p->sonraki;              // çıkarılacak kişi
    p->sonraki = x->sonraki;
    free(x);
    kalan--;
}
```

n = 7, k = 3: çıkarılma sırası **3, 6, 2, 7, 5, 1**; son kalan **4**.

Simülasyon O(n · k) sürer. Matematiksel çözüm: J(1) = 0, J(n) = (J(n − 1) + k) mod n (0'dan numaralı); 1'den numaralı kazanan J(n) + 1.
k = 2 için kapalı formül: n = 2ᵐ + l ise kazanan 2l + 1 (ör. n = 10 → 5).

## 4. Nöbetçi (kukla) düğüm

Veri taşımayan, listenin başında (çift yönlü dairesel listede hem başı hem sonu temsil eden) sabit bir düğümdür:

```
nöbetçi ⇄ [10] ⇄ [20] ⇄ [30] ⇄ (nöbetçiye geri)
```

- Boş liste: nöbetçinin önceki ve sonrakisi kendisidir.
- Hiçbir işaretçi NULL olmadığından **özel durum kontrolleri** (boş liste, baş/son silme) ortadan kalkar; ekleme/silme her zaman aynı
  dört satırlık koddur.
- C++ `std::list` ve Linux çekirdeğindeki listeler bu yapıdadır.

## 5. Karşılaştırma

| İşlem | Tek yönlü | Çift yönlü | Dairesel (son işaretçili) |
|---|---|---|---|
| Başa ekleme | O(1) | O(1) | O(1) |
| Sona ekleme | O(n) / kuyrukla O(1) | Kuyrukla O(1) | O(1) |
| Verilen düğümü silme | O(n) (önceki gerekir) | **O(1)** | O(n) (tek yönlüyse) |
| Geriye gezme | Yok | **Var** | Yok (tek yönlüyse) |
| Düğüm başına işaretçi | 1 | 2 | 1 |

## Sınavda nasıl çıkar?

- Çift yönlü listede ekleme/silme sonrası iki yöndeki gezinme çıktısı.
- Eksik bağlantı güncelleme hatalarını bulma.
- Dairesel listede gezinme ve sonsuz döngü tuzağı.
- Josephus simülasyonu: çıkarılma sırası ve kazanan.
- Nöbetçi düğümün faydaları; liste türlerinin karşılaştırılması.
