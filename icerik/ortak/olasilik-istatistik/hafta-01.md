# 1. Hafta: Veri ve Tanımlayıcı İstatistik

## kolay

? coktan
11, 12, 14, 15, 15, 15, 18, 18, 20, 22 verisinin aritmetik ortalaması kaçtır?
* 16
- 15
- 15,5
- 17
- 18
> Toplam 160, n = 10.

? coktan
3, 5, 7, 8, 12, 13, 14, 18, 21 verisinin medyanı kaçtır?
- 8
* 12
- 11,22
- 13
- 10
> n = 9 tek, 5. değer.

? coktan
2, 4, 4, 4, 5, 5, 7, 9 verisinin modu kaçtır?
- 2
- 4,5
* 4
- 5
- 9
> 4 üç kez tekrar eder.

? coktan
Aşağıdakilerden hangisi aykırı değerlere en az duyarlı merkezi eğilim ölçüsüdür?
- Aritmetik ortalama
- Açıklık
- Varyans
* Medyan
- Standart sapma
> Medyan yalnızca sıraya bakar.

? coktan
"Bir fabrikadaki arıza türü (elektrik, mekanik, yazılım)" hangi tür değişkendir?
- Nicel kesikli
- Nicel sürekli
- Oransal
- Aralıklı sürekli
* Nitel (kategorik)
> Sayısal değil, sınıflardır.

? dy
Örneklem varyansında paydada n − 1 kullanılır.
= doğru
> s² = Σ(xᵢ − x̄)²/(n − 1). {{neden: Örneklem varyansı tanımını yaz}}

? klasik
11, 12, 14, 15, 15, 15, 18, 18, 20, 22 verisi için ortalama, medyan, mod, açıklık, varyans ve standart sapmayı bulunuz.
= x̄ = 160/10 = 16. Medyan = (15 + 15)/2 = 15. Mod = 15. Açıklık = 22 − 11 = 11. Sapma kareleri: 25, 16, 4, 1, 1, 1, 4, 4, 16, 36 ⇒ toplam 108. s² = 108/9 = 12, s = √12 ≈ 3,46. Kısa yol kontrolü: Σx² = 2668, 2668 − 10·16² = 108 ✓. Puanlama: merkezi ölçüler 4, açıklık 1, varyans 4, s 1. {{neden: Tüm değerlerin toplamını gözlem sayısına böl ¦ Çift sayıda veride ortadaki iki değerin ortalamasını al ¦ En büyük değerden en küçük değeri çıkar ¦ Her değerin ortalamadan farkının karesini al ¦ Sapma kareleri toplamını serbestlik derecesine böl, karekökünü al ¦ Kareler toplamı özdeşliğiyle sapma kareleri toplamını doğrula}}
> Kısa yol formülü Σx² − n x̄² hesap hatasını azaltır.

? klasik
2, 4, 4, 4, 5, 5, 7, 9 verisi için örneklem varyansı s² ve anakütle varyansı σ²'yi (verinin tüm anakütle olduğu varsayımıyla) hesaplayınız; farkı açıklayınız.
= x̄ = 40/8 = 5. Sapma kareleri: 9, 1, 1, 1, 0, 0, 4, 16 ⇒ 32. s² = 32/7 ≈ 4,571, s ≈ 2,138. σ² = 32/8 = 4, σ = 2. Fark: örneklemde x̄ verinin kendisinden hesaplandığından sapmalar olduğundan küçük çıkar; n − 1 ile bölmek bunu düzeltir (yansız tahmin). Puanlama: ortalama 2, kareler toplamı 3, s² 2, σ² 2, yorum 1. {{neden: Tüm değerlerin toplamını gözlem sayısına böl ¦ Her değerin ortalamadan farkının karesini al ¦ Örneklem varyansı için sapma kareleri toplamını serbestlik derecesine böl ¦ Anakütle varyansı için toplamı tüm gözlem sayısına böl}}
> n büyüdükçe iki değer birbirine yaklaşır.

? klasik
11, 12, 14, 15, 15, 15, 18, 18, 20, 22 verisinin beş sayı özetini ve IQR'yi bulunuz; 1,5·IQR kuralıyla aykırı değer olup olmadığını belirleyiniz.
= Q₂ = 15. Alt yarı 11, 12, 14, 15, 15 ⇒ Q₁ = 14. Üst yarı 15, 18, 18, 20, 22 ⇒ Q₃ = 18. Beş sayı: 11, 14, 15, 18, 22. IQR = 4. Sınırlar: 14 − 6 = 8, 18 + 6 = 24. Tüm değerler [8, 24] içinde ⇒ aykırı değer yok. Puanlama: çeyrekler 5, IQR 2, sınırlar ve karar 3. {{neden: Ortadaki iki değerin ortalamasından medyanı bul ¦ Sıralı veriyi ortadan bölerek alt yarıyı ayır ¦ Alt yarının ortanca değerini birinci çeyrek al ¦ Sıralı verinin üst yarısını ayır ¦ Üst yarının ortanca değerini üçüncü çeyrek al ¦ Çeyrekler açıklığı için üçüncü çeyrekten birinci çeyreği çıkar ¦ Çeyreklerden çeyrekler açıklığının bir buçuk katını çıkarıp ekle ¦  ¦ Sınırlar dışında kalan gözlem olmadığı için karar ver}}
> Kutu grafiğinde bıyıklar 11 ve 22'ye uzanır.

? klasik
3, 5, 7, 8, 12, 13, 14, 18, 21 verisi için Q₁, Q₂, Q₃ ve IQR'yi bulunuz (n tek; ortadaki değer yarılara katılmaz).
= Sıralı, n = 9 ⇒ Q₂ = 5. değer = 12. Alt yarı 3, 5, 7, 8 ⇒ Q₁ = (5 + 7)/2 = 6. Üst yarı 13, 14, 18, 21 ⇒ Q₃ = (14 + 18)/2 = 16. IQR = 10. Sınırlar −9 ve 31 ⇒ aykırı yok. Puanlama: Q₂ 2, Q₁ 3, Q₃ 3, IQR 2. {{neden:  ¦ Tek sayıda veride tam ortadaki değeri medyan al ¦ Medyanı dışarıda bırakarak alt yarıyı ayır ¦ Alt yarının ortasındaki iki değerin ortalamasını al ¦ Medyanı dışarıda bırakarak üst yarıyı ayır ¦ Üst yarının ortasındaki iki değerin ortalamasını al ¦ Üçüncü çeyrekten birinci çeyreği çıkar ¦ Çeyrekler açıklığının bir buçuk katıyla alt ve üst sınırları kur ¦ Tüm gözlemler sınırlar içinde kaldığından karar ver}}
> Ortalama 101/9 ≈ 11,22 < medyan 12: hafif sola çarpıklık işareti.

? klasik
Bir sınıfta notların ortalaması 70, standart sapması 10'dur. Öğretmen her nota önce 1,2 ile çarpıp sonra 4 puan ekliyor. Yeni ortalama, standart sapma ve varyans nedir?
= y = 1,2x + 4 ⇒ ȳ = 1,2·70 + 4 = 88. s_y = |1,2|·10 = 12, s_y² = 144. Sabit eklemek yayılımı değiştirmez; çarpmak standart sapmayı aynı oranda büyütür. Puanlama: ortalama 4, s 4, varyans 2. {{neden: Verilen doğrusal dönüşümü denklem olarak yaz ¦ Doğrusal dönüşümde ortalamaya aynı çarpma ve eklemeyi uygula ¦ Sabit ekleme yayılımı etkilemez, standart sapmayı katsayının mutlak değeriyle çarp}}
> Varyans a² ile çarpılır: 1,44·100 = 144.

? klasik
x: 0, 1, 2, 3, 4 değerlerinin frekansları sırasıyla 4, 6, 5, 3, 2'dir (her biri bir günde gelen arıza bildirimi sayısı). Ortalama, medyan ve örneklem varyansını bulunuz.
= n = 20. x̄ = (0 + 6 + 10 + 9 + 8)/20 = 33/20 = 1,65. Medyan: 10. ve 11. değerler; birikimli frekanslar 4, 10, 15 ⇒ 10. değer 1, 11. değer 2 ⇒ medyan 1,5. Σx²f = 0 + 6 + 20 + 27 + 32 = 85 ⇒ Σ(x − x̄)²f = 85 − 20·1,65² = 85 − 54,45 = 30,55 ⇒ s² = 30,55/19 ≈ 1,608, s ≈ 1,268. Puanlama: ortalama 3, medyan 3, varyans 4. {{neden: Tüm frekansları toplayarak toplam gözlem sayısını bul ¦ Her değeri frekansıyla çarpıp topla, gözlem sayısına böl ¦ Sıralı konumu bulmak için frekansları birikimli topla ¦ Birikimli frekanslardan ilgili sıradaki değerleri oku ¦ İki değerin ortalamasından medyanı bul, kareleri frekanslarla çarpıp topla ¦ Kısa yol varyans özdeşliğiyle sapma kareleri toplamını bul ¦ Toplamı serbestlik derecesine bölüp karekökünü al}}
> Kesikli frekans tablosunda medyan için birikimli frekans kullanılır.

## orta

? coktan
Sağa çarpık (uzun sağ kuyruklu) bir dağılımda genellikle hangi sıralama görülür?
* Mod < medyan < ortalama
- Ortalama < medyan < mod
- Medyan < mod < ortalama
- Hepsi eşit
- Ortalama < mod < medyan
> Ortalama uzun kuyruğa doğru çekilir.

? coktan
Q₁ = 62 ve Q₃ = 75 olan bir veride 1,5·IQR kuralına göre üst aykırı değer sınırı nedir?
- 88
* 94,5
- 90
- 97,5
- 81,5
> 75 + 1,5·13.

? coktan
Ortalaması 14, varyansı 10 olan bir veriye y = 3x + 5 dönüşümü uygulanırsa yeni varyans kaçtır?
- 30
- 35
* 90
- 95
- 10
> Varyans a² ile çarpılır.

? coktan
Hangi ölçü verinin birimiyle aynı birime sahiptir?
- Varyans
- Değişim katsayısı
- Göreli frekans
* Standart sapma
- Varyansın karesi
> s = √s². {{neden: Varyansın karekökü alındığından birim tekrar verinin birimine döner}}

? coktan
Gruplanmış veride 0–10: 5, 10–20: 12, 20–30: 18, 30–40: 10, 40–50: 5 frekanslarıyla ortalama yaklaşık kaçtır?
- 22
- 25
- 26,4
- 30
* 24,6
> Σmᵢfᵢ/n = 1230/50. {{neden: Sınıf orta noktalarını frekanslarla çarpıp topla, gözlem sayısına böl}}

? dy
Bir veriye sabit bir sayı eklemek standart sapmayı değiştirmez.
= doğru
> Tüm sapmalar aynı kalır.

? klasik
4, 6, 7, 8, 9, 10, 11, 30 verisinde ortalama ve medyanı bulunuz, 1,5·IQR kuralıyla aykırı değeri belirleyiniz ve hangi merkezi ölçünün daha temsilî olduğunu tartışınız.
= x̄ = 85/8 = 10,625. Medyan = (8 + 9)/2 = 8,5. Alt yarı 4, 6, 7, 8 ⇒ Q₁ = 6,5; üst yarı 9, 10, 11, 30 ⇒ Q₃ = 10,5; IQR = 4. Sınırlar 0,5 ve 16,5 ⇒ 30 aykırıdır. Ortalama 30 yüzünden yukarı çekilmiştir (8 değerin 6'sı 10,625'in altında); medyan daha temsilîdir. Puanlama: ortalama/medyan 3, çeyrekler 3, aykırı 2, yorum 2. {{neden: Değerler toplamını gözlem sayısına böl ¦ Ortadaki iki değerin ortalamasını al ¦ Veriyi ortadan bölerek alt yarıyı ayır ¦ Alt yarının medyanını bul, üst yarıyı ayır ¦ Üst yarının ortasındaki iki değerin ortalamasını al ¦ Üçüncü çeyrekten birinci çeyreği çıkar ¦ Çeyrekler açıklığının bir buçuk katıyla sınırları belirle ¦ Üst sınırı aştığı için aykırı değer kararı ver}}
> 30 çıkarılırsa ortalama 55/7 ≈ 7,86 olur; medyan 8'e iner — medyan çok az değişir.

? klasik
0, 1, 1, 2, 2, 2, 3, 3, 4, 5, 10 verisi için ortalama, medyan, mod, varyans, Q₁, Q₃ ve aykırı değerleri bulunuz; dağılımın şeklini yorumlayınız.
= n = 11, Σ = 33 ⇒ x̄ = 3. Medyan = 6. değer = 2. Mod = 2. Sapma kareleri: 9, 4, 4, 1, 1, 1, 0, 0, 1, 4, 49 ⇒ 74 ⇒ s² = 74/10 = 7,4. Alt yarı 0, 1, 1, 2, 2 ⇒ Q₁ = 1; üst yarı 3, 3, 4, 5, 10 ⇒ Q₃ = 4; IQR = 3; üst sınır 8,5 ⇒ 10 aykırı. Mod = medyan = 2 < ortalama = 3: sağa çarpık. Puanlama: merkezi ölçüler 3, varyans 3, çeyrekler ve aykırı 2, yorum 2. {{neden: Gözlem sayısını ve değerler toplamını belirle ¦ Toplamı gözlem sayısına böl ¦ Her gözlemin ortalamadan farkının karesini al ¦ Sapma karelerini topla ¦ Sapma kareleri toplamını serbestlik derecesine böl ¦ Medyanı dışarıda bırakarak alt yarıyı ayır ¦ Alt yarının ortancasını al, üst yarıyı ayır ¦ Üst yarının ortanca değerini al ¦ Çeyrekler farkını ve üst aykırı sınırını bul ¦ Üst sınırı aştığından aykırı değer olarak belirle}}
> Aykırı değer varyansın 49/74'ünü tek başına oluşturuyor.

? klasik
Bir şirketin A şubesinde 20 çalışanın ortalama maaşı 70 bin TL, B şubesinde 30 çalışanın ortalama maaşı 80 bin TL'dir. Tüm çalışanların ortalama maaşı nedir? Neden (70 + 80)/2 = 75 yanlıştır?
= Ağırlıklı ortalama: (20·70 + 30·80)/50 = (1400 + 2400)/50 = 3800/50 = 76 bin TL. 75, iki grubu eşit büyüklükte sayar; B daha kalabalık olduğu için ortalama B'ye daha yakın olmalıdır. Puanlama: formül 4, hesap 3, açıklama 3. {{neden: Grup ortalamalarını çalışan sayılarıyla ağırlıklandırıp toplam kişiye böl}}
> Gruplanmış ortalama: x̄ = Σnᵢx̄ᵢ / Σnᵢ.

? klasik
Gruplanmış veri: 0–10: 5, 10–20: 12, 20–30: 18, 30–40: 10, 40–50: 5. Yaklaşık ortalama, medyan ve standart sapmayı bulunuz.
= Orta noktalar 5, 15, 25, 35, 45; n = 50. x̄ = (25 + 180 + 450 + 350 + 225)/50 = 24,6. Medyan: n/2 = 25; birikimli 5, 17, 35 ⇒ medyan sınıfı 20–30: 20 + (25 − 17)/18·10 ≈ 24,44. Σ(m − x̄)²f = 5·19,6² + 12·9,6² + 18·0,4² + 10·10,4² + 5·20,4² = 1920,8 + 1105,92 + 2,88 + 1081,6 + 2080,8 = 6192 ⇒ s² = 6192/49 ≈ 126,37, s ≈ 11,24. Puanlama: ortalama 3, medyan 3, s 4. {{neden: Sınıf orta noktalarını ve toplam frekansı bul ¦ Orta noktaları frekanslarla çarpıp topla, gözlem sayısına böl ¦ Medyan konumunu ve birikimli frekansları belirle ¦ Gruplanmış veri medyan enterpolasyon formülünü uygula ¦ Orta noktaların ortalamadan sapma karelerini frekanslarla ağırlıklandırıp topla ¦ Toplamı serbestlik derecesine bölüp karekökünü al}}
> Ortalama ≈ medyan: yaklaşık simetrik dağılım.

? klasik
A makinesinin ürettiği millerin çapları ortalama 20 mm, s = 0,4 mm; B makinesinin ürettiği vidaların boyları ortalama 50 mm, s = 0,8 mm'dir. Hangi makine göreli olarak daha tutarlıdır? Değişim katsayısıyla gösteriniz.
= DK_A = 0,4/20 = %2. DK_B = 0,8/50 = %1,6. B'nin standart sapması mutlak olarak büyük olsa da göreli yayılımı daha küçüktür ⇒ B göreli olarak daha tutarlıdır. Puanlama: iki DK 6, karşılaştırma 4. {{neden: Standart sapmayı ortalamaya bölerek değişim katsayısını bul ¦ İkinci makine için standart sapmayı ortalamaya böl ¦ Değişim katsayısı daha küçük olan makineyi seç}}
> Ortalamaları farklı veriler standart sapmayla doğrudan karşılaştırılmaz.

? klasik
55, 60, 62, 65, 68, 70, 72, 75, 80, 93 sınav notları için x̄, medyan, s, beş sayı özetini bulunuz ve 93'ün aykırı olup olmadığına karar veriniz.
= Σ = 700 ⇒ x̄ = 70. Medyan = (68 + 70)/2 = 69. Sapma kareleri: 225, 100, 64, 25, 4, 0, 4, 25, 100, 529 ⇒ 1076 ⇒ s² = 1076/9 ≈ 119,56, s ≈ 10,93. Q₁ = 62 (55, 60, 62, 65, 68'in medyanı), Q₃ = 75. Beş sayı: 55, 62, 69, 75, 93. IQR = 13, üst sınır 94,5 ⇒ 93 aykırı değildir (sınıra yakın). Puanlama: ortalama/medyan 2, s 3, beş sayı 3, karar 2. {{neden: Tüm sınav notlarını topla ¦ Toplamı gözlem sayısına böl ¦ Ortadaki iki değerin ortalamasını al ¦ Her notun ortalamadan farkının karesini al ¦ Sapma karelerini topla ¦ Toplamı serbestlik derecesine bölüp karekökünü al ¦ Alt ve üst yarıların ortanca değerlerini al ¦ Beş sayıyı sırala, çeyrekler açıklığıyla üst sınırı bul ¦ En büyük değer üst sınırın altında kaldığından karar ver}}
> Kutu grafiğinde sağ bıyık uzun: hafif sağa çarpıklık.

## zor

? coktan
Bir veride her değer 2 ile çarpılıp 3 çıkarılırsa IQR nasıl değişir?
* 2 katına çıkar
- Değişmez
- 3 azalır
- 4 katına çıkar
- 2 katına çıkıp 3 azalır
> Konum ölçüleri dönüşür, fark ölçülerinde sabit sadeleşir.

? coktan
n = 5 gözlemin ortalaması 10'dur. Değerlerden biri 14 yerine yanlışlıkla 24 yazılmışsa doğru ortalama kaçtır?
- 6
* 8
- 9
- 10
- 12
> Doğru toplam 50 − 10 = 40.

? coktan
Σ(xᵢ − x̄) toplamı her veri seti için neye eşittir?
- n
- s²
* 0
- x̄
- Σxᵢ²
> Ortalamanın tanımı gereği.

? coktan
Bir veri setinin standart sapması 0 ise aşağıdakilerden hangisi kesinlikle doğrudur?
- Ortalama 0'dır
- Medyan 0'dır
- n = 1'dir
* Tüm değerler birbirine eşittir
- Varyans tanımsızdır
> Tüm sapma kareleri 0 olmalıdır.

? coktan
Ortalama 50, standart sapma 5 olan çan biçimli bir dağılımda gözlemlerin yaklaşık %95'i hangi aralıktadır?
- 45–55
- 35–65
- 48–52
- 30–70
* 40–60
> Ampirik kural: x̄ ± 2s.

? dy
Bir veri setine aykırı bir değer eklenmesi medyanı ortalamadan daha fazla etkiler.
= yanlış
> Medyan dirençlidir; ortalama çok daha fazla etkilenir.

? klasik
Σ(xᵢ − x̄)² = Σxᵢ² − n x̄² eşitliğini ispatlayınız ve 10, 12, 14, 16, 18 verisinde her iki yoldan s²'yi hesaplayınız.
= Σ(xᵢ − x̄)² = Σxᵢ² − 2x̄Σxᵢ + n x̄² = Σxᵢ² − 2x̄(n x̄) + n x̄² = Σxᵢ² − n x̄². Veri: x̄ = 14. Tanımla: 16 + 4 + 0 + 4 + 16 = 40. Kısa yol: Σx² = 100 + 144 + 196 + 256 + 324 = 1020, 1020 − 5·196 = 40 ✓. s² = 40/4 = 10. Puanlama: ispat 5, iki hesap 4, s² 1. {{neden: Kareyi aç, toplamı dağıt ve Σxᵢ yerine n x̄ yaz ¦ Verilerin ortalamasını bul ¦ Ortalamadan sapmaların karelerini topla ¦ Kareler toplamından n x̄² değerini çıkar ¦ Sapma kareleri toplamını serbestlik derecesine böl}}
> Σxᵢ = n x̄ kullanımı ispatın anahtarıdır.

? klasik
Bir veri setinin her elemanına yᵢ = axᵢ + b dönüşümü uygulanıyor. ȳ = a x̄ + b ve s_y² = a² s_x² olduğunu ispatlayınız. 8, 10, 12, 14, 16 verisine y = 3x + 5 uygulayarak doğrulayınız.
= ȳ = Σ(axᵢ + b)/n = aΣxᵢ/n + b = a x̄ + b. yᵢ − ȳ = a(xᵢ − x̄) ⇒ s_y² = Σa²(xᵢ − x̄)²/(n − 1) = a² s_x². Veri: x̄ = 12, s_x² = (16 + 4 + 0 + 4 + 16)/4 = 10. y: 29, 35, 41, 47, 53 ⇒ ȳ = 41 = 3·12 + 5 ✓; sapmalar ±12, ±6, 0 ⇒ (144·2 + 36·2)/4 = 90 = 9·10 ✓. Puanlama: ispat 5, doğrulama 5. {{neden: Toplamın doğrusallığını kullan, ardından ortalamadan sapmayı yaz ¦ Sapma ifadesini varyans tanımına koyup sabit katsayıyı dışarı al ¦ İlk verinin ortalama ve varyansını bul, dönüşümü uygula ¦ Dönüştürülmüş verinin ortalamasını doğrula ve sapmaları yaz ¦ Yeni sapma karelerinden varyansı bulup katsayı karesiyle doğrula}}
> Birim dönüşümlerinde (°C → °F, cm → mm) doğrudan kullanılır.

? klasik
Beş gözlemin ortalaması 10, varyansı 4'tür. Bu veriye 16 değeri eklenirse yeni ortalama ve yeni varyans ne olur?
= Eski: Σx = 50, Σ(x − 10)² = 4·4 = 16 ⇒ Σx² = 16 + 5·100 = 516. Yeni: n = 6, Σx = 66 ⇒ x̄ = 11. Σx² = 516 + 256 = 772 ⇒ Σ(x − 11)² = 772 − 6·121 = 772 − 726 = 46 ⇒ s² = 46/5 = 9,2. Puanlama: eski toplamlar 4, yeni ortalama 2, yeni varyans 4. {{neden: Ortalama ve varyans tanımlarından eski toplamları çek ¦ Kısa yol özdeşliğinden eski kareler toplamını bul ¦ Yeni gözlemi eski toplama ve gözlem sayısına ekle ¦ Yeni toplamı yeni gözlem sayısına böl ¦ Yeni gözlemin karesini eski kareler toplamına ekle ¦ Kısa yol özdeşliğiyle yeni sapma kareleri toplamını bul ¦ Yeni sapma kareleri toplamını yeni serbestlik derecesine böl}}
> Ortalamadan uzak bir değer eklemek varyansı belirgin büyütür.

? klasik
İki sınıfta istatistik notları: A sınıfı x̄ = 65, s = 5; B sınıfı x̄ = 70, s = 10. A'dan bir öğrenci 80, B'den bir öğrenci 85 aldı. z-puanlarıyla hangisinin kendi sınıfında göreli olarak daha başarılı olduğunu belirleyiniz.
= z = (x − x̄)/s. A: (80 − 65)/5 = 3. B: (85 − 70)/10 = 1,5. A'daki öğrenci kendi sınıfının 3 standart sapma üzerinde, B'deki 1,5 üzerinde ⇒ A'daki öğrenci göreli olarak daha başarılıdır (ham notu düşük olmasına rağmen). Puanlama: formül 2, iki z 4, yorum 4. {{neden: Standartlaştırma için z-puanı formülünü yaz ¦ İlk sınıf verilerini z-puanı formülünde yerine koy ¦ İkinci sınıf verilerini z-puanı formülünde yerine koy}}
> z-puanı birimsizdir; farklı ölçekleri karşılaştırır.

? klasik
Bir laboratuvarda 6 ölçüm (mm): 2,1; 2,4; 2,4; 2,8; 3,0; 3,3. Ortalama, medyan, örneklem standart sapması ve değişim katsayısını bulunuz.
= Σ = 16 ⇒ x̄ ≈ 2,667. Medyan = (2,4 + 2,8)/2 = 2,6. Σx² = 4,41 + 5,76 + 5,76 + 7,84 + 9,00 + 10,89 = 43,66 ⇒ Σ(x − x̄)² = 43,66 − 6·(16/6)² = 43,66 − 42,667 = 0,993 ⇒ s² ≈ 0,1987, s ≈ 0,446. DK ≈ 0,446/2,667 ≈ %16,7. Puanlama: ortalama/medyan 3, s 5, DK 2. {{neden: Tüm ölçümleri topla ¦ Toplamı ölçüm sayısına böl ¦ Ortadaki iki ölçümün ortalamasını al ¦ Ölçümlerin karelerini topla ¦ Kısa yol özdeşliğiyle sapma kareleri toplamını bul ¦ Toplamı serbestlik derecesine bölüp karekökünü al ¦ Standart sapmayı ortalamaya bölerek değişim katsayısını bul}}
> Kısa yol formülünde x̄'yi yuvarlamadan (16/6) kullanmak hatayı önler.

## kolay

? klasik
"Bir bölümden rastgele seçilen 50 öğrencinin haftalık çalışma süresi ölçüldü; ortalama 12 saat bulundu." cümlesinde anakütle, örneklem, değişken (türüyle), parametre ve istatistiği belirtiniz.
= Anakütle: bölümdeki tüm öğrenciler. Örneklem: seçilen 50 öğrenci. Değişken: haftalık çalışma süresi, nicel sürekli. Parametre: tüm öğrencilerin ortalama çalışma süresi μ (bilinmiyor). İstatistik: x̄ = 12 saat. Puanlama: her doğru kavram 2.
> İstatistik örneklemden hesaplanır ve parametreyi tahmin etmekte kullanılır.

? klasik
Kutu grafiğinin nasıl çizildiğini açıklayınız ve 11, 12, 14, 15, 15, 15, 18, 18, 20, 22, 40 verisi için kutu grafiğinin elemanlarını (kutu, medyan, bıyıklar, aykırı) belirtiniz.
= n = 11, Q₂ = 6. değer = 15. Alt yarı 11, 12, 14, 15, 15 ⇒ Q₁ = 14; üst yarı 18, 18, 20, 22, 40 ⇒ Q₃ = 20. IQR = 6; sınırlar 5 ve 29. Kutu 14–20, içinde medyan çizgisi 15. Alt bıyık 11'e, üst bıyık aykırı olmayan en büyük değer 22'ye uzanır; 40 ayrı bir nokta (aykırı) olarak gösterilir. Puanlama: çizim kuralı 3, çeyrekler 4, bıyıklar ve aykırı 3. {{neden: Tek sayıda veride tam ortadaki değeri medyan al ¦ Medyanı dışarıda bırakarak alt yarıyı ayır ¦ Alt yarının ortancasını al, üst yarıyı ayır ¦ Üst yarının ortanca değerini al ¦ Çeyrekler farkını ve aykırı değer sınırlarını belirle}}
> Medyan kutunun alt kenarına yakın: sağa çarpıklık.

## orta

? klasik
Bir sunucunun 8 isteğe yanıt süreleri (ms): 2, 4, 4, 4, 5, 5, 7, 9. Medyan, Q₁, Q₃ ve IQR'yi bulunuz; ortalama ile medyanı karşılaştırarak dağılımın şeklini yorumlayınız.
= Sıralı, n = 8. Medyan = (4 + 5)/2 = 4,5. Alt yarı 2, 4, 4, 4 ⇒ Q₁ = 4; üst yarı 5, 5, 7, 9 ⇒ Q₃ = 6. IQR = 2; sınırlar 1 ve 9 ⇒ aykırı yok (9 tam sınırda, "büyüktür" koşulunu sağlamaz). x̄ = 5 > medyan 4,5: hafif sağa çarpık (uzun yanıt süreleri kuyruğu). Puanlama: çeyrekler 5, IQR ve sınırlar 2, yorum 3. {{neden:  ¦ Ortadaki iki değerin ortalamasını al ¦ Veriyi ortadan bölerek alt yarıyı ayır ¦ Alt yarının medyanını al, üst yarıyı ayır ¦ Üst yarının ortasındaki iki değerin ortalamasını al ¦ Çeyrekler açıklığıyla alt ve üst sınırları kur ¦ }}
> Yanıt süresi verileri tipik olarak sağa çarpıktır.
