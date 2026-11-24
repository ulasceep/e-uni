# 13. Hafta: Graf Teorisi

## kolay

? coktan
Bir grafta derecelerin toplamı 24 ise kenar sayısı kaçtır?
- 24
* 12
- 48
- 6
- 8
> El sıkışma teoremi: derece toplamı = 2 · kenar sayısı.

? coktan
Kₙ tam grafında (her düğüm çifti bağlı) kaç kenar vardır?
- n
- n²
* n(n − 1)/2
- 2ⁿ
- n − 1
> K₅ te 10 kenar vardır.

? coktan
Bir grafta her kenarı tam olarak bir kez kullanan ve başladığı yere dönen yola ne ad verilir?
* Euler devresi
- Hamilton devresi
- En kısa yol
- Kapsayan ağaç
- Köprü
> Euler devresi kenarlar, Hamilton devresi düğümler üzerinden tanımlanır.

? coktan
Bağlantılı bir grafta Euler devresi bulunması için gerek ve yeter koşul nedir?
- Tüm dereceler tek
* Tüm düğümlerin dereceleri çift
- Tam olarak iki düğümün derecesi tek
- Graf tam graf
- Graf iki parçalı
> Her geçişte bir düğüme bir kenarla girilip bir kenarla çıkılır.

? coktan
Cₙ (n düğümlü döngü grafı) için her düğümün derecesi kaçtır?
- 1
* 2
- n
- n − 1
- 3
> Her düğüm iki komşuya bağlıdır.

? dy
Her grafta tek dereceli düğümlerin sayısı çifttir.
= doğru
> Derece toplamı çift olduğundan tek dereceli düğümlerin sayısı çift olmalıdır.

? dy
Her düğümü tam olarak bir kez ziyaret eden devreye Euler devresi denir.
= yanlış
> Bu Hamilton devresinin tanımıdır.

? klasik
Düğüm dereceleri 3, 3, 2, 2, 1, 1 olan bir graf var mıdır? Varsa kenar sayısını bulunuz ve Euler yolu olup olmadığını tartışınız.
= Derece toplamı 3 + 3 + 2 + 2 + 1 + 1 = 12 (çift); tek dereceli düğüm sayısı 4 (çift). Böyle bir graf vardır (ör. A–B, A–C, A–E, B–D, B–F, C–D). Kenar sayısı 12/2 = 6. Euler yolu için tek dereceli düğüm sayısı 0 veya 2 olmalıdır; burada 4 olduğundan Euler yolu yoktur. Puanlama: el sıkışma kontrolü (3), kenar sayısı (2), örnek graf (2), Euler yolu tartışması (3).
> Bir derece dizisinin graf oluşturup oluşturmadığı Havel-Hakimi algoritmasıyla kesin olarak test edilir.

## orta

? coktan
Königsberg köprüleri probleminde Euler yolu neden yoktur?
- Köprü sayısı tektir
* Dört kara parçasının (düğüm) hepsi tek derecelidir
- Graf bağlantılı değildir
- Döngü vardır
- Kara parçaları çok fazladır
> Euler yolu için en fazla iki tek dereceli düğüm olabilir.

? coktan
K₃,₃ tam iki parçalı grafında kaç kenar vardır?
- 6
* 9
- 15
- 3
- 12
> Her taraftaki 3 düğüm diğer taraftaki 3 düğüme bağlıdır: 3 · 3.

? coktan
Hangi graf düzlemsel (planar) DEĞİLDİR?
- K₄
* K₅
- C₁₀
- Her ağaç
- K₂,₃
> Kuratowski teoremine göre K₅ ve K₃,₃ düzlemsel değildir.

? coktan
Bağlantılı düzlemsel bir grafta v düğüm, e kenar ve f bölge varsa Euler formülü nedir?
- v + e + f = 2
* v − e + f = 2
- v − e − f = 2
- e = v + f
- v + f = e
> Örneğin küp grafı: 8 − 12 + 6 = 2.

? coktan
Kₙ grafında Hamilton devresi hangi n değerleri için vardır?
- Yalnızca n çiftse
* n ≥ 3 için her zaman
- Yalnızca n tekse
- Hiçbir n için
- Yalnızca n = 4 için
> Düğümler herhangi bir sırada ziyaret edilip başa dönülebilir.

? dy
İki parçalı bir graf tek uzunlukta döngü içeremez.
= doğru
> Döngüde taraflar arasında gidip gelindiğinden döngü uzunluğu çifttir.

? dy
Aynı derece dizisine sahip iki graf her zaman izomorftur.
= yanlış
> Örneğin iki ayrı üçgen (2K₃) ve C₆ nın tüm dereceleri 2 dir ama izomorf değildir.

? klasik
Bağlantılı düzlemsel ve en az 3 düğümlü basit bir grafta e ≤ 3v − 6 olduğunu kullanarak K₅ in düzlemsel olmadığını gösteriniz.
= K₅ te v = 5, e = C(5, 2) = 10. Düzlemsel olsaydı e ≤ 3·5 − 6 = 9 olmalıydı. 10 > 9 olduğundan K₅ düzlemsel değildir. Puanlama: K₅ in düğüm ve kenar sayıları (4), eşitsizliğin uygulanması (4), sonuç (2).
> K₃,₃ için bu eşitsizlik yetmez (9 ≤ 12); üçgen içermediğinden daha güçlü olan e ≤ 2v − 4 kullanılır.

## zor

? coktan
Bir graf, Kₙ grafının tümleyeni olarak tanımlanırsa (aynı düğümler, Kₙ de olmayan kenarlar) kenar sayısı nedir?
* 0
- n
- n(n − 1)/2
- n − 1
- 1
> Kₙ tüm kenarları içerdiğinden tümleyeninde hiç kenar yoktur.

? coktan
K₃,₃ ün düzlemsel olmadığını gösteren eşitsizlik hangisidir?
- e ≤ 3v − 6
* e ≤ 2v − 4 (üçgensiz graflar için)
- v − e + f = 2
- e ≥ v
- e ≤ v − 1
> v = 6, e = 9: 9 ≤ 2·6 − 4 = 8 sağlanmaz.

? coktan
Peterson grafı (10 düğüm, 15 kenar, 3-düzenli) hakkında hangisi doğrudur?
- Düzlemseldir
- Hamilton devresi vardır
* Hamilton devresi yoktur ve düzlemsel değildir
- İki parçalıdır
- Euler devresi vardır
> Tüm dereceleri 3 (tek) olduğundan Euler devresi de yoktur.

? coktan
6 düğümlü, her düğümün derecesi 3 olan basit bir grafın kaç kenarı vardır?
- 6
* 9
- 18
- 12
- 3
> 6 · 3 / 2 = 9.

? coktan
Bir grafın iki parçalı olması için gerek ve yeter koşul hangisidir?
- Ağaç olması
* Tek uzunlukta döngü içermemesi
- Düzlemsel olması
- Tüm derecelerin çift olması
- Hamilton devresinin olması
> König teoremi; 2-boyanabilirlik ile denktir.

? dy
Bağlantılı bir grafta tam olarak iki tek dereceli düğüm varsa, bu iki düğüm arasında bir Euler yolu vardır.
= doğru
> Yol bir tek dereceli düğümde başlar, diğerinde biter.

? dy
Her düzlemsel graf 4 renkle, komşu düğümler farklı renkte olacak şekilde boyanabilir.
= doğru
> Dört renk teoremi (Appel ve Haken, 1976).

? klasik
Bir derece dizisinin graf oluşturup oluşturmadığını Havel-Hakimi algoritmasıyla kontrol ediniz: (4, 3, 3, 2, 2, 2).
= Sırala: 4,3,3,2,2,2. İlk elemanı (4) çıkar, sonraki 4 elemandan 1 çıkar: 2,2,1,1,2 → sırala 2,2,2,1,1. 2 yi çıkar, sonraki 2 den 1 çıkar: 1,1,1,1. 1 i çıkar, sonrakinden 1 çıkar: 0,1,1 → 1,1,0. 1 i çıkar: 0,0. Tüm değerler 0 olduğundan dizi grafiktir (graf oluşturur). Puanlama: algoritmanın açıklanması (3), adımlar (5), sonuç (2).
> Herhangi bir adımda negatif değer çıkarsa veya yeterli eleman yoksa dizi grafik değildir.
