# 14. Hafta: Ağaçlar

## kolay

? coktan
20 düğümlü bir ağaçta kaç kenar vardır?
- 20
- 21
- 40
- 10
* 19
> Ağaçta kenar sayısı n − 1'dir.

? coktan
Aşağıdakilerden hangisi bir grafın ağaç olması için yeterlidir?
* Bağlantılı olması ve n − 1 kenarı olması
- Bağlantılı olması
- n − 1 kenarı olması
- Çevre içermesi
- Her düğümün derecesinin 2 olması
> Bağlantılı + n − 1 kenar ⇔ ağaç.

? coktan
Tam ikili ağaçta 15 iç düğüm varsa kaç yaprak vardır?
- 15
* 16
- 30
- 31
- 14
> l = (m − 1)i + 1 = 16. {{neden: Tam m-li ağaç yaprak sayısı formülünü uygula}}

? coktan
K₄ tam grafının kaç farklı yayılan ağacı vardır?
- 4
- 6
* 16
- 12
- 24
> Cayley: 4² = 16.

? coktan
Kruskal algoritması her adımda hangi kenarı seçer?
- Ağaca bağlı en hafif kenarı
- En ağır kenarı
- Rastgele bir kenarı
* Çevre oluşturmayan en hafif kenarı
- Başlangıç düğümüne en yakın kenarı
> Kenarlar ağırlık sırasıyla incelenir.

? dy
n ≥ 2 düğümlü her ağaçta en az iki yaprak vardır.
= doğru
> En uzun basit yolun iki ucu yapraktır.

? klasik
Ağacı tanımlayınız ve n düğümlü bir graf için ağaç olmanın en az dört eşdeğer koşulunu yazınız.
= Ağaç: bağlantılı ve çevre içermeyen yönsüz graf. Eşdeğer koşullar: (1) Her iki düğüm arasında tek basit yol vardır. (2) Bağlantılı ve n − 1 kenarlıdır. (3) Çevresiz ve n − 1 kenarlıdır. (4) Bağlantılıdır ve her kenar silindiğinde bağlantısız olur. (5) Çevresizdir ve herhangi bir kenar eklenince tam bir çevre oluşur. Puanlama: tanım 2, her koşul 2.
> Sınavlarda genelde bu koşullardan birinin ispatı istenir.

? klasik
Köklü ağaçta kök, ebeveyn, çocuk, yaprak, iç düğüm, seviye ve yükseklik kavramlarını açıklayınız.
= Kök: yönlendirmenin başladığı düğüm (seviye 0). Ebeveyn/çocuk: u'dan v'ye kenar varsa u ebeveyn, v çocuk. Yaprak: çocuğu olmayan düğüm. İç düğüm: en az bir çocuğu olan. Seviye: kökten düğüme yolun uzunluğu. Yükseklik: en büyük seviye. Puanlama: her kavram yaklaşık 1,4.
> Dosya sisteminde kök dizin "/", klasörler iç düğüm, dosyalar yapraktır.

? klasik
64 takımın katıldığı tek eleme usulü bir turnuvada kaç maç oynanır? Turnuvayı bir tam ikili ağaçla modelleyerek açıklayınız. Turnuvanın en az kaç turda biteceğini belirtiniz.
= Takımlar yapraklar (l = 64), her maç bir iç düğüm (iki çocuk = iki takım/kazanan). Tam ikili ağaçta i = l − 1 = 63 maç. Alternatif: her maç bir takımı eler; şampiyon dışında 63 takım elenir. Tur sayısı = yükseklik ≥ ⌈log₂ 64⌉ = 6. Puanlama: model 3, maç sayısı 4, tur sayısı 3. {{neden: İkili ağaç yüksekliği alt sınır formülünü uygula}}
> l = (m − 1)i + 1 formülünün m = 2 hâli.

? klasik
Bir zincir mektupta mektubu alan her kişi ya 4 kişiye gönderiyor ya da hiç göndermiyor. Mektubu 100 kişi göndermişse (ilk gönderen dahil) toplam kaç kişi mektubu görmüştür ve kaç kişi göndermemiştir?
= Tam 4-lü ağaç: gönderenler iç düğüm (i = 100). n = mi + 1 = 4 · 100 + 1 = 401 kişi. Göndermeyenler (yapraklar): l = n − i = 301. Puanlama: model 3, n 4, l 3.
> Kök (ilk gönderen) dışındaki herkes tam bir kişiden mektup alır: n − 1 = 4i.

? klasik
Bir ağaçta derecesi 3 olan 4 düğüm, derecesi 2 olan 3 düğüm vardır; diğer tüm düğümler yapraktır. Yaprak sayısını bulunuz.
= Yaprak sayısı L olsun. n = 4 + 3 + L = 7 + L. Kenar sayısı n − 1 = 6 + L. El sıkışma: 4 · 3 + 3 · 2 + L · 1 = 2(6 + L) ⇒ 18 + L = 12 + 2L ⇒ L = 6. Puanlama: n ve e ifadeleri 4, el sıkışma 4, sonuç 2. {{neden: Toplam düğüm ve kenar ifadelerini el sıkışma teoreminde eşitle ¦ Çarpımları açıp benzer terimleri topla ¦ Yaprak sayısını yalnız bırakarak çöz}}
> Ağaç + el sıkışma birlikte, derece sorularının standart çözüm yoludur.

? klasik
Bir grafın yayılan ağacını tanımlayınız. Bağlantılı bir grafın her zaman bir yayılan ağacı olduğunu açıklayınız. 6 düğüm ve 10 kenarlı bağlantılı bir graftan yayılan ağaç elde etmek için kaç kenar silinmelidir?
= Yayılan ağaç: G'nin tüm düğümlerini içeren ve ağaç olan alt graf. Varlık: G bağlantılıdır; çevre varsa çevreden bir kenar silinir (bağlantılılık bozulmaz, çünkü çevredeki kenarın uçları çevrenin geri kalanıyla bağlıdır); çevre kalmayana kadar tekrarlanır; sonuç bağlantılı ve çevresizdir. Silinecek: 10 − (6 − 1) = 5 kenar. Puanlama: tanım 2, varlık 5, sayı 3.
> BFS veya DFS de doğrudan bir yayılan ağaç üretir.

## orta

? coktan
Kenarları A–B 4, A–C 2, B–C 5, B–D 10, C–E 3, E–D 4, D–F 11, E–F 8 olan grafın en küçük yayılan ağacının toplam ağırlığı kaçtır?
- 19
- 23
- 26
- 32
* 21
> 2 + 3 + 4 + 4 + 8.

? coktan
Tam 3-lü bir ağaçta 10 iç düğüm varsa toplam düğüm sayısı kaçtır?
* 31
- 30
- 21
- 40
- 13
> n = mi + 1.

? coktan
100 yapraklı bir 3-lü ağacın yüksekliği en az kaçtır?
- 3
* 5
- 4
- 33
- 7
> 3⁴ = 81 < 100 ≤ 243 = 3⁵. {{neden: Yaprak sayısını üçlü ağaç yüksekliği üst sınırlarıyla sıkıştır}}

? coktan
4 düğümlü çevre grafı C₄'ün kaç farklı yayılan ağacı vardır?
- 1
- 3
* 4
- 6
- 16
> 4 kenardan herhangi biri silinir.

? coktan
k bileşenli, n düğümlü bir ormanda kaç kenar vardır?
- n − 1
- n + k
- n
* n − k
- k − 1
> Her bileşen ağaçtır: Σ (nᵢ − 1) = n − k.

? dy
Prim algoritması, bir graftaki iki düğüm arasındaki en kısa yolu bulur.
= yanlış
> Prim en küçük yayılan ağacı bulur; en kısa yol için Dijkstra kullanılır.

? klasik
Kenarları A–B 4, A–C 2, B–C 5, B–D 10, C–E 3, E–D 4, D–F 11, E–F 8 olan grafa Kruskal algoritmasını uygulayınız. Her adımda eklenen ve atlanan kenarları gerekçesiyle yazınız; toplam ağırlığı bulunuz.
= Sıralı kenarlar: A–C 2, C–E 3, A–B 4, E–D 4, B–C 5, E–F 8, B–D 10, D–F 11. A–C (2) ekle. C–E (3) ekle. A–B (4) ekle. E–D (4) ekle. B–C (5) atla: B ile C zaten A üzerinden bağlı (çevre). E–F (8) ekle. 6 düğüm, 5 kenar ⇒ dur. MST = {A–C, C–E, A–B, E–D, E–F}, toplam 21. Puanlama: sıralama 2, eklemeler 5, atlanan kenar 2, toplam 1. {{neden: Ağaç için gerekli kenar sayısına ulaşıldığını belirt ¦ Kruskal algoritmasını sonlandır ¦ Seçilen kenarları ve ağırlık toplamını yaz}}
> Eşit ağırlıklı kenarların sırası farklı ağaçlar verebilir, ama toplam ağırlık aynıdır.

? klasik
Aynı grafa (A–B 4, A–C 2, B–C 5, B–D 10, C–E 3, E–D 4, D–F 11, E–F 8) A düğümünden başlayarak Prim algoritmasını uygulayınız; her adımda ağaçtaki düğümleri ve seçilen kenarı yazınız.
= Ağaç {A}: aday kenarlar A–B 4, A–C 2 ⇒ A–C. {A, C}: A–B 4, C–B 5, C–E 3 ⇒ C–E. {A, C, E}: A–B 4, E–D 4, E–F 8 ⇒ A–B (4; E–D de seçilebilirdi). {A, B, C, E}: E–D 4, B–D 10, E–F 8 ⇒ E–D. {A, B, C, D, E}: E–F 8, D–F 11 ⇒ E–F. Toplam 2 + 3 + 4 + 4 + 8 = 21. Puanlama: her adım 2. {{neden: Başlangıç düğümüne komşu aday kenarları listele ¦ En hafif kenarı seçip yeni ağaç kümesinin adaylarını güncelle ¦ En hafif kenarı seçip yeni ağaç kümesinin adaylarını güncelle ¦ En hafif kenarı seçip yeni ağaç kümesinin adaylarını güncelle ¦ En hafif kenarı seçip yeni ağaç kümesinin adaylarını güncelle ¦ Kalan son düğümü bağlayan en hafif kenarı seç ¦ Seçilen tüm kenarların ağırlıklarını topla}}
> Prim her adımda bir düğüm ekler; ağaç her zaman bağlantılıdır.

? klasik
n düğümlü her ağacın n − 1 kenarı olduğunu tümevarımla ispatlayınız.
= Taban: n = 1: 0 kenar ✓. Hipotez: k düğümlü her ağaçta k − 1 kenar var. Adım: k + 1 düğümlü T ağacı en az bir yaprağa (v) sahiptir (k + 1 ≥ 2). v ve tek kenarı silinirse T − v bağlantılı (v yaprak) ve çevresizdir ⇒ k düğümlü bir ağaç ⇒ k − 1 kenar. T'nin kenarı (k − 1) + 1 = k ✓. ∎ Puanlama: taban 1, yaprak varlığı 3, silme sonrası ağaç 3, sonuç 3. {{neden: Yaprak silinince kalan yapının ağaç olduğunu belirt ¦ Tümevarım hipotezini kalan ağaca uygula ¦ Silinen kenarı geri ekleyerek tümevarım adımını tamamla}}
> Yaprağın varlığı: en uzun basit yolun uç düğümü yapraktır.

? klasik
Kruskal ve Prim algoritmalarını karşılaştırınız (yaklaşım, kullanılan veri yapısı, zaman karmaşıklığı, hangi grafta daha uygun).
= Kruskal: kenar odaklı; tüm kenarlar sıralanır, çevre oluşturmayan en hafif kenar eklenir; ara aşamada orman olabilir; union-find; O(m log m). Seyrek graflarda uygundur. Prim: düğüm odaklı; tek bir ağaç büyütülür; öncelik kuyruğu (heap); O(m log n) (dizi ile O(n²)). Yoğun graflarda (dizi sürümü) uygundur. İkisi de açgözlüdür ve kesme özelliği sayesinde doğrudur. Puanlama: yaklaşım 3, veri yapısı 3, karmaşıklık 2, uygunluk 2.
> Ağırlıklar farklıysa ikisi aynı MST'yi bulur.

? klasik
Tam m-li ağaçta n = mi + 1 ve l = (m − 1)i + 1 formüllerini türetiniz (i: iç düğüm, l: yaprak, n: toplam düğüm).
= Kök hariç her düğüm tam bir iç düğümün çocuğudur; her iç düğümün m çocuğu vardır ⇒ n − 1 = mi ⇒ n = mi + 1. Düğümler iç veya yapraktır: l = n − i = mi + 1 − i = (m − 1)i + 1. Puanlama: n türetimi 6, l türetimi 4. {{neden: Kök dışındaki düğümleri iç düğümlerin çocuklarıyla eşitle ¦ Toplam düğüm sayısını yalnız bırak ¦ İç düğüm sayısını çıkarıp ortak paranteze alarak yaprak sayısını bul}}
> Bu iki eşitlikten n, i, l'den biri biliniyorsa diğerleri bulunur.

## zor

? coktan
Kenarları 1–2 (1), 1–3 (7), 2–3 (5), 2–4 (4), 3–4 (6), 3–5 (3), 4–5 (2) olan grafın en küçük yayılan ağacının toplam ağırlığı kaçtır?
- 9
- 12
- 14
- 15
* 10
> 1 + 2 + 3 + 4.

? coktan
K₄'ten bir kenar silinerek elde edilen grafın kaç farklı yayılan ağacı vardır?
* 8
- 4
- 12
- 16
- 6
> 16 ağacın her kenarı 16 · 3 / 6 = 8 ağaçta bulunur ⇒ 16 − 8 = 8. {{neden: Cayley formülü ve simetriyle bir kenarın kaç ağaçta geçtiğini bul ¦ Toplam ağaç sayısından o kenarı içerenleri çıkar}}

? coktan
n elemanı karşılaştırmalı sıralayan her algoritmanın en kötü durumda en az ⌈log₂ n!⌉ karşılaştırma yapmasının nedeni nedir?
- Her eleman log n kez karşılaştırılır
* Karar ağacı ikilidir ve en az n! yaprağa sahip olmalıdır
- Ağaçta n − 1 kenar vardır
- Cayley formülü
- Euler formülü
> Yüksekliği h olan ikili ağacın en fazla 2ʰ yaprağı vardır.

? coktan
Yüksekliği 4 olan bir ikili ağaçta en fazla kaç düğüm olabilir?
- 16
- 15
* 31
- 32
- 63
> 2⁵ − 1 = 31. {{neden: İkili ağaçtaki en fazla düğüm sayısı formülünü uygula}}

? coktan
Bir ağaçta en büyük derece Δ = 4 ise en az kaç yaprak vardır?
- 2
- 3
- 5
* 4
- 1
> Derece 4 olan düğümden çıkan 4 dalın her biri bir yaprakta biter.

? dy
Ağırlıkları birbirinden farklı olan bağlantılı bir grafın en küçük yayılan ağacı tektir.
= doğru
> Kesme özelliği ile her adımdaki seçim tek olur.

? klasik
Kenarları 1–2 (1), 1–3 (7), 2–3 (5), 2–4 (4), 3–4 (6), 3–5 (3), 4–5 (2) olan grafa (a) Kruskal'ı, (b) 3 düğümünden başlayarak Prim'i uygulayınız; atlanan kenarları ve toplam ağırlığı belirtiniz.
= (a) Kruskal: 1–2 (1) ekle, 4–5 (2) ekle, 3–5 (3) ekle, 2–4 (4) ekle → 4 kenar, 5 düğüm, dur. (2–3, 3–4, 1–3 kontrol edilseydi çevre oluşturacakları için atlanırdı.) Toplam 10. (b) Prim (3'ten): adaylar 3–1 7, 3–2 5, 3–4 6, 3–5 3 ⇒ 3–5. Sonra 5–4 2. Sonra 4–2 4 (3–2 5'ten hafif). Sonra 2–1 1. Toplam 3 + 2 + 4 + 1 = 10. Puanlama: (a) 5, (b) 5. {{neden: Başlangıç düğümüne bitişik tüm kenarları aday olarak listele ¦ Her adımda mevcut ağacı yeni düğüme bağlayan en hafif kenarı seç ¦ Son düğümü en hafif kenarla ekle ve seçilen kenar ağırlıklarını topla}}
> İki algoritma farklı sırayla aynı ağaca ulaştı.

? klasik
Cayley formülüne göre Kₙ'nin etiketli yayılan ağaç sayısı nⁿ⁻²'dir. K₄ için bu sayının 16 olduğunu, yayılan ağaçları yapılarına göre (yol biçimli ve yıldız biçimli) sayarak doğrulayınız.
= 4 düğümlü ağaçlar iki biçimdedir. Yıldız (bir merkez, 3 yaprak): merkez 4 biçimde seçilir ⇒ 4 ağaç. Yol (a–b–c–d): 4 düğümün 4! = 24 dizilişi, her yol iki yönden okunduğu için 24/2 = 12 ağaç. Toplam 4 + 12 = 16 = 4² ✓. Puanlama: biçimler 3, yıldız 3, yol 3, sonuç 1. {{neden: Merkez düğüm seçilince kalan düğümler otomatik olarak yaprak olur ¦ Her farklı merkez seçimi ayrı bir etiketli yıldız ağacı verir ¦ Yıldız ve yol ağaçlarını toplayıp Cayley formülüyle karşılaştır}}
> n = 5 için 5³ = 125 ağaç vardır.

? klasik
Bir ağaçta en büyük derece Δ ise en az Δ yaprak olduğunu ispatlayınız.
= v, derecesi Δ olan düğüm olsun; komşuları u₁, …, u_Δ. v silinirse ağaç Δ bileşene ayrılır (ağaçta her kenar köprüdür) ve her uᵢ farklı bir bileşendedir. Her bileşen bir ağaçtır: tek düğümse uᵢ'nin kendisi T'de yapraktır; değilse bileşen en az iki yaprağa sahiptir ve bunlardan en az biri uᵢ'den farklıdır, dolayısıyla T'de de yapraktır (derecesi değişmez). Her bileşen en az bir yaprak verir ⇒ en az Δ yaprak. ∎ Puanlama: bileşenlere ayırma 4, her bileşenin yaprağı 4, sonuç 2.
> Yıldız grafı K₁,Δ sınırın sıkı olduğunu gösterir.

? klasik
Bir l yapraklı m-li ağacın yüksekliğinin en az ⌈log_m l⌉ olduğunu gösteriniz. Bu sonucu kullanarak 4 elemanı karşılaştırmalı sıralayan her algoritmanın en kötü durumda en az kaç karşılaştırma yapması gerektiğini bulunuz.
= Yüksekliği h olan m-li ağacın en fazla mʰ yaprağı vardır (tümevarım: her seviyede en fazla m katına çıkar). l ≤ mʰ ⇒ h ≥ log_m l ⇒ h tam sayı olduğundan h ≥ ⌈log_m l⌉. Sıralama: karar ağacı ikilidir ve 4! = 24 olası sıralamayı yaprak olarak ayırt etmelidir ⇒ h ≥ ⌈log₂ 24⌉ = 5 (2⁴ = 16 < 24 ≤ 32). Puanlama: mʰ sınırı 4, ⌈log⌉ 2, sıralama uygulaması 4. {{neden: Yaprak sayısı ağacın yüksekliğine bağlı üst sınırı aşamaz ¦ Eşitsizliğin iki tarafının m tabanında logaritmasını al ¦  ¦ Yükseklik alt sınırını ikili karar ağacına ve tüm sıralamalara uygula}}
> Genel olarak log₂ n! = Θ(n log n): karşılaştırmalı sıralamanın alt sınırı.

? klasik
Kesme özelliğini ifade ediniz: "Grafın düğümleri S ve V − S olarak ikiye ayrılırsa, bu iki kümeyi bağlayan en hafif kenar bir en küçük yayılan ağaçta bulunur." Bu özelliğin Prim algoritmasının doğruluğunu nasıl gösterdiğini açıklayınız.
= İspat fikri: e = (u, v) en hafif kesme kenarı olsun; T bir MST ve e ∉ T. T'ye e eklenince bir çevre oluşur; bu çevre kesmeyi en az iki kez geçer, dolayısıyla çevrede kesmeyi geçen başka bir e' kenarı vardır. w(e) ≤ w(e'); T − e' + e yine yayılan ağaçtır ve ağırlığı ≤ w(T) ⇒ bir MST'dir ve e'yi içerir. Prim: her adımda S = mevcut ağacın düğümleri; seçilen kenar S ile V − S arasındaki en hafif kenardır ⇒ kesme özelliğine göre bir MST'ye aittir; tümevarımla tüm seçimler aynı MST'de kalır. Puanlama: özellik 2, değiş-tokuş argümanı 5, Prim'e uygulama 3. {{neden: Çevredeki e' kenarını daha ağır olmayan e ile değiştirince ağaç korunur, ağırlık artmaz ¦ Ağırlığı en küçük yayılan ağacı aşmayan yayılan ağaç da en küçüktür}}
> Kruskal'da kesme, eklenen kenarın uçlarından birinin bileşeni ile geri kalan arasındadır.

## orta

? klasik
(Final tekrarı) 10 düğümlü bir ağaçta derece dizisi 4, 3, 2, 2, 1, 1, 1, 1, 1, x olarak veriliyor. x'i bulunuz ve bu ağacın kaç yaprağı olduğunu belirtiniz.
= Ağaç: 9 kenar ⇒ Σ deg = 18. 4 + 3 + 2 + 2 + 1 · 5 + x = 16 + x = 18 ⇒ x = 2. Yapraklar (derece 1): 5. Puanlama: kenar sayısı 3, el sıkışma 4, yaprak 3. {{neden: Ağaçta kenar sayısı düğüm sayısının bir eksiğidir ¦ El sıkışma teoremiyle derece toplamı kenar sayısının iki katıdır ¦ Verilen dereceleri toplayıp toplam derece değerine eşitle ¦ Denklemden x değerini yalnız bırak}}
> Kontrol: Δ = 4 ve yaprak sayısı 5 ≥ Δ, önceki teoremle tutarlı.

? klasik
(Final tekrarı) Bir ağacın her zaman iki parçalı olduğunu ve n ≥ 2 için kromatik sayısının 2 olduğunu açıklayınız. Ağaç düzlemsel midir? Euler formülüyle bölge sayısını bulunuz.
= Ağaç çevre içermez; dolayısıyla tek uzunlukta çevre de içermez ⇒ iki parçalıdır (köke uzaklığı çift olanlar bir parça, tek olanlar diğer parça). En az bir kenar olduğundan 1 renk yetmez ⇒ χ = 2. Düzlemseldir (kenarlar kesişmeden çizilebilir). v − e + f = 2, e = v − 1 ⇒ f = 1 (yalnızca dış bölge). Puanlama: iki parçalılık 4, χ 2, düzlemsellik 2, f 2. {{neden: Bir kenarla bağlı iki komşu düğüm aynı rengi alamaz ¦ İki parçalı olması iki rengin yeteceğini, önceki adım bir rengin yetmeyeceğini gösterir ¦ Düzlemsel graflar için Euler formülünü ve ağaç kenar bağıntısını yaz ¦ Euler formülünde e yerine ağaç bağıntısını koyup f'yi çek}}
> Ağaçta hiçbir bölge kapatılmaz; tek bölge dış bölgedir.

## zor

? klasik
(Final tekrarı) n ≥ 1 düğümlü etiketli yol graflarının (Pₙ, n ≥ 2) sayısını sayma ilkeleriyle bulunuz. Kₙ'nin yayılan ağaçlarından kaçının yol olduğunu n = 5 için hesaplayınız ve Cayley sayısıyla karşılaştırınız.
= Bir yol, n düğümün bir dizilişidir (n! dizi); her yol iki yönden okunduğu için iki kez sayılır ⇒ n!/2 (n ≥ 2). n = 5: 120/2 = 60. Cayley: 5³ = 125 yayılan ağaç; bunların 60'ı yol, kalan 65'i yol olmayan ağaçlardır (yıldız 5, diğer biçimler 60). Puanlama: formül 5, n = 5 değeri 3, karşılaştırma 2. {{neden: Ters yönlü tekrarları gidermek için tüm diziliş sayısını yarıya indir ¦ Bulunan yol sayısı formülünde verilen n değerini yerine koy}}
> 5 düğümlü ağaç biçimleri: yol (60), yıldız (5), "T/çatal" biçimi (5 · 4 · 3 = 60): 60 + 5 + 60 = 125.

? klasik
(Final tekrarı) Tümevarımla ispatlayınız: tam ikili bir ağaçta (her iç düğümün tam 2 çocuğu var) i iç düğüm varsa yaprak sayısı i + 1'dir.
= i üzerinden güçlü tümevarım. Taban i = 0: tek düğüm (kök yaprak), l = 1 ✓. Adım: i > 0 ise kökün iki alt ağacı T₁ ve T₂ tam ikili ağaçtır, iç düğüm sayıları i₁ + i₂ = i − 1 (< i). Hipotezle l₁ = i₁ + 1, l₂ = i₂ + 1. l = l₁ + l₂ = i₁ + i₂ + 2 = (i − 1) + 2 = i + 1 ✓. ∎ Puanlama: taban 2, alt ağaçlara ayırma 3, hipotez 3, sonuç 2. {{neden: Alt ağaçların iç düğüm sayıları i'den küçük olduğundan güçlü tümevarım hipotezini uygula ¦ İki alt ağacın yapraklarını topla ve iç düğüm toplamı bağıntısını yerine koy}}
> Bu, l = (m − 1)i + 1 formülünün m = 2 durumudur.
