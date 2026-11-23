# 1. Hafta: Algoritma Kavramı ve Problem Çözme

## kolay

? coktan
Algoritma en doğru şekilde nasıl tanımlanır?
- Bir programlama dilinin kurallarıdır
* Bir problemi çözmek için izlenen, sonlu sayıda adımdan oluşan, açık ve sıralı talimatlar dizisidir
- Bilgisayarın donanım bileşenidir
- Yalnızca matematik problemleri için kullanılan formüldür
- Derleyicinin ürettiği makine kodudur
> Algoritma dilden bağımsızdır; sonlu, açık ve belirli adımlardan oluşur.

? coktan
Akış diyagramında karar (koşul) adımı hangi şekille gösterilir?
- Dikdörtgen
* Eşkenar dörtgen (baklava)
- Elips
- Paralelkenar
- Daire
> Karar adımları eşkenar dörtgenle gösterilir ve evet/hayır çıkışları vardır.

? coktan
Akış diyagramında başla ve bitir adımları hangi şekille gösterilir?
- Dikdörtgen
- Eşkenar dörtgen
* Elips (oval)
- Paralelkenar
- Altıgen
> Başlangıç ve bitiş terminal sembolü olan elipsle gösterilir.

? coktan
Kaynak kodu bir bütün olarak makine diline çeviren programa ne ad verilir?
- Yorumlayıcı
* Derleyici
- İşletim sistemi
- Editör
- Hata ayıklayıcı
> Derleyici (compiler) tüm kaynak kodu çevirip çalıştırılabilir dosya üretir; yorumlayıcı satır satır çalıştırır.

? coktan
Akış diyagramında veri girişi ve çıkışı hangi şekille gösterilir?
- Dikdörtgen
- Eşkenar dörtgen
- Elips
* Paralelkenar
- Daire
> Giriş/çıkış (okuma/yazma) işlemleri paralelkenarla gösterilir.

? dy
Bir algoritmanın sonlu sayıda adımda sona ermesi gerekir.
= doğru
> Sonluluk (finiteness) algoritmanın temel özelliklerindendir.

? dy
Sözde kod (pseudocode) bir bilgisayar tarafından doğrudan derlenip çalıştırılabilir.
= yanlış
> Sözde kod insanların okuması için yazılan, belirli bir dile bağlı olmayan bir anlatımdır.

? klasik
Kullanıcıdan alınan üç sayının en büyüğünü bulan algoritmayı sözde kod olarak yazınız.
= 1. Başla. 2. a, b, c yi oku. 3. enb = a. 4. Eğer b > enb ise enb = b. 5. Eğer c > enb ise enb = c. 6. enb yi yazdır. 7. Bitir. Puanlama: giriş/çıkış adımları (3), doğru karşılaştırma mantığı (5), açık ve sıralı yazım (2).
> İç içe if lerle (a > b ise a ile c yi karşılaştır…) yazılan çözümler de doğrudur.

## orta

? coktan
Aşağıdaki sözde kod n = 4 için ne yazdırır?
```
toplam = 0
i = 1
i <= n olduğu sürece:
    toplam = toplam + i
    i = i + 1
toplam ı yazdır
```
- 4
- 6
* 10
- 15
- 24
> 1 + 2 + 3 + 4 = 10.

? coktan
Bir C programının derlenip çalıştırılmasında doğru sıra hangisidir?
- Bağlama → Derleme → Ön işleme → Çalıştırma
* Ön işleme → Derleme → Bağlama → Çalıştırma
- Derleme → Ön işleme → Çalıştırma → Bağlama
- Çalıştırma → Derleme → Bağlama → Ön işleme
- Ön işleme → Bağlama → Derleme → Çalıştırma
> Önce #include/#define işlenir, sonra kod derlenir, kütüphanelerle bağlanır ve çalıştırılır.

? coktan
Aşağıdakilerden hangisi bir mantık (logic) hatasıdır?
- Noktalı virgülün unutulması
- Tanımlanmamış bir değişkenin kullanılması
* Ortalama hesaplanırken toplamın yanlış sayıya bölünmesi
- Parantezin kapatılmaması
- Anahtar kelimenin yanlış yazılması
> Mantık hatasında program derlenir ve çalışır ama yanlış sonuç üretir; diğerleri sözdizimi (derleme) hatalarıdır.

? coktan
Aşağıdaki algoritma x = 12 için ne yazdırır?
```
eğer x mod 2 = 0 ise
    eğer x mod 3 = 0 ise "A" yaz
    değilse "B" yaz
değilse "C" yaz
```
* A
- B
- C
- AB
- Hiçbir şey
> 12 hem 2 ye hem 3 e bölünür; iç koşul doğru olduğundan "A" yazılır.

? coktan
Bir algoritmanın her adımının tek anlamlı ve açık olması hangi özelliktir?
- Sonluluk
* Belirlilik (kesinlik)
- Etkinlik
- Girdi
- Çıktı
> Belirlilik (definiteness): her adım tek bir şekilde yorumlanabilmelidir.

? dy
Yorumlanan diller (ör. Python) genellikle derlenen dillere göre (ör. C) daha yavaş çalışır.
= doğru
> Yorumlayıcı kodu çalışma anında çevirdiği için ek maliyet oluşur; derlenmiş kod doğrudan makine kodudur.

? dy
Bir akış diyagramında aynı karar kutusundan ikiden fazla "evet" çıkışı olabilir.
= yanlış
> Karar kutusunun bir koşul için iki çıkışı vardır: evet (doğru) ve hayır (yanlış).

? klasik
1 den n e kadar olan çift sayıların toplamını bulan algoritmanın akış diyagramını adım adım tarif ediniz (şekilleri belirterek).
= Elips: Başla. Paralelkenar: n yi oku. Dikdörtgen: toplam = 0, i = 2. Eşkenar dörtgen: i ≤ n mi? Evet → dikdörtgen: toplam = toplam + i; dikdörtgen: i = i + 2; tekrar karar kutusuna dön. Hayır → paralelkenar: toplam ı yazdır. Elips: Bitir. Puanlama: doğru şekiller (3), doğru başlangıç değerleri (2), döngü ve koşul (3), çıktı (2).
> i = 1 den başlayıp her adımda i mod 2 = 0 kontrolü yapan çözüm de doğrudur.

## zor

? coktan
Aşağıdaki sözde kod a = 48, b = 18 için ne yazdırır?
```
b ≠ 0 olduğu sürece:
    t = b
    b = a mod b
    a = t
a yı yazdır
```
- 2
* 6
- 9
- 18
- 144
> Öklid algoritmasıdır: (48,18) → (18,12) → (12,6) → (6,0); EBOB = 6.

? coktan
Aşağıdaki algoritmanın amacı nedir?
```
s = 0
n > 0 olduğu sürece:
    s = s * 10 + (n mod 10)
    n = n div 10
s yi yazdır
```
- Basamakları toplar
* Sayının basamaklarını ters çevirir
- Sayının basamak sayısını bulur
- Sayının 10 a bölümünü bulur
- Sayının asal olup olmadığını bulur
> Her adımda son basamak s nin sonuna eklenir; örneğin 123 → 321.

? coktan
Bir sayının asal olup olmadığını anlamak için 2 den √n e kadar bölenleri kontrol etmek neden yeterlidir?
- √n den büyük asal sayı yoktur
* n = a·b ise a ve b den en az biri √n den küçük veya eşittir
- n her zaman tek sayıdır
- √n den büyük sayılar n yi bölemez
- Bu yöntem yalnızca çift sayılarda çalışır
> İki çarpan da √n den büyük olsaydı çarpımları n den büyük olurdu.

? coktan
Aşağıdaki sözde kod n = 5 için kaç kez "*" yazdırır?
```
i = 1 den n e kadar:
    j = 1 den i ye kadar:
        "*" yaz
```
- 5
- 10
* 15
- 25
- 20
> 1 + 2 + 3 + 4 + 5 = 15.

? coktan
Aşağıdaki algoritma hangi durumda sonsuz döngüye girer?
```
x yi oku
x ≠ 1 olduğu sürece:
    x = x - 2
```
- x tek sayıysa
* x çift sayıysa veya x < 1 ise
- x = 1 ise
- x = 3 ise
- Hiçbir durumda
> x tek ve ≥ 1 ise eninde sonunda 1 e ulaşılır; çift sayılar 1 i atlar, 1 den küçük sayılar hiç ulaşmaz.

? dy
Aynı problemi çözen iki farklı algoritma her zaman aynı sayıda adımda sonuç verir.
= yanlış
> Aynı problem farklı verimlilikte algoritmalarla çözülebilir (ör. doğrusal arama ve ikili arama).

? dy
Öklid algoritması, büyük sayının küçüğe bölümünden kalanla devam ederek iki sayının en büyük ortak bölenini bulur.
= doğru
> EBOB(a, b) = EBOB(b, a mod b) özelliğine dayanır; kalan 0 olunca diğer sayı EBOB tur.

? klasik
Kullanıcıdan alınan pozitif bir n sayısının mükemmel sayı (kendisi hariç bölenlerinin toplamı kendisine eşit, ör. 6 = 1+2+3) olup olmadığını bulan algoritmayı sözde kod olarak yazınız ve n = 28 için izleyiniz.
= n oku; toplam = 0; i = 1 den n−1 e kadar: n mod i = 0 ise toplam = toplam + i. Döngü sonunda toplam = n ise "mükemmel" değilse "mükemmel değil" yaz. İzleme (28): bölenler 1, 2, 4, 7, 14; toplam = 28 = n → mükemmel. Puanlama: doğru bölen kontrolü (4), toplamın karşılaştırılması (3), doğru izleme (3).
> Döngüyü n/2 ye kadar çalıştırmak yeterlidir; bu bir iyileştirme olarak ek puan değerindedir.
