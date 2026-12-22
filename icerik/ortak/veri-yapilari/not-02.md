# Diziler ve Soyut Veri Tipleri

Bir veri yapısını iki düzeyde düşünürüz: **ne yaptığı** (hangi işlemleri sunduğu) ve **nasıl yaptığı** (bellekte nasıl tutulduğu). Bu
ayrım **soyut veri tipi (ADT)** kavramıdır. Bu hafta ADT'yi, en temel yapı olan diziyi, dizide ekleme/silme/arama maliyetlerini, C'de
`malloc`/`realloc`/`free` ile **dinamik dizileri** ve kapasiteyi iki katına çıkarmanın neden "ortalamada" O(1) olduğunu (amortize analiz)
öğreneceğiz.

## 1. Soyut veri tipi (ADT)

**ADT** = veri + üzerinde tanımlı işlemler; **nasıl gerçekleştirildiği gizlidir**.

| ADT | İşlemler | Olası gerçeklemeler |
|---|---|---|
| Liste | ekle, sil, bul, i'nci eleman | dizi, bağlı liste |
| Yığın (stack) | push, pop, peek | dizi, bağlı liste |
| Kuyruk (queue) | enqueue, dequeue | dairesel dizi, bağlı liste |
| Sözlük (map) | ekle, bul, sil (anahtarla) | hash tablosu, arama ağacı |

Aynı ADT farklı yapılarla gerçeklenebilir; seçim, hangi işlemin daha sık yapıldığına göre yapılır. Kullanıcı yalnızca arayüzü görür
(ör. `push(s, x)`), içerideki diziyi veya listeyi görmez — bu **kapsülleme**dir.

## 2. Dizi: özellikler

- Elemanlar bellekte **ardışık** tutulur ⇒ `a[i]` adresi = başlangıç + i · elemanBoyutu ⇒ **rastgele erişim O(1)**. {{neden:  ¦ Ardışık yerleşimden yararlanarak i. elemanın bellek adresini doğrudan belirle ¦ Adres doğrudan hesaplandığı için sabit zamanlı erişim sağlanır}}
- Statik dizide boyut derleme zamanında sabittir (`int a[100];`).
- Önbellek dostudur: ardışık erişim çok hızlıdır.

## 3. Dizi işlemlerinin maliyeti

n elemanlı (kapasitesi yeterli) bir dizide:

| İşlem | Maliyet | Neden |
|---|---|---|
| i'nci elemanı okuma/yazma | O(1) | Adres hesaplanır |
| Sona ekleme | O(1) | Kaydırma yok |
| Başa / araya ekleme | O(n) | Sonraki elemanlar sağa kaydırılır |
| Baştan / aradan silme | O(n) | Sonraki elemanlar sola kaydırılır |
| Sıralanmamışta arama | O(n) | Doğrusal arama |
| Sıralıda arama | O(log n) | İkili arama |

Araya ekleme (k konumuna):

```c
void ekle(int a[], int *n, int k, int x) {
    for (int i = *n; i > k; i--)   // sondan başlayarak sağa kaydır
        a[i] = a[i - 1];
    a[k] = x;
    (*n)++;
}
// {10, 20, 30, 40, 50}, k = 2, x = 25 → {10, 20, 25, 30, 40, 50}
```

Silme (k konumundan):

```c
void sil(int a[], int *n, int k) {
    for (int i = k; i < *n - 1; i++)
        a[i] = a[i + 1];
    (*n)--;
}
```

> ⚠️ Sağa kaydırma **sondan başa**, sola kaydırma **baştan sona** yapılmalıdır; aksi hâlde değerlerin üzerine yazılır.

## 4. Dinamik bellek (C)

```c
#include <stdlib.h>

int *a = malloc(n * sizeof(int));     // n int'lik yer ayır (içerik çöp)
int *b = calloc(n, sizeof(int));      // ayır ve sıfırla
a = realloc(a, 2 * n * sizeof(int));  // boyutu değiştir (gerekirse taşıyıp kopyalar)
free(a);                              // geri ver
```

- `malloc` başarısız olursa **NULL** döndürür; kontrol edilmelidir.
- Her `malloc`'a karşılık bir `free` olmalıdır; aksi hâlde **bellek sızıntısı** oluşur.
- `free` edilmiş belleği kullanmak (dangling pointer) tanımsız davranıştır.
- `realloc` sonucu geçici bir işaretçiye alınıp NULL kontrolü yapılmalıdır; aksi hâlde başarısızlıkta eski adres kaybolur.

## 5. Dinamik dizi (büyüyebilen dizi)

```c
typedef struct {
    int *veri;
    int boyut;     // eleman sayısı
    int kapasite;  // ayrılan yer
} DinamikDizi;

void sonaEkle(DinamikDizi *d, int x) {
    if (d->boyut == d->kapasite) {           // dolu → büyüt
        d->kapasite *= 2;
        d->veri = realloc(d->veri, d->kapasite * sizeof(int));
    }
    d->veri[d->boyut++] = x;
}
```

C++'taki `vector`, Java'daki `ArrayList`, Python'un `list`'i bu yöntemle çalışır.

### Amortize analiz: neden kapasite iki katına çıkarılır?

Kapasite 1'den başlayıp her dolduğunda **ikiye katlanırsa**, n ekleme boyunca yapılan toplam kopyalama:
1 + 2 + 4 + … < 2n ⇒ n ekleme toplam **O(n)** ⇒ ekleme başına **amortize O(1)**.

- Örnek: 1000 ekleme → toplam 1023 kopyalama (≈ 1 kopya/ekleme).
- Kapasite her seferinde **sabit miktar** (ör. +10) artırılırsa toplam kopyalama O(n²) olur: 100 ekleme için 450 kopya, 1000 ekleme için
  ≈ 50 000 kopya.

> 💡 Tek bir ekleme bazen O(n) sürer (büyütme anı), ama **uzun bir işlem dizisinin ortalaması** O(1)'dir. Amortize analiz budur.

## 6. Dizi mi, bağlı liste mi? (önizleme)

| | Dizi | Bağlı liste (gelecek hafta) |
|---|---|---|
| i'nci eleman | O(1) | O(n) |
| Başa ekleme | O(n) | O(1) |
| Bellek | Ardışık, ek yük yok | Her düğümde işaretçi ek yükü |

## Sınavda nasıl çıkar?

- ADT ile veri yapısı farkı; aynı ADT'nin farklı gerçeklemeleri.
- Dizide ekleme/silme/erişim karmaşıklıkları; araya ekleme/silme kodu ve sonrası dizi.
- malloc/calloc/realloc/free; bellek sızıntısı, NULL kontrolü.
- Dinamik dizide büyütme; ikiye katlama ile sabit artış karşılaştırması (amortize analiz).
