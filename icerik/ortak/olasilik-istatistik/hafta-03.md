# 3. Hafta: Koşullu Olasılık, Bağımsızlık ve Bayes

## kolay

? coktan
P(A ∩ B) = 0,12 ve P(B) = 0,4 ise P(A | B) kaçtır?
* 0,30
- 0,048
- 0,12
- 0,52
- 0,40
> 0,12 / 0,4.

? coktan
A ve B bağımsız, P(A) = 0,4, P(B) = 0,5 ise P(A ∩ B) kaçtır?
- 0,9
* 0,2
- 0,1
- 0,45
- 0
> Bağımsızlıkta çarpım.

? coktan
Her biri 0,9 olasılıkla bağımsız çalışan 3 bileşen seri bağlanırsa sistemin çalışma olasılığı nedir?
- 0,999
- 0,9
* 0,729
- 0,27
- 0,81
> Seri: hepsi çalışmalı.

? coktan
Her biri 0,9 olasılıkla ve bağımsız çalışan 3 bileşen paralel bağlanırsa sistemin çalışma olasılığı nedir?
- 0,729
- 0,9
- 0,97
* 0,999
- 0,99
> 1 − 0,1³.

? coktan
İki zar atılıyor ve toplamın 8 olduğu biliniyor. En az bir zarın 6 olma olasılığı nedir?
- 1/6
- 11/36
- 1/3
- 1/2
* 2/5
> (2, 6) ve (6, 2), 5 sonuç içinde.

? dy
Olasılıkları sıfırdan büyük iki ayrık olay bağımsız olamaz.
= doğru
> P(A ∩ B) = 0 ≠ P(A)P(B). {{neden: Ayrıklıkta kesişim sıfır, bağımsızlıkta çarpım pozitif olduğundan çelişki doğar}}

? klasik
200 öğrenci üzerinde: erkeklerden 60'ı geçti, 40'ı kaldı; kadınlardan 72'si geçti, 28'i kaldı. P(geçti), P(geçti | kadın), P(kadın | geçti) olasılıklarını bulunuz; "geçme" ile "cinsiyet" bağımsız mıdır?
= Toplam geçen 132 ⇒ P(G) = 132/200 = 0,66. Kadın 100 ⇒ P(G | K) = 72/100 = 0,72. P(K | G) = 72/132 = 6/11 ≈ 0,545. Bağımsızlık: P(G | K) = 0,72 ≠ P(G) = 0,66 ⇒ bağımsız değil. Puanlama: üç olasılık 6, bağımsızlık 4. {{neden: Erkek ve kadın geçen sayılarını topla ¦ Toplam geçen sayısını tüm öğrenci sayısına böl ¦ Kadın geçen ve kalan sayılarını topla ¦ Kadınlar içinden geçen oranını koşullu olasılık tanımıyla bul ¦ Geçenler içinden kadın oranını koşullu olasılık tanımıyla bul ¦ Koşullu olasılığı koşulsuz olasılıkla karşılaştır ¦ İki olasılık eşit çıkmadığından bağımsızlık koşulu sağlanmaz}}
> Kontrol: P(G ∩ K) = 0,36 ≠ P(G)P(K) = 0,66·0,5 = 0,33. {{neden: Kesişim olasılığını kenar olasılıkların çarpımıyla karşılaştırarak doğrula}}

? klasik
Kutuda 5 kırmızı, 3 mavi top var; iade etmeden iki top çekiliyor. (a) İkisinin kırmızı, (b) ikinci topun kırmızı, (c) ikinci kırmızı ise birincinin de kırmızı olma olasılıklarını bulunuz.
= (a) (5/8)(4/7) = 20/56 = 5/14. (b) Toplam olasılık: (5/8)(4/7) + (3/8)(5/7) = 20/56 + 15/56 = 35/56 = 5/8. (c) P(K₁ | K₂) = P(K₁ ∩ K₂)/P(K₂) = (5/14)/(5/8) = 4/7. Puanlama: (a) 3, (b) 4, (c) 3. {{neden: İadesiz çekimde çarpma kuralını uygula ¦ İlk topun rengine göre toplam olasılık teoremini uygula ¦ Koşullu olasılık tanımıyla kesişimi ikinci olasılığa böl}}
> İlk çekilişi görmeden ikinci çekilişin olasılığı, ilk çekilişinkiyle aynıdır (simetri).

? klasik
Üç makine üretimin %50, %30, %20'sini yapıyor; kusur oranları sırasıyla %2, %3, %5. (a) Rastgele bir parçanın kusurlu olma olasılığını, (b) kusurlu bir parçanın her makineden gelme olasılığını bulunuz.
= (a) P(K) = 0,5·0,02 + 0,3·0,03 + 0,2·0,05 = 0,010 + 0,009 + 0,010 = 0,029. (b) P(M₁ | K) = 0,010/0,029 = 10/29 ≈ 0,345; P(M₂ | K) = 9/29 ≈ 0,310; P(M₃ | K) = 10/29 ≈ 0,345. Toplam 1 ✓. Puanlama: (a) 4, (b) 6. {{neden: Üç makine üzerinden toplam olasılık teoremini uygula ¦ İlk makine için Bayes teoremini uygula ¦ İkinci makine için Bayes teoremini uygula ¦ Üçüncü makine için Bayes teoremini uygula}}
> M₃ az üretmesine rağmen yüksek kusur oranı yüzünden kusurlulardan büyük pay alır.

? klasik
Bir hastalığın yaygınlığı %1'dir. Testin duyarlılığı P(+ | H) = 0,95, özgüllüğü P(− | sağlıklı) = 0,90'dır. Test pozitif çıkan birinin gerçekten hasta olma olasılığını bulunuz ve sonucu yorumlayınız.
= P(+) = 0,01·0,95 + 0,99·0,10 = 0,0095 + 0,099 = 0,1085. P(H | +) = 0,0095/0,1085 ≈ 0,0876 (19/217). Yorum: pozitiflerin büyük çoğunluğu, sağlıklı kalabalıktan gelen yanlış pozitiflerdir (0,099 > 0,0095); nadir hastalıklarda tek bir pozitif test kesin tanı değildir. Puanlama: P(+) 4, Bayes 4, yorum 2. {{neden: Hasta ve sağlıklı gruplar üzerinden toplam olasılık teoremini uygula ¦ Bayes teoremiyle doğru pozitif payını toplam pozitife böl}}
> Bu, "taban oranı yanılgısı"nın klasik örneğidir.

? klasik
Bağımsız üç atıcının hedefi vurma olasılıkları 0,5; 0,6; 0,7'dir. Her biri bir atış yapıyor. (a) Hedefin en az bir kez vurulma, (b) tam bir kez vurulma, (c) üçünün de vurma olasılıklarını bulunuz.
= (a) 1 − 0,5·0,4·0,3 = 1 − 0,06 = 0,94. (b) 0,5·0,4·0,3 + 0,5·0,6·0,3 + 0,5·0,4·0,7 = 0,06 + 0,09 + 0,14 = 0,29. (c) 0,5·0,6·0,7 = 0,21. Puanlama: (a) 3, (b) 4, (c) 3. {{neden: Bağımsızlık ve tümleyen kuralıyla üçünün de ıskalamasını birden çıkar ¦ Yalnız bir atıcının vurduğu üç ayrık durumun olasılıklarını topla ¦ Bağımsızlık gereği üç vurma olasılığını çarp}}
> Bağımsız olaylarda kesişimler çarpımla hesaplanır.

? klasik
İki çocuklu ailelerde kız ve erkek eşit olasılıklı ve bağımsız varsayılıyor. (a) En az bir çocuğun kız olduğu bilindiğinde ikisinin de kız olma, (b) büyük çocuğun kız olduğu bilindiğinde ikisinin de kız olma olasılığını bulunuz. Neden farklıdır?
= S = {KK, KE, EK, EE}. (a) Koşul {KK, KE, EK} ⇒ 1/3. (b) Koşul {KK, KE} ⇒ 1/2. Fark: (a)'daki bilgi hangi çocuğun kız olduğunu belirtmez ve daha geniş bir küme bırakır; (b) belirli bir çocuğu sabitler. Puanlama: örnek uzay 2, (a) 3, (b) 3, açıklama 2. {{neden: İki çocuk için tüm olası sıralı sonuçları yaz ¦ En az bir kız koşulunu sağlayan alt uzayı belirle ¦ İndirgenmiş örnek uzayda ikisi de kız oranını al}}
> Koşullu olasılıkta hangi bilginin verildiği tam olarak önemlidir.

## orta

? coktan
P(A) = 0,5, P(B | A) = 0,4, P(B | Aᶜ) = 0,2 ise P(B) kaçtır?
* 0,3
- 0,6
- 0,2
- 0,4
- 0,1
> 0,5·0,4 + 0,5·0,2.

? coktan
P(A) = 0,5, P(B | A) = 0,4 ve P(B | Aᶜ) = 0,2 ise P(A | B) kaçtır?
- 0,4
* 2/3
- 0,5
- 1/3
- 0,2
> 0,2 / 0,3.

? coktan
E-postaların %40'ı spam; "kazan" kelimesi spamlerin %30'unda, normal e-postaların %2'sinde geçiyor. Kelimeyi içeren e-postanın spam olma olasılığı nedir?
- 0,30
- 0,40
* 10/11
- 0,75
- 0,98
> 0,12 / 0,132.

? coktan
Bir sistemde bir bileşen (0,9) ile ardından iki paralel bileşen (her biri 0,9) seri bağlıdır. Sistem güvenilirliği nedir?
- 0,729
- 0,99
- 0,81
* 0,891
- 0,999
> 0,9·(1 − 0,1²).

? coktan
A ve B bağımsız, P(A) = 0,4, P(B) = 0,5 ise P(A ∪ B) kaçtır?
- 0,9
- 0,2
- 0,8
- 0,6
* 0,7
> 0,4 + 0,5 − 0,2.

? dy
A ve B bağımsızsa Aᶜ ve Bᶜ de bağımsızdır.
= doğru
> P(Aᶜ ∩ Bᶜ) = 1 − P(A) − P(B) + P(A)P(B) = (1 − P(A))(1 − P(B)). {{neden: De Morgan, toplama kuralı ve bağımsızlığı uygulayıp çarpanlara ayır}}

? klasik
Bir iletişim kanalında 0 gönderilme olasılığı 0,6, 1 gönderilme olasılığı 0,4'tür. 0 gönderildiğinde 1 alınma olasılığı 0,1; 1 gönderildiğinde 0 alınma olasılığı 0,05'tir. (a) 1 alınma olasılığını, (b) 1 alındığında gerçekten 1 gönderilmiş olma olasılığını, (c) 0 alındığında 0 gönderilmiş olma olasılığını bulunuz.
= (a) P(A1) = 0,6·0,1 + 0,4·0,95 = 0,06 + 0,38 = 0,44. (b) P(G1 | A1) = 0,38/0,44 = 19/22 ≈ 0,864. (c) P(A0) = 0,56; P(G0 | A0) = 0,6·0,9/0,56 = 0,54/0,56 = 27/28 ≈ 0,964. Puanlama: (a) 3, (b) 4, (c) 3. {{neden: Gönderilen bitlere göre toplam olasılık teoremini uygula ¦ Bayes teoremiyle istenen dalı toplam olasılığa böl ¦ Tümleyen kuralıyla sıfır alınma olasılığını bul ¦ Bayes teoremini sıfır alınma koşulu için uygula}}
> İkili simetrik olmayan kanal modeli; bilgi kuramının temel örneği.

? klasik
U₁ kutusunda 3 kırmızı, 2 mavi; U₂ kutusunda 1 kırmızı, 4 mavi top var. Hilesiz para atılıp tura gelirse U₁'den, yazı gelirse U₂'den bir top çekiliyor. (a) Topun kırmızı olma olasılığını, (b) top kırmızıysa U₁'den çekilmiş olma olasılığını bulunuz.
= (a) P(K) = (1/2)(3/5) + (1/2)(1/5) = 3/10 + 1/10 = 2/5. (b) P(U₁ | K) = (3/10)/(2/5) = 3/4. Puanlama: (a) 5, (b) 5. {{neden: İki kutu üzerinden toplam olasılık teoremini uygula ¦ Bayes teoremiyle ilk kutu katkısını toplam kırmızı olasılığına böl}}
> Kırmızı gözlemi önsel 1/2'yi 3/4'e yükseltir.

? klasik
U₁'de 3 kırmızı ve 2 mavi, U₂'de 2 kırmızı ve 2 mavi top var. U₁'den rastgele bir top U₂'ye aktarılıyor, sonra U₂'den bir top çekiliyor. (a) Çekilen topun kırmızı olma olasılığını, (b) kırmızıysa aktarılan topun kırmızı olma olasılığını bulunuz.
= Aktarılan kırmızı (3/5) ⇒ U₂: 3K, 2M ⇒ P(K) = 3/5. Aktarılan mavi (2/5) ⇒ U₂: 2K, 3M ⇒ 2/5. (a) (3/5)(3/5) + (2/5)(2/5) = 9/25 + 4/25 = 13/25. (b) (9/25)/(13/25) = 9/13 ≈ 0,692. Puanlama: durumlar 3, (a) 4, (b) 3. {{neden: İlk kutudan kırmızı aktarılma olasılığını yaz ¦ Aktarım sonrası ikinci kutudaki top dağılımını güncelle ¦ Güncellenen ikinci kutudan kırmızı çekme olasılığını yaz ¦ İlk kutudan mavi aktarılma olasılığını yaz ¦ Mavi aktarım sonrası ikinci kutu dağılımını güncelle ¦ Bu durumda ikinci kutudan kırmızı çekme olasılığını yaz ¦ İki aktarım durumu üzerinden toplam olasılık teoremini uygula ¦ Bayes teoremiyle kırmızı aktarım dalını toplam olasılığa böl}}
> Ağaç diyagramında iki aşamalı deney.

? klasik
Çoktan seçmeli (5 şıklı) bir testte bir öğrenci soruların %60'ının cevabını biliyor, bilmediklerinde rastgele işaretliyor. Doğru cevaplanmış bir soruda öğrencinin cevabı bilme olasılığı nedir?
= P(D) = 0,6·1 + 0,4·(1/5) = 0,6 + 0,08 = 0,68. P(Bilir | D) = 0,6/0,68 = 15/17 ≈ 0,882. Puanlama: toplam olasılık 5, Bayes 5. {{neden: Bilme ve rastgele işaretleme durumlarıyla toplam olasılık teoremini uygula ¦ Bayes teoremiyle bilme dalını toplam doğru olasılığına böl}}
> Şık sayısı arttıkça tahminle doğru yapma etkisi azalır.

? klasik
Bir üründe kusur oranı %5'tir. Bir kontrolör kusurlu ürünlerin %90'ını yakalıyor, sağlam ürünlerin %2'sini yanlışlıkla reddediyor. (a) Bir ürünün reddedilme olasılığı, (b) reddedilen bir ürünün gerçekten kusurlu olma olasılığı, (c) kabul edilen bir ürünün kusurlu olma olasılığı nedir?
= (a) P(R) = 0,05·0,9 + 0,95·0,02 = 0,045 + 0,019 = 0,064. (b) P(K | R) = 0,045/0,064 = 45/64 ≈ 0,703. (c) P(Kabul) = 0,936; P(K | Kabul) = 0,05·0,1/0,936 = 0,005/0,936 ≈ 0,00534. Puanlama: (a) 3, (b) 3, (c) 4. {{neden: Kusurlu ve sağlam ürünler üzerinden toplam olasılık teoremini uygula ¦ Bayes teoremiyle reddedilen kusurlu payını toplam redde böl ¦ Tümleyenle kabul olasılığını bulup Bayes teoremini uygula}}
> Kontrol sonrası kusur oranı %5'ten yaklaşık %0,53'e iner.

## zor

? coktan
İki para atılıyor: A = "ilk tura", B = "ikinci tura", C = "ikisi aynı". Hangisi doğrudur?
* İkişer ikişer bağımsızdır ama üçü birlikte bağımsız değildir
- A, B, C karşılıklı bağımsızdır
- A ile C bağımlıdır
- Hiçbir çift bağımsız değildir
- A ile B bağımlıdır
> P(A ∩ B ∩ C) = 1/4 ≠ 1/8. {{neden: Üçlü kesişim üç olasılığın çarpımına eşit olmadığından karşılıklı bağımsızlık bozulur}}

? coktan
İki zar: A = "ilk zar 6", B = "toplam 7". Hangisi doğrudur?
- A ve B ayrıktır
* A ve B bağımsızdır
- P(A | B) = 1/36
- P(B | A) = 0
- P(A ∩ B) = 1/6
> P(A ∩ B) = 1/36 = (1/6)(1/6). {{neden: Kesişim olasılığı kenar olasılıkların çarpımına eşit olduğundan bağımsızdır}}

? coktan
Üç kart var: iki yüzü kırmızı, iki yüzü siyah, bir yüzü kırmızı bir yüzü siyah. Rastgele kart çekiliyor, üst yüz kırmızı. Alt yüzün kırmızı olma olasılığı nedir?
- 1/2
- 1/3
* 2/3
- 3/4
- 1/4
> 3 kırmızı yüzden 2'si kırmızı-kırmızı kartta.

? coktan
Tanı testinde yaygınlık %1, duyarlılık 0,95, yanlış pozitif oranı 0,10. İki bağımsız test de pozitifse hasta olma olasılığı yaklaşık kaçtır?
- 0,09
- 0,19
- 0,90
* 0,48
- 0,95
> 0,01·0,95² / (0,01·0,95² + 0,99·0,01).

? coktan
P(A | B) = P(A) ise aşağıdakilerden hangisi kesinlikle doğrudur?
- A ⊂ B
- A ve B ayrıktır
- P(A) = P(B)
- P(A ∪ B) = 1
* P(B | A) = P(B) (P(A) > 0 iken)
> Bağımsızlık simetriktir.

? dy
A, B, C ikişer ikişer bağımsızsa P(A ∩ B ∩ C) = P(A)P(B)P(C) olmak zorundadır.
= yanlış
> İki para örneği bunu çürütür.

? klasik
Tanı testi örneğinde (yaygınlık %1, duyarlılık 0,95, yanlış pozitif oranı 0,10) ilk test pozitif çıkan kişiye koşullu olarak bağımsız ikinci bir test uygulanıyor ve o da pozitif. Hasta olma olasılığını (a) iki testi birlikte, (b) ilk testin sonsalını yeni önsel kabul ederek hesaplayıp aynı sonucun çıktığını gösteriniz.
= (a) P(++ | H) = 0,9025, P(++ | S) = 0,01. Pay 0,01·0,9025 = 0,009025; payda 0,009025 + 0,99·0,01 = 0,009025 + 0,0099 = 0,018925 ⇒ ≈ 0,4769. (b) Yeni önsel p₁ = 19/217 ≈ 0,08756. P(H | +) = p₁·0,95/(p₁·0,95 + (1 − p₁)·0,10) = 0,08318/(0,08318 + 0,09124) ≈ 0,4769 ✓. Puanlama: (a) 5, (b) 5.
> Bayes güncellemesi sıralı uygulanabilir: dünün sonsalı bugünün önselidir.

? klasik
İki para atışında A = "ilk tura", B = "ikinci tura", C = "iki sonuç aynı" olayları için (a) her çiftin bağımsız olduğunu, (b) üç olayın karşılıklı bağımsız olmadığını gösteriniz.
= S = {TT, TY, YT, YY}. P(A) = P(B) = P(C) = 1/2. A ∩ B = {TT}: 1/4 = (1/2)(1/2) ✓. A ∩ C = {TT}: 1/4 ✓. B ∩ C = {TT}: 1/4 ✓ ⇒ ikişer bağımsız. A ∩ B ∩ C = {TT}: 1/4 ≠ (1/2)³ = 1/8 ⇒ karşılıklı bağımsız değil (A ve B gerçekleşince C kesinleşir). Puanlama: (a) 6, (b) 4. {{neden: İki para atışının tüm olası sonuçlarını yaz ¦ Her olayın tekil olasılığını örnek uzaydan belirle ¦ İlk çift için kesişimin çarpıma eşitliğini kontrol et ¦ İkinci çift için bağımsızlık koşulunu kontrol et ¦ Üçüncü çift için bağımsızlık koşulunu kontrol et ¦ Tüm ikili koşullar sağlandığından sonucu yaz ¦ Üçlü kesişim olasılığını üç olasılığın çarpımıyla karşılaştır ¦ }}
> Karşılıklı bağımsızlık için tüm alt ailelerin çarpım koşulunu sağlaması gerekir.

? klasik
A ve B bağımsızsa A ile Bᶜ'nin de bağımsız olduğunu ispatlayınız. Bunu kullanarak bağımsız A, B (P(A) = 0,3, P(B) = 0,6) için "tam olarak birinin gerçekleşme" olasılığını bulunuz.
= P(A ∩ Bᶜ) = P(A) − P(A ∩ B) = P(A) − P(A)P(B) = P(A)(1 − P(B)) = P(A)P(Bᶜ) ✓. Tam biri: P(A ∩ Bᶜ) + P(Aᶜ ∩ B) = 0,3·0,4 + 0,7·0,6 = 0,12 + 0,42 = 0,54. Puanlama: ispat 5, hesap 5. {{neden: Fark kuralı ve bağımsızlığı uygulayıp ortak çarpan parantezine al ¦ İki ayrık durumun olasılıklarını bağımsızlıkla çarpıp topla}}
> Aynı yolla Aᶜ ve Bᶜ'nin bağımsızlığı da gösterilir.

? klasik
Bir köprü devresinde değil, daha basit bir ağda: A bileşeni, (B ∥ C) paralel grubuyla seri; bu yapı D bileşenine paralel bağlıdır. Tüm bileşenler bağımsız ve her biri 0,9 güvenilirliktedir. Sistem güvenilirliğini bulunuz.
= Üst kol: A ve (B ∥ C) seri: 0,9·(1 − 0,1²) = 0,9·0,99 = 0,891. Bu kol D'ye paralel: R = 1 − (1 − 0,891)(1 − 0,9) = 1 − 0,109·0,1 = 1 − 0,0109 = 0,9891. Puanlama: paralel grup 3, seri kol 3, son paralel 4. {{neden: Paralel grubun güvenilirliğini tümleyenle bulup seri bileşenle çarp ¦ İki paralel kolun aynı anda arızalanma olasılığını birden çıkar}}
> Seri: güvenilirlikler çarpılır; paralel: arıza olasılıkları çarpılır.

? klasik
Bayes teoremini toplam olasılık teoremini kullanarak türetiniz. Sonra şu soruyu çözünüz: bir yazılımda hata kaynağı %70 olasılıkla A modülü, %30 olasılıkla B modülüdür. A'daki hata testlerde %80, B'deki %50 olasılıkla yakalanır. Testlerden hata yakalanmadan geçildi. Hatanın B'de olma olasılığı nedir?
= P(Bᵢ | A) = P(A ∩ Bᵢ)/P(A) = P(A | Bᵢ)P(Bᵢ)/ΣP(A | Bⱼ)P(Bⱼ). Sayısal: P(yakalanmadı | A) = 0,2, P(yakalanmadı | B) = 0,5. P(Y') = 0,7·0,2 + 0,3·0,5 = 0,14 + 0,15 = 0,29. P(B | Y') = 0,15/0,29 = 15/29 ≈ 0,517. Puanlama: türetme 4, hesap 6. {{neden: Koşullu olasılık tanımında paya çarpma, paydaya toplam olasılık kuralını yaz ¦ İki modül üzerinden toplam olasılık teoremiyle yakalanmama olasılığını bul ¦ Bayes teoremiyle B modülü payını toplam olasılığa böl}}
> Test sonucu "B olasılığını" %30'dan %52'ye çıkarır — aramaya B'den başlamak mantıklı olur.

? klasik
Hava tahmini: günlerin %30'u yağmurlu. Yağmurlu günlerin %80'inde, yağmursuz günlerin %10'unda "yağmur" tahmini yapılıyor. (a) "Yağmur" tahmininin yapılma olasılığı, (b) tahmin "yağmur" iken gerçekten yağma olasılığı, (c) tahmin "yağmur yok" iken yağma olasılığı nedir?
= (a) 0,3·0,8 + 0,7·0,1 = 0,24 + 0,07 = 0,31. (b) 0,24/0,31 = 24/31 ≈ 0,774. (c) P(tahmin yok) = 0,69; P(yağmur ∩ yok) = 0,3·0,2 = 0,06 ⇒ 0,06/0,69 ≈ 0,087. Puanlama: (a) 3, (b) 3, (c) 4. {{neden: Yağmurlu ve yağmursuz günler üzerinden toplam olasılık teoremini uygula ¦ Bayes teoremiyle doğru yağmur tahmini payını toplam tahmine böl ¦ Tümleyenle tahmin yok olasılığını ve çarpma kuralıyla kesişimi bul ¦ Kesişim olasılığını koşul olasılığına böl}}
> Tahminin değeri, önsel %30'u %77'ye çıkarması ya da %9'a indirmesidir.

## kolay

? klasik
Koşullu olasılığın tanımını yazınız ve çarpma kuralını elde ediniz. 52 kartlık desteden iade etmeden çekilen iki kartın ikisinin de as olma olasılığını çarpma kuralıyla bulunuz.
= P(A | B) = P(A ∩ B)/P(B), P(B) > 0 ⇒ P(A ∩ B) = P(B)P(A | B). İki as: P(A₁) = 4/52, P(A₂ | A₁) = 3/51 ⇒ (4/52)(3/51) = 12/2652 = 1/221 ≈ 0,0045. Kontrol: C(4,2)/C(52,2) = 6/1326 = 1/221 ✓. Puanlama: tanım 2, çarpma kuralı 3, hesap 4, kontrol 1. {{neden: Koşullu olasılık tanımını yaz ¦ Tanımda iki tarafı P(B) ile çarparak çarpma kuralını elde et ¦ İlk ve iadesiz ikinci as çekme olasılıklarını belirle ¦ Çarpma kuralıyla iki olasılığı çarp ¦ Kombinasyon yöntemiyle aynı sonucu doğrula}}
> Sıralı çarpma ve kombinasyon aynı sonucu verir.

## orta

? klasik
Üç kart var: biri iki yüzü kırmızı (KK), biri iki yüzü siyah (SS), biri bir yüzü kırmızı bir yüzü siyah (KS). Rastgele bir kart seçilip rastgele bir yüzü üste gelecek biçimde masaya konuyor; üst yüz kırmızı. Alt yüzün de kırmızı olma olasılığını Bayes teoremiyle bulunuz.
= P(üst K | KK) = 1, P(üst K | SS) = 0, P(üst K | KS) = 1/2; her kart 1/3. P(üst K) = (1/3)(1 + 0 + 1/2) = 1/2. P(KK | üst K) = (1/3)/(1/2) = 2/3. Alt yüz kırmızı ⇔ kart KK ⇒ 2/3. Puanlama: olabilirlikler 3, toplam olasılık 3, Bayes 4. {{neden: Üç kart üzerinden toplam olasılık teoremini uygula ¦ Bayes teoremiyle çift kırmızı kart olasılığını bul ¦ Üst yüz kırmızı olduğundan alt yüzün kırmızı olması kartı belirler ¦ }}
> Sezgisel "1/2" cevabı yanlıştır: kırmızı yüzler eş olasılıklıdır ve 3 kırmızı yüzün 2'si KK kartındadır.

? klasik
P(A) = 0,5, P(B | A) = 0,4 ve P(B | Aᶜ) = 0,2 veriliyor. P(B), P(A | B), P(A ∩ Bᶜ) ve P(A | Bᶜ) olasılıklarını bulunuz; A ile B bağımsız mıdır?
= P(B) = 0,5·0,4 + 0,5·0,2 = 0,3. P(A | B) = 0,2/0,3 = 2/3. P(A ∩ Bᶜ) = 0,5·0,6 = 0,3. P(Bᶜ) = 0,7 ⇒ P(A | Bᶜ) = 0,3/0,7 = 3/7 ≈ 0,429. P(A | B) = 2/3 ≠ 0,5 = P(A) ⇒ bağımlı. Puanlama: her olasılık 2, bağımsızlık 2. {{neden: A ve tümleyeni üzerinden toplam olasılık teoremini uygula ¦ Bayes teoremiyle kesişim olasılığını P(B) değerine böl ¦ Çarpma kuralı ve tümleyenle kesişim olasılığını bul ¦ Tümleyen kuralıyla P(B) değerini birden çıkar ¦ Koşullu olasılık tanımıyla kesişimi P(Bᶜ) değerine böl ¦ Koşullu olasılığı P(A) ile karşılaştır ¦ İki olasılık eşit olmadığından bağımlılık kararı ver}}
> Kontrol: P(A) = P(A | B)P(B) + P(A | Bᶜ)P(Bᶜ) = 0,2 + 0,3 = 0,5 ✓. {{neden: Toplam olasılık teoremiyle bulunan koşullu olasılıkları doğrula}}
