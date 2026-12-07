# Tek Yönlü Bağlı Listeler

Dizinin iki büyük sorunu vardı: boyutu sabittir (ya da büyütmek pahalıdır) ve başa/araya ekleme O(n) kaydırma ister. **Bağlı liste**,
elemanları bellekte dağınık **düğümlerde** tutar; her düğüm bir sonrakinin adresini bilir. Böylece başa ekleme O(1) olur ve liste
istediği kadar büyüyebilir. Bu hafta düğüm yapısını, başa/sona/araya ekleme, silme, arama, gezme, ters çevirme ve klasik bağlı liste
tekniklerini (iki işaretçi yöntemi) C ile yazacağız.

## 1. Düğüm yapısı

```c
typedef struct Dugum {
    int veri;
    struct Dugum *sonraki;
} Dugum;

Dugum *yeni(int x) {
    Dugum *d = malloc(sizeof(Dugum));
    d->veri = x;
    d->sonraki = NULL;
    return d;
}
```

- Listeye **baş (head)** işaretçisiyle erişilir; boş liste `bas == NULL`'dır.
- Son düğümün `sonraki` alanı **NULL**'dır.
- 64 bit sistemde bir düğüm tipik olarak 16 bayttır (4 bayt int + 4 dolgu + 8 bayt işaretçi): verinin yanında **işaretçi ek yükü** vardır.

```
bas → [40|•] → [20|•] → [10|•] → [30|NULL]
```

## 2. Gezme

```c
void yaz(Dugum *p) {
    while (p != NULL) {
        printf("%d ", p->veri);
        p = p->sonraki;
    }
}
```

Uzunluk, toplam, arama gibi işlemler aynı kalıpla O(n)'de yapılır.

## 3. Ekleme

### Başa ekleme — O(1)

```c
void basaEkle(Dugum **bas, int x) {
    Dugum *d = yeni(x);
    d->sonraki = *bas;   // önce yeni düğümü eski başa bağla
    *bas = d;            // sonra başı güncelle
}
```

> 💡 Fonksiyon baş işaretçisini değiştireceği için **adresi** (`Dugum **`) alır (işaretçiyi gösteren işaretçi). Alternatif: yeni başı
> döndürmek: `bas = basaEkle(bas, x);`.

### Sona ekleme — O(n) (kuyruk işaretçisi yoksa)

```c
void sonaEkle(Dugum **bas, int x) {
    Dugum *d = yeni(x);
    if (*bas == NULL) { *bas = d; return; }   // boş liste özel durumu
    Dugum *p = *bas;
    while (p->sonraki != NULL) p = p->sonraki; // son düğüme git
    p->sonraki = d;
}
```

Bir **kuyruk (tail)** işaretçisi tutulursa sona ekleme de O(1) olur.

### Belirli bir düğümden sonra ekleme — O(1)

```c
void araya(Dugum *p, int x) {
    Dugum *d = yeni(x);
    d->sonraki = p->sonraki;   // SIRA ÖNEMLİ
    p->sonraki = d;
}
```

> ⚠️ İki satırın sırası değişirse (`p->sonraki = d;` önce) listenin geri kalanı kaybolur.

## 4. Silme

```c
int sil(Dugum **bas, int x) {
    Dugum *p = *bas, *onceki = NULL;
    while (p != NULL && p->veri != x) {   // x'i ara, öncekini hatırla
        onceki = p;
        p = p->sonraki;
    }
    if (p == NULL) return 0;              // bulunamadı
    if (onceki == NULL) *bas = p->sonraki;   // baştaki siliniyor
    else onceki->sonraki = p->sonraki;       // atla
    free(p);
    return 1;
}
```

Silinecek düğümün **bir öncekine** ihtiyaç vardır: tek yönlü listede geri gidilemez. Baş düğümün silinmesi özel durumdur.

## 5. Ters çevirme (yerinde, O(n))

```c
Dugum *ters(Dugum *bas) {
    Dugum *onceki = NULL;
    while (bas != NULL) {
        Dugum *s = bas->sonraki;   // sonrakini kaybetme
        bas->sonraki = onceki;     // oku ters çevir
        onceki = bas;
        bas = s;
    }
    return onceki;                 // yeni baş
}
```

10 → 30 → 50 → 60 listesi 60 → 50 → 30 → 10 olur.

## 6. İki işaretçi (yavaş/hızlı) teknikleri

- **Ortanca düğüm**: yavaş bir adım, hızlı iki adım gider; hızlı sona varınca yavaş ortadadır (1..5 → 3; 1..6 → 4).
- **Sondan k'inci**: önce bir işaretçiyi k adım ileri al, sonra ikisini birlikte ilerlet.
- **Döngü tespiti (Floyd)**: hızlı ve yavaş işaretçi bir gün karşılaşırsa listede döngü vardır.

## 7. Özyinelemeli işlemler

```c
int toplam(Dugum *p) { return p ? p->veri + toplam(p->sonraki) : 0; }
void tersYaz(Dugum *p) { if (!p) return; tersYaz(p->sonraki); printf("%d ", p->veri); }
```

## 8. Dizi ile karşılaştırma

| İşlem | Dizi | Tek yönlü bağlı liste |
|---|---|---|
| i'nci elemana erişim | **O(1)** | O(n) |
| Başa ekleme / silme | O(n) | **O(1)** |
| Sona ekleme | O(1) (yer varsa) | O(n), kuyruk işaretçisiyle O(1) |
| Bilinen düğümden sonra ekleme | O(n) | **O(1)** |
| Arama | O(n) (sıralıysa O(log n)) | O(n) (sıralı olsa da ikili arama yapılamaz) |
| Bellek | Ardışık, ek yük yok | Düğüm başına işaretçi ek yükü, dağınık |

## 9. Sık yapılan hatalar

- Boş liste (`bas == NULL`) durumunu unutmak → NULL işaretçiyi kullanma, çökme.
- Bağlantıları yanlış sırada değiştirip listenin kalanını kaybetmek.
- Silinen düğümü `free` etmemek (sızıntı) ya da free ettikten sonra kullanmak.
- Fonksiyonun içinde baş işaretçisini değer olarak alıp değiştirmek (değişiklik çağırana yansımaz).

## Sınavda nasıl çıkar?

- Bir dizi ekleme/silme işleminden sonra listenin son hâli.
- Başa/sona/araya ekleme, silme, ters çevirme kodlarını yazma.
- Dizi ile bağlı liste karmaşıklık karşılaştırması.
- Ortanca düğüm, sondan k'inci, döngü tespiti gibi iki işaretçi soruları.
