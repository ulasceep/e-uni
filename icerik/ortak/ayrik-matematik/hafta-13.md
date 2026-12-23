# 13. Hafta: Graf Teorisine Giriş

## kolay

? coktan
K₇ tam grafında kaç kenar vardır?
- 7
- 14
- 42
- 49
* 21
> 7 · 6 / 2 = 21. {{neden: Tam graf kenar sayısı formülünü uygula}}

? coktan
Dereceleri 3, 3, 2, 2, 2 olan bir grafta kaç kenar vardır?
* 6
- 12
- 5
- 10
- 24
> El sıkışma: 12/2.

? coktan
K₃,₄ tam iki parçalı grafında kaç kenar vardır?
- 7
* 12
- 21
- 6
- 14
> 3 · 4 = 12. {{neden: Tam iki parçalı graf kenar sayısı formülünü uygula}}

? coktan
Bağlantılı bir çoklu grafın Euler devresine sahip olması için gerek ve yeter koşul hangisidir?
- Tüm dereceler tek
- Tam iki tek dereceli düğüm
* Tüm dereceler çift
- Her derece ≥ n/2
- Graf tam graf olmalı
> Euler teoremi.

? coktan
C₅ çevre grafının kromatik sayısı kaçtır?
- 2
- 4
- 5
* 3
- 1
> Tek uzunlukta çevre 2 renkle boyanamaz.

? dy
Her grafta tek dereceli düğümlerin sayısı çifttir.
= doğru
> Derece toplamı 2|E| çifttir.

? klasik
El sıkışma teoremini ifade ve ispat ediniz. Bu teoremden tek dereceli düğüm sayısının çift olduğu sonucunu çıkarınız.
= Teorem: Σ deg(v) = 2|E|. İspat: Her kenar {u, v}, deg(u)'ya ve deg(v)'ye birer katkı yapar (döngü aynı düğüme 2); toplam katkı kenar başına 2'dir. ∎ Sonuç: Σ deg = Σ_çift + Σ_tek. Σ deg ve Σ_çift çift olduğundan Σ_tek çifttir; tek sayıların toplamı ancak çift sayıda terimle çift olur. Puanlama: ifade 2, ispat 4, sonuç 4.
> Bu yüzden derece dizisi 3, 3, 3, 2 olan bir graf yoktur.

? klasik
Kₙ, Cₙ, Wₙ ve K_{m,n} graflarının düğüm ve kenar sayılarını yazınız; K₆, C₆, W₆ ve K₂,₃ için hesaplayınız.
= Kₙ: n düğüm, n(n − 1)/2 kenar ⇒ K₆: 6, 15. Cₙ: n, n ⇒ C₆: 6, 6. Wₙ: n + 1, 2n ⇒ W₆: 7, 12. K_{m,n}: m + n, mn ⇒ K₂,₃: 5, 6. Puanlama: formüller 4, hesaplar 6.
> Wₙ = Cₙ + merkez; merkez n kenar ekler.

? klasik
10 düğümlü bir grafta her düğümün derecesi 4'tür. Grafın kaç kenarı vardır? Aynı koşulla 9 düğümlü, her düğümü 3 dereceli bir graf var mıdır?
= 10 · 4 = 40 = 2|E| ⇒ |E| = 20. 9 · 3 = 27 tek; derece toplamı çift olmalıdır ⇒ böyle bir graf yoktur. Puanlama: kenar sayısı 5, varlık 5. {{neden: Derece toplamını kenar sayısının iki katına eşitle ¦ İkiye bölerek kenar sayısını bul ¦ El sıkışma teoreminin çiftlik koşulunu denetle ¦ Koşul bozulduğundan grafın var olmadığını sonuçlandır}}
> Tek dereceli düğüm sayısı (9) tek olduğundan da imkânsızdır.

? klasik
Basit graf, çoklu graf, pseudograf ve yönlü graf arasındaki farkları açıklayınız; her biri için bir uygulama örneği veriniz.
= Basit graf: yönsüz, paralel kenar ve döngü yok (ör. arkadaşlık ağı). Çoklu graf: paralel kenarlara izin var (ör. iki şehir arası birden çok uçuş hattı). Pseudograf: paralel kenar ve döngü var (ör. bir sunucunun kendine bağlantısı olan ağ). Yönlü graf: kenarların yönü var (ör. web sayfası bağlantıları, "takip eder"). Puanlama: her tür 2,5.
> Yönlü grafta iç ve dış derece ayrı ayrı tanımlanır.

? klasik
İki parçalı grafı tanımlayınız. C₄, C₅ ve K₃ graflarının iki parçalı olup olmadığını gerekçesiyle belirtiniz.
= V = V₁ ∪ V₂ (ayrık) ve her kenar V₁ ile V₂ arasında. C₄ (a-b-c-d-a): V₁ = {a, c}, V₂ = {b, d} ⇒ iki parçalı. C₅: tek uzunlukta çevredir; düğümler sırayla iki kümeye dağıtılırsa 1. ve 5. düğüm aynı kümeye düşer ve komşudur ⇒ değil. K₃: üçgen, tek çevre ⇒ değil. Puanlama: tanım 3, her graf 2+2+3. {{neden: İki parçalı grafın küme bölümlemesi tanımını yaz ¦ Düğümleri komşu olmayacak biçimde iki ayrık kümeye ayır ¦ Geçerli bölümleme bulunduğundan sonucu yaz ¦ Tek çevre çelişkisinden iki parçalı olmadığını sonuçlandır ¦ Grafın tek uzunlukta çevre içerdiğini belirt ¦ Tek çevre ölçütünden iki parçalı olmadığını sonuçlandır}}
> Graf iki parçalıdır ⇔ tek uzunlukta çevre içermez.

? klasik
Königsberg köprüleri probleminde 4 kara parçası ve 7 köprü vardır; kara parçalarının dereceleri 3, 3, 3 ve 5'tir. Her köprüden tam bir kez geçen bir yürüyüş (Euler yolu) veya devre var mıdır? Gerekçelendiriniz.
= Euler devresi için tüm dereceler çift olmalı; 4 düğüm de tek dereceli ⇒ devre yok. Euler yolu için tam 0 veya 2 tek dereceli düğüm olmalı; 4 tek dereceli düğüm var ⇒ yol da yok. Puanlama: devre 5, yol 5.
> Euler bu problemi 1736'da çözerek graf teorisini başlatmıştır.

## orta

? coktan
Aşağıdaki derece dizilerinden hangisi bir basit grafa aittir?
- 3, 3, 3, 1
- 4, 4, 4, 1, 1
- 5, 3, 3, 2, 1, 0
- 3, 3, 3, 2
* 3, 2, 2, 2, 1
> Diğerleri ya tek toplam ya Havel-Hakimi ile çelişki verir.

? coktan
Q₄ (4-küp) grafının kenar sayısı kaçtır?
* 32
- 16
- 64
- 24
- 8
> n · 2ⁿ⁻¹ = 4 · 8. {{neden: Hiperküp grafının kenar sayısı formülünü uygula}}

? coktan
Bağlantılı düzlemsel bir grafta 8 düğüm ve 12 kenar varsa kaç bölge (dış bölge dahil) vardır?
- 4
* 6
- 8
- 2
- 20
> v − e + f = 2 ⇒ f = 2 − 8 + 12. {{neden: Düzlemsel graflar için Euler formülünü yaz ¦ Verilen düğüm ve kenar sayılarını yerine koyup f için çöz}}

? coktan
Kₙ hangi n değerlerinde Euler devresine sahiptir (n ≥ 3)?
- Her n
- n çift
* n tek
- n asal
- Hiçbir n
> Her düğümün derecesi n − 1; çift olması için n tek olmalı.

? coktan
C₄ çevre grafının komşuluk matrisi A ise A²'nin köşegen elemanları kaçtır?
- 0
- 1
- 4
* 2
- 3
> Her düğümden 2 adımda kendine dönen 2 yürüyüş vardır (iki komşu üzerinden).

? dy
K₃,₃ grafı Hamilton devresine sahiptir.
= doğru
> K_{m,n}, m = n ≥ 2 ise Hamilton devresine sahiptir.

? klasik
4, 4, 4, 1, 1 derece dizisine sahip bir basit graf olmadığını gösteriniz (derece toplamının çift olduğuna dikkat ediniz).
= Toplam 14 çift olduğundan el sıkışma bir engel göstermez. Ancak n = 5 olduğundan derecesi 4 olan üç düğüm diğer 4 düğümün hepsine bağlıdır. Dolayısıyla derece 1 olarak verilen iki düğümün her biri bu üç düğüme bağlıdır ve derecesi en az 3 olur; 1 değil. Çelişki ⇒ böyle bir graf yoktur. Puanlama: el sıkışma kontrolü 2, çelişki 6, sonuç 2. {{neden: Derece koşuluyla oluşan tutarsızlığı belirt ¦ Çelişkiden böyle bir basit graf olmadığını sonuçlandır}}
> Havel-Hakimi algoritması derece dizilerini sistematik olarak test eder.

? klasik
İki grafın izomorf olmasını tanımlayınız. G₁: 5 düğüm, kenarlar ab, bc, cd, de, ea (C₅). G₂: 5 düğüm, kenarlar 12, 13, 14, 15, 23 (bir düğüm herkese bağlı + bir kenar). Bu iki graf izomorf mudur?
= İzomorfizm: düğümler arasında komşuluğu koruyan birebir-örten f (u–v kenar ⇔ f(u)–f(v) kenar). Değişmezler: ikisinde de 5 düğüm, 5 kenar var. Derece dizileri: G₁: 2, 2, 2, 2, 2. G₂: deg(1) = 4, deg(2) = 2, deg(3) = 2, deg(4) = 1, deg(5) = 1. Derece dizileri farklı ⇒ izomorf değiller. Puanlama: tanım 3, değişmezler 5, sonuç 2. {{neden: İzomorfizm değişmezi olan derece dizilerini karşılaştır ¦ Değişmez uyuşmadığından izomorf olmadıklarını sonuçlandır}}
> Bir değişmezin farklı olması izomorf olmamayı kanıtlar; aynı olması kanıtlamaz.

? klasik
Bir grafın Euler yolu olup Euler devresi olmaması için koşulu yazınız. Düğümleri A, B, C, D ve kenarları AB, AC, BC, BD, CD olan grafta Euler yolu veya devresi var mıdır? Varsa bir tane yazınız.
= Koşul: bağlantılı ve tam iki tek dereceli düğüm. Dereceler: A: 2, B: 3, C: 3, D: 2. İki tek (B, C) ⇒ Euler yolu var (B'de başlar, C'de biter), devre yok. Örnek yol: B–A–C–B–D–C (kenarlar BA, AC, CB, BD, DC; 5 kenarın hepsi bir kez). Puanlama: koşul 3, dereceler 2, sonuç 2, yol 3.
> Euler yolu mutlaka tek dereceli iki düğümden birinde başlar.

? klasik
Komşuluk matrisinin k. kuvvetinin Aᵏ[i][j] girdisinin anlamını açıklayınız. K₄ için A² ve A³'ün köşegen ve köşegen dışı elemanlarını bulup yorumlayınız.
= Aᵏ[i][j], i'den j'ye k uzunluklu yürüyüş (walk) sayısıdır. K₄: A²: köşegen 3 (i'den bir komşuya gidip dönme: 3 komşu), köşegen dışı 2 (i'den j'ye ara düğüm olarak kalan 2 düğüm). A³: köşegen 6 (uzunluğu 3 olan kapalı yürüyüşler = üçgenler × 2 yön: i'yi içeren 3 üçgen · 2), köşegen dışı 7. Puanlama: anlam 3, A² 3, A³ 4.
> trace(A³)/6 = üçgen sayısı: 24/6 = 4 (K₄'te 4 üçgen var).

? klasik
Euler formülünü (v − e + f = 2) kullanarak basit, bağlantılı, düzlemsel ve v ≥ 3 olan her grafta e ≤ 3v − 6 olduğunu ispatlayınız; K₅'in düzlemsel olmadığını gösteriniz.
= Her bölge en az 3 kenarla sınırlanır (basit graf) ve her kenar en fazla 2 bölgenin sınırındadır ⇒ 3f ≤ 2e ⇒ f ≤ 2e/3. Euler: 2 = v − e + f ≤ v − e + 2e/3 = v − e/3 ⇒ e ≤ 3v − 6. ∎ K₅: v = 5, e = 10; 3v − 6 = 9 < 10 ⇒ düzlemsel değil. Puanlama: bölge-kenar eşitsizliği 4, türetme 4, K₅ 2. {{neden: Bölge sınırları toplamını kenar sayısının iki katıyla sınırla ¦ Eşitsizliği düzenleyip Euler formülünde f yerine koy ¦ Eşitsizliği e için çözüp K₅ değerlerini yaz ¦ Düzlemsellik üst sınırını K₅ için denetle ¦ Eşitsizlik bozulduğundan düzlemsel olmadığını sonuçlandır}}
> Eşitsizlik gerek koşuldur; sağlanması düzlemselliği garanti etmez.

? klasik
Bir bölümde 6 sınav (A–F) yapılacaktır. Ortak öğrencisi olan sınav çiftleri: AB, AC, AD, BC, BE, CF, DE, EF. Aynı oturuma ortak öğrencisi olan sınav konmayacaktır. En az kaç oturum gerekir? Bir yerleşim veriniz.
= Graf: düğüm = sınav, kenar = ortak öğrenci; oturum = renk. A, B, C üçgen oluşturur ⇒ χ ≥ 3. 3 renk: A = 1, B = 2, C = 3, D = 2 (A ile komşu, B ile değil), E = 3 (B = 2, D = 2 ile komşu; C ile değil), F = 1 (C = 3, E = 3 ile komşu). Kontrol: tüm kenarlar farklı renkli ⇒ χ = 3. Oturumlar: {A, F}, {B, D}, {C, E}. Puanlama: modelleme 3, alt sınır 3, boyama 3, sonuç 1. {{neden: Geçerli boyamanın komşu düğümleri ayırdığını doğrula ¦ Alt sınır ile boyama sayısı çakıştığından kromatik sayıyı yaz}}
> Kromatik sayı için hem alt sınır (klik) hem bir boyama gösterilmelidir.

## zor

? coktan
Basit, bağlantılı, düzlemsel ve üçgen içermeyen bir grafta 10 düğüm varsa en fazla kaç kenar olabilir?
- 24
- 20
- 18
- 30
* 16
> e ≤ 2v − 4 = 16. {{neden: Üçgensiz düzlemsel graflar için kenar üst sınırını uygula}}

? coktan
W₅ tekerlek grafının (C₅ + merkez) kromatik sayısı kaçtır?
* 4
- 2
- 3
- 5
- 6
> C₅ için 3 renk, merkez hepsine komşu: +1.

? coktan
Dirac teoremine göre aşağıdaki koşullardan hangisi n ≥ 3 düğümlü basit bir grafta Hamilton devresinin varlığını garanti eder?
- Tüm dereceler çift
* Her düğümün derecesi ≥ n/2
- Tam iki tek dereceli düğüm
- Graf düzlemsel
- Graf iki parçalı
> Dirac teoremi yeter koşuldur, gerek değil.

? coktan
n düğümlü bir G grafı ile tümleyeni Ḡ'nin kenar sayılarının toplamı nedir?
- n²
- n(n + 1)/2
* n(n − 1)/2
- 2ⁿ
- n
> İkisi birlikte Kₙ'yi oluşturur.

? coktan
Kesme düğümü (silinince graf bağlantısız olan düğüm) içeren bağlantılı bir graf için hangisi kesinlikle doğrudur?
- Euler devresi yoktur
- İki parçalıdır
- Düzlemsel değildir
* Hamilton devresi yoktur
- Kromatik sayısı 2'dir
> Hamilton devresi bir düğümü silince bile bağlantılı bir yol olarak kalır.

? dy
K₃,₃ grafı düzlemseldir.
= yanlış
> e = 9 > 2v − 4 = 8 (üçgen içermez).

? klasik
K₃,₃'ün düzlemsel olmadığını Euler formülüyle ispatlayınız.
= Varsayalım düzlemsel olsun. v = 6, e = 9 ⇒ f = 2 − v + e = 5. K₃,₃ iki parçalı olduğundan tek uzunlukta çevre (üçgen) içermez; her bölge en az 4 kenarla sınırlanır. Her kenar en fazla 2 bölgede ⇒ 4f ≤ 2e ⇒ 20 ≤ 18, çelişki. ∎ (Eşdeğer: e ≤ 2v − 4 = 8 < 9.) Puanlama: bölge sayısı 3, en az 4 kenar gerekçesi 4, çelişki 3. {{neden: Verilen grafın düğüm ve kenar sayılarını yaz ¦ Euler formülünden bölge sayısını bul ¦  ¦ Bölge sınırları toplamıyla kenar eşitsizliğini kur ¦ Sayıları yerine koyarak düzlemsellik varsayımında çelişkiye ulaş}}
> K₅ ve K₃,₃, Kuratowski teoremindeki iki temel düzlemsel olmayan graftır.

? klasik
K_{m,n} grafının (m, n ≥ 1) (a) Euler devresine, (b) Hamilton devresine sahip olma koşullarını gerekçesiyle belirleyiniz.
= (a) Soldaki düğümlerin derecesi n, sağdakilerin m'dir. Euler devresi için tüm dereceler çift ⇒ m ve n ikisi de çift (bağlantılı olduğu için yeterli). (b) Hamilton devresi iki parça arasında gidip gelir; devre sağ-sol-sağ… şeklinde olduğundan iki parçadan eşit sayıda düğüm içerir ⇒ m = n gerekir; ayrıca devre için en az 4 düğüm ⇒ m = n ≥ 2. m = n ≥ 2 ise a₁b₁a₂b₂…aₙbₙa₁ bir Hamilton devresidir. Puanlama: (a) 4, (b) 6. {{neden: Euler devresi için derece koşulunu hatırlat ¦ İki parçanın derecelerine çiftlik koşulunu uygula ¦ İki parçalı grafta devre için düğüm sayısı koşullarını birleştir ¦ Koşulları eşitsizlik biçiminde özetle ¦ İki parça arasında dönüşümlü geçişle açık bir devre kur}}
> K₂,₂ = C₄ hem Euler hem Hamilton'dır.

? klasik
Bir grafın iki parçalı olması ile 2 renkle boyanabilmesinin eşdeğer olduğunu açıklayınız. Tek uzunlukta çevre içeren bir grafın iki parçalı olamayacağını ispatlayınız.
= İki parçalılık: V₁ ve V₂ arasında kenarlar ⇒ V₁'i renk 1, V₂'yi renk 2 yapmak geçerli boyamadır; tersine 2-boyamada renk sınıfları V₁ ve V₂'dir. İspat: v₁v₂…v₂ₖ₊₁v₁ tek uzunlukta çevre olsun. v₁ ∈ V₁ ise komşuluk nedeniyle v₂ ∈ V₂, v₃ ∈ V₁, …, tek indisliler V₁'de; v₂ₖ₊₁ ∈ V₁. Ama v₂ₖ₊₁ ile v₁ komşudur ve ikisi de V₁'de ⇒ çelişki. ∎ Puanlama: eşdeğerlik 4, ispat 6.
> Tersi de doğrudur: tek çevre içermeyen her graf iki parçalıdır (BFS seviyeleriyle).

? klasik
Basit bir G grafı ile tümleyeni Ḡ izomorf ise G'ye kendine-tümleyen denir. n düğümlü kendine-tümleyen bir grafın kenar sayısını bulunuz ve n'nin 4'e bölümünden kalanın 0 veya 1 olması gerektiğini gösteriniz.
= |E(G)| + |E(Ḡ)| = n(n − 1)/2 ve izomorf graflarda kenar sayıları eşit ⇒ |E(G)| = n(n − 1)/4. Bu tam sayı olmalı ⇒ 4 | n(n − 1). n ve n − 1'den biri tektir, diğeri 4'e bölünmelidir ⇒ n ≡ 0 veya n ≡ 1 (mod 4). Örn. C₅ kendine-tümleyendir (5 kenar = 5 · 4/4). Puanlama: kenar sayısı 4, bölünebilme 4, örnek 2. {{neden: Graf ve tümleyeninin kenar toplamını tam grafa eşitle ¦ Kenar sayıları eşit olduğundan toplamı ikiye böl ¦ Kenar sayısının tam sayı olma koşulunu belirt ¦ Bölünebilme koşulunu yazıp ardışık sayıların teklik durumunu kullan ¦ Bölünebilme koşulunu modüler denklik olarak ifade et}}
> 4 düğümlü yol grafı P₄ de kendine-tümleyendir (3 kenar).

? klasik
Bağlantılı düzlemsel basit bir grafta 20 düğüm vardır ve her düğümün derecesi 3'tür. Grafın kaç kenarı ve kaç bölgesi vardır? Her bölge en az kaç kenarla sınırlandığında bu sayılar tutarlı olur?
= El sıkışma: 20 · 3 = 60 = 2e ⇒ e = 30. Euler: f = 2 − v + e = 2 − 20 + 30 = 12. Bölgelerin sınır uzunlukları toplamı 2e = 60; 12 bölge ⇒ ortalama 5 kenar (ör. dodekahedron: 12 beşgen bölge). Puanlama: kenar 3, bölge 4, yorum 3. {{neden: El sıkışma teoremini düğüm derecelerine uygula ¦ İkiye bölerek kenar sayısını bul ¦ Euler formülünde düğüm ve kenar sayılarını yerine koy ¦ Toplam sınır uzunluğunu bölge sayısıyla ilişkilendir ¦ Bölme yaparak bölge başına ortalama kenar sayısını bul}}
> Düzlemsel graflarda el sıkışmanın bölge karşılığı: Σ (bölge sınır uzunluğu) = 2e.

? klasik
Açgözlü (greedy) boyama algoritmasının χ(G) ≤ Δ + 1 sınırını neden sağladığını açıklayınız (Δ: en büyük derece). Bu sınırın C₅ ve K₄ için sıkı olup olmadığını belirtiniz.
= Düğümler sırayla boyanır; her düğüme komşularının kullanmadığı en küçük renk verilir. Bir düğümün en fazla Δ komşusu olduğundan en fazla Δ renk yasaklıdır; Δ + 1 renkten biri mutlaka boştur ⇒ χ ≤ Δ + 1. C₅: Δ = 2 ⇒ sınır 3 = χ (sıkı). K₄: Δ = 3 ⇒ sınır 4 = χ (sıkı). Brooks teoremine göre tam graflar ve tek çevreler dışında χ ≤ Δ'dır. Puanlama: algoritma 3, sınır gerekçesi 4, örnekler 3. {{neden: Üst sınırı sonuçlandırıp C₅ için en büyük dereceyi yaz ¦ Üst sınırın gerçek kromatik sayıyla çakıştığını göster ¦ K₄ için en büyük dereceyi yaz ¦ Üst sınırın gerçek kromatik sayıyla çakıştığını göster}}
> Açgözlü boyamanın sonucu düğüm sırasına bağlıdır; her zaman en iyi sonucu vermez.

## orta

? klasik
Hamilton devresi ile Euler devresi arasındaki farkı açıklayınız. K₄ ve K₂,₃ graflarının Hamilton devresine sahip olup olmadığını belirtiniz; varsa bir devre yazınız.
= Euler devresi her kenardan bir kez geçer; Hamilton devresi her düğümden bir kez geçer (başlangıç hariç). K₄ (a, b, c, d): a–b–c–d–a bir Hamilton devresidir. K₂,₃: Hamilton devresi iki parça arasında gidip gelir ve her parçadan eşit sayıda düğüm içerir; 2 ≠ 3 olduğundan yoktur. Puanlama: fark 4, K₄ 3, K₂,₃ 3.
> Euler devresinin basit bir derece koşulu vardır; Hamilton için genel bir koşul bilinmez.

## zor

? klasik
Dereceleri 4, 3, 3, 3, 3, 2 olan bir basit grafın var olup olmadığını Havel-Hakimi yöntemiyle inceleyiniz. Varsa kenar sayısını belirtiniz.
= Toplam 18 çift. Havel-Hakimi: 4, 3, 3, 3, 3, 2 → ilk düğüm (4) sonraki 4 düğüme bağlanır: 2, 2, 2, 2, 2 → sıralı 2, 2, 2, 2, 2 → 2'yi çıkar: 1, 1, 2, 2 → sırala 2, 2, 1, 1 → 2'yi çıkar: 1, 0, 1 → sırala 1, 1, 0 → 1'i çıkar: 0, 0. Tüm değerler 0 ⇒ graf vardır. Kenar sayısı 18/2 = 9. Puanlama: el sıkışma 2, adımlar 6, kenar sayısı 2. {{neden: Havel-Hakimi indirgemesi sıfırlara ulaştığından sonucu yaz ¦ El sıkışma teoremiyle toplam derecenin yarısını al}}
> Herhangi bir adımda negatif sayı veya kalan düğümden büyük derece çıkarsa graf yoktur.
