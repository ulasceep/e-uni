# Dosya İşlemleri ve Final Tekrarı

Şimdiye kadar programlarımızın verisi program kapanınca kayboluyordu. **Dosyalar**, veriyi kalıcı olarak diskte saklamamızı sağlar:
öğrenci kayıtları, ayarlar, raporlar, oyun skorları… Bu hafta `FILE` işaretçisini, dosya açma kiplerini, metin dosyasına yazma ve okumayı
(`fprintf`, `fscanf`, `fgets`, `fgetc`), dosya sonunu (EOF) kontrol etmeyi ve hata yönetimini öğreneceğiz. Sonda dönemin tamamını
kapsayan bir **final tekrarı** var.

## 1. Dosya açma ve kapama

```c
#include <stdio.h>

FILE *f = fopen("notlar.txt", "r");
if (f == NULL) {
    printf("Dosya acilamadi!\n");
    return 1;
}
/* ... okuma / yazma ... */
fclose(f);
```

- `fopen` başarısız olursa (dosya yok, izin yok, klasör yok) **NULL** döndürür; her zaman kontrol edin.
- `fclose` dosyayı kapatır ve tampondaki veriyi diske yazar. Kapatılmayan dosyada son yazılanlar kaybolabilir.

### Açma kipleri

| Kip | Anlamı | Dosya yoksa | Dosya varsa |
|---|---|---|---|
| `"r"` | Okuma | NULL döner | Baştan okunur |
| `"w"` | Yazma | Oluşturulur | **İçeriği silinir** |
| `"a"` | Sona ekleme | Oluşturulur | Sonuna eklenir |
| `"r+"` | Okuma + yazma | NULL döner | Korunur |
| `"w+"` | Yazma + okuma | Oluşturulur | Silinir |
| `"a+"` | Ekleme + okuma | Oluşturulur | Sonuna eklenir |

İkili (binary) dosyalar için sonuna `b` eklenir: `"rb"`, `"wb"`.

> ⚠️ `"w"` ile açmak mevcut dosyayı **anında boşaltır**. Veri eklemek istiyorsanız `"a"` kullanın.

## 2. Metin dosyasına yazma

```c
FILE *f = fopen("notlar.txt", "w");
fprintf(f, "Ali 70\n");          // printf gibi, ilk parametre dosya
fprintf(f, "%s %d\n", "Ayse", 90);
fputs("Can 50\n", f);            // string yaz
fputc('X', f);                   // tek karakter yaz
fclose(f);
```

## 3. Metin dosyasından okuma

### fscanf — biçimli okuma

```c
char ad[20];
int not, toplam = 0, adet = 0;
while (fscanf(f, "%19s %d", ad, &not) == 2) {   // 2 değer okunduğu sürece
    toplam += not;
    adet++;
}
// Ali 70, Ayse 90, Can 50 → adet 3, toplam 210, ortalama 70.00
```

`fscanf` başarıyla okunan değer sayısını, dosya sonunda **EOF** döndürür. Döngü koşulunu **beklenen sayıyla** (`== 2`) kontrol etmek en
güvenli yoldur.

### fgets — satır satır okuma

```c
char satir[100];
while (fgets(satir, sizeof(satir), f) != NULL) {
    printf("%s", satir);   // satır sonundaki '\n' de okunmuştur
}
```

### fgetc — karakter karakter okuma

```c
int c;                       // int! EOF'u tutabilmek için
while ((c = fgetc(f)) != EOF) {
    if (c == '\n') satirSayisi++;
    karakterSayisi++;
}
```

> ⚠️ `while (!feof(f))` kalıbı yaygın bir hatadır: feof ancak bir okuma **başarısız olduktan sonra** doğru döner, bu yüzden son kayıt
> iki kez işlenebilir. Okuma fonksiyonunun dönüş değerini kontrol edin.

## 4. Klasik dosya programları

- **Satır / karakter / kelime sayma** (`wc` benzeri).
- **Dosya kopyalama**: `while ((c = fgetc(in)) != EOF) fputc(c, out);` — kopyalarken dönüştürme (ör. büyük harfe çevirme) yapılabilir.
- **Kayıt ekleme**: `"a"` kipiyle sona yazmak.
- **İstatistik**: sayıları okuyup toplam, ortalama, en büyük (1 4 9 16 25 → toplam 55, en büyük 25).
- **Yapı dizisini dosyaya kaydetme/yükleme**: her kayıt bir satır, `fprintf`/`fscanf` ile.

## 5. İkili dosyalar (kısa bakış)

```c
int a[3] = {7, 8, 9};
FILE *f = fopen("veri.bin", "wb");
fwrite(a, sizeof(int), 3, f);    // belleği olduğu gibi yaz (3 · 4 = 12 bayt)
fclose(f);

f = fopen("veri.bin", "rb");
fread(b, sizeof(int), 3, f);     // okunan eleman sayısını döndürür
```

- Metin dosyası insanlar tarafından okunabilir; ikili dosya daha küçük ve hızlıdır ama taşınabilirliği azdır.
- `fseek(f, 0, SEEK_END); ftell(f);` dosyanın bayt cinsinden boyutunu verir.

## 6. Final tekrarı: dönemin özeti

| Hafta | Konu | Anahtar noktalar |
|---|---|---|
| 1 | Algoritma | Sonluluk, akış diyagramı sembolleri, izleme tablosu |
| 2 | İlk program | Ön işlemci → derleyici → bağlayıcı; hata türleri |
| 3 | Tipler, operatörler | **Tam sayı bölmesi**, %, öncelik, a++ / ++a, cast |
| 4 | Girdi-çıktı | %d %f %lf %c %s; `&`; `" %c"`; %5d, %.2f |
| 5 | Koşullar | = / ==, kısa devre, sarkan else, **break'siz switch** |
| 6 | Döngüler | for/while/do-while, break/continue, iç içe, `for(...);` |
| 7 | Fonksiyonlar | Prototip, **değer ile çağırma**, yerel/global/static |
| 8 | Özyineleme | Temel durum, çağrı yığını, fakt/fib/Hanoi, yazdırma sırası |
| 9 | Diziler | 0..n−1, sınır dışı erişim, arama, kabarcık/seçmeli sıralama |
| 10 | 2B diziler | a[i][j], satır/sütun/köşegen, matris çarpımı, `m[][3]` |
| 11 | String | `'\0'`, strlen ≠ sizeof, strcpy/strcat/strcmp, `==` hatası |
| 12 | İşaretçiler | &, *, takas(&a, &b), `*p++`, dizi = işaretçi ilişkisi |
| 13 | Yapılar | `.` ve `->`, typedef, yapı dizileri, değer/adres ile gönderme |
| 14 | Dosyalar | fopen + NULL kontrolü, kipler, fscanf dönüş değeri, fclose |

> 💡 Final stratejisi: Çıktı sorularında **izleme tablosu** çizin; her satırda değişkenlerin değerini yazın. Kod yazma sorularında önce
> **girdi–işlem–çıktı**yı belirleyin, sonra iskeleti (include, main, değişkenler) yazıp algoritmayı yerleştirin. Sınır durumlarını
> (0, negatif, boş dizi, dosya açılamadı) unutmayın.

## Sınavda nasıl çıkar?

- Açma kiplerinin farkı ("w" ile "a"), fopen'ın NULL dönmesi.
- Dosyadan sayı/kayıt okuyup toplam, ortalama, en büyük hesaplama.
- Satır/karakter sayma, dosya kopyalama, büyük harfe çevirerek kopyalama.
- fgetc'nin neden int döndürdüğü; feof hatası.
- Final: dönemin tüm konularını birleştiren program yazma ve çıktı soruları.
