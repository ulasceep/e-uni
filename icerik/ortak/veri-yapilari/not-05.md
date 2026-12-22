# Yığın (Stack) ve Uygulamaları

Üst üste konmuş tabaklar: en son koyduğunuz tabağı ilk alırsınız. **Yığın**, ekleme ve çıkarmanın yalnızca **tepeden** yapıldığı,
**LIFO** (Last In, First Out — son giren ilk çıkar) ilkesiyle çalışan bir ADT'dir. Fonksiyon çağrıları, geri al (undo) özelliği,
tarayıcının "geri" düğmesi, derleyicilerin ifade değerlendirmesi hep yığına dayanır. Bu hafta yığının işlemlerini, dizi ve bağlı listeyle
gerçeklenmesini, **parantez dengesi** kontrolünü ve **infix → postfix** dönüşümü ile postfix değerlendirmeyi öğreneceğiz.

## 1. Yığın ADT

| İşlem | Anlamı | Karmaşıklık |
|---|---|---|
| `push(x)` | Tepeye ekle | O(1) |
| `pop()` | Tepedekini çıkar ve döndür | O(1) |
| `peek()` / `top()` | Tepedekini çıkarmadan oku | O(1) |
| `bos_mu()` | Boş mu? | O(1) |

- Boş yığından pop → **underflow** (alt taşma) hatası.
- Dolu (dizi tabanlı) yığına push → **overflow** (üst taşma).

Örnek: push 5, push 3, pop, push 7, push 2, pop, push 9 → yığın (alttan üste) **5, 7, 9**.

## 2. Dizi ile gerçekleme

```c
#define MAX 100
typedef struct { int veri[MAX]; int tepe; } Yigin;   // tepe = −1 ⇒ boş

void baslat(Yigin *y) { y->tepe = -1; }
int bos(Yigin *y)  { return y->tepe == -1; }
int dolu(Yigin *y) { return y->tepe == MAX - 1; }

void push(Yigin *y, int x) {
    if (dolu(y)) { printf("Overflow\n"); return; }
    y->veri[++y->tepe] = x;          // önce artır, sonra yaz
}

int pop(Yigin *y) {
    if (bos(y)) { printf("Underflow\n"); return -1; }
    return y->veri[y->tepe--];       // önce oku, sonra azalt
}
```

## 3. Bağlı liste ile gerçekleme

Tepe = listenin **başı**; push = başa ekle, pop = baştan sil (ikisi de O(1)). Boyut sınırı yoktur (bellek yettikçe).

```c
void push(Dugum **tepe, int x) { Dugum *d = yeni(x); d->sonraki = *tepe; *tepe = d; }
int pop(Dugum **tepe) {
    Dugum *d = *tepe; int x = d->veri;
    *tepe = d->sonraki; free(d);
    return x;
}
```

| | Dizi | Bağlı liste |
|---|---|---|
| Boyut | Sabit (veya dinamik dizi) | Sınırsız |
| Bellek | Ek yük yok | Düğüm başına işaretçi |
| Hız | Önbellek dostu | malloc/free maliyeti |

## 4. Parantez dengesi

Her açılan parantez push edilir; kapanan parantezde tepedeki açılanla **eşleşmesi** gerekir:

```
for her karakter c:
    c açılış ise ( [ {  → push(c)
    c kapanış ise ) ] } → yığın boşsa veya pop() eşleşmiyorsa → DENGESİZ
sonunda yığın boş değilse → DENGESİZ
```

| İfade | Sonuç | Neden |
|---|---|---|
| `{[()]}` | Dengeli | |
| `([)]` | Dengesiz | `)` geldiğinde tepede `[` var |
| `(()` | Dengesiz | Sonda yığında `(` kalıyor |
| `())` | Dengesiz | İkinci `)` geldiğinde yığın boş |

## 5. İfade gösterimleri

| Gösterim | Örnek | Özellik |
|---|---|---|
| Infix (araek) | `A + B * C` | İnsanların yazdığı; öncelik ve parantez gerekir |
| Postfix (sonek, Ters Polonya) | `A B C * +` | Operatör işlenenlerden sonra; **parantez gerekmez** |
| Prefix (önek, Polonya) | `+ A * B C` | Operatör önce |

Örnek dönüşümler:

| Infix | Postfix | Prefix |
|---|---|---|
| `A + B * C` | `A B C * +` | `+ A * B C` |
| `(A + B) * C` | `A B + C *` | `* + A B C` |
| `A * (B + C) / D` | `A B C + * D /` | `/ * A + B C D` |
| `(A + B) * (C − D)` | `A B + C D − *` | `* + A B − C D` |
| `A − B + C` | `A B − C +` | `+ − A B C` |
| `A ^ B ^ C` | `A B C ^ ^` | `^ A ^ B C` (^ sağdan birleşir) |

## 6. Infix → Postfix (Shunting-yard)

Öncelik: `^` (3) > `* /` (2) > `+ −` (1).

```
for her simge:
    işlenen (A, 5…)   → çıktıya yaz
    (                 → push
    )                 → ( görene kadar pop edip çıktıya yaz; ( 'i at
    operatör op       → tepede ( olmayan ve önceliği op'tan BÜYÜK
                        (veya EŞİT ve op sola birleşen) operatörleri pop edip yaz; sonra push(op)
sonda: yığında kalanları sırayla pop edip yaz
```

`A + B * C − D` için:

| Simge | Yığın | Çıktı |
|---|---|---|
| A | | A |
| + | + | A |
| B | + | A B |
| * | + * | A B |
| C | + * | A B C |
| − | − | A B C * + |
| D | − | A B C * + D |
| son | | **A B C * + D −** |

## 7. Postfix değerlendirme

```
for her simge:
    sayı      → push
    operatör  → b = pop(), a = pop(), push(a op b)     // SIRA: önce b, sonra a!
sonuç = pop()
```

`5 1 2 + 4 * + 3 −`: 1 + 2 = 3; 3 · 4 = 12; 5 + 12 = 17; 17 − 3 = **14**. {{neden: Yığına atılan son iki sayıyı ilk toplama işleciyle topla ¦ Çıkan sonucu sonraki sayı ile çarpma işleci kullanarak çarp ¦ Yığında bekleyen sayıyı bu çarpım sonucuyla topla ¦ Son olarak yığındaki değerden son sayıyı çıkar}}

> ⚠️ Çıkarma ve bölmede sıra önemlidir: `8 2 −` → 8 − 2 = 6 (ilk çıkan 2 sağ işlenendir).

## 8. Diğer uygulamalar

- **Fonksiyon çağrıları**: çağrı yığını (call stack) — özyineleme yığın taşmasının sebebi.
- **Geri al (undo)**, tarayıcı geri düğmesi.
- **Derinlik öncelikli arama (DFS)**, labirent çözme (geri izleme).
- Bir dizgiyi ters çevirme, ondalıktan ikiliye dönüşüm (kalanları push edip pop etmek).

## Sınavda nasıl çıkar?

- push/pop dizisinden sonra yığının durumu ve pop edilen değerler.
- Dizi tabanlı yığın kodu; tepe indisinin güncellenme sırası; overflow/underflow.
- Parantez dengesi kontrolü (adım adım yığın).
- Infix → postfix/prefix dönüşümü tablo ile; postfix değerlendirme.
