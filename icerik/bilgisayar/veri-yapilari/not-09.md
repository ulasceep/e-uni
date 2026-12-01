# İkili Arama Ağaçları

Sıralı dizide arama O(log n) ama ekleme O(n)'dir; bağlı listede ekleme O(1) ama arama O(n)'dir. İkisinin iyi yanlarını birleştiren yapı
**ikili arama ağacıdır (BST)**: arama, ekleme ve silme ağacın yüksekliği kadar sürer — dengeli bir ağaçta **O(log n)**. Bu hafta BST
özelliğini, arama, en küçük/en büyük, ekleme ve en çok soru gelen **silme** işleminin üç durumunu ve BST'nin dengesiz kaldığında neden
yavaşladığını öğreneceğiz.

## 1. BST özelliği

Her düğüm için:

- **Sol** alt ağaçtaki tüm değerler düğümden **küçük**,
- **Sağ** alt ağaçtaki tüm değerler düğümden **büyük** (tekrarlı değerler genelde ya yasaklanır ya bir tarafa konur).

> 💡 BST'nin **inorder** gezinmesi değerleri **sıralı** verir. Bu, bir ağacın BST olup olmadığını kontrol etmenin de bir yoludur.

> ⚠️ Yalnızca her düğümü doğrudan çocuklarıyla karşılaştırmak yetmez: 50'nin sol alt ağacının derinlerinde 55 varsa ağaç BST değildir.

## 2. Arama

```c
Dugum *ara(Dugum *k, int x) {
    while (k && k->veri != x)
        k = (x < k->veri) ? k->sol : k->sag;
    return k;     // bulunamazsa NULL
}
```

Kökten başlanır; aranan küçükse sola, büyükse sağa gidilir. Maliyet = izlenen yolun uzunluğu = **O(h)**.

- **En küçük**: en soldaki düğüm (sola gidilebildiği kadar). **En büyük**: en sağdaki düğüm.

## 3. Ekleme

Arama gibi ilerlenir; NULL'a ulaşılan yere yeni yaprak eklenir:

```c
Dugum *ekle(Dugum *k, int x) {
    if (!k) return yeni(x);
    if (x < k->veri)      k->sol = ekle(k->sol, x);
    else if (x > k->veri) k->sag = ekle(k->sag, x);
    return k;             // tekrarlı değer eklenmez
}
```

Örnek: 50, 30, 70, 20, 40, 60, 80 sırasıyla eklenirse:

```
           50
         /    \
       30      70
      /  \    /  \
    20   40  60   80
```

Preorder: 50 30 20 40 70 60 80 · Inorder: 20 30 40 50 60 70 80 · Yükseklik 2.

> ⚠️ **Ekleme sırası ağacın şeklini belirler.** 1, 2, 3, 4, 5 sırayla eklenirse ağaç sağa doğru bir zincir olur (yükseklik 4);
> 3, 1, 4, 2, 5 sırası yükseklik 2 verir.

## 4. Silme — üç durum

1. **Yaprak** (çocuğu yok): doğrudan sil.
2. **Tek çocuklu**: düğümü sil, çocuğunu ebeveyne bağla.
3. **İki çocuklu**: düğümün değerini **inorder ardılı** (sağ alt ağacın en küçüğü) ile değiştir, sonra ardılı sağ alt ağaçtan sil
   (ardılın sol çocuğu olmadığından bu durum 1 veya 2'ye iner). Alternatif: **inorder öncülü** (sol alt ağacın en büyüğü).

```c
Dugum *sil(Dugum *k, int x) {
    if (!k) return NULL;
    if (x < k->veri)      k->sol = sil(k->sol, x);
    else if (x > k->veri) k->sag = sil(k->sag, x);
    else {
        if (!k->sol) { Dugum *s = k->sag; free(k); return s; }   // durum 1 ve 2
        if (!k->sag) { Dugum *s = k->sol; free(k); return s; }
        Dugum *a = k->sag;                                       // durum 3
        while (a->sol) a = a->sol;                               // ardıl
        k->veri = a->veri;
        k->sag = sil(k->sag, a->veri);
    }
    return k;
}
```

Yukarıdaki ağaçtan:

- 20'yi sil (yaprak) → preorder 50 30 40 70 60 80
- sonra 30'u sil (tek çocuk 40) → 50 40 70 60 80
- sonra 50'yi sil (iki çocuk, ardıl 60) → **60 40 70 80**

## 5. Diğer işlemler

| İşlem | Fikir |
|---|---|
| k'inci en küçük | Inorder'da k'inci eleman (her düğümde alt ağaç boyutu tutulursa O(h)) |
| Aralık sorgusu [a, b] | Inorder benzeri gezinme; aralık dışındaki alt ağaçlar atlanır |
| Taban (floor) | x'ten küçük veya eşit en büyük değer |
| En yakın ortak ata (LCA) | İki değer de küçükse sola, ikisi de büyükse sağa git; ayrıldıkları düğüm LCA'dır |
| Ardıl | Sağ alt ağaç varsa onun en küçüğü; yoksa sol çocuğu olunan ilk ata |

## 6. Karmaşıklık ve denge sorunu

| İşlem | Ortalama (rastgele ekleme) | En kötü (dejenere) |
|---|---|---|
| Arama / ekleme / silme | O(log n) | **O(n)** |
| En küçük / en büyük | O(log n) | O(n) |
| Inorder gezinme | O(n) | O(n) |

Sıralı veri eklemek ağacı bağlı listeye dönüştürür. Çözüm, ekleme/silmede ağacı **kendini dengeleyen** hâlde tutmaktır: **AVL**
(gelecek hafta), kırmızı-siyah ağaçlar, B-ağaçları (veritabanları).

## 7. BST ile diğer yapılar

| | Sıralı dizi | Bağlı liste | Dengeli BST | Hash tablosu |
|---|---|---|---|---|
| Arama | O(log n) | O(n) | O(log n) | O(1) ortalama |
| Ekleme | O(n) | O(1) | O(log n) | O(1) ortalama |
| Sıralı gezinme | O(n) | O(n log n) (sıralama) | **O(n)** | O(n log n) (sıralama) |

## Sınavda nasıl çıkar?

- Verilen sırayla ekleme yapıp ağacı çizme; gezinme sıraları ve yükseklik.
- Silme (üç durum) sonrası ağaç; ardıl/öncül seçimi.
- Arama yolunda ziyaret edilen düğümler; karşılaştırma sayısı.
- Bir ağacın BST olup olmadığını kontrol etme (inorder sıralı mı?).
- Ekleme sırasının yüksekliğe etkisi; en iyi/en kötü karmaşıklık.
