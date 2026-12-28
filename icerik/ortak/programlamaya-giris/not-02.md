# Programlama Ortamı ve İlk Program

Geçen hafta algoritmaları sözde kodla yazdık. Bu hafta onları bilgisayarın çalıştırabileceği hâle getiriyoruz: **C dili**. Bir C programının
nasıl yazıldığını, **derleme** sürecinde neler olduğunu, `printf` ile ekrana nasıl yazdırıldığını ve hata türlerini öğreneceğiz.

## 1. Neden C?

- Donanıma yakın, hızlı ve küçük bir dildir; işletim sistemleri (Linux), gömülü sistemler ve pek çok dilin derleyicisi C ile yazılmıştır.
- Bellek, işaretçi gibi kavramları açıkça gösterdiği için **bilgisayarın nasıl çalıştığını** öğretir.
- C++, Java, C#, JavaScript gibi pek çok dilin sözdizimi C'den gelir.

## 2. Kaynak koddan çalışan programa

```
kaynak.c → [Ön işlemci] → [Derleyici] → nesne kodu (.o / .obj) → [Bağlayıcı] → çalıştırılabilir dosya (a.out / .exe)
```

| Aşama | Görevi |
|---|---|
| **Ön işlemci** (preprocessor) | `#` ile başlayan satırları işler: `#include` ile başlık dosyalarını ekler, `#define` sabitlerini yerleştirir |
| **Derleyici** (compiler) | C kodunu makine diline (nesne kodu) çevirir; sözdizimi hatalarını bulur |
| **Bağlayıcı** (linker) | Nesne kodunu kütüphane fonksiyonlarıyla (ör. `printf`) birleştirir |
| **Yükleyici** (loader) | Programı belleğe yükler ve çalıştırır |

- Komut satırında: `gcc ilk.c -o ilk` ile derlenir, `./ilk` ile çalıştırılır.
- IDE (tümleşik geliştirme ortamı): Code::Blocks, Dev-C++, Visual Studio, VS Code gibi; düzenleyici + derleyici + hata ayıklayıcı bir arada.

> 💡 **Derleyici** tüm kodu bir kerede makine diline çevirir. **Yorumlayıcı** (Python gibi) kodu satır satır çalıştırır.

## 3. İlk C programı

```c
#include <stdio.h>      // standart girdi-çıktı kütüphanesi

int main(void) {        // program buradan başlar
    printf("Merhaba Dünya!\n");
    return 0;           // işletim sistemine "başarıyla bitti" bilgisi
}
```

| Parça | Anlamı |
|---|---|
| `#include <stdio.h>` | `printf`, `scanf` gibi fonksiyonların bildirimlerini ekler |
| `int main(void)` | Her C programında **bir tane** bulunan başlangıç fonksiyonu |
| `{ }` | Bloğun başı ve sonu |
| `;` | Her deyimin sonunda zorunlu |
| `return 0;` | Programın hatasız bittiğini bildirir |

### Yorum satırları

```c
// tek satırlık yorum
/* birden çok
   satırlık yorum */
```

Yorumlar derleyici tarafından yok sayılır; kodu açıklamak içindir.

## 4. printf ile çıktı

```c
printf("A");
printf("B\n");
printf("C\n");
```

Çıktı:

```
AB
C
```

- `printf` kendiliğinden alt satıra geçmez; `\n` (yeni satır) gerekir.
- Sayı yazdırmak için **biçim belirteci**: `printf("Toplam: %d\n", 2 * 3 + 1);` → `Toplam: 7`

| Kaçış dizisi | Anlamı |
|---|---|
| `\n` | Yeni satır |
| `\t` | Sekme (tab) |
| `\\` | Ters eğik çizgi |
| `\"` | Çift tırnak |

## 5. Hata türleri

| Tür | Ne zaman fark edilir? | Örnek |
|---|---|---|
| **Sözdizimi (derleme) hatası** | Derlerken; program oluşmaz | Unutulan `;`, kapanmayan `}`, yanlış yazılmış anahtar kelime |
| **Bağlama hatası** | Bağlama aşamasında | `main` yok, fonksiyon adı yanlış (`prinft`) |
| **Çalışma zamanı hatası** | Program çalışırken çöker | Sıfıra bölme, geçersiz bellek erişimi |
| **Mantık hatası** | Program çalışır ama sonuç yanlış | Ortalamada `a + b / 2` yazmak |

> ⚠️ Mantık hatası en sinsi olanıdır: derleyici uyarmaz. Programı mutlaka **elle hesapladığınız** örneklerle test edin.

Örnek mantık hatası (a = 4, b = 6):

```c
printf("%d\n", a + b / 2);    // 7 (yanlış: önce b/2 yapılır)
printf("%d\n", (a + b) / 2);  // 5 (doğru)
```

### Derleyici uyarıları

`gcc -Wall` uyarıları açar. Uyarı programın derlenmesini durdurmaz ama çoğu zaman gerçek bir hataya işaret eder; ciddiye alın.

## 6. İyi kodlama alışkanlıkları

- Anlamlı değişken adları (`ortalama`, `ogrenciSayisi`), girintili (indent) yazım.
- Her blok için tutarlı süslü parantez düzeni.
- Karmaşık kısımlara kısa yorum.

## Sınavda nasıl çıkar?

- Derleme aşamaları ve görevleri (ön işlemci, derleyici, bağlayıcı).
- `printf` çıktısını bulma: `\n`, `\t` nerede?
- Verilen koddaki hatanın türünü belirleme.
- İlk programın parçalarının görevleri.
