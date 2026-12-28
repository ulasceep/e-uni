# Ağaçlar ve İkili Ağaçlar

Şimdiye kadarki yapılar (dizi, liste, yığın, kuyruk) **doğrusaldı**: her elemandan sonra en fazla bir eleman gelir. Oysa dosya sistemindeki
klasörler, bir şirketin organizasyon şeması, HTML belgeleri, aile soy ağacı **hiyerarşiktir**. **Ağaç**, bu ilişkileri modelleyen doğrusal
olmayan yapıdır. Bu hafta ağaç terminolojisini, ikili ağaçları ve türlerini, temel özellikleri ve sınavların vazgeçilmezi olan **gezinme
sıralarını** (preorder, inorder, postorder, seviye sıralı) öğreneceğiz.

## 1. Terminoloji

```
          A           ← kök (seviye 0)
        /   \
       B     C        ← seviye 1
      / \     \
     D   E     F      ← seviye 2
        /
       G              ← seviye 3
```

| Terim | Anlamı | Örnek |
|---|---|---|
| Kök (root) | Ebeveyni olmayan tek düğüm | A |
| Ebeveyn / çocuk | Doğrudan bağlı üst / alt düğüm | B, E'nin ebeveyni |
| Kardeş | Aynı ebeveynin çocukları | D ve E |
| Yaprak | Çocuğu olmayan düğüm | D, G, F |
| İç düğüm | En az bir çocuğu olan düğüm | A, B, C, E |
| Derece | Bir düğümün çocuk sayısı | B: 2, C: 1 |
| Derinlik / seviye | Kökten düğüme kenar sayısı | G: 3 |
| Yükseklik | Düğümden en uzak yaprağa kenar sayısı; ağacın yüksekliği = kökün yüksekliği | Ağaç: 3 |
| Alt ağaç | Bir düğüm ve tüm torunları | B'nin alt ağacı: B, D, E, G |

- n düğümlü bir ağaçta **n − 1 kenar** vardır.
- (Bazı kaynaklar yüksekliği düğüm sayısıyla tanımlar; sınavda hangi tanımın kullanıldığına dikkat edin. Burada kenar sayısı kullanılır.)

## 2. İkili ağaç

Her düğümün **en fazla iki** çocuğu (sol ve sağ) vardır.

```c
typedef struct Dugum {
    int veri;
    struct Dugum *sol, *sag;
} Dugum;
```

### Türler

| Tür | Tanım |
|---|---|
| **Dolu (full / proper)** | Her düğümün 0 veya 2 çocuğu var |
| **Tam (complete)** | Son seviye hariç tüm seviyeler dolu; son seviye **soldan sağa** dolu (heap'lerin yapısı) |
| **Mükemmel (perfect)** | Tüm iç düğümlerin 2 çocuğu var ve tüm yapraklar aynı seviyede |
| **Dejenere (çarpık)** | Yaprak dışındaki her düğümün tek çocuğu var — aslında bir bağlı liste |

### Özellikler

- i. seviyede en fazla **2ⁱ** düğüm.
- Yüksekliği h olan ikili ağaçta en fazla **2^(h+1) − 1** düğüm (mükemmel ağaç). h = 3 → 15.
- n düğümlü ikili ağacın en küçük yüksekliği **⌊log₂n⌋** (n = 100 → 6); en büyük yüksekliği n − 1 (dejenere).
- Dolu ikili ağaçta: **yaprak sayısı = iki çocuklu iç düğüm sayısı + 1**.

> 💡 Ağaç işlemlerinin maliyeti çoğunlukla yüksekliğe bağlıdır: dengeli ağaçta O(log n), dejenere ağaçta O(n).

## 3. Gezinme (traversal)

Derinlik öncelikli üç sıra — fark, **kökün ne zaman ziyaret edildiğidir**:

| Sıra | Kural | Yukarıdaki ağaç |
|---|---|---|
| **Preorder** (önce kök) | Kök → Sol → Sağ | A B D E G C F |
| **Inorder** (ortada kök) | Sol → Kök → Sağ | D B G E A C F |
| **Postorder** (sonra kök) | Sol → Sağ → Kök | D G E B F C A |
| **Seviye sıralı** (BFS) | Seviye seviye, soldan sağa | A B C D E F G |

```c
void preorder(Dugum *k)  { if (!k) return; printf("%d ", k->veri); preorder(k->sol); preorder(k->sag); }
void inorder(Dugum *k)   { if (!k) return; inorder(k->sol); printf("%d ", k->veri); inorder(k->sag); }
void postorder(Dugum *k) { if (!k) return; postorder(k->sol); postorder(k->sag); printf("%d ", k->veri); }
```

Seviye sıralı gezinme bir **kuyruk** ile yapılır: kökü ekle; kuyruktan çıkardığın düğümü yaz, çocuklarını ekle.

Hepsi her düğümü bir kez ziyaret eder ⇒ **O(n)**.

### Kullanım alanları

- **Preorder**: ağacı kopyalama, dizin yapısını yazdırma.
- **Inorder**: ikili arama ağacında elemanları **sıralı** verir (gelecek hafta).
- **Postorder**: ağacı silme (önce çocuklar), klasör boyutu hesaplama, ifade değerlendirme.

## 4. Ağacı gezinme sıralarından yeniden kurma

**Preorder + inorder** (veya postorder + inorder) bir ikili ağacı tek şekilde belirler:

1. Preorder'ın ilk elemanı köktür.
2. Inorder'da kökün solundakiler sol alt ağaç, sağındakiler sağ alt ağaçtır.
3. Alt ağaçlara özyinelemeli uygulanır.

Örnek: preorder A B D E C F, inorder D B E A C F ⇒ kök A; sol {D, B, E} (kök B, çocuklar D, E); sağ {C, F} (kök C, sağ çocuk F).
Postorder: **D E B F C A**.

> ⚠️ Yalnızca preorder + postorder ikili ağacı genellikle **tek şekilde belirlemez**.

## 5. Özyinelemeli ağaç fonksiyonları

```c
int dugumSay(Dugum *k) { return k ? 1 + dugumSay(k->sol) + dugumSay(k->sag) : 0; }
int yaprakSay(Dugum *k) {
    if (!k) return 0;
    if (!k->sol && !k->sag) return 1;
    return yaprakSay(k->sol) + yaprakSay(k->sag);
}
int yukseklik(Dugum *k) {                     // boş ağaç −1, tek düğüm 0
    if (!k) return -1;
    int a = yukseklik(k->sol), b = yukseklik(k->sag);
    return 1 + (a > b ? a : b);
}
```

Hepsi T(n) = T(sol) + T(sağ) + O(1) ⇒ **O(n)**. {{neden: Her düğümü tam bir kez ziyaret eden özyineleme bağıntısını kur ¦ Toplam iş düğüm sayısıyla orantılı olduğu için doğrusal karmaşıklığı yaz}}

## 6. İfade ağacı

İç düğümler operatör, yapraklar işlenendir. `(3 + 4) * (5 − 2)`:

```
        *
      /   \
     +     −
    / \   / \
   3   4 5   2
```

- Inorder (parantezle) → infix; preorder → prefix `* + 3 4 − 5 2`; postorder → postfix `3 4 + 5 2 − *`.
- Değerlendirme postorder ile yapılır: 7 · 3 = **21**.

## 7. Dizi ile gösterim

Tam ikili ağaç dizide boşluksuz saklanabilir (0'dan indisli): i'nci düğümün **sol çocuğu 2i + 1**, **sağ çocuğu 2i + 2**, **ebeveyni
⌊(i − 1)/2⌋**. Heap'ler bu gösterimi kullanır (11. hafta). Seyrek/dengesiz ağaçlarda çok yer boşa gider.

## Sınavda nasıl çıkar?

- Verilen ağaç için terimler: yükseklik, derinlik, yaprak sayısı, derece.
- Dört gezinme sırasını yazma.
- Preorder + inorder'dan ağacı kurup postorder'ı bulma.
- Özellikler: en fazla düğüm sayısı, en küçük yükseklik, yaprak = iç + 1.
- Düğüm/yaprak sayma, yükseklik bulma fonksiyonları; ifade ağacı.
