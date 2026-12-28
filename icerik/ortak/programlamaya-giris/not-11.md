# Karakter Dizileri (String)

Ad, soyad, şifre, e-posta, bir cümle… Metinler C'de ayrı bir tip değil, **sonunda `'\0'` bulunan char dizileridir**. Bu hafta string
tanımlamayı, null karakterin önemini, string okuma/yazmayı, `string.h` fonksiyonlarını (strlen, strcpy, strcat, strcmp…), `ctype.h`
karakter fonksiyonlarını ve klasik string algoritmalarını (ters çevirme, palindrom, sesli harf sayma, kelime sayma, Sezar şifresi)
öğreneceğiz.

## 1. String = '\0' ile biten char dizisi

```c
char s[] = "merhaba";     // 7 harf + '\0' = 8 bayt
char t[20] = "abc";       // 20 baytlık yer, içinde "abc\0" ve 0'lar
char u[] = {'a', 'b', '\0'};
```

| İfade | `s` için değer |
|---|---|
| `strlen(s)` | 7 (null hariç karakter sayısı) |
| `sizeof(s)` | 8 (dizinin bayt boyutu, null dahil) |

- `'\0'` (null karakter, değeri 0) **dizinin bittiğini** gösterir. Tüm string fonksiyonları ona kadar okur.
- `'a'` bir **karakter** (tek tırnak), `"a"` bir **string**tir (çift tırnak: `'a'` ve `'\0'`).
- Dizi, metin + 1 karakter (null için) sığacak boyutta olmalıdır.

```c
char h[] = "abcdef";
h[3] = '\0';
printf("%s", h);   // abc  (strlen 3, sizeof hâlâ 7)
```

## 2. Okuma ve yazma

```c
char ad[30];
scanf("%29s", ad);        // & yok (dizi adı zaten adres); boşlukta durur
printf("%s\n", ad);

fgets(ad, sizeof(ad), stdin);   // boşluk dahil tüm satırı okur (sonundaki '\n' de alınır)
ad[strcspn(ad, "\n")] = '\0';   // sondaki '\n'yi sil
```

> ⚠️ `gets` güvensizdir ve standarttan kaldırılmıştır; dizinin boyutunu bilmediği için taşmaya yol açar. `fgets` kullanın.
> `scanf("%s")` ile genişlik (`%29s`) vermek de taşmayı önler.

## 3. string.h fonksiyonları

| Fonksiyon | Görevi | Örnek |
|---|---|---|
| `strlen(s)` | Uzunluk | `strlen("kedi")` = 4 |
| `strcpy(hedef, kaynak)` | Kopyalama | `strcpy(a, "kedi")` |
| `strcat(hedef, kaynak)` | Sonuna ekleme | `strcat(a, "ler")` → "kediler" |
| `strcmp(s1, s2)` | Karşılaştırma: <0, 0, >0 | `strcmp("abc", "abd")` < 0 |
| `strncpy`, `strncat`, `strncmp` | En fazla n karakter | `strncat(x, "cdefgh", 3)` |
| `strchr(s, c)` | c'nin ilk geçtiği yer (yoksa NULL) | |
| `strstr(s, alt)` | Alt dizinin ilk geçtiği yer | `strstr("merhaba dunya", "dun")` → "dunya" |

- `strcmp` sözlük sırasıyla (ASCII kodlarıyla) karşılaştırır: büyük harfler (65–90) küçük harflerden (97–122) **önce** gelir:
  `strcmp("Zeynep", "ali")` < 0.
- Hedef dizide yeterli yer olmalıdır; `strcpy`/`strcat` taşmayı kontrol etmez.

> ⚠️ Stringler `=` ile atanamaz ve `==` ile karşılaştırılamaz. `s1 == s2` iki dizinin **adreslerini** karşılaştırır; içerik aynı olsa da 0
> verir. İçerik için `strcmp(s1, s2) == 0`, kopyalama için `strcpy` kullanılır.

## 4. ctype.h karakter fonksiyonları

| Fonksiyon | Görevi |
|---|---|
| `isalpha(c)`, `isdigit(c)`, `isalnum(c)` | Harf mi, rakam mı, harf/rakam mı |
| `isupper(c)`, `islower(c)`, `isspace(c)` | Büyük/küçük harf, boşluk karakteri |
| `toupper(c)`, `tolower(c)` | Büyük/küçük harfe çevir (harf değilse aynen döner) |

Rakam karakterini sayıya çevirme: `c - '0'`. "12345" → 12345: `val = val * 10 + (m[i] - '0')`.

## 5. String algoritmaları

Bir string üzerinde dolaşmanın standart kalıbı:

```c
for (int i = 0; s[i] != '\0'; i++) { … }   // veya for (i = 0; s[i]; i++)
```

### Kendi strlen'imiz

```c
int uzun(const char *s) {
    int n = 0;
    while (s[n] != '\0') n++;
    return n;
}
```

### Ters çevirme (yerinde)

```c
for (int i = 0, j = strlen(s) - 1; i < j; i++, j--) {
    char t = s[i]; s[i] = s[j]; s[j] = t;
}
```

### Palindrom

`s[i]` ile `s[n − 1 − i]` her i < n/2 için eşitse palindromdur ("kayak").

### Kelime sayma

Boşluk olmayan bir karakter, kelimenin **dışındayken** görülürse yeni kelime başlar:

```c
int kelime = 0, icinde = 0;
for (int i = 0; s[i]; i++) {
    if (s[i] != ' ' && !icinde) { kelime++; icinde = 1; }
    else if (s[i] == ' ') icinde = 0;
}
// "  bir  iki uc  " → 3
```

### Sezar şifresi (3 kaydırma)

```c
if (islower(c)) c = (c - 'a' + 3) % 26 + 'a';
else if (isupper(c)) c = (c - 'A' + 3) % 26 + 'A';
// "xyz" → "abc", "Sezar" → "Vhcdu"
```

### Harf frekansı

```c
int f[26] = {0};
for (int i = 0; s[i]; i++) if (islower(s[i])) f[s[i] - 'a']++;
```

İki kelimenin **anagram** olup olmadığı (listen / silent): frekans dizileri aynıysa anagramdır.

## Sınavda nasıl çıkar?

- strlen ile sizeof farkı; `'\0'` eklenince/değiştirilince çıktı.
- strcpy/strcat/strcmp sonuçları; `==` ile karşılaştırma hatası.
- Sesli harf, kelime, rakam sayma; büyük harfe çevirme; ters çevirme; palindrom.
- String → sayı dönüştürme, Sezar şifresi, anagram.
- Kendi strlen/strcpy/strcmp fonksiyonunu yazma.
