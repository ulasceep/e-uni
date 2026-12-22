# Dengeli Ağaçlar: AVL Ağaçları

Geçen hafta BST'nin büyük zaafını gördük: sıralı veri eklenince ağaç bir zincire dönüşür ve işlemler O(n) olur. **AVL ağacı** (Adelson-Velsky
ve Landis, 1962), her ekleme/silmeden sonra kendini **dönmelerle (rotation)** yeniden dengeleyerek yüksekliği her zaman **O(log n)**
tutan ilk kendini dengeleyen BST'dir. Bu hafta denge faktörünü, dört dengesizlik durumunu (LL, RR, LR, RL), tekli ve çiftli dönmeleri ve
AVL'ye adım adım eklemeyi öğreneceğiz.

## 1. Denge faktörü

Her düğüm için:

**Denge faktörü (DF) = yükseklik(sol alt ağaç) − yükseklik(sağ alt ağaç)**

(boş alt ağacın yüksekliği −1, tek düğümün 0)

- **AVL koşulu**: her düğümde DF ∈ {−1, 0, +1}.
- DF = +2 → sol ağır; DF = −2 → sağ ağır ⇒ **dönme gerekir**. {{neden:  ¦  ¦ Denge faktörü izin verilen aralığı aştığı için ağacı yeniden dengele}}

## 2. Dört dengesizlik durumu

Ekleme sonrası, eklenen düğümden köke doğru giderken DF'si ±2 olan **ilk** düğüm (z) bulunur. Durum, yeni düğümün z'ye göre hangi
yönde eklendiğine bağlıdır:

| Durum | Ekleme yeri | Çözüm |
|---|---|---|
| **LL** | z'nin solunun soluna | z'de **sağa** tek dönme |
| **RR** | z'nin sağının sağına | z'de **sola** tek dönme |
| **LR** | z'nin solunun sağına | Önce z.sol'da sola, sonra z'de sağa (çift dönme) |
| **RL** | z'nin sağının soluna | Önce z.sağ'da sağa, sonra z'de sola (çift dönme) |

## 3. Tekli dönmeler

### Sağa dönme (LL durumu)

```
        z                y
       / \             /   \
      y   T4    →     x     z
     / \             / \   / \
    x   T3          T1 T2 T3 T4
   / \
  T1  T2
```

```c
Dugum *sagaDon(Dugum *z) {
    Dugum *y = z->sol;
    z->sol = y->sag;      // T3 z'ye geçer
    y->sag = z;
    guncelle(z); guncelle(y);   // önce z (artık alttadır), sonra y
    return y;             // yeni alt ağaç kökü
}
```

Sola dönme (RR) bunun simetriğidir. Dönme yalnızca **sabit sayıda** işaretçi değiştirir: **O(1)**. Inorder sıra korunur (BST özelliği bozulmaz).

### Örnekler

- 30, 20, 10 eklenir → 30'da LL → sağa dönme → kök 20 (10, 30).
- 10, 20, 30 eklenir → 10'da RR → sola dönme → kök 20 (10, 30).

## 4. Çiftli dönmeler

- 30, 10, 20 → 30'da **LR**: önce 10'da sola dön (30'un solu 20 olur), sonra 30'da sağa dön → kök 20 (10, 30).
- 10, 30, 20 → 10'da **RL**: önce 30'da sağa, sonra 10'da sola → kök 20 (10, 30).

Dört durumda da sonuç aynı dengeli üçlüdür; ortanca değer köke çıkar.

## 5. Ekleme algoritması

1. BST gibi ekle.
2. Eklenen düğümden köke doğru yükseklikleri güncelle, DF'leri hesapla.
3. DF'si ±2 olan ilk düğümde durumu belirle (LL/RR/LR/RL) ve dönmeyi uygula.
4. Eklemede **en fazla bir** (tekli veya çiftli) dengeleme yeterlidir; o alt ağacın yüksekliği eski hâline döner.

```c
Dugum *ekle(Dugum *k, int x) {
    if (!k) return yeni(x);
    if (x < k->veri) k->sol = ekle(k->sol, x);
    else if (x > k->veri) k->sag = ekle(k->sag, x);
    else return k;
    guncelle(k);
    int df = yuk(k->sol) - yuk(k->sag);
    if (df > 1  && x < k->sol->veri) return sagaDon(k);                          // LL
    if (df < -1 && x > k->sag->veri) return solaDon(k);                          // RR
    if (df > 1  && x > k->sol->veri) { k->sol = solaDon(k->sol); return sagaDon(k); }  // LR
    if (df < -1 && x < k->sag->veri) { k->sag = sagaDon(k->sag); return solaDon(k); }  // RL
    return k;
}
```

### Adım adım örnek: 10, 20, 30, 40, 50, 25

1. 10, 20, 30 → 10'da RR → 20 (10, 30)
2. 40 → 30'un sağı; denge bozulmaz
3. 50 → 30'da RR → 20 (10, 40 (30, 50))
4. 25 → 20 → 40 → 30 → sol; 20'de DF = −2, 25 < 40 ⇒ **RL**: 40'ta sağa, 20'de sola ⇒ {{neden: Yeni düğümü BST kuralıyla yerleştirip dengesiz düğümü ve yönü belirle ¦ Sağ alt ağacın soluna eklendiği için çift dönme uygula}}

```
           30
         /    \
       20      40
      /  \       \
    10    25      50
```

Preorder: **30 20 10 25 40 50**, yükseklik 2.

> 💡 1, 2, …, 7 sırayla eklendiğinde düz BST zincire dönerdi (yükseklik 6); AVL ise mükemmel ağaç verir: kök 4, yükseklik 2.

## 6. Silme

BST gibi silinir; köke doğru yol boyunca her düğümde DF kontrol edilir. Eklemeden farklı olarak **birden çok** dönme gerekebilir
(en fazla O(log n)). Durum, dengesiz düğümün **daha yüksek çocuğunun** DF'sine göre seçilir.

## 7. AVL yüksekliği

Yüksekliği h olan AVL ağacındaki **en az** düğüm sayısı: N(h) = N(h − 1) + N(h − 2) + 1, N(0) = 1, N(1) = 2
⇒ 1, 2, 4, 7, 12, 20, 33… (Fibonacci benzeri büyüme). Buradan **h < 1,44 log₂(n + 2)** ⇒ yükseklik **O(log n)**.
Örneğin 10⁶ eleman için yükseklik en fazla ≈ 28. {{neden: En dengesiz AVL ağacı için alt ağaç yükseklik farkını bir alarak bağıntıyı kur ¦ Taban değerlerden başlayarak yineleme bağıntısıyla ardışık terimleri üret ¦ Üstel büyümeyi tersine çevirerek yükseklik için üst sınır elde et ¦ Sabit çarpanı atarak logaritmik yükseklik sınırını yaz}}

| İşlem | AVL | Düz BST (en kötü) |
|---|---|---|
| Arama | O(log n) | O(n) |
| Ekleme | O(log n) | O(n) |
| Silme | O(log n) | O(n) |

## 8. Diğer dengeli ağaçlar (kısaca)

- **Kırmızı-siyah ağaç**: daha gevşek denge (yükseklik ≤ 2 log n), daha az dönme; C++ `map`, Java `TreeMap`.
- **B-ağacı / B+ ağacı**: çok çocuklu, disk tabanlı; veritabanı ve dosya sistemi indeksleri.
- AVL daha sıkı dengelendiği için arama ağırlıklı işlerde biraz daha hızlıdır.

## Sınavda nasıl çıkar?

- Her düğümün denge faktörünü hesaplama; ağacın AVL olup olmadığı.
- Verilen sırayla AVL'ye ekleme; her adımda hangi dönmenin (LL/RR/LR/RL) yapıldığı ve son ağaç.
- Dönme kodunu yazma; dönmenin O(1) olduğu ve inorder'ı koruduğu.
- Yüksekliği h olan AVL'nin en az düğüm sayısı.
- AVL ile düz BST karşılaştırması.
