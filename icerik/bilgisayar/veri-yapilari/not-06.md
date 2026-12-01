# Kuyruk (Queue) ve Uygulamaları

Banka gişesindeki sıra: ilk gelen ilk hizmet alır. **Kuyruk**, elemanların bir uçtan (arka/rear) eklendiği, diğer uçtan (ön/front)
çıkarıldığı, **FIFO** (First In, First Out — ilk giren ilk çıkar) ilkesiyle çalışan bir ADT'dir. Yazıcı kuyrukları, işletim sistemi süreç
zamanlaması, ağ paketleri, genişlik öncelikli arama (BFS) kuyruk kullanır. Bu hafta kuyruğun dizi ile (ve neden **dairesel** dizi
gerektiği), bağlı liste ile gerçeklenmesini, çift uçlu kuyruğu (deque) ve uygulamalarını öğreneceğiz.

## 1. Kuyruk ADT

| İşlem | Anlamı | Karmaşıklık |
|---|---|---|
| `enqueue(x)` | Arkaya ekle | O(1) |
| `dequeue()` | Öndekini çıkar ve döndür | O(1) |
| `front()` / `peek()` | Öndekini oku | O(1) |
| `bos_mu()`, `dolu_mu()` | Durum | O(1) |

Örnek: enqueue 5, enqueue 3, dequeue, enqueue 7, enqueue 2, dequeue, enqueue 9 → çıkanlar **5, 3**; kuyrukta (önden arkaya) **7, 2, 9**.

Yığınla karşılaştırma: yığın tek uçtan (LIFO), kuyruk iki uçtan (FIFO) çalışır.

## 2. Basit (doğrusal) dizi ile kuyruk ve sorunu

Ön ve arka indisleri ileri giderken, dequeue edilen yerler bir daha kullanılamaz: dizinin başında boş yer olmasına rağmen arka sona
ulaşınca kuyruk "dolu" görünür. Her dequeue'da tüm elemanları sola kaydırmak ise O(n)'dir.

## 3. Dairesel dizi ile kuyruk

İndisler **mod N** ile ilerler; dizinin sonundan başa sarılır:

```c
#define N 5
typedef struct { int veri[N]; int on, arka, sayi; } Kuyruk;

void baslat(Kuyruk *k) { k->on = 0; k->arka = -1; k->sayi = 0; }

int enqueue(Kuyruk *k, int x) {
    if (k->sayi == N) return 0;            // dolu
    k->arka = (k->arka + 1) % N;
    k->veri[k->arka] = x;
    k->sayi++;
    return 1;
}

int dequeue(Kuyruk *k, int *x) {
    if (k->sayi == 0) return 0;            // boş
    *x = k->veri[k->on];
    k->on = (k->on + 1) % N;
    k->sayi--;
    return 1;
}
```

Örnek (N = 5): 10, 20, 30, 40 eklenir; iki dequeue (10, 20 çıkar, on = 2); 50, 60, 70 eklenir — arka sarılarak 0 ve 1. indislere yazar.
Son durum: on = 2, arka = 1, sayi = 5; önden arkaya 30, 40, 50, 60, 70.

### Dolu ve boş ayrımı

`on == (arka + 1) % N` koşulu **hem boş hem dolu** kuyrukta sağlanabilir. Üç çözüm:

1. Ayrı bir **sayaç** (`sayi`) tutmak (yukarıdaki kod).
2. **Bir hücreyi boş bırakmak**: kapasite N − 1; `(arka + 1) % N == on` ⇒ dolu, `on == arka` ⇒ boş (arka bir sonraki boş yeri gösterecek şekilde).
3. Bir "dolu" bayrağı tutmak.

## 4. Bağlı liste ile kuyruk

Ön = listenin **başı** (baştan silme O(1)), arka = listenin **sonu** (kuyruk işaretçisiyle sona ekleme O(1)):

```c
typedef struct { Dugum *on, *arka; } Kuyruk;

void enqueue(Kuyruk *k, int x) {
    Dugum *d = yeni(x);
    if (k->arka) k->arka->sonraki = d; else k->on = d;   // boş kuyruk
    k->arka = d;
}

int dequeue(Kuyruk *k) {
    Dugum *d = k->on; int x = d->veri;
    k->on = d->sonraki;
    if (k->on == NULL) k->arka = NULL;    // son eleman çıktı
    free(d);
    return x;
}
```

> ⚠️ Son eleman çıkarıldığında `arka`'yı da NULL yapmayı unutmak, sonraki enqueue'da serbest bırakılmış düğüme yazmaya yol açar.

> 💡 Ön ve arka tersine seçilirse (ön = son) dequeue için sondan silmek gerekir; tek yönlü listede bu O(n)'dir.

## 5. Çift uçlu kuyruk (deque)

Her iki uçtan ekleme ve çıkarma yapılabilir: `push_front`, `push_back`, `pop_front`, `pop_back`. Dairesel dizi veya çift yönlü liste ile
gerçeklenir. Hem yığın hem kuyruk gibi kullanılabilir. (Python: `collections.deque`; C++: `std::deque`.)

## 6. Öncelik kuyruğu (önizleme)

Elemanlar geliş sırasına göre değil **önceliklerine** göre çıkar (acil servis). Verimli gerçeklemesi **heap** ile yapılır (11. hafta).

## 7. Uygulamalar

- **Yazıcı ve görev kuyrukları**: işler geliş sırasıyla işlenir.
- **Round-robin zamanlama**: her süreç sabit bir zaman dilimi (quantum) çalışır, bitmezse kuyruğun sonuna eklenir.
  A(5), B(2), C(4) süreçleri, quantum = 3: B 5. birimde, A 10'da, C 11'de biter.
- **BFS (genişlik öncelikli arama)**: graflarda katman katman gezinme (13. hafta).
- **Tampon (buffer)**: klavye girişi, ağ paketleri, üretici-tüketici problemi.
- **Simülasyon**: banka/market kasası bekleme süreleri.

## Sınavda nasıl çıkar?

- enqueue/dequeue dizisi sonrası kuyruğun durumu.
- Dairesel kuyrukta on/arka indislerinin değerleri; sarılma; dolu/boş koşulları.
- Bağlı listeyle kuyruk kodu; son eleman çıkarılırken arka'nın güncellenmesi.
- Yığın/kuyruk farkı; iki yığınla kuyruk; deque.
- Round-robin gibi simülasyonlar.
