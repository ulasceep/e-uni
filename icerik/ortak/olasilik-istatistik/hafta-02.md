# 2. Hafta: Olasılığın Temelleri ve Sayma

## kolay

? coktan
İki zar atılıyor. Toplamın 7 olma olasılığı nedir?
* 1/6
- 1/12
- 7/36
- 5/36
- 1/4
> 6 uygun sonuç / 36.

? coktan
10 kişiden 3 kişilik bir komisyon kaç farklı biçimde seçilebilir?
- 30
* 120
- 720
- 1000
- 60
> Sıra önemsiz: C(10, 3).

? coktan
10 kişiden başkan, başkan yardımcısı ve sekreter kaç farklı biçimde seçilebilir?
- 120
- 30
* 720
- 1000
- 3628800
> Sıra önemli: P(10, 3).

? coktan
P(A) = 0,35 ise P(Aᶜ) kaçtır?
- 0,35
- 0,70
- 1,35
* 0,65
- 0
> Tümleyen kuralı.

? coktan
6 kişi yuvarlak bir masaya kaç farklı biçimde oturabilir (dönmeler aynı sayılır)?
- 720
- 60
- 36
- 6
* 120
> (n − 1)!.

? dy
Ayrık (bağdaşmaz) iki olay için P(A ∩ B) = 0'dır.
= doğru
> A ∩ B = ∅. {{neden: Ayrık olayların ortak sonucu olmadığından kesişim boş kümedir}}

? klasik
P(A) = 0,6, P(B) = 0,5 ve P(A ∩ B) = 0,3 veriliyor. P(A ∪ B), P(Aᶜ ∩ Bᶜ), P(A ∩ Bᶜ) ve "yalnızca birinin gerçekleşmesi" olasılığını bulunuz.
= P(A ∪ B) = 0,6 + 0,5 − 0,3 = 0,8. P(Aᶜ ∩ Bᶜ) = 1 − P(A ∪ B) = 0,2 (De Morgan). P(A ∩ Bᶜ) = P(A) − P(A ∩ B) = 0,3. Yalnız biri: P(A ∪ B) − P(A ∩ B) = 0,5 (= 0,3 + 0,2). Puanlama: her biri 2,5. {{neden: Birleşim için toplama kuralını uygula ¦ De Morgan ve tümleyen kuralıyla kesişim olasılığını bul ¦ Fark olayı için A olasılığından kesişimi çıkar ¦ Birleşim olasılığından her ikisinin kesişim olasılığını çıkar}}
> Venn şeması: yalnız A 0,3, ikisi 0,3, yalnız B 0,2, hiçbiri 0,2.

? klasik
İki zar atılıyor. (a) Toplamın 10 veya daha fazla olma, (b) iki zarın aynı gelme ya da toplamın 8 olma, (c) büyük olanın 4 olma olasılıklarını bulunuz.
= |S| = 36. (a) (4,6), (5,5), (6,4), (5,6), (6,5), (6,6) ⇒ 6/36 = 1/6. (b) Çift 6 sonuç, toplam 8 ise 5 sonuç, (4,4) ortak ⇒ 6 + 5 − 1 = 10 ⇒ 10/36 = 5/18. (c) max = 4: max ≤ 4 olan 16 sonuçtan max ≤ 3 olan 9'u çıkar ⇒ 7/36. Puanlama: (a) 3, (b) 4, (c) 3. {{neden: Çarpma ilkesiyle tüm olası ikililerin sayısını bul ¦ İstenen toplamı veren tüm zar ikililerini listele ¦ İstenen sonuç sayısını örnek uzay büyüklüğüne böl ¦ İki olayın eleman sayılarını ve ortak sonucu belirle ¦ İçerme-dışlama ile birleşimin eleman sayısını bul ¦ Birleşim eleman sayısını örnek uzay büyüklüğüne böl ¦  ¦ Kalan sonuç sayısını örnek uzay büyüklüğüne böl}}
> max ≤ k olasılığı (k/6)² olduğundan P(max = k) = (k² − (k − 1)²)/36. {{neden: -}}

? klasik
"İSTATİSTİK" kelimesinin harfleriyle kaç farklı 10 harfli dizilim yapılabilir? "MATEMATİK" için de hesaplayınız.
= İSTATİSTİK: İ 3, S 2, T 3, A 1, K 1 ⇒ 10!/(3!·2!·3!) = 3628800/72 = 50400. MATEMATİK: M 2, A 2, T 2, E 1, İ 1, K 1 ⇒ 9!/(2!·2!·2!) = 362880/8 = 45360. Puanlama: harf sayımı 3, iki hesap 7. {{neden: Tekrarlı harflerin adetlerini say ¦ Tekrarlı permütasyon formülünü uygula ¦ İkinci kelimedeki harflerin tekrar sayılarını belirle ¦ Tekrarlı permütasyon formülünü uygula}}
> Tekrarlı nesnelerin permütasyonu: aynı harflerin kendi aralarındaki yer değişimleri yeni dizilim üretmez.

? klasik
Bir kutuda 5 kırmızı, 3 mavi top var. İade etmeden 2 top çekiliyor. (a) İkisinin de kırmızı, (b) birer tane her renkten, (c) ikisinin de mavi olma olasılıklarını bulunuz ve toplamlarının 1 olduğunu gösteriniz.
= |S| = C(8, 2) = 28. (a) C(5, 2)/28 = 10/28 = 5/14. (b) 5·3/28 = 15/28. (c) C(3, 2)/28 = 3/28. Toplam (10 + 15 + 3)/28 = 1 ✓. Puanlama: örnek uzay 2, her olasılık 2,5 (toplam 7,5), kontrol 0,5. {{neden: Kombinasyonla tüm olası ikili seçim sayısını bul ¦ İki kırmızı seçme sayısını toplam seçim sayısına böl ¦ Her renkten birer top seçme sayısını toplam seçime böl ¦ İki mavi seçme sayısını toplam seçim sayısına böl ¦ Tüm ayrık durumların olasılıklarını toplayarak doğrula}}
> Sırayla düşünülürse (a) = (5/8)(4/7) = 20/56 = 5/14, aynı sonuç. {{neden: İadesiz çekimde çarpma kuralıyla aynı olasılığı doğrula}}

? klasik
Bir şirkette 4 erkek, 5 kadın arasından 3 kişilik ekip rastgele seçiliyor. (a) Ekibin tamamen aynı cinsiyetten, (b) en az bir kadın içerme olasılığını bulunuz.
= C(9, 3) = 84. (a) Hepsi erkek C(4, 3) = 4, hepsi kadın C(5, 3) = 10 ⇒ 14/84 = 1/6. (b) 1 − P(hepsi erkek) = 1 − 4/84 = 80/84 = 20/21. Puanlama: örnek uzay 2, (a) 4, (b) 4. {{neden: Kombinasyonla tüm olası ekip sayısını bul ¦ Aynı cinsiyetten ekip oluşturma sayılarını ayrı ayrı bul ¦ İki ayrık durumun toplamını tüm ekip sayısına böl ¦ Tümleyen kuralıyla en az bir kadın olasılığını bul}}
> "En az bir" için tümleyen kullanmak en kısa yoldur.

? klasik
Bir kart destesinden (52 kart) bir kart çekiliyor. Kartın kupa veya papaz olma olasılığını toplama kuralıyla bulunuz. Bu iki olay ayrık mıdır?
= P(kupa) = 13/52, P(papaz) = 4/52, P(kupa papazı) = 1/52. P(K ∪ P) = (13 + 4 − 1)/52 = 16/52 = 4/13. Kupa papazı her iki olaya ait olduğundan olaylar ayrık değildir. Puanlama: olasılıklar 3, toplama kuralı 5, ayrıklık 2. {{neden: Toplama kuralıyla ortak kartı bir kez çıkar}}
> Ayrık olsalardı P(A ∩ B) = 0 olurdu.

## orta

? coktan
Bir kutuda 12 parçanın 3'ü kusurlu. Rastgele 4 parça seçildiğinde hiç kusurlu olmaması olasılığı nedir?
* 14/55
- 9/12
- 41/55
- 28/55
- 1/4
> C(9, 4)/C(12, 4) = 126/495. {{neden: Sağlam parçalardan seçim sayısını tüm seçim sayısına böl}}

? coktan
4 zar atışında en az bir 6 gelme olasılığı yaklaşık kaçtır?
- 0,33
* 0,52
- 0,48
- 0,67
- 0,75
> 1 − (5/6)⁴ ≈ 0,518. {{neden: Tümleyen kuralıyla hiç altı gelmeme olasılığını birden çıkar}}

? coktan
1'den 100'e kadar olan sayılardan kaç tanesi 2, 3 veya 5'e bölünür?
- 70
- 76
* 74
- 80
- 68
> 50 + 33 + 20 − 16 − 10 − 6 + 3.

? coktan
8 uzunluğunda ve tam olarak 3 tane 1 içeren kaç ikili (0-1) dizi vardır?
- 24
- 336
- 256
* 56
- 40
> 1'lerin yerleri seçilir: C(8, 3).

? coktan
Üç zar atıldığında toplamın 10 olma olasılığı nedir?
- 1/6
- 1/9
- 5/36
- 1/12
* 1/8
> 27 uygun sonuç / 216.

? dy
P(A ∪ B) ≤ P(A) + P(B) eşitsizliği her A, B için doğrudur.
= doğru
> P(A ∩ B) ≥ 0 olduğundan (Boole eşitsizliği).

? klasik
Bir kalite kontrol partisinde 12 parçanın 3'ü kusurludur. İade etmeden 4 parça seçiliyor. Tam olarak 0, 1, 2, 3 kusurlu çıkma olasılıklarını bulunuz ve toplamın 1 olduğunu gösteriniz.
= C(12, 4) = 495. P(0) = C(9,4)/495 = 126/495. P(1) = C(3,1)C(9,3)/495 = 3·84/495 = 252/495. P(2) = C(3,2)C(9,2)/495 = 3·36/495 = 108/495. P(3) = C(3,3)C(9,1)/495 = 9/495. Toplam: 126 + 252 + 108 + 9 = 495 ✓. Sadeleşmiş: 14/55, 28/55, 12/55, 1/55. Puanlama: her olasılık 2, kontrol 2. {{neden: Kombinasyonla tüm olası dörtlü seçim sayısını bul ¦ Tüm parçaların sağlam seçilme olasılığını hipergeometrik saymayla yaz ¦ Bir kusurlu ve üç sağlam seçme olasılığını yaz ¦ İki kusurlu ve iki sağlam seçme olasılığını yaz ¦ Üç kusurlu ve bir sağlam seçme olasılığını yaz ¦ Payları toplayarak dağılım toplamının bir olduğunu doğrula}}
> Bu yapı 5. haftada hipergeometrik dağılım adını alacak.

? klasik
1'den 100'e kadar sayılardan rastgele biri seçiliyor. Sayının 2, 3 veya 5'ten en az birine bölünme olasılığını içerme–dışlama ilkesiyle bulunuz.
= |A₂| = 50, |A₃| = 33, |A₅| = 20. |A₂ ∩ A₃| = ⌊100/6⌋ = 16, |A₂ ∩ A₅| = 10, |A₃ ∩ A₅| = 6, |A₂ ∩ A₃ ∩ A₅| = ⌊100/30⌋ = 3. |birleşim| = 50 + 33 + 20 − 16 − 10 − 6 + 3 = 74 ⇒ P = 0,74. Puanlama: tekli 3, ikili 3, üçlü 1, sonuç 3. {{neden: Her bölenin katlarının sayısını tam değerle bul ¦ Ortak katların sayısını ikili ve üçlü kesişimler için bul ¦ Üç küme için içerme-dışlama ilkesini uygula ¦ Birleşim eleman sayısını toplam sayı adedine böl}}
> Hiçbirine bölünmeyenler 26 tanedir.

? klasik
4 haneli bir PIN kodu 0–9 rakamlarıyla rastgele oluşturuluyor (tekrar serbest). (a) Rakamların hepsinin farklı olma, (b) en az bir rakamın tekrar etme olasılığını bulunuz.
= |S| = 10⁴ = 10000. (a) P(10, 4) = 10·9·8·7 = 5040 ⇒ 0,504. (b) 1 − 0,504 = 0,496 (= 62/125). Puanlama: örnek uzay 2, (a) 5, (b) 3. {{neden: Tekrarlı seçimde çarpma ilkesiyle tüm kod sayısını bul ¦ Rakamların farklı olması için permütasyon sayısını yaz ¦ İstenen kod sayısını tüm kod sayısına böl ¦ Tümleyen kuralıyla ilk şıkkın olasılığını birden çıkar}}
> Doğum günü probleminin küçük bir benzeridir.

? klasik
23 kişilik bir sınıfta en az iki kişinin aynı gün doğmuş olma olasılığının yaklaşık 0,507 olduğunu gösteren ifadeyi kurunuz (yıl 365 gün, eşit olasılıklı). Neden "en az iki" yerine tümleyen kullanıldığını açıklayınız.
= P(hepsi farklı) = (365·364·…·343)/365²³ = P(365, 23)/365²³ ≈ 0,493. P(en az iki aynı) = 1 − 0,493 ≈ 0,507. "En az iki kişi aynı" olayı çok sayıda alt durumu (bir çift, iki çift, üçlü…) içerir; tümleyeni "hepsi farklı" tek bir sayma ile hesaplanır. Puanlama: ifade 5, sonuç 2, açıklama 3. {{neden: Farklı doğum günü dizilimlerini tüm olası dağılımlara böl}}
> Sezgiye aykırı biçimde 23 kişi yarıdan fazla olasılık için yeterlidir.

? klasik
6 kişi bir sıraya rastgele diziliyor. (a) A ile B'nin yan yana olma, (b) A'nın B'den önce (solda) olma, (c) A'nın en başta ve B'nin en sonda olma olasılıklarını bulunuz.
= |S| = 6! = 720. (a) AB'yi tek blok say: 5! düzen × 2 iç sıralama = 240 ⇒ 240/720 = 1/3. (b) Simetri: A önde veya B önde eşit olasılıklı ⇒ 1/2. (c) Kalan 4 kişi ortada 4! = 24 ⇒ 24/720 = 1/30. Puanlama: (a) 4, (b) 3, (c) 3. {{neden: Tüm olası sıralama sayısını faktöriyelle bul ¦  ¦ İstenen sıralama sayısını tüm sıralamalara böl ¦  ¦ Simetri gereği iki durum eşit olduğundan olasılığı yaz ¦ Uçları sabitleyip ortadaki kişilerin sıralama sayısını bul ¦ İstenen sıralama sayısını tüm sıralamalara böl}}
> Blok yöntemi "yan yana" sorularının standart tekniğidir.

? klasik
Bir rafa 4 farklı matematik ve 3 farklı fizik kitabı diziliyor. (a) Kaç farklı dizilim vardır? (b) Aynı dersin kitapları yan yana olacak şekilde kaç dizilim vardır? (c) Rastgele dizildiğinde (b)'nin olasılığı nedir?
= (a) 7! = 5040. (b) İki blok 2! biçimde, bloklar içinde 4!·3! ⇒ 2·24·6 = 288. (c) 288/5040 = 2/35 ≈ 0,057. Puanlama: (a) 2, (b) 5, (c) 3. {{neden: Tüm farklı kitapların toplam sıralama sayısını yaz ¦  ¦ Blok ve blok içi sıralama sayılarını çarpma ilkesiyle çarp ¦ İstenen dizilim sayısını toplam dizilim sayısına böl}}
> Blokları önce sırala, sonra blok içlerini sırala.

## zor

? coktan
52 kartlık desteden 5 kart çekildiğinde tam olarak 2 as gelme olasılığı yaklaşık kaçtır?
* 0,040
- 0,004
- 0,10
- 0,20
- 0,40
> C(4,2)C(48,3)/C(52,5) ≈ 0,0399. {{neden: İki as ve üç diğer kart seçme sayısını toplam ellere böl}}

? coktan
P(A) = 0,5, P(B) = 0,4 ise P(A ∩ B)'nin alabileceği en küçük değer nedir?
- 0,1
* 0
- 0,2
- 0,4
- 0,9
> P(A) + P(B) ≤ 1 olduğundan ayrık olabilirler.

? coktan
P(A) = 0,7, P(B) = 0,6 ise P(A ∩ B) en az kaçtır?
- 0
- 0,1
* 0,3
- 0,42
- 0,6
> P(A ∩ B) ≥ P(A) + P(B) − 1. {{neden: Alt sınır için Bonferroni eşitsizliğini uygula}}

? coktan
n kişilik bir gruptan en az 2 kişilik kaç alt komisyon kurulabilir?
- 2ⁿ
- 2ⁿ − 1
- n!
* 2ⁿ − n − 1
- C(n, 2)
> Tüm alt kümelerden boş ve tek elemanlılar çıkar.

? coktan
10 kişiden 5 kişilik komisyonda (6 erkek, 4 kadın) en az 2 kadın bulunma olasılığı nedir?
- 1/2
- 2/3
- 5/6
- 11/42
* 31/42
> (60 + 120 + 6)/252 = 186/252. {{neden: İki, üç ve dört kadın durumlarını toplayıp tüm komisyonlara böl}}

? dy
C(n, r) = C(n, n − r) eşitliği her 0 ≤ r ≤ n için doğrudur.
= doğru
> r eleman seçmek, dışarıda kalacak n − r elemanı seçmekle aynıdır.

? klasik
6 erkek ve 4 kadından oluşan 10 kişiden rastgele 5 kişilik komisyon seçiliyor. Komisyonda tam k kadın bulunma olasılıklarını k = 0, …, 4 için bulunuz; en az 2 kadın bulunma olasılığını hesaplayınız.
= C(10, 5) = 252. k = 0: C(6,5) = 6; k = 1: 4·C(6,4) = 60; k = 2: 6·C(6,3) = 120; k = 3: 4·C(6,2) = 60; k = 4: 1·C(6,1) = 6. Toplam 252 ✓. P(k ≥ 2) = (120 + 60 + 6)/252 = 186/252 = 31/42 ≈ 0,738. Puanlama: dağılım 6, kontrol 1, sonuç 3. {{neden: Kombinasyonla tüm olası komisyon sayısını bul ¦ Hiç kadın olmayan komisyon sayısını kombinasyonla bul ¦ Bir kadın ve dört erkek seçme sayısını çarp ¦ İki kadın ve üç erkek seçme sayısını çarp ¦ Üç kadın ve iki erkek seçme sayısını çarp ¦ Dört kadın ve bir erkek seçme sayısını çarp ¦ İstenen durumların toplamını tüm komisyon sayısına böl}}
> Tümleyenle: 1 − (6 + 60)/252 aynı sonucu verir.

? klasik
Üç olay için P(A ∪ B ∪ C) = P(A) + P(B) + P(C) − P(A ∩ B) − P(A ∩ C) − P(B ∩ C) + P(A ∩ B ∩ C) formülünü iki olaylı toplama kuralından türetiniz. Bir sistemde üç alarm için P(A) = P(B) = P(C) = 0,3, ikili kesişimler 0,1, üçlü kesişim 0,05 ise en az bir alarmın çalma olasılığını bulunuz.
= P((A ∪ B) ∪ C) = P(A ∪ B) + P(C) − P((A ∪ B) ∩ C); (A ∪ B) ∩ C = (A ∩ C) ∪ (B ∩ C) ⇒ P = P(A ∩ C) + P(B ∩ C) − P(A ∩ B ∩ C). P(A ∪ B) = P(A) + P(B) − P(A ∩ B) yerine konunca formül çıkar. Sayısal: 0,9 − 0,3 + 0,05 = 0,65. Puanlama: türetme 6, hesap 4. {{neden: İlk iki olayı gruplayıp iki olaylı toplama kuralını uygula ¦ Kesişimin birleşim üzerine dağılma özelliğini kullan ¦ Dağıtılan birleşime tekrar iki olaylı toplama kuralını uygula ¦  ¦ Verilen olasılıkları üçlü içerme-dışlama formülünde yerine koy}}
> Hiç alarm çalmama olasılığı 0,35'tir.

? klasik
Bonferroni eşitsizliği P(A ∩ B) ≥ P(A) + P(B) − 1'i ispatlayınız. P(A) = 0,7, P(B) = 0,6 için P(A ∩ B)'nin alabileceği en küçük ve en büyük değerleri bulunuz.
= P(A ∪ B) ≤ 1 ve P(A ∪ B) = P(A) + P(B) − P(A ∩ B) ⇒ P(A ∩ B) = P(A) + P(B) − P(A ∪ B) ≥ P(A) + P(B) − 1. En küçük: 0,7 + 0,6 − 1 = 0,3 (A ∪ B = S iken). En büyük: min(P(A), P(B)) = 0,6 (B ⊂ A iken), çünkü A ∩ B ⊂ B. Puanlama: ispat 4, alt sınır 3, üst sınır 3. {{neden: Olasılık üst sınırını ve toplama kuralını yaz ¦ Kesişimi yalnız bırakıp birleşim üst sınırını yerine koy ¦ Verilen değerleri Bonferroni alt sınırında yerine koy ¦ }}
> Yani 0,3 ≤ P(A ∩ B) ≤ 0,6.

? klasik
52 kartlık desteden 5 kart çekiliyor. (a) Tam 2 as, (b) hepsinin aynı renk takımından (floş, kent dahil), (c) en az bir as gelme olasılıklarını ifade edip sayısal değerlerini bulunuz.
= |S| = C(52, 5) = 2 598 960. (a) C(4,2)C(48,3) = 6·17296 = 103776 ⇒ ≈ 0,0399. (b) 4·C(13,5) = 4·1287 = 5148 ⇒ ≈ 0,00198. (c) 1 − C(48,5)/C(52,5) = 1 − 1712304/2598960 ≈ 1 − 0,6588 = 0,3412. Puanlama: (a) 4, (b) 3, (c) 3. {{neden: Kombinasyonla tüm olası beş kartlı el sayısını bul ¦ İki as ve üç diğer kart seçme sayısını çarp ¦ İstenen el sayısını toplam el sayısına böl ¦ Renk takımı seçimiyle o takımdan beş kart seçimini çarp ¦ Aynı renk el sayısını toplam el sayısına böl ¦ Tümleyen kuralıyla hiç as gelmeme olasılığını birden çıkar}}
> Sayma problemlerinde "hangi nesneden kaç tane" sorusu kombinasyon çarpımına dönüşür.

? klasik
Bir paket ağında bir mesaj 4 bağımsız olmayan yoldan biriyle iletilir; yollardan her birinin kullanım olasılığı eşittir ve tam olarak bir yol kullanılır. Yollardan 1'i arızalı. Mesajın arızalı yoldan geçme olasılığı nedir? Şimdi 2 farklı mesaj birbirinden bağımsız, yolları rastgele seçiyor: en az birinin arızalı yoldan geçme olasılığını ve ikisinin aynı yolu seçme olasılığını bulunuz.
= Tek mesaj: 1/4. İki mesaj: |S| = 4·4 = 16 sıralı ikili. Hiçbiri arızalıdan geçmez: 3·3 = 9 ⇒ en az biri: 1 − 9/16 = 7/16. Aynı yol: 4 durum ⇒ 4/16 = 1/4. Puanlama: tek mesaj 2, en az biri 4, aynı yol 4. {{neden: Eş olasılıkla tek mesajı ve çarpma ilkesiyle örnek uzayı bul ¦ Sağlam yollardan bağımsız seçim sayısını çarp ¦ Tümleyen kuralıyla hiçbiri arızalı değil olasılığını birden çıkar ¦ İki mesajın aynı yolu seçtiği köşegen durumlarını say ¦ Aynı yol durum sayısını toplam ikili sayısına böl}}
> Çarpma ilkesiyle sıralı ikililer eş olasılıklıdır.

## kolay

? klasik
Bir otomobil plakasının son kısmı 3 harf (26 harf) ve ardından 3 rakamdan oluşuyor. (a) Kaç farklı plaka eki yapılabilir? (b) Harfler ve rakamlar tekrar etmezse kaç tane olur?
= (a) Çarpma ilkesi: 26³·10³ = 17576·1000 = 17 576 000. (b) 26·25·24·10·9·8 = 15600·720 = 11 232 000. Puanlama: (a) 5, (b) 5. {{neden: Tekrar serbestken her konumun seçenek sayılarını çarp ¦ Tekrarsız seçimde her adımda seçenek sayısını bir azaltarak çarp}}
> Tekrar yasaksa her adımda seçenek bir azalır.

? klasik
Üç madeni para atılıyor. Örnek uzayı yazınız; (a) tam iki tura, (b) en az iki tura, (c) en az bir yazı olma olasılıklarını bulunuz.
= S = {TTT, TTY, TYT, YTT, TYY, YTY, YYT, YYY}, 8 eş olasılıklı sonuç (T: tura). (a) TTY, TYT, YTT ⇒ 3/8. (b) (a) + TTT ⇒ 4/8 = 1/2. (c) 1 − P(TTT) = 7/8. Puanlama: örnek uzay 3, her olasılık 7/3. {{neden: Üç atışın tüm olası sonuçlarını listele ¦ Tam iki tura içeren sonuçları seç ¦ Seçilen sonuç sayısını örnek uzay büyüklüğüne böl ¦ Üç tura sonucunu da ekleyerek en az iki turayı oluştur ¦ İstenen sonuç sayısını örnek uzay büyüklüğüne böl ¦ Tümleyen kuralıyla hiç yazı gelmeme olasılığını birden çıkar}}
> (c) tümleyenle tek adımda çözülür.

? klasik
8 kişilik bir kulüpte (a) başkan, yardımcı ve sekreter seçimi kaç biçimde yapılabilir? (b) 3 kişilik denetim kurulu kaç biçimde seçilir? (c) (a) ile (b) arasındaki ilişkiyi açıklayınız.
= (a) P(8, 3) = 8·7·6 = 336. (b) C(8, 3) = 56. (c) Her 3 kişilik grup 3! = 6 farklı biçimde görevlere dağıtılabilir: 336 = 56·6. Puanlama: (a) 3, (b) 3, (c) 4. {{neden: Görevler farklı olduğundan sıralı permütasyon kullan ¦ Sıra önemsiz olduğundan kombinasyon kullan}}
> P(n, r) = C(n, r)·r!. {{neden: Permütasyon ile kombinasyon arasındaki genel bağıntıyı yaz}}
