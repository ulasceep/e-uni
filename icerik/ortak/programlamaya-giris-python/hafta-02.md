# 2. Hafta: Python Ortamı ve İlk Program

## kolay

? coktan
Ekrana çıktı vermek için kullanılan Python fonksiyonu hangisidir?
- echo
- printf
- write
* print
- cout
> print verilen değerleri ekrana yazar.

? coktan
Python'da tek satırlık yorum hangi karakterle başlar?
- //
- /*
- --
- %
* #
> # ile başlayan kısım yorumlanmaz.

? coktan
Python'da kod bloklarını (ör. if'in gövdesi) belirleyen nedir?
* Girinti (satır başındaki boşluklar)
- Süslü parantezler { }
- begin / end
- Noktalı virgül
- Köşeli parantez
> Python bloklarını girintiyle belirler; standart 4 boşluktur.

? coktan
`print("Toplam:", 2 * 3 + 1)` deyiminin çıktısı nedir?
- Toplam:7
* Toplam: 7
- Toplam: 2 * 3 + 1
- Toplam: 9
- Toplam: 8
> Çarpma önce yapılır (7); print değerler arasına boşluk koyar.

? coktan
Python programlarını satır satır okuyup çalıştıran programa ne denir?
- Derleyici
- Bağlayıcı
* Yorumlayıcı
- Yükleyici
- Ön işlemci
> Python yorumlanan bir dildir.

? coktan
`print("3" + "4")` deyiminin çıktısı nedir?
- 7
- 3 4
- Hata
* 34
- "34"
> İki string birleştirilir.

? dy
Python'da her deyimin sonuna noktalı virgül koymak zorunludur.
= yanlış
> Satır sonu deyimi bitirir; noktalı virgül gerekmez (yalnızca aynı satırda birden çok deyim ayırmak için kullanılabilir).

? dy
print fonksiyonu varsayılan olarak çıktının sonunda alt satıra geçer.
= doğru
> end parametresinin varsayılan değeri "\n"dir.

? klasik
Ekrana adınızı ve bir alt satıra bölümünüzü yazan bir Python programı yazınız. Aynı çıktıyı tek bir print ile nasıl elde edebileceğinizi gösteriniz.
= print("Ayşe Yılmaz") ve print("Bilgisayar Mühendisliği"). Tek print ile: print("Ayşe Yılmaz\nBilgisayar Mühendisliği") veya print("Ayşe Yılmaz", "Bilgisayar Mühendisliği", sep="\n"). Puanlama: iki print 4, tek print çözümü 4, doğru çıktı 2.
> \n kaçış dizisi yeni satıra geçer.

? klasik
Derleyici ile yorumlayıcı arasındaki farkı açıklayınız; Python'un hangi gruba girdiğini ve bunun programcıya etkisini belirtiniz.
= Derleyici programın tamamını çalıştırmadan önce makine diline çevirip ayrı bir çalıştırılabilir dosya üretir (C). Yorumlayıcı kodu satır satır okuyup çalıştırır (Python). Python yorumlanan bir dildir: kod hemen denenebilir, etkileşimli kabukta satır satır çalışılabilir; ancak çalışma zamanı hataları ancak o satıra gelindiğinde ortaya çıkar ve genellikle derlenen dillerden yavaştır. Puanlama: tanımlar 4, Python 2, etkiler 4.
> Python kodu arka planda bayt koda çevrilip sanal makinede çalıştırılır.

? klasik
Aşağıdaki kodun ekran çıktısını satır satır yazınız.
```python
print("A", end="")
print("B")
print("C")
print("x=", 3, ", y=", 3 * 3)
```
= AB / C / x= 3 , y= 9. Puanlama: ilk satır 4, ikinci 2, üçüncü 4.
> end="" alt satıra geçişi engeller; virgülle verilen değerler arasına boşluk konur.

? klasik
Python programı çalıştırmanın üç yolunu yazarak kısaca açıklayınız.
= 1) Etkileşimli kabuk (REPL): python yazınca çıkan >>> isteminde satır satır kod çalıştırılır. 2) Betik: kod .py dosyasına yazılır, python dosya.py komutuyla çalıştırılır. 3) IDE/düzenleyici (IDLE, VS Code, PyCharm, Thonny) veya Jupyter defteri ile yazıp çalıştırma düğmesiyle çalıştırma. Puanlama: her yol 3, düzen 1.
> Kısa denemeler için kabuk, kalıcı programlar için .py dosyası kullanılır.

? klasik
print fonksiyonunun sep ve end parametrelerinin görevini açıklayınız ve aşağıdaki deyimlerin çıktısını yazınız: print(1, 2, 3, sep="-") ve print("a", end="!"); print("b")
= sep, değerler arasına konacak ayırıcıdır (varsayılan boşluk). end, çıktının sonuna eklenecek dizgedir (varsayılan "\n"). Çıktılar: 1-2-3 ve a!b. Puanlama: sep 3, end 3, çıktılar 4.
> Bu parametreler isimle (anahtar sözcük argümanı) verilir.

? klasik
Python'da tek satırlık ve çok satırlı açıklamanın nasıl yazıldığını gösteriniz. Yorumların iki kullanım amacını yazınız.
= Tek satır: # açıklama. Çok satır: her satır # ile ya da üç tırnaklı metin """ ... """ (belge dizisi). Amaçlar: kodun ne/neden yaptığını açıklamak; bir satırı silmeden geçici olarak devre dışı bırakmak. Puanlama: sözdizimi 5, amaçlar 5.
> Fonksiyonların ilk satırındaki üç tırnaklı metin, help() ile görüntülenen belge dizisidir.

## orta

? coktan
Aşağıdaki kod çalıştırılınca hangi hata alınır?
```python
print("Merhaba"
```
- NameError
- TypeError
- ZeroDivisionError
- Hata yok
* SyntaxError
> Kapanmayan parantez sözdizimi hatasıdır; program hiç çalışmaz.

? coktan
`pritn("x")` satırı hangi hatayı verir?
* NameError
- SyntaxError
- TypeError
- IndentationError
- ValueError
> pritn adında tanımlı bir ad yoktur.

? coktan
`print("a" + 5)` satırı hangi hatayı verir?
- SyntaxError
* TypeError
- NameError
- ValueError
- Çıktı a5 olur
> str ile int doğrudan birleştirilemez; str(5) gerekir.

? coktan
a = 4 ve b = 6 iken `print(a + b / 2)` ne yazar ve bu hangi tür hatadır (amaç ortalama ise)?
- 5.0, hata yok
- 5, sözdizimi hatası
* 7.0, mantık hatası
- 7, TypeError
- Program çöker
> Bölme önce yapılır: 4 + 3.0 = 7.0; program çalışır ama sonuç yanlıştır.

? coktan
`print(10 + 4 / 2)` deyiminin çıktısı nedir?
- 7.0
- 12
- 7
* 12.0
- 14.0
> / her zaman float üretir: 10 + 2.0 = 12.0.

? coktan
`print(1, 2, sep="")` deyiminin çıktısı nedir?
- 1 2
- 1,2
- 3
- (1, 2)
* 12
> Ayırıcı boş dize olduğu için değerler bitişik yazılır.

? dy
Python'da bir programın ilk satırlarında hata yoksa, sonraki satırlardaki çalışma zamanı hatası oluşana kadar program çalışır ve çıktı üretir.
= doğru
> Yorumlayıcı satır satır çalışır; çalışma zamanı hatası o satıra gelindiğinde ortaya çıkar.

? dy
Python 3'te `print "Merhaba"` yazımı geçerlidir.
= yanlış
> Python 3'te print bir fonksiyondur; parantez zorunludur: print("Merhaba").

? klasik
Aşağıdaki programdaki hataları bulup türlerini belirtiniz ve düzeltilmiş hâlini yazınız.
```python
sayi = 10
if sayi > 5:
print("buyuk")
prnt("bitti")
```
= 1) if'ten sonraki print girintisiz: IndentationError (program hiç çalışmaz). Düzeltme: print("buyuk") 4 boşluk içeride. 2) prnt yanlış yazılmış: NameError (çalışma zamanında). Düzeltme: print("bitti"). Puanlama: her hata tespiti 3, düzeltilmiş kod 4.
> Girinti hatası programın çalışmasını tamamen engeller; NameError ise o satıra gelince oluşur.

? klasik
Sözdizimi hatası, çalışma zamanı hatası (istisna) ve mantık hatasını tanımlayıp her birine bir Python örneği veriniz.
= Sözdizimi: dil kurallarına aykırı, program hiç başlamaz; ör. print("x" (SyntaxError). Çalışma zamanı: program çalışırken o satırda hata; ör. print(5 / 0) (ZeroDivisionError). Mantık: program çalışır ama yanlış sonuç; ör. ortalama için a + b / 2. Puanlama: her tür için tanım 2 + örnek 1, düzen 1.
> Mantık hatalarını Python bildirmez; test ile bulunur.

? klasik
Aşağıdaki kodun çıktısını yazınız; \t'nin etkisini açıklayınız.
```python
print("Ad\tNot")
print("Ali\t85")
```
= Ad[sekme]Not / Ali[sekme]85 — \t imleci bir sonraki sekme durağına taşır; değerler hizalı sütunlar oluşturur. Puanlama: çıktı 6, açıklama 4.
> Sekme durakları genellikle 8 karakterde bir bulunur.

? klasik
Ekrana şu satırı yazdıran print deyimini iki farklı yolla yazınız: Dosya yolu: "C:\Belgeler"
= 1) print("Dosya yolu: \"C:\\Belgeler\"") — çift tırnak ve ters eğik çizgi kaçış dizisiyle. 2) print('Dosya yolu: "C:\\Belgeler"') — dış tırnak tek tırnak olduğu için çift tırnaklar doğrudan yazılır. Puanlama: her yol 4, \\ kullanımı 2.
> Dış tırnak türünü seçerek kaçış dizisi ihtiyacı azaltılabilir.

? klasik
Python'da girintinin rolünü C'deki süslü parantezlerle karşılaştırarak açıklayınız. Aşağıdaki iki kodun çıktı farkını belirtiniz (x = 2).
```python
if x > 5:
    print("A")
    print("B")
```
```python
if x > 5:
    print("A")
print("B")
```
= Python'da bir bloğa ait satırlar aynı girintiyle yazılır; C'de { } ile. İlk kodda iki print de if bloğundadır; x = 2 için hiçbir şey yazılmaz. İkinci kodda print("B") bloğun dışındadır; x = 2 için yalnızca B yazılır. Puanlama: karşılaştırma 4, iki çıktı 3+3.
> Girinti yalnızca görünüş değil, programın anlamını belirler.

? klasik
Python'un tercih edilme nedenlerinden dördünü yazınız.
= Sade ve okunaklı sözdizimi (sözde koda yakın); geniş kullanım alanı (veri bilimi, yapay zekâ, web, otomasyon); zengin standart ve üçüncü taraf kütüphaneler; otomatik bellek yönetimi; etkileşimli kabukla hızlı deneme; platform bağımsızlığı. Puanlama: her neden 2,5.
> Yorumlanması nedeniyle C'ye göre daha yavaş çalışması bir dezavantajıdır.

? klasik
Bir hata mesajında (traceback) hangi bilgilerin bulunduğunu açıklayınız. `print(5 / 0)` için alınan mesajın son satırını yazınız.
= Traceback, hatanın oluştuğu dosyayı, satır numarasını, o satırdaki kodu ve en altta hatanın türünü ve açıklamasını gösterir. Son satır: ZeroDivisionError: division by zero. Puanlama: içerik açıklaması 6, son satır 4.
> Hata mesajını okumaya en alt satırdan başlamak hızlı çözüm sağlar.

## zor

? coktan
Aşağıdaki programın çıktısı nedir?
```python
print("Son")
# print("gizli")
print("Bitti")
```
* Son / Bitti
- Son / gizli / Bitti
- Son
- SyntaxError
- gizli / Bitti
> # ile başlayan satır çalıştırılmaz.

? coktan
Aşağıdaki program çalıştırılınca ne olur?
```python
print("Bir")
print("Iki")
print(5 / 0)
print("Uc")
```
- Hiçbir şey yazılmaz, SyntaxError
* "Bir" ve "Iki" yazılır, sonra ZeroDivisionError ile program durur
- Dört satır da yazılır
- Yalnızca "Uc" yazılır
- inf yazılır
> Yorumlayıcı hataya kadar olan satırları çalıştırır.

? coktan
Aşağıdaki program çalıştırılınca ne olur?
```python
print("Bir")
print("Iki"
print("Uc")
```
- "Bir" yazılır, sonra hata
- "Bir" ve "Iki" yazılır
* Hiçbir şey yazılmaz; SyntaxError alınır
- Üç satır yazılır
- NameError
> Sözdizimi hataları program çalışmadan önce tüm dosya okunurken yakalanır.

? coktan
`print("a" * 3, "b" * 2, sep="|")` deyiminin çıktısı nedir?
- a3|b2
- aaa bb
- a*3|b*2
* aaa|bb
- TypeError
> String'in tam sayıyla çarpımı tekrar üretir.

? coktan
`print(type(5), type(5.0), type("5"))` çıktısı hangisidir?
- int float str
- 5 5.0 5
- <int> <float> <str>
- TypeError
* <class 'int'> <class 'float'> <class 'str'>
> type() değerin sınıfını döndürür.

? coktan
Etkileşimli kabukta `>>> 3 + 4` yazılıp Enter'a basılırsa ne olur?
* 7 ekrana yansır
- Hiçbir şey olmaz; print gerekir
- SyntaxError
- 34 yazılır
- Program dosyası oluşturulur
> Kabuk, ifadelerin değerini otomatik olarak gösterir; betik dosyasında ise print gerekir.

? dy
Python'da girinti için sekme ve boşlukların aynı blokta karışık kullanılması hataya yol açabilir.
= doğru
> Python 3 tutarsız sekme/boşluk kullanımında TabError verir; 4 boşluk standarttır.

? klasik
Aşağıdaki çıktıyı veren bir Python programı yazınız (sütunlar sekme ile hizalı olsun).
```
Ders    Kredi
Fizik   4
Kimya   3
```
= print("Ders\tKredi"); print("Fizik\t4"); print("Kimya\t3") (veya tek print ile \n kullanarak). Puanlama: \t kullanımı 5, satırlar 5.
> Daha düzgün hizalama için ileride f-string biçimlendirmesini göreceğiz.

? klasik
Etkileşimli kabukta `3 + 4` yazınca sonuç görünürken aynı satırı bir .py dosyasına yazıp çalıştırınca neden hiçbir şey görünmediğini açıklayınız. Dosyada sonucu görmek için ne yapılmalıdır?
= Etkileşimli kabuk her ifadenin değerini otomatik olarak gösterir (Read-Eval-Print Loop). Betik çalıştırılırken ifadeler hesaplanır ama sonuç yalnızca print ile ekrana yazılır. Dosyada print(3 + 4) yazılmalıdır. Puanlama: kabuk davranışı 4, betik davranışı 4, çözüm 2.
> REPL: oku, değerlendir, yazdır, tekrarla.

? klasik
Aşağıdaki program çalıştırıldığında ekranda neler görünür? Açıklayınız.
```python
print("Basla")
x = 10
print("x =", x)
print(y)
print("Bitti")
```
= "Basla" ve "x = 10" yazılır; 4. satırda tanımsız y kullanıldığı için NameError: name 'y' is not defined hatası oluşur ve program durur; "Bitti" yazılmaz. Puanlama: ilk iki çıktı 4, hata türü 4, son satırın çalışmaması 2.
> Çalışma zamanı hataları programı o satırda durdurur.

? klasik
Python 2 ile Python 3 arasındaki print farkını açıklayınız ve `print("A", "B")` deyiminin Python 3'teki çıktısını yazınız. Günümüzde hangi sürümün kullanılması gerektiğini belirtiniz.
= Python 2'de print bir deyimdi (print "A"); Python 3'te bir fonksiyondur ve parantez gerekir; sep/end gibi parametreleri vardır. Çıktı: A B. Python 2'nin desteği 2020'de sona ermiştir; Python 3 kullanılmalıdır. Puanlama: fark 4, çıktı 3, sürüm 3.
> Eski internet örneklerinde parantezsiz print görürseniz bunun Python 2 kodu olduğunu bilin.

? klasik
Aşağıdaki programın çıktısını satır satır yazınız.
```python
print(3 + 4, "3" + "4")
print("100\\2 =", 50)
print("a", "b", "c", sep="", end=".")
print()
print("Son", end="\n\n")
print("!")
```
= 7 34 / 100\2 = 50 / abc. (alt satıra geçmeden) — ardından boş print satırı sonlandırır / Son / (boş satır) / !. Yani çıktı: "7 34", "100\2 = 50", "abc.", "Son", "", "!". Puanlama: her satır yaklaşık 1,5, boş satırlar 1. {{neden: Toplama, string birleştirme, kaçış karakteri, sep ve end parametrelerini uygula}}
> end="\n\n" bir boş satır daha ekler.

? klasik
Bir arkadaşınız "kodum çalışıyor ama sonuç yanlış" diyor. Bu hangi tür hatadır, nasıl bulunur? Üç yöntem öneriniz.
= Bu bir mantık hatasıdır; Python hata mesajı vermez. Yöntemler: 1) Sonucu elle hesaplanmış küçük örneklerle karşılaştırmak (test). 2) Ara değerleri print ile yazdırarak nerede saptığını bulmak. 3) Hata ayıklayıcıyla (debugger) adım adım çalıştırıp değişkenleri izlemek. 4) Kodu satır satır izleme tablosuyla kontrol etmek. Puanlama: tür 2, her yöntem 2,5 (en fazla 8).
> Sınır durumlarını (0, negatif, boş girdi) test etmek mantık hatalarını erken yakalar.

## kolay

? klasik
Aşağıdaki şekli ekrana yazdıran bir Python programını, string çarpma işlemini (`*`) kullanarak yazınız.
```
*****
*   *
*****
```
=
```python
print("*" * 5)
print("*" + " " * 3 + "*")
print("*" * 5)
```
Puanlama: ilk ve son satır 4, orta satır 4, doğru çıktı 2.
> "*" * 5 ifadesi "*****" üretir; string'ler + ile birleştirilir.
