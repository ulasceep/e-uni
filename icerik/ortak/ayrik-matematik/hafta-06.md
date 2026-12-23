# 6. Hafta: Diziler ve Toplamlar

## kolay

? coktan
1 + 2 + 3 + … + 100 toplamı kaçtır?
* 5050
- 10000
- 5000
- 5100
- 4950
> 100 · 101 / 2 = 5050. {{neden: Ardışık tam sayılar toplam formülünü uygula}}

? coktan
3, 7, 11, 15, … aritmetik dizisinin genel terimi (a₀ = 3) hangisidir?
- aₙ = 4 + 3n
* aₙ = 3 + 4n
- aₙ = 3 · 4ⁿ
- aₙ = 4n − 1
- aₙ = n + 3
> Ortak fark d = 4.

? coktan
Σₖ₌₁⁴ k² toplamı kaçtır?
- 16
- 10
* 30
- 20
- 100
> 1 + 4 + 9 + 16 = 30. {{neden: k değerlerinin karelerini açıp topla}}

? coktan
1, 3, 7, 15, 31, … dizisinin genel terimi (n ≥ 1) hangisidir?
- 2n − 1
- n² − 1
- 2ⁿ + 1
* 2ⁿ − 1
- 3n − 2
> 2¹ − 1 = 1, 2² − 1 = 3, 2³ − 1 = 7. {{neden: İlk terimleri genel kuralda yerine koyup doğrula}}

? coktan
Σₖ₌₃¹⁰ aₖ toplamında kaç terim vardır?
- 7
- 10
- 13
- 9
* 8
> 10 − 3 + 1 = 8. {{neden: Üst sınırdan alt sınırı çıkarıp bir ekle}}

? coktan
1 + 2 + 4 + … + 2¹⁰ toplamı kaçtır?
* 2047
- 1024
- 2048
- 1023
- 2046
> 2¹¹ − 1 = 2047. {{neden: İkinin kuvvetleri geometrik toplam formülünü uygula}}

? dy
Geometrik dizide ardışık iki terimin oranı sabittir.
= doğru
> aₙ₊₁ / aₙ = r. {{neden: Geometrik dizi tanımını oran biçiminde yaz}}

? dy
Σ (aₖ · bₖ) = (Σ aₖ) · (Σ bₖ) eşitliği her zaman doğrudur.
= yanlış
> Örneğin a = b = (1, 1): Σ aₖbₖ = 2, (Σ aₖ)(Σ bₖ) = 4.

? klasik
1 + 2 + … + n = n(n + 1)/2 formülünü Gauss'un yöntemiyle türetiniz ve 1 + 2 + … + 100 toplamını hesaplayınız.
= S = 1 + 2 + … + n ve S = n + (n − 1) + … + 1 alt alta toplanırsa her sütun n + 1 eder, n sütun vardır: 2S = n(n + 1) ⇒ S = n(n + 1)/2. n = 100 ⇒ 100 · 101 / 2 = 5050. Puanlama: türetme 6, hesap 4. {{neden: İki tarafı bölerek S'yi yalnız bırak ¦ İstenen üst sınırı belirle ¦ n değerini kapalı formülde yerine koy}}
> Bu toplam iç içe döngülerin O(n²) olmasının kaynağıdır.

? klasik
Aşağıdaki toplamları açarak hesaplayınız: (a) Σₖ₌₁⁵ (2k + 1) (b) Σₖ₌₀³ 2ᵏ (c) Σₖ₌₂⁴ k(k − 1).
= (a) 3 + 5 + 7 + 9 + 11 = 35. (b) 1 + 2 + 4 + 8 = 15. (c) 2 + 6 + 12 = 20. Puanlama: (a) 3, (b) 3, (c) 4. {{neden: k değerlerini yerine koyup terimleri topla ¦ İkinin kuvvetlerini açıp topla ¦ k değerlerini çarpımda yerine koyup topla}}
> Önce terimleri yazmak hata riskini azaltır.

? klasik
Aşağıdaki dizilerin genel terimini bulunuz: (a) 2, 5, 10, 17, 26, … (n ≥ 1) (b) 5, 10, 20, 40, … (n ≥ 0) (c) 1, −1, 1, −1, … (n ≥ 0).
= (a) aₙ = n² + 1 (1+1, 4+1, 9+1, …). (b) aₙ = 5 · 2ⁿ (geometrik, r = 2). (c) aₙ = (−1)ⁿ. Puanlama: (a) 4, (b) 3, (c) 3. {{neden: Terimleri tam karelerin bir fazlası olarak ifade et ¦ İlk terim ve ortak çarpanla geometrik dizi kuralını yaz ¦ İşaret değiştiren dizi için kuvvet kuralını yaz}}
> Ardışık farklar 3, 5, 7, 9 artıyorsa genel terim ikinci derecedendir.

? klasik
3 + 7 + 11 + … + 199 aritmetik toplamını hesaplayınız.
= Terim sayısı: (199 − 3)/4 + 1 = 50. Toplam = 50 · (3 + 199)/2 = 50 · 101 = 5050. Puanlama: terim sayısı 5, toplam 5. {{neden: Son ve ilk terim farkını ortak farka bölüp bir ekle ¦ Aritmetik dizi toplam formülünü uygula}}
> Aritmetik toplam = terim sayısı × ortalama (ilk + son)/2.

? klasik
Aşağıdaki C kodunda islem() fonksiyonu kaç kez çağrılır? n = 10 için sayıyı bulunuz.
```c
for (i = 1; i <= n; i++)
    for (j = 1; j <= i; j++)
        islem();
```
= i. turda iç döngü i kez çalışır: Σᵢ₌₁ⁿ i = n(n + 1)/2. n = 10 ⇒ 55 çağrı. Karmaşıklık O(n²). Puanlama: toplam ifadesi 4, formül 3, n = 10 değeri 3. {{neden: İç döngü tekrarlarını toplayıp Gauss formülünü uygula ¦ Verilen n değerini belirle ¦ n değerini kapalı formülde yerine koy}}
> İç döngünün sınırı dış döngüye bağlıysa toplam formülüne başvurulur.

? klasik
Geometrik toplam formülünü (Σₖ₌₀ⁿ rᵏ = (rⁿ⁺¹ − 1)/(r − 1), r ≠ 1) türetiniz.
= S = 1 + r + r² + … + rⁿ. rS = r + r² + … + rⁿ⁺¹. rS − S = rⁿ⁺¹ − 1 (ara terimler sadeleşir). S(r − 1) = rⁿ⁺¹ − 1 ⇒ S = (rⁿ⁺¹ − 1)/(r − 1). Puanlama: rS yazımı 4, çıkarma 4, sonuç 2. {{neden: Geometrik toplamı açık biçimde yaz ¦ Eşitliğin iki tarafını ortak çarpan r ile çarp ¦ İkinci denklemden birinciyi taraf tarafa çıkar ¦ Sol tarafı S parantezine al ¦ İki tarafı bölerek S'yi yalnız bırak}}
> r = 1 ise toplam n + 1'dir.

? klasik
Σₖ₌₁¹⁰ k² ve Σₖ₌₁¹⁰ k³ toplamlarını formüllerle hesaplayınız.
= Σ k² = 10 · 11 · 21 / 6 = 385. Σ k³ = (10 · 11 / 2)² = 55² = 3025. Puanlama: her biri 5. {{neden: Ardışık kareler toplamı formülünü uygula ¦ Ardışık küpler toplamı formülünü uygula}}
> Küpler toplamı, ilk n sayının toplamının karesidir.

## orta

? coktan
Σₖ₌₁¹⁰⁰ 1/(k(k + 1)) toplamı kaçtır?
- 1
* 100/101
- 99/100
- 101/100
- 1/101
> Teleskopik: 1 − 1/101.

? coktan
Σᵢ₌₁³ Σⱼ₌₁⁴ i · j toplamı kaçtır?
- 24
- 12
* 60
- 30
- 120
> (1 + 2 + 3)(1 + 2 + 3 + 4) = 6 · 10. {{neden: Bağımsız indisleri ayırıp iki ayrı toplamın çarpımı olarak yaz}}

? coktan
Σₖ₌₀^∞ (1/3)ᵏ sonsuz toplamı kaçtır?
- 1/3
- 3
- 2/3
* 3/2
- Sonsuz
> 1/(1 − 1/3) = 3/2. {{neden: Yakınsak sonsuz geometrik seri formülünü uygula}}

? coktan
İlk 20 tek pozitif tam sayının toplamı kaçtır?
- 200
- 210
- 420
- 380
* 400
> Σ (2k − 1) = n² = 400. {{neden: İlk n tek sayının toplamı formülünü uygula}}

? coktan
Aşağıdaki kümelerden hangisi sayılamazdır?
* (0, 1) aralığındaki gerçek sayılar
- ℤ
- ℚ
- Çift doğal sayılar
- Sonlu karakter dizileri
> Cantor'un köşegen yöntemiyle gösterilir.

? coktan
Σₖ₌₁ⁿ (3k + 2) toplamının kapalı biçimi hangisidir?
- 3n² + 2n
* (3n² + 7n)/2
- (3n² + 3n)/2
- 3n(n + 1) + 2
- (3n² + 7n)/3
> 3 · n(n + 1)/2 + 2n = (3n² + 3n + 4n)/2. {{neden: Toplamı doğrusallıkla ayırıp Gauss formülünü uygula ve payda eşitle}}

? dy
Doğal sayılar ile çift doğal sayılar aynı kardinaliteye sahiptir.
= doğru
> f(n) = 2n birebir-örten bir eşlemedir.

? dy
Rasyonel sayılar kümesi ℚ sayılamazdır.
= yanlış
> ℚ sayılabilirdir; kesirler köşegen sırasıyla listelenebilir.

? klasik
Σₖ₌₁ⁿ 1/(k(k + 1)) toplamını teleskopik yöntemle hesaplayınız ve n = 100 için değerini bulunuz.
= 1/(k(k + 1)) = 1/k − 1/(k + 1). Toplam: (1 − 1/2) + (1/2 − 1/3) + … + (1/n − 1/(n + 1)) = 1 − 1/(n + 1) = n/(n + 1). n = 100 ⇒ 100/101. Puanlama: kısmi kesir 4, teleskopik sadeleşme 4, sonuç 2. {{neden: Kesri basit kesirlere ayır ¦ Ardışık ara terimleri sadeleştirip kalanları birleştir ¦ İstenen n değerini belirle ¦ n değerini kapalı formülde yerine koy}}
> Kısmi kesir: A/k + B/(k + 1), A = 1, B = −1.

? klasik
Σₖ₌₁ⁿ (3k + 2) toplamının kapalı biçimini bulunuz; n = 10 için sonucu doğrulayınız.
= 3 Σ k + Σ 2 = 3n(n + 1)/2 + 2n = (3n² + 7n)/2. n = 10 ⇒ (300 + 70)/2 = 185. Doğrulama: 5 + 8 + 11 + … + 32 = 10 · (5 + 32)/2 = 185. Puanlama: kapalı biçim 6, doğrulama 4. {{neden: Toplamı doğrusallıkla ayırıp kapalı formülleri uygula ve düzenle ¦ Doğrulama için n değerini belirle ¦ n değerini kapalı formülde yerine koy ¦ Aritmetik dizi toplam formülüyle sonucu kontrol et}}
> Toplamı doğrusal parçalara ayırmak işi kolaylaştırır.

? klasik
Σᵢ₌₁³ Σⱼ₌₁⁴ i · j iç içe toplamını hesaplayınız. Σᵢ₌₁³ Σⱼ₌₁ⁱ j toplamını da hesaplayınız.
= Birinci: i · j çarpılabilir ayrıldığından (Σ i)(Σ j) = 6 · 10 = 60. İkinci: i = 1: 1; i = 2: 1 + 2 = 3; i = 3: 1 + 2 + 3 = 6; toplam 10. Puanlama: birinci 5, ikinci 5. {{neden:  ¦ İç toplamı ilk i değeri için aç ¦ İç toplamı ikinci i değeri için aç ¦ Son i değeri için açıp tüm sonuçları topla}}
> İç sınır dış indise bağlıysa ayrılamaz; adım adım hesaplanır.

? klasik
İndis kaydırma kullanarak Σₖ₌₃¹⁰ (k − 2)² toplamını Σⱼ₌₁⁸ j² biçimine getiriniz ve hesaplayınız.
= j = k − 2 dersek k = 3 ⇒ j = 1, k = 10 ⇒ j = 8. Σⱼ₌₁⁸ j² = 8 · 9 · 17 / 6 = 204. Puanlama: kaydırma 5, hesap 5. {{neden: Yeni indis tanımında alt sınırı yerine koy ¦ Yeni alt sınırı bul; şimdi üst sınırı yerine koy ¦ Yeni üst sınırı belirle ¦ Ardışık kareler toplamı formülünü uygula}}
> Sınırlar da yeni indise göre değiştirilmelidir.

? klasik
ℤ'nin sayılabilir olduğunu, ℕ = {0, 1, 2, …}'den ℤ'ye birebir-örten bir fonksiyon tanımlayarak gösteriniz.
= f(n) = (n + 1)/2 (n tek), f(n) = −n/2 (n çift). Değerler: f(0) = 0, f(1) = 1, f(2) = −1, f(3) = 2, f(4) = −2, … Birebir: tekler pozitiflere, çiftler 0 ve negatiflere farklı şekilde gider. Örten: pozitif m = f(2m − 1), negatif veya sıfır m = f(−2m). Puanlama: fonksiyon 4, birebir 3, örten 3. {{neden: Her tam sayı için görüntüsü m olan doğal sayıyı göster}}
> Sonsuz bir kümenin kendi öz alt kümesiyle aynı kardinalitede olabilmesi sonsuzluğun ayırt edici özelliğidir.

? klasik
Bir algoritma her adımda bir önceki adımın iki katı iş yapıyor: 1. adım 1 birim, 2. adım 2 birim, 3. adım 4 birim… 20 adımda toplam kaç birim iş yapılır? Toplam iş son adımdaki işle nasıl karşılaştırılır?
= Toplam: 1 + 2 + … + 2¹⁹ = 2²⁰ − 1 = 1.048.575 birim. Son adım 2¹⁹ = 524.288 birim. Toplam, son adımın yaklaşık 2 katıdır (2 · 2¹⁹ − 1). Puanlama: toplam 6, karşılaştırma 4. {{neden: Geometrik toplam formülünü uygula ¦ Son adımın iş miktarını ikinin kuvvetiyle ifade et}}
> Bu nedenle dinamik dizide kapasiteyi ikiye katlamak, toplamda O(n) kopyalama maliyeti getirir.

? klasik
Σₖ₌₀^∞ (1/2)ᵏ ve Σₖ₌₁^∞ (1/3)ᵏ sonsuz toplamlarını hesaplayınız. Sonsuz geometrik toplamın hangi koşulda yakınsadığını belirtiniz.
= Σₖ₌₀^∞ (1/2)ᵏ = 1/(1 − 1/2) = 2. Σₖ₌₁^∞ (1/3)ᵏ = (1/3)/(1 − 1/3) = 1/2 (k = 0 terimi çıkarılmış: 3/2 − 1 = 1/2). Koşul: |r| < 1. Puanlama: birinci 4, ikinci 4, koşul 2. {{neden: Sonsuz geometrik seri formülünü ilk terim ve ortak oranla uygula ¦ İlk terimi paya alarak sonsuz geometrik seri formülünü uygula ¦ Geometrik serinin yakınsama koşulunu ortak oran r için yaz}}
> |r| ≥ 1 ise terimler sıfıra gitmez ve toplam ıraksar.

## zor

? coktan
Σₖ₌₁⁵⁰ 1/((2k − 1)(2k + 1)) toplamı kaçtır?
- 1/2
- 100/101
* 50/101
- 49/99
- 51/101
> (1/2)(1 − 1/101) = 50/101. {{neden: Kısmi kesirlerle teleskopik toplam oluştur, yalnızca ilk ve son terim kalır}}

? coktan
Σₖ₌₁⁵ k · 2ᵏ toplamı kaçtır?
- 160
- 200
- 310
* 258
- 128
> 2 + 8 + 24 + 64 + 160 = 258. {{neden: Her k değeri için terimleri tek tek açıp topla}}

? coktan
Σₖ₌₁ⁿ k(k + 1) toplamının kapalı biçimi hangisidir?
- n(n + 1)/2
- n²(n + 1)/2
- n(n + 1)(2n + 1)/6
- (n + 1)³/3
* n(n + 1)(n + 2)/3
> Σ k² + Σ k = n(n + 1)(2n + 1)/6 + n(n + 1)/2 = n(n + 1)(n + 2)/3. {{neden: Toplamı ayır, kareler ve ardışık sayılar toplam formüllerini birleştir}}

? coktan
Cantor'un köşegen yönteminin gösterdiği sonuç hangisidir?
* (0, 1) aralığındaki gerçek sayılar listelenemez
- ℚ sayılabilirdir
- ℤ sayılabilirdir
- Asal sayılar sonsuzdur
- ℕ × ℕ sayılamazdır
> Her listede olmayan bir sayı köşegenden kurulur.

? coktan
Tüm bilgisayar programlarının kümesi ile ℕ'den {0, 1}'e tüm fonksiyonların kümesi karşılaştırıldığında hangi sonuç çıkar?
- İkisi de sayılamaz, eşit büyüklükte
* Programlar sayılabilir, fonksiyonlar sayılamaz; hesaplanamayan fonksiyonlar vardır
- Programlar sayılamaz, fonksiyonlar sayılabilir
- İkisi de sonludur
- Her fonksiyon bir programla hesaplanabilir
> Sayılabilir küme sayılamaz bir kümeyi örtemez.

? coktan
Σₖ₌₁¹⁰ 1/(k(k + 2)) toplamı kaçtır?
- 10/12
- 1/2
* 175/264
- 3/4
- 65/132
> (1/2)(1 + 1/2 − 1/11 − 1/12) = 175/264. {{neden: Kısmi kesirlerle teleskopik toplam kur, iki adım ötelenmiş terimleri sadeleştir}}

? dy
ℕ × ℕ kümesi sayılabilirdir.
= doğru
> (m, n) çiftleri m + n sırasıyla köşegen boyunca listelenebilir.

? klasik
Σₖ₌₁ⁿ 1/((2k − 1)(2k + 1)) toplamını kısmi kesirlere ayırarak hesaplayınız; n = 50 için değerini bulunuz.
= 1/((2k − 1)(2k + 1)) = (1/2)(1/(2k − 1) − 1/(2k + 1)). Toplam = (1/2)[(1 − 1/3) + (1/3 − 1/5) + … + (1/(2n − 1) − 1/(2n + 1))] = (1/2)(1 − 1/(2n + 1)) = n/(2n + 1). n = 50 ⇒ 50/101. Puanlama: kısmi kesir 4, teleskopik 4, sonuç 2. {{neden: Genel terimi kısmi kesirlere ayır ¦ Terimleri açıp ara terimleri teleskopik olarak sadeleştir ¦  ¦ Verilen n değerini kapalı formülde yerine koy}}
> A(2k + 1) + B(2k − 1) = 1 ⇒ A = 1/2, B = −1/2. {{neden: Kısmi kesirlerde paydaları eşitleyerek payları özdeşleştir ¦ Paydayı sıfırlayan k değerlerini koyarak A ve B katsayılarını bul}}

? klasik
Σₖ₌₁ⁿ k(k + 1) toplamının kapalı biçimini bulunuz ve n = 4 için doğrulayınız.
= Σ k² + Σ k = n(n + 1)(2n + 1)/6 + n(n + 1)/2 = n(n + 1)[(2n + 1) + 3]/6 = n(n + 1)(2n + 4)/6 = n(n + 1)(n + 2)/3. n = 4: 4 · 5 · 6 / 3 = 40. Doğrudan: 2 + 6 + 12 + 20 = 40. Puanlama: ayırma 3, sadeleştirme 4, doğrulama 3. {{neden: Çarpımı dağıt, kareler ve ardışık sayılar toplam formüllerini ortak paydada topla ¦ Kapalı formülde n değerini yerine koy ¦ İlk terimleri doğrudan toplayarak formülü doğrula}}
> Ortak çarpan n(n + 1) parantezine almak sadeleştirmeyi kolaylaştırır.

? klasik
S = Σₖ₌₁ⁿ k · 2ᵏ toplamının kapalı biçimini (n − 1) · 2ⁿ⁺¹ + 2 olarak bulunuz (ipucu: 2S − S). n = 5 için doğrulayınız.
= S = 1·2 + 2·2² + … + n·2ⁿ. 2S = 1·2² + 2·2³ + … + n·2ⁿ⁺¹. 2S − S = −2 − (2² + 2³ + … + 2ⁿ) + n·2ⁿ⁺¹ = −(2ⁿ⁺¹ − 2) + n·2ⁿ⁺¹ = (n − 1)·2ⁿ⁺¹ + 2. n = 5: 4 · 64 + 2 = 258. Doğrudan: 2 + 8 + 24 + 64 + 160 = 258. Puanlama: 2S yazımı 3, çıkarma 4, doğrulama 3. {{neden: Toplamı açık biçimde yaz ¦ İki tarafı ortak oranla çarparak terimleri bir basamak kaydır ¦ İki denklemi çıkarıp aradaki geometrik seriyi kapalı biçimde yaz ¦ Bulunan kapalı formülde n değerini yerine koy ¦ Terimleri doğrudan toplayarak sonucu doğrula}}
> Bu teknik, ikili ağaç/heap kurulumunun O(n) olduğunu gösteren toplamlarda kullanılır.

? klasik
Cantor'un köşegen yöntemiyle (0, 1) aralığındaki gerçek sayıların sayılamaz olduğunu ispatlayınız.
= Sayılabilir olsun; tüm sayılar r₁, r₂, r₃, … listelensin, rᵢ = 0,dᵢ₁dᵢ₂dᵢ₃… (ondalık açılım). Yeni r = 0,e₁e₂e₃… sayısını eᵢ = 4 (dᵢᵢ ≠ 4 ise), eᵢ = 5 (dᵢᵢ = 4 ise) şeklinde kuralım. r ∈ (0, 1)'dir ama her i için r'nin i. basamağı rᵢ'nin i. basamağından farklıdır, yani r hiçbir rᵢ'ye eşit değildir. Liste tüm sayıları içermiyor ⇒ çelişki. ∎ Puanlama: varsayım 2, köşegen kurulumu 5, çelişki 3. {{neden: Kurulan r sayısı listedeki her elemandan en az bir basamakta farklıdır ¦ Tüm sayıların listelendiği varsayımıyla çeliştiğinden küme sayılamazdır}}
> 4 ve 5 seçilerek 0,4999… = 0,5000… gibi çift gösterim sorunu önlenir.

? klasik
Pozitif rasyonel sayılar kümesinin (ℚ⁺) sayılabilir olduğunu köşegen sıralamasıyla açıklayınız; listenin ilk 6 elemanını yazınız.
= p/q kesirleri p + q = 2, 3, 4, … değerlerine göre gruplanır; her grup p'ye göre sıralanır ve zaten listelenmiş (sadeleşmeyen) değerler atlanır. p + q = 2: 1/1; p + q = 3: 1/2, 2/1; p + q = 4: 1/3, (2/2 atlanır), 3/1; p + q = 5: 1/4, … İlk 6: 1, 1/2, 2, 1/3, 3, 1/4. Her pozitif rasyonel sonlu bir adımda listeye girer ⇒ sayılabilir. Puanlama: yöntem 5, liste 3, sonuç 2. {{neden: Pay ve payda toplamı en küçük olan kesri yaz ¦ Bir sonraki köşegendeki kesirleri paya göre sırala ¦ Aynı toplamlı kesirleri yaz, daha önce listelenen sadeleşebilir kesri atla ¦ Bir sonraki köşegenden devam ederek ilk altı farklı rasyoneli sırala ¦ Her kesrin pay ve payda toplamı sonlu olduğundan sırası bellidir ¦ Doğal sayılarla birebir eşlenebildiği için küme sayılabilir}}
> Satır satır listelemek işe yaramaz (ilk satır sonsuz); köşegen boyunca gitmek gerekir.

? klasik
Σₖ₌₁¹⁰ 1/(k(k + 2)) toplamını hesaplayınız.
= 1/(k(k + 2)) = (1/2)(1/k − 1/(k + 2)). Teleskopik toplamda iki adım ötelenmiş terimler sadeleşir; kalanlar: (1/2)(1 + 1/2 − 1/11 − 1/12). 1 + 1/2 = 3/2; 1/11 + 1/12 = 23/132. 3/2 − 23/132 = 198/132 − 23/132 = 175/132. Sonuç: 175/264. Puanlama: kısmi kesir 3, kalan terimler 4, hesap 3. {{neden: Pozitif kalan ilk iki kesri topla ¦ Negatif kalan son iki kesri ortak paydada topla ¦ Paydaları eşitleyerek iki kesrin farkını al}}
> İki adım kaydırmalı teleskopikte baştan iki, sondan iki terim kalır.
