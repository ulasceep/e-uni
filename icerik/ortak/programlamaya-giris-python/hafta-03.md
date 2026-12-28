# 3. Hafta: Değişkenler, Veri Tipleri ve Operatörler

## kolay

? coktan
Python'da `print(7 / 2, 7 // 2, 7 % 2)` deyiminin çıktısı nedir?
- 3 3 1
* 3.5 3 1
- 3.5 3.5 1
- 3 3.5 1
- 3.5 4 1
> / gerçek bölme, // tam bölme, % kalan.

? coktan
`print(2 ** 10)` deyiminin çıktısı nedir?
- 20
- 100
* 1024
- 12
- 210
> ** üs operatörüdür.

? coktan
`print(type(6 / 3))` deyiminin çıktısı nedir?
- <class 'int'>
- <class 'str'>
- 2
* <class 'float'>
- <class 'bool'>
> / her zaman float üretir: 2.0.

? coktan
Aşağıdakilerden hangisi geçerli bir Python değişken adıdır?
- 2sayi
- ogrenci sayisi
- for
- not-ort
* ogrenci_sayisi
> Harf/_ ile başlar, boşluk ve tire içermez, anahtar kelime olamaz.

? coktan
`x = 5; x += 3; x *= 2` sonrasında x kaçtır?
* 16
- 13
- 10
- 11
- 8
> 5 + 3 = 8, 8 · 2 = 16. {{neden: Bileşik atama operatörleriyle önce ekleme sonra çarpma yap}}

? coktan
İki değişkenin değerini geçici değişken kullanmadan değiştiren Python deyimi hangisidir?
- a = b; b = a
* a, b = b, a
- swap(a, b)
- a <=> b
- a == b
> Demet ataması sağdaki değerleri önce hesaplar, sonra atar.

? dy
Python'da bir değişkenin tipini tanımlarken belirtmek zorunludur (ör. int x = 5).
= yanlış
> Python dinamik tiplidir; tip atanan değerden belirlenir.

? dy
Python'da int tipindeki sayıların bir üst sınırı yoktur; çok büyük tam sayılar taşma olmadan hesaplanabilir.
= doğru
> Örneğin 2 ** 100 sorunsuz hesaplanır.

? klasik
Aşağıdaki ifadelerin değerlerini ve tiplerini (int/float) bulunuz: (a) 17 / 5 (b) 17 // 5 (c) 17 % 5 (d) 2 ** 3 (e) 6 / 3
= (a) 3.4 float (b) 3 int (c) 2 int (d) 8 int (e) 2.0 float. Puanlama: her şık 2.
> / her zaman float, // ve % int operandlarla int üretir.

? klasik
Python'un dört temel veri tipini (int, float, str, bool) birer örnekle açıklayınız. type() fonksiyonunun görevini belirtiniz.
= int: tam sayı (42); float: ondalıklı sayı (3.14); str: metin ("merhaba"); bool: mantıksal değer (True/False). type(x), x'in tipini döndürür: type(3.14) → <class 'float'>. Puanlama: her tip 2, type 2.
> Python'da tek karakter de str tipindedir; ayrı bir char tipi yoktur.

? klasik
Yarıçapı r = 2.5 olan dairenin alanını ve çevresini hesaplayıp yazdıran Python kodunu yazınız (pi = 3.14159).
=
```python
pi = 3.14159
r = 2.5
alan = pi * r ** 2
cevre = 2 * pi * r
print("Alan:", alan)
print("Cevre:", cevre)
```
Alan ≈ 19.6349, çevre ≈ 15.708. Puanlama: değişkenler 2, alan (** kullanımı) 3, çevre 3, çıktı 2.
> math modülündeki math.pi daha hassas bir değerdir.

? klasik
Aşağıdaki değişken adlarının geçerli olup olmadığını gerekçesiyle belirtiniz: (a) sayi_1 (b) 2sayi (c) _gecici (d) ogrenci-no (e) class (f) Toplam
= (a) geçerli (b) geçersiz: rakamla başlıyor (c) geçerli (d) geçersiz: tire içeriyor (e) geçersiz: anahtar kelime (f) geçerli (toplam'dan farklı bir ad). Puanlama: her biri yaklaşık 1,5, gerekçeler 1.
> Python geleneğinde değişken adları küçük harf ve alt çizgiyle yazılır.

? klasik
Bir öğrencinin üç notu 70, 85 ve 90'dır. Ortalamayı hesaplayıp iki ondalık basamağa yuvarlayarak yazdıran kodu yazınız. Aynı hesap // ile yapılırsa ne olur?
=
```python
ort = (70 + 85 + 90) / 3
```
→ 81.666…; print(round(ort, 2)) → 81.67. // ile: 245 // 3 = 81 (ondalık kısım kaybolur). Puanlama: parantezli ifade 3, / kullanımı 2, round 3, // karşılaştırması 2.
> Python'da / zaten ondalıklı sonuç verdiği için C'deki gibi tür dönüşümüne gerek yoktur.

? klasik
Aşağıdaki kodun çıktısını açıklayarak bulunuz.
```python
x = 5
x += 3
x *= 2
x %= 5
print(x)
```
= x = 8, 16, 16 % 5 = 1. Çıktı: 1. Puanlama: her adım 3, sonuç 1.
> Python'da x++ yoktur; x += 1 yazılır.

## orta

? coktan
`print(-7 // 2, -7 % 2)` deyiminin çıktısı nedir?
- -3 -1
- -3 1
* -4 1
- -4 -1
- -3.5 1
> // aşağıya yuvarlar (−4); kalan bölenin işaretini alır (1): (−4) · 2 + 1 = −7.

? coktan
`print(2 ** 3 ** 2)` deyiminin çıktısı nedir?
- 64
- 36
- 12
* 512
- 81
> ** sağdan sola gruplanır: 2 ** 9 = 512.

? coktan
`print(-2 ** 2)` deyiminin çıktısı nedir?
- 4
- -2
- 0
- Hata
* -4
> ** tekli eksiden önce uygulanır: −(2²).

? coktan
`print(int(3.99), int(-3.99))` çıktısı nedir?
* 3 -3
- 4 -4
- 3 -4
- 4 -3
- 3.99 -3.99
> int() ondalık kısmı atar (sıfıra doğru keser), yuvarlamaz.

? coktan
`print("7" * 2, int("7") * 2)` çıktısı nedir?
- 14 14
* 77 14
- 77 77
- 14 77
- TypeError
> String tekrarlanır; int'e çevrilen değer çarpılır.

? coktan
`print(0.1 + 0.2 == 0.3)` çıktısı nedir?
- True
- 0.3
* False
- TypeError
- None
> 0.1 + 0.2 = 0.30000000000000004; ondalıklı sayılar ikili sistemde tam gösterilemez.

? dy
Python'da `int("3.5")` ifadesi 3 sonucunu verir.
= yanlış
> "3.5" tam sayı biçiminde olmadığı için ValueError oluşur; int(float("3.5")) = 3.

? dy
Python'da True + True ifadesinin değeri 2'dir.
= doğru
> bool, int'in alt türüdür; True 1, False 0 gibi davranır.

? klasik
Aşağıdaki ifadelerin değerlerini bulunuz: (a) 2 + 3 * 4 - 6 / 2 (b) 10 - 4 - 3 (c) 100 / 10 / 5 (d) 17 % 5 * 2 (e) (2 + 3) * (4 - 6) / 2
= (a) 11.0 (b) 3 (c) 2.0 (d) 4 (e) -5.0. Puanlama: her şık 2.
> İfadede / varsa sonuç float olur.

? klasik
Saniye cinsinden verilen süreyi (ör. 3725) saat, dakika ve saniyeye çeviren Python deyimlerini // ve % ile yazınız. Aynı işi divmod ile nasıl yapabileceğinizi gösteriniz.
=
```python
saat = s // 3600
dakika = s % 3600 // 60
saniye = s % 60
```
→ 1, 2, 5. divmod ile: saat, kalan = divmod(s, 3600); dakika, saniye = divmod(kalan, 60). Puanlama: // ve % çözümü 6, divmod çözümü 3, sonuç 1.
> divmod(a, b) (a // b, a % b) demetini döndürür.

? klasik
Dört basamaklı bir sayının (1234) basamaklarını // ve % kullanarak ayıran ifadeleri yazınız.
=
```python
binler = n // 1000        # 1
yuzler = n // 100 % 10    # 2
onlar = n // 10 % 10      # 3
birler = n % 10           # 4
```
Puanlama: her basamak 2, sonuçlar 2.
> Alternatif: str(n) ile string'e çevirip karakterlere erişmek.

? klasik
C ve Python'da bölme işlemini karşılaştırınız: 7/2, -7/2 (C) ve 7/2, 7//2, -7//2 (Python) ifadelerinin sonuçlarını yazınız.
= C: 7/2 = 3 (iki int ⇒ tam sayı bölmesi), −7/2 = −3 (sıfıra doğru keser). Python: 7/2 = 3.5 (her zaman gerçek bölme), 7//2 = 3, −7//2 = −4 (aşağıya, −∞ yönüne yuvarlar). Puanlama: C sonuçları 4, Python sonuçları 4, yorum 2.
> Python'da negatif tam bölme C'den farklı sonuç verir; sınavlarda sık sorulur.

? klasik
Aşağıdaki dönüşümlerin sonuçlarını yazınız: (a) float(7) (b) int("42") + 1 (c) str(4) + "2" (d) round(81.6666, 2) (e) int("12") + int("3") ile "12" + "3" farkı
= (a) 7.0 (b) 43 (c) "42" (d) 81.67 (e) 15 ve "123": ilki sayıların toplamı, ikincisi metin birleştirme. Puanlama: her şık 2.
> input() her zaman str döndürdüğü için bu dönüşümler kullanıcıdan sayı alırken gereklidir.

? klasik
Celsius sıcaklığını Fahrenheit'a çeviren ifadeyi (F = 9/5 · C + 32) Python'da yazınız ve C = 100 için sonucu bulunuz. Aynı ifadede / yerine // kullanılırsa ne olur?
=
```python
F = 9 / 5 * C + 32
```
→ 212.0. // ile: 9 // 5 = 1 ⇒ F = 1 · 100 + 32 = 132 (yanlış). Puanlama: doğru ifade 4, sonuç 2, // hatası 4.
> Python'da / kullanmak C'deki tam sayı bölmesi tuzağını ortadan kaldırır; // bilinçli kullanılmalıdır.

? klasik
Kilo (kg) ve boy (m) değerlerinden vücut kitle indeksini (VKİ = kilo / boy²) hesaplayıp bir ondalıkla yazdıran kodu yazınız. 72 kg ve 1,80 m için sonucu veriniz.
=
```python
kilo = 72
boy = 1.80
vki = kilo / boy ** 2
print(round(vki, 1))
```
→ 22.2. Puanlama: ** kullanımı 3, formül 4, yuvarlama ve sonuç 3.
> ** çarpma ve bölmeden önce uygulandığı için kilo / boy ** 2 doğrudur; parantez kullanmak da okunurluğu artırır.

## zor

? coktan
`print(round(2.5), round(3.5))` çıktısı nedir?
- 3 4
- 2 3
- 3 3
* 2 4
- 2.5 3.5
> Python yarımları en yakın çift sayıya yuvarlar ("banker's rounding").

? coktan
`print(-17 // 5, -17 % 5)` çıktısı nedir?
- -3 -2
- -3 2
- -4 -3
- -3.4 3
* -4 3
> −17 / 5 = −3.4 → aşağıya −4; kalan −17 − (−20) = 3. {{neden: Tam bölme operatörü sonucu her zaman eksi sonsuza yuvarlar ¦ Kalanı bölünenden bölen ile bölümün çarpımını çıkararak bul}}

? coktan
`print(5 // 2 * 2.0)` çıktısı nedir?
* 4.0
- 5.0
- 4
- 5
- 2.5
> 5 // 2 = 2, 2 · 2.0 = 4.0.

? coktan
`print(bool(0), bool(""), bool("0"), bool([]))` çıktısı nedir?
- False False False False
* False False True False
- False True True False
- True False True True
- False False True True
> 0, boş string ve boş liste yanlıştır; "0" boş olmayan bir string'dir (doğru).

? coktan
`print(7.5 % 2, 7.0 // 2)` çıktısı nedir?
- 1 3
- 1.5 3
* 1.5 3.0
- 3.75 3.5
- TypeError
> Python'da % ve // ondalıklı sayılarla da çalışır; sonuç float'tır.

? coktan
`k = 10; k //= 3; k **= 2` sonrasında k kaçtır?
- 11.11
- 100
- 3
* 9
- 6
> 10 // 3 = 3, 3 ** 2 = 9.

? dy
Her a ve b ≠ 0 tam sayısı için Python'da (a // b) * b + a % b == a eşitliği doğrudur.
= doğru
> // ve % bu eşitliği sağlayacak şekilde tanımlanmıştır (negatif sayılar dahil).

? klasik
Aşağıdaki ifadelerin değerlerini açıklayarak bulunuz: (a) `2 ** 3 ** 2` (b) `-2 ** 2` (c) `(-2) ** 2` (d) `2 ** -1` (e) `4 ** 0.5`
= (a) 512 (sağdan sola: 2 ** 9) (b) −4 (** tekli eksiden önce) (c) 4 (d) 0.5 (negatif üs float verir) (e) 2.0 (karekök). Puanlama: her şık 2.
> Kesirli üs ile kök alınabilir: x ** 0.5 = √x.

? klasik
Python'da round(2.5), round(3.5) ve round(2.675, 2) sonuçlarını yazınız. Bu sonuçların okul matematiğindeki yuvarlamadan neden farklı olduğunu iki ayrı nedenle açıklayınız.
= round(2.5) = 2, round(3.5) = 4: Python tam yarımları en yakın çift sayıya yuvarlar (istatistiksel yanlılığı azaltmak için). round(2.675, 2) = 2.67: 2.675 ikili sistemde tam gösterilemez, bellekteki değer 2.67499999… olduğu için aşağı yuvarlanır. Puanlama: sonuçlar 4, çift sayıya yuvarlama 3, ondalık gösterim 3.
> Para hesaplarında decimal modülü kullanmak bu sorunları önler.

? klasik
C'de int tipinin taşabildiğini biliyoruz. Python'da 2 ** 100 ve 25 faktöriyel gibi büyük sayıların hesaplanmasında taşma olur mu? Açıklayınız. Ondalıklı sayılar (float) için durum nedir?
= Python'un int tipi keyfi büyüklükte (bellek yettiği sürece) tam sayıları destekler; 2 ** 100 = 1267650600228229401496703205376 taşma olmadan hesaplanır. float ise donanımın çift duyarlıklı sayısıdır (~15–17 anlamlı basamak, en büyük ≈ 1.8e308); çok büyük değerlerde inf'e gider ya da hassasiyet kaybolur, 0.1 + 0.2 gibi işlemlerde yuvarlama hatası oluşur. Puanlama: int açıklaması 5, float açıklaması 5.
> Bu nedenle Python, büyük sayılarla çalışan kriptografi gibi alanlarda pratiktir.

? klasik
Aşağıdaki kodun çıktısını satır satır bulunuz.
```python
a, b = 3, 7
a, b = b, a
print(a, b)
x = 7; y = 2
print(x / y, x // y, x % y, x ** y)
print(3 == 3.0, "3" == 3)
print(9 // 2 * 2 + 9 % 2)
```
= 7 3 / 3.5 3 1 49 / True False / 9. Puanlama: her satır 2,5.
> 3 == 3.0 sayısal eşitliktir (True); "3" ile 3 farklı tiplerdir (False).

? klasik
Kullanıcının girdiği iki tam sayının ortalamasını iki ondalıkla yazan bir program parçasında öğrencinin yazdığı `print("Ortalama: " + (a + b) / 2)` satırı hata veriyor. Hatanın türünü ve nedenini açıklayıp iki farklı düzeltme yazınız.
= TypeError: str ile float + ile birleştirilemez. Düzeltme 1: print("Ortalama:", round((a + b) / 2, 2)). Düzeltme 2: print("Ortalama: " + str(round((a + b) / 2, 2))) veya f-string: print(f"Ortalama: {(a + b) / 2:.2f}"). Puanlama: hata türü 3, neden 3, iki düzeltme 2+2.
> f-string biçimlendirmesini gelecek hafta ayrıntılı göreceğiz.

? klasik
Bir ürünün KDV hariç fiyatı 123.45 TL'dir. %20 KDV eklenmiş fiyatı hesaplayan ve sonucu 2 ondalıkla yazdıran kodu yazınız. Para hesaplarında float kullanmanın riskini ve bir çözümünü belirtiniz.
=
```python
fiyat = 123.45
kdvli = fiyat * 1.20
print(round(kdvli, 2))
```
→ 148.14. Risk: float ondalık değerleri tam gösteremez, toplamalarda kuruş hataları birikir. Çözüm: kuruş cinsinden int ile çalışmak (12345 * 120 // 100) veya decimal.Decimal kullanmak. Puanlama: hesap 4, sonuç 2, risk 2, çözüm 2.
> Bankacılık yazılımları kesin ondalık aritmetik kullanır.

? klasik
Aşağıdaki ifadelerin değerlerini bulunuz (a = 7, b = 2, c = 2.0): (a) a // b * b (b) a / c (c) a % b + a // b (d) a // c (e) a / b / 2
= (a) 6 (b) 3.5 (c) 4 (d) 3.0 (e) 1.75. Puanlama: her şık 2.
> Operandlardan biri float ise // sonucu da float olur.

? klasik
Bir değişkene önce 5, sonra "beş", sonra 5.0 atanıyor. Her atamadan sonra type() çıktısını yazınız ve dinamik tiplemenin bir avantajını ve bir riskini açıklayınız.
= <class 'int'>, <class 'str'>, <class 'float'>. Avantaj: kısa ve esnek kod; tip bildirimi gerekmez. Risk: yanlış tipteki değer ancak çalışma zamanında hata verir (ör. "beş" + 1 → TypeError); büyük programlarda hatalar geç fark edilir. Puanlama: type çıktıları 4, avantaj 3, risk 3.
> Tip ipuçları (x: int = 5) ve denetim araçları bu riski azaltır.
