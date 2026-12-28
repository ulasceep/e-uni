# 11. Hafta: String İşlemleri

## kolay

? coktan
`s = "Merhaba"` için `s[1:4]` nedir?
* "erh"
- "Mer"
- "erha"
- "rha"
- "e"
> İndis 1, 2, 3 alınır.

? coktan
`s = "Merhaba"` için `s[::-1]` nedir?
- "Merhaba"
* "abahreM"
- "a"
- "Mraa"
- Hata
> Adım −1 string'i ters çevirir.

? coktan
Bir string'in başındaki ve sonundaki boşlukları silen metot hangisidir?
- trim
- clean
* strip
- remove
- cut
> `"  ali  "`.strip() → "ali".

? coktan
`print("banana".count("a"))` çıktısı nedir?
- 1
- 2
- 6
* 3
- 0
> b-a-n-a-n-a: üç a.

? coktan
`print("-".join(["2024", "01", "05"]))` çıktısı nedir?
- ['2024', '01', '05']
- 2024 01 05
- -2024-01-05
- 20240105
* 2024-01-05
> join, listedeki string'leri araya ayırıcı koyarak birleştirir.

? coktan
`print("bir iki uc".split())` çıktısı nedir?
* ['bir', 'iki', 'uc']
- "bir iki uc"
- ('bir', 'iki', 'uc')
- ['b', 'i', 'r']
- 3
> split boşluklara göre böler ve liste döndürür.

? dy
Python'da string'ler değiştirilemez; s[0] = "m" ataması hata verir.
= doğru
> TypeError: 'str' object does not support item assignment.

? dy
`s.upper()` çağrısı tek başına yazıldığında s değişkeninin içeriği büyük harfe dönüşür.
= yanlış
> Metot yeni bir string döndürür; s = s.upper() gerekir.

? klasik
Kullanıcıdan alınan bir kelimenin uzunluğunu, ilk ve son harfini, büyük harfli hâlini ve tersini yazdıran programı yazınız. "python" için çıktıları veriniz.
=
```python
s = input()
print(len(s), s[0], s[-1], s.upper(), s[::-1])
```
"python" → 6 p n PYTHON nohtyp. Puanlama: len 2, indisler 2, upper 2, ters 2, çıktılar 2.
> Negatif indis sondan sayar.

? klasik
Bir cümledeki sesli harflerin (İngilizce a, e, i, o, u; büyük/küçük) sayısını bulan programı yazınız. "Programlama" için sonucu veriniz.
=
```python
sayac = 0
for c in s:
    if c in "aeiouAEIOU":
        sayac += 1
```
(Kısa: sum(1 for c in s if c.lower() in "aeiou").) "Programlama" → 4. Puanlama: döngü 3, in ile kontrol 5, sonuç 2.
> in operatörü karakterin bir string içinde olup olmadığını sınar.

? klasik
String'lerin değiştirilemez olmasının ne anlama geldiğini açıklayınız. "kedi" string'inin ilk harfini "K" yapan kodu yazınız.
= Bir string oluşturulduktan sonra karakterleri yerinde değiştirilemez; tüm işlemler yeni string üretir.
```python
s = "kedi"
s = "K" + s[1:]
```
→ "Kedi" (veya s.capitalize()). Puanlama: açıklama 5, kod 5.
> Değişken yeni bir string'e bağlanır; eski string değişmez.

? klasik
`"  Ali Veli  "` string'ine strip(), upper(), lower() ve title() uygulandığında sonuçları yazınız (strip'ten sonra diğerleri uygulanmış kabul ediniz).
= strip → "Ali Veli"; upper → "ALI VELI"; lower → "ali veli"; title → "Ali Veli". Puanlama: her metot 2,5.
> Metotlar zincirlenebilir: s.strip().upper().

? klasik
Bir string'de bir karakterin kaç kez geçtiğini (a) count metoduyla, (b) döngüyle bulan kodları yazınız. "banana" ve "a" için sonucu veriniz.
= (a) `s.count("a")`. (b)
```python
n = 0
for c in s:
    if c == "a":
        n += 1
```
Sonuç: 3. Puanlama: (a) 3, (b) 5, sonuç 2.
> Döngüyle yazabilmek algoritmanın mantığını gösterir.

? klasik
find ve index metotlarının farkını "banana" örneğiyle açıklayınız: "n" ve "z" için sonuçları yazınız.
= "banana".find("n") = 2, "banana".index("n") = 2. Bulunamazsa: find("z") = −1 döndürür; index("z") ValueError hatası verir. Puanlama: n sonuçları 4, z sonuçları 4, açıklama 2.
> Arama sonucu kontrol edilecekse find, bulunması kesinse index kullanılır.

## orta

? coktan
`print("banana".replace("a", "o", 1))` çıktısı nedir?
- bonono
* bonana
- banano
- banana
- bnn
> Üçüncü parametre en fazla kaç kez değiştirileceğini belirtir.

? coktan
`print("a,b,,c".split(","))` çıktısı nedir?
- ['a', 'b', 'c']
- ['a,b,,c']
* ['a', 'b', '', 'c']
- ['a', 'b', ',', 'c']
- ['a', 'b', None, 'c']
> Ardışık ayırıcılar arasında boş string oluşur.

? coktan
`print("Zeynep" < "ali", "10" < "9")` çıktısı nedir?
- False False
- False True
- True False
* True True
- TypeError
> Karakter kodları karşılaştırılır: 'Z' (90) < 'a' (97); '1' (49) < '9' (57).

? coktan
`print(len("  bir  iki uc  ".split()))` çıktısı nedir?
- 5
- 7
- 15
- 2
* 3
> split() fazla boşlukları yok sayar.

? coktan
`print(ord("a") - ord("A"), chr(66))` çıktısı nedir?
* 32 B
- 26 B
- 32 b
- 1 C
- 65 B
> 97 − 65 = 32; 66 'B'dir.

? coktan
`print(" ".join("merhaba dunya".split()[::-1]))` çıktısı nedir?
- abahrem aynud
* dunya merhaba
- aynud abahrem
- merhaba dunya
- ['dunya', 'merhaba']
> Kelime listesi ters çevrilip boşlukla birleştirilir.

? dy
`"ali" in "kalinlik"` ifadesi True verir.
= doğru
> in alt dize araması yapar: "k-ali-nlik".

? dy
`"abc".find("z")` ifadesi ValueError hatası verir.
= yanlış
> find bulamazsa −1 döndürür; hata veren index'tir.

? klasik
Bir kelimenin palindrom olup olmadığını büyük/küçük harf ve boşlukları yok sayarak kontrol eden fonksiyonu yazınız. "Kayak" ve "Ey Edip Adanada pide ye" için sonuçları veriniz.
=
```python
def palindrom(s):
    t = s.lower().replace(" ", "")
    return t == t[::-1]
```
"Kayak" → True; "Ey Edip Adanada pide ye" → "eyedipadanadapideye" → True. Puanlama: temizleme 4, karşılaştırma 4, sonuçlar 2.
> Dilimlemeyle ters çevirme palindrom kontrolünü tek satıra indirir.

? klasik
Bir cümlede her kelimenin ilk harfini büyük yapan kodu (a) title ile, (b) split, capitalize ve join ile yazınız. "hello world" için sonucu veriniz.
= (a) `s.title()`. (b) `" ".join(k.capitalize() for k in s.split())`. Sonuç: "Hello World". Puanlama: (a) 3, (b) 5, sonuç 2.
> title, kesme işaretinden sonraki harfi de büyütebilir ("ali's" → "Ali'S"); (b) yöntemi daha denetimlidir.

? klasik
Sezar şifreleme fonksiyonunu (büyük ve küçük harfleri ayrı, diğer karakterler aynı) ord ve chr ile yazınız. "Sezar" kelimesini 3 kaydırmayla şifreleyip aynı fonksiyonla geri çözünüz.
=
```python
def sezar(s, k):
    r = ""
    for c in s:
        if c.islower():
            r += chr((ord(c) - 97 + k) % 26 + 97)
        elif c.isupper():
            r += chr((ord(c) - 65 + k) % 26 + 65)
        else:
            r += c
    return r
```
sezar("Sezar", 3) = "Vhcdu"; sezar("Vhcdu", -3) = "Sezar". Puanlama: küçük harf 3, büyük harf 3, şifreleme 2, çözme 2.
> Python'da negatif sayıların % 26 sonucu 0–25 arasında olduğu için −3 ile çözme doğrudan çalışır.

? klasik
"15/06/2000" biçimindeki bir tarihten gün, ay ve yılı tam sayı olarak ayıran kodu split ve map ile yazınız; ardından tarihi "2000-06-15" biçiminde yazdırınız.
=
```python
g, a, y = map(int, t.split("/"))
print(f"{y}-{a:02d}-{g:02d}")
```
→ 2000-06-15. Puanlama: split ve map 5, açma 2, biçim 3.
> :02d tek basamaklı ayı/günü iki basamaklı yazar.

? klasik
Basit bir e-posta kontrolü yazınız: tam olarak bir "@" içermeli, "@" ile başlamamalı, "@"den sonraki kısımda en az bir "." bulunmalı ve nokta ile bitmemeli. "ali@ornek.com" ve "ali@ornek" için sonuçları veriniz.
=
```python
def gecerli(e):
    if e.count("@") != 1 or e.startswith("@"):
        return False
    alan = e.split("@")[1]
    return "." in alan and not alan.endswith(".")
```
"ali@ornek.com" → True; "ali@ornek" → False. Puanlama: @ kontrolleri 4, alan adı kontrolü 4, sonuçlar 2.
> Gerçek doğrulama için düzenli ifadeler (re modülü) kullanılır.

? klasik
Bir cümledeki en uzun kelimeyi ve uzunluğunu bulan kodu yazınız. "Python ile programlama öğreniyorum" için sonucu veriniz.
=
```python
kelimeler = s.split()
en = max(kelimeler, key=len)
print(en, len(en))
```
→ "programlama" 11 ("öğreniyorum" da 11 harflidir; max eşitlikte ilk karşılaşılanı döndürür). Puanlama: split 3, max ve key 5, sonuç 2.
> Eşit uzunlukta kelimeler varsa max ilk karşılaşılanı döndürür.

## zor

? coktan
`s2 = "mississippi"` için `print(s2.count("ss"), s2.rfind("s"))` çıktısı nedir?
- 4 7
- 2 7
* 2 6
- 4 6
- 3 6
> "ss" iki kez (çakışmasız); son "s" indis 6'dadır.

? coktan
`print("a-b-c".split("-", 1))` çıktısı nedir?
- ['a', 'b', 'c']
- ['a-b', 'c']
- ['a']
* ['a', 'b-c']
- ['-']
> En fazla bir kez bölünür.

? coktan
`print("ab".center(6, "*"), "7".zfill(3))` çıktısı nedir?
- `ab**** 700`
- `***ab* 007`
- `**ab** 7`
- `ab 007`
* `**ab** 007`
> center ortalar ve dolgu karakteri ekler; zfill başa sıfır ekler.

? coktan
Aşağıdakilerden hangisi s string'inin büyük harfli hâlini s'ye kalıcı olarak atar?
* s = s.upper()
- s.upper()
- upper(s)
- s[:] = s.upper()
- s.upper() = s
> Metot yeni string döndürür; atama gerekir.

? coktan
`print(sum(int(c) for c in "a1b2c3" if c.isdigit()))` çıktısı nedir?
- "123"
* 6
- 123
- 3
- TypeError
> Rakam karakterleri int'e çevrilip toplanır.

? coktan
`print(str(123)[::-1], int(str(1200)[::-1]))` çıktısı nedir?
- 321 2100
- 123 21
* 321 21
- 321 0021
- Hata
> "0021" int'e çevrilince baştaki sıfırlar düşer.

? dy
Çok sayıda küçük parçayı birleştirirken parçaları listeye toplayıp sonunda "".join(liste) kullanmak, döngüde += ile birleştirmekten genellikle daha verimlidir.
= doğru
> String'ler değiştirilemediği için her += yeni bir string oluşturabilir.

? klasik
İki kelimenin anagram olup olmadığını (a) sorted ile, (b) karakter frekans sözlüğüyle kontrol eden fonksiyonlar yazınız; büyük/küçük harf ve boşlukları yok sayınız. "Listen" / "Silent" için sonucu veriniz.
= Temizleme: t = s.lower().replace(" ", ""). (a) sorted(t1) == sorted(t2). (b) Her harfin sayısı sözlükte tutulup sözlükler karşılaştırılır (veya Counter(t1) == Counter(t2)). Sonuç: True. Puanlama: temizleme 2, (a) 3, (b) 4, sonuç 1.
> sorted bir string'i sıralı karakter listesine çevirir.

? klasik
Bir string'deki boşlukları silen, art arda gelen aynı karakterleri teke indiren (ör. "aaabbc" → "abc") ve sonucu döndüren fonksiyonu yazınız. `"a  aab bbc"` için sonucu veriniz.
=
```python
def sadelestir(s):
    s = s.replace(" ", "")
    if not s:
        return ""
    r = [s[0]]
    for c in s[1:]:
        if c != r[-1]:
            r.append(c)
    return "".join(r)
```
`"a  aab bbc"` → "aaabbbc" → "abc". Puanlama: boşluk silme 2, tekrar kontrolü 5, join 2, sonuç 1.
> Liste + join kalıbı verimli string üretimi sağlar.

? klasik
Bir şifrenin güçlü olup olmadığını kontrol eden fonksiyonu yazınız: en az 8 karakter, en az bir büyük harf, bir küçük harf, bir rakam ve bir özel karakter (harf/rakam olmayan) içermeli. "Abc123!x" ve "abc12345" için sonuçları veriniz.
=
```python
def guclu(s):
    return len(s) >= 8 and any(c.isupper() for c in s) and any(c.islower() for c in s) and any(c.isdigit() for c in s) and any(not c.isalnum() for c in s)
```
"Abc123!x" → True; "abc12345" → False. Puanlama: uzunluk 2, dört any koşulu 6, sonuçlar 2.
> any, en az bir eleman koşulu sağlıyorsa True döndürür.

? klasik
Bir metindeki kelimelerin frekansını, noktalama işaretlerini atıp küçük harfe çevirerek sözlükle hesaplayan fonksiyonu yazınız. "Bir, iki. Bir!" için sonucu veriniz.
=
```python
def frekans(metin):
    for p in ".,!?;:":
        metin = metin.replace(p, "")
    f = {}
    for k in metin.lower().split():
        f[k] = f.get(k, 0) + 1
    return f
```
→ {'bir': 2, 'iki': 1}. Puanlama: noktalama temizleme 3, lower ve split 3, sayma 3, sonuç 1.
> string modülündeki string.punctuation tüm noktalama işaretlerini içerir.

? klasik
"Run-length encoding" sıkıştırmasını yazınız: "aaabccdddd" → "a3b1c2d4". Çözme fonksiyonunu da yazınız (sayıların tek basamaklı olduğunu kabul ediniz).
=
```python
def sikistir(s):
    if not s:
        return ""
    r = []
    say = 1
    for i in range(1, len(s)):
        if s[i] == s[i - 1]:
            say += 1
        else:
            r.append(s[i - 1] + str(say))
            say = 1
    r.append(s[-1] + str(say))
    return "".join(r)

def ac(k):
    return "".join(k[i] * int(k[i + 1]) for i in range(0, len(k), 2))
```
"aaabccdddd" → "a3b1c2d4" → geri "aaabccdddd". Puanlama: sıkıştırma 6, açma 3, sonuç 1.
> Son grubu döngüden sonra eklemeyi unutmamak gerekir.

? klasik
Aşağıdaki kodun çıktısını açıklayarak bulunuz.
```python
s = "Merhaba Dunya"
print(s[8:], s.split()[0][::-1])
print(s.lower().count("a"), s.find("Dunya"))
print(s.replace("a", "").upper())
```
= "Dunya abahreM" / 3 8 / "MERHB DUNY". s[8:] = "Dunya"; ilk kelime ters çevrilince "abahreM". Küçük harfli metinde a harfi merh-a-b-a ve duny-a içinde toplam 3 kez geçer; "Dunya" 8. indiste başlar. replace tüm küçük a'ları siler ("Merhb Duny"), upper büyütür. Puanlama: ilk satır 3, ikinci satır 4, üçüncü satır 3.
> Çıktı sorularında her ifadeyi ayrı ayrı ve adım adım hesaplayın.

? klasik
Python'da Türkçe karakterlerle çalışırken dikkat edilmesi gereken bir büyük/küçük harf sorununu açıklayınız ("I" ve "i" harfleri). Türkçe'ye uygun bir küçük harfe çevirme fonksiyonu yazınız.
= Python'un lower/upper metotları dilden bağımsız Unicode kurallarını uygular: "I".lower() → "i" (Türkçede "ı" olmalı), "i".upper() → "I" (Türkçede "İ" olmalı); "İ".lower() ise "i̇" (noktalı birleşik karakter) üretir. Çözüm:
```python
def tr_lower(s):
    return s.replace("I", "ı").replace("İ", "i").lower()
```
Puanlama: sorunun açıklaması 5, fonksiyon 5.
> Kullanıcı adlarını karşılaştırırken bu fark hatalara yol açabilir.

## kolay

? klasik
Kullanıcının girdiği ad ve soyadı alıp baş harflerini (ör. "Ali Veli" → "A.V.") büyük harfle yazdıran programı split ile yazınız.
=
```python
ad, soyad = input().split()
print(f"{ad[0].upper()}.{soyad[0].upper()}.")
```
"ali veli" → "A.V.". Puanlama: split ve açma 4, indis 2, upper 2, biçim 2.
> Birden fazla ad varsa: ".".join(k[0].upper() for k in s.split()) + ".".
