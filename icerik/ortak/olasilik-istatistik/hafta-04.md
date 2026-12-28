# 4. Hafta: Kesikli Rastgele Değişkenler

## kolay

? coktan
p(x) = cx, x = 1, 2, 3, 4 bir OKF ise c kaçtır?
* 1/10
- 1/4
- 1/24
- 1/5
- 1/16
> c(1 + 2 + 3 + 4) = 1. {{neden: Olasılık kütle fonksiyonu toplamını bire eşitle}}

? coktan
Üç para atışında X = tura sayısı ise P(X = 2) kaçtır?
- 1/8
* 3/8
- 1/4
- 1/2
- 2/3
> C(3, 2)/8.

? coktan
E[X] = 4 ise E[3X − 2] kaçtır?
- 12
- 14
* 10
- 4
- 6
> Doğrusallık.

? coktan
Var(X) = 5 ise Var(−2X + 7) kaçtır?
- −10
- 10
- 17
* 20
- 27
> a² = 4. {{neden: Doğrusal dönüşümde varyans katsayının karesiyle çarpılır, sabit etkisizdir}}

? coktan
Bir hilesiz zar için E[X] kaçtır?
- 3
- 4
- 21/5
- 6
* 3,5
> (1 + … + 6)/6.

? dy
Bir OKF'de tüm olasılıkların toplamı 1 olmalıdır.
= doğru
> Σp(x) = 1. {{neden: Normalizasyon koşulunu toplam biçiminde yaz}}

? klasik
Bir partideki kusurlu parça sayısı X'in OKF'si: p(0) = 0,50; p(1) = 0,30; p(2) = 0,15; p(3) = 0,05. E[X], E[X²], Var(X) ve σ'yı bulunuz.
= E[X] = 0·0,5 + 1·0,3 + 2·0,15 + 3·0,05 = 0,3 + 0,3 + 0,15 = 0,75. E[X²] = 0,3 + 4·0,15 + 9·0,05 = 0,3 + 0,6 + 0,45 = 1,35. Var(X) = 1,35 − 0,75² = 1,35 − 0,5625 = 0,7875. σ ≈ 0,887. Puanlama: E 3, E[X²] 3, Var 3, σ 1.
> Var = E[X²] − (E[X])² kısa yolu tanımdan daha az işlem ister.

? klasik
Bir üründeki kusur sayısı X'in olasılık fonksiyonu p(0) = 0,50; p(1) = 0,30; p(2) = 0,15; p(3) = 0,05'tir. DF F(x)'i tüm x değerleri için yazınız; P(X ≤ 1), P(X > 1) ve P(1 ≤ X ≤ 2) olasılıklarını DF'den okuyunuz.
= F(x) = 0 (x < 0); 0,50 (0 ≤ x < 1); 0,80 (1 ≤ x < 2); 0,95 (2 ≤ x < 3); 1 (x ≥ 3). P(X ≤ 1) = F(1) = 0,80. P(X > 1) = 1 − F(1) = 0,20. P(1 ≤ X ≤ 2) = F(2) − F(0) = 0,95 − 0,50 = 0,45. Puanlama: DF 5, üç olasılık 5. {{neden: En küçük değerin altında birikimli olasılık sıfırdır ¦ Sıfırdaki olasılığı birikimli fonksiyona ekle ¦ Birdeki olasılığı önceki birikimli değere ekle ¦ İkideki olasılığı önceki birikimli değere ekle ¦ Üç ve sonrasında toplam olasılık bire ulaşır ¦ Dağılım fonksiyonu tanımından doğrudan oku ¦ Tümleyen kuralını uygula ¦ Uç nokta dahil olduğundan bir önceki tam sayıdaki F değerini çıkar}}
> Kesikli değişkende "≤" ile "<" farkı önemlidir: P(1 ≤ X) için F(0) çıkarılır.

? klasik
Üç hilesiz para atılıyor; X = tura sayısı. OKF'yi tablo hâlinde yazınız, E[X] ve Var(X)'i hesaplayınız.
= p(0) = 1/8, p(1) = 3/8, p(2) = 3/8, p(3) = 1/8. E[X] = (0 + 3 + 6 + 3)/8 = 12/8 = 1,5. E[X²] = (0 + 3 + 12 + 9)/8 = 24/8 = 3. Var(X) = 3 − 2,25 = 0,75. Puanlama: OKF 4, E 3, Var 3.
> Sonuçlar n·p = 1,5 ve n·p·(1 − p) = 0,75 ile örtüşür (5. hafta: binom).

? klasik
p(x) = cx, x = 1, 2, 3, 4 OKF'si için c'yi bulunuz; E[X], Var(X) ve P(X ≥ 3)'ü hesaplayınız.
= c·10 = 1 ⇒ c = 1/10. E[X] = (1 + 4 + 9 + 16)/10 = 3. E[X²] = (1 + 8 + 27 + 64)/10 = 10. Var = 10 − 9 = 1. P(X ≥ 3) = (3 + 4)/10 = 0,7. Puanlama: c 2, E 3, Var 3, olasılık 2.
> Büyük değerlere daha çok ağırlık verildiği için ortalama 2,5'ten büyük çıkar.

? klasik
Bir oyunda zar atılıyor; 6 gelirse 10 TL kazanılıyor, aksi hâlde 2 TL kaybediliyor. Kazancın beklenen değerini ve varyansını bulunuz; oyun adil midir?
= X ∈ {10, −2}, p = 1/6, 5/6. E[X] = 10/6 − 10/6 = 0 ⇒ adil. E[X²] = 100/6 + 4·5/6 = 120/6 = 20 ⇒ Var(X) = 20 − 0 = 20, σ ≈ 4,47. Puanlama: OKF 2, E 4, Var 3, yorum 1.
> Adil oyunda beklenen kazanç sıfırdır; varyans riskin ölçüsüdür.

? klasik
Bir DF şöyle veriliyor: F(x) = 0 (x < 0); 0,2 (0 ≤ x < 1); 0,5 (1 ≤ x < 2); 0,9 (2 ≤ x < 3); 1 (x ≥ 3). OKF'yi bulunuz ve E[X], Var(X)'i hesaplayınız.
= Sıçramalar: p(0) = 0,2, p(1) = 0,3, p(2) = 0,4, p(3) = 0,1. E[X] = 0,3 + 0,8 + 0,3 = 1,4. E[X²] = 0,3 + 1,6 + 0,9 = 2,8. Var = 2,8 − 1,96 = 0,84. Puanlama: OKF 4, E 3, Var 3.
> DF'den OKF: her noktadaki sıçrama miktarı.

## orta

? coktan
p(x) = c(x² + 1), x = 0, 1, 2, 3 bir OKF ise c kaçtır?
* 1/18
- 1/14
- 1/15
- 1/10
- 1/20
> 1 + 2 + 5 + 10 = 18. {{neden: Tüm x değerleri için parantez içi terimleri topla}}

? coktan
İki zarın toplamı X için Var(X) kaçtır?
- 35/12
* 35/6
- 7
- 49/6
- 5
> Bağımsız iki zarın varyansları toplanır.

? coktan
İki zarın büyüğü M için P(M = 4) kaçtır?
- 1/6
- 4/36
* 7/36
- 9/36
- 1/4
> (2·4 − 1)/36.

? coktan
Bir sigorta poliçesi 0,002 olasılıkla 50 000 TL, 0,01 olasılıkla 10 000 TL ödüyor, aksi hâlde ödeme yok. Beklenen ödeme kaç TL'dir?
- 100
- 600
- 60 000
* 200
- 120
> 100 + 100.

? coktan
E[X] = 2 ve E[X²] = 7 ise σ kaçtır?
- 5
- 3
- √7
- 1
* √3
> Var = 7 − 4 = 3. {{neden: Karelerin ortalamasından ortalamanın karesini çıkar}}

? dy
Her rastgele değişken için E[X²] ≥ (E[X])² eşitsizliği doğrudur.
= doğru
> Fark varyanstır ve negatif olamaz.

? klasik
5 kırmızı, 3 mavi top bulunan kutudan iade etmeden 2 top çekiliyor; X = kırmızı top sayısı. OKF'yi, E[X]'i ve Var(X)'i bulunuz.
= C(8, 2) = 28. p(0) = C(3,2)/28 = 3/28; p(1) = 5·3/28 = 15/28; p(2) = C(5,2)/28 = 10/28. E[X] = (15 + 20)/28 = 35/28 = 5/4. E[X²] = (15 + 40)/28 = 55/28. Var = 55/28 − 25/16 = (220 − 175)/112 = 45/112 ≈ 0,402. Puanlama: OKF 4, E 3, Var 3.
> E[X] = 2·(5/8) = 5/4: her çekilişin kırmızı olma olasılığı 5/8'dir.

? klasik
İki zar atılıyor; M = büyük olan değer. M'nin OKF'sini bulunuz (P(M ≤ k) = (k/6)² ipucunu kullanınız) ve E[M]'yi hesaplayınız.
= P(M = k) = (k² − (k − 1)²)/36 = (2k − 1)/36: 1/36, 3/36, 5/36, 7/36, 9/36, 11/36 (toplam 36/36 ✓). E[M] = (1 + 6 + 15 + 28 + 45 + 66)/36 = 161/36 ≈ 4,47. Puanlama: OKF 5, kontrol 1, E 4.
> Büyüğün ortalaması tek zarın ortalamasından (3,5) büyüktür.

? klasik
Bir dükkân günlük talebi X olan bozulabilir bir üründen stok tutuyor: P(X = 0) = 0,1; P(1) = 0,3; P(2) = 0,4; P(3) = 0,2. Birim maliyet 5 TL, satış fiyatı 12 TL; satılmayan ürün çöpe gider. 1, 2 ve 3 birim stok için beklenen kârı hesaplayıp en iyi stok miktarını bulunuz.
= Kâr = 12·min(X, s) − 5s. s = 1: −5·0,1 + 7·0,9 = 5,8. s = 2: −10·0,1 + 2·0,3 + 14·0,4 + 14·0,2 = −1 + 0,6 + 5,6 + 2,8 = 8,0. s = 3: −15·0,1 − 3·0,3 + 9·0,4 + 21·0,2 = −1,5 − 0,9 + 3,6 + 4,2 = 5,4. En iyi: s = 2 (8 TL). Puanlama: model 2, üç hesap 6, karar 2. {{neden: Talep sıfır ve en az bir durumlarının kârlarını olasılıklarıyla çarpıp topla ¦ Her talep düzeyi için kârı ilgili olasılıkla çarpıp topla ¦ Her talep düzeyi için kârı ilgili olasılıkla çarpıp topla ¦ En yüksek beklenen kârı veren stok düzeyini seç}}
> Gazete satıcısı problemi; stok kararları beklenen değerle verilir.

? klasik
Y = 2X + 3 olsun; X'in OKF'si p(0) = 0,5, p(1) = 0,3, p(2) = 0,15, p(3) = 0,05. E[Y] ve Var(Y)'yi hem doğrusallık kurallarıyla hem de Y'nin OKF'sinden hesaplayınız.
= Kurallar: E[X] = 0,75, Var(X) = 0,7875 ⇒ E[Y] = 4,5, Var(Y) = 4·0,7875 = 3,15. OKF: Y ∈ {3, 5, 7, 9} aynı olasılıklarla. E[Y] = 1,5 + 1,5 + 1,05 + 0,45 = 4,5 ✓. E[Y²] = 4,5 + 7,5 + 7,35 + 4,05 = 23,4 ⇒ Var = 23,4 − 20,25 = 3,15 ✓. Puanlama: kurallar 4, OKF ile 5, karşılaştırma 1.
> Sabit eklemek varyansı değiştirmez; 2 ile çarpmak 4 katına çıkarır.

? klasik
Bir kişinin 4 anahtarından yalnızca biri kapıyı açıyor. Anahtarları rastgele sırayla, denediğini kenara koyarak deniyor. X = kapı açılana kadarki deneme sayısı. OKF, E[X] ve Var(X)'i bulunuz.
= P(X = 1) = 1/4; P(X = 2) = (3/4)(1/3) = 1/4; P(X = 3) = (3/4)(2/3)(1/2) = 1/4; P(X = 4) = 1/4 ⇒ {1, 2, 3, 4} üzerinde düzgün. E[X] = 2,5. E[X²] = (1 + 4 + 9 + 16)/4 = 7,5 ⇒ Var = 7,5 − 6,25 = 1,25. Puanlama: OKF 5, E 2, Var 3.
> Doğru anahtarın sıradaki yeri eş olasılıklıdır; formül: E = (n + 1)/2, Var = (n² − 1)/12.

## zor

? coktan
X ∈ {1, …, n} üzerinde düzgün ise Var(X) nedir?
* (n² − 1)/12
- (n + 1)/2
- n²/12
- (n − 1)/2
- n/12
> n = 6 için 35/12.

? coktan
Bir para tura gelene kadar ama en fazla 3 kez atılıyor; X = atış sayısı. E[X] kaçtır?
- 1,5
* 1,75
- 2
- 2,25
- 3
> 1·½ + 2·¼ + 3·¼.

? coktan
E[(X − c)²]'yi en küçük yapan c değeri nedir?
- Medyan
- Mod
* E[X]
- 0
- √Var(X)
> E[(X − c)²] = Var(X) + (E[X] − c)².

? coktan
p(x) = c(x² + 1), x = 0, 1, 2, 3 için E[X] kaçtır?
- 2
- 3/2
- 5/2
* 7/3
- 14/9
> (0 + 2 + 10 + 30)/18.

? coktan
E[X] = 3 ve Var(X) = 2 ise E[X²] kaçtır?
- 5
- 9
- 7
- 13
* 11
> Var + (E)².

? dy
Genel olarak E[1/X] = 1/E[X] eşitliği doğrudur.
= yanlış
> E[g(X)] ≠ g(E[X]) (doğrusal olmayan g için).

? klasik
E[(X − c)²] = Var(X) + (E[X] − c)² eşitliğini ispatlayınız ve buradan E[(X − c)²]'yi en küçük yapan c'yi bulunuz.
= μ = E[X]. (X − c)² = (X − μ + μ − c)² = (X − μ)² + 2(X − μ)(μ − c) + (μ − c)². Beklenen değer: E[(X − μ)²] + 2(μ − c)E[X − μ] + (μ − c)² = Var(X) + 0 + (μ − c)². (μ − c)² ≥ 0, en küçük c = μ'de ⇒ minimum Var(X). Puanlama: açılım 4, E[X − μ] = 0 2, sonuç 4.
> Ortalama, ortalama kare hatayı en küçükleyen "en iyi sabit tahmin"dir.

? klasik
p(x) = c(x² + 1), x = 0, 1, 2, 3 için c'yi, E[X]'i, Var(X)'i ve E[1/(X + 1)]'i bulunuz; E[1/(X + 1)] ile 1/(E[X] + 1)'i karşılaştırınız.
= Σ(x² + 1) = 1 + 2 + 5 + 10 = 18 ⇒ c = 1/18. p = 1/18, 2/18, 5/18, 10/18. E[X] = (0 + 2 + 10 + 30)/18 = 7/3. E[X²] = (0 + 2 + 20 + 90)/18 = 56/9 ⇒ Var = 56/9 − 49/9 = 7/9. E[1/(X + 1)] = (1 + 1 + 5/3 + 10/4)/18 = (37/6)/18 = 37/108 ≈ 0,343. 1/(E[X] + 1) = 3/10 = 0,3. Farklıdır (Jensen: 1/(x + 1) dışbükey ⇒ E[g(X)] ≥ g(E[X])). Puanlama: c 2, E 2, Var 3, E[g] ve karşılaştırma 3.
> Beklenen değer doğrusal olmayan fonksiyonların içine "girmez".

? klasik
X, {1, 2, …, n} üzerinde düzgün dağılımlı ise E[X] = (n + 1)/2 ve Var(X) = (n² − 1)/12 olduğunu gösteriniz (Σk² = n(n + 1)(2n + 1)/6). n = 6 için zarla doğrulayınız.
= E[X] = (1/n)·n(n + 1)/2 = (n + 1)/2. E[X²] = (1/n)·n(n + 1)(2n + 1)/6 = (n + 1)(2n + 1)/6. Var = (n + 1)(2n + 1)/6 − (n + 1)²/4 = (n + 1)[2(2n + 1) − 3(n + 1)]/12 = (n + 1)(n − 1)/12 = (n² − 1)/12. n = 6: E = 3,5, Var = 35/12 ≈ 2,917 ✓ (E[X²] = 91/6, 91/6 − 12,25 = 35/12). Puanlama: E 2, E[X²] 2, Var 4, doğrulama 2.
> Dijital sinyallerde nicemleme hatası analizinde kullanılır.

? klasik
İki hilesiz zarın toplamı S için OKF'yi yazınız, E[S] = 7 ve Var(S) = 35/6 olduğunu doğrudan hesaplayınız.
= p(s) = (6 − |s − 7|)/36, s = 2, …, 12: 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1 (/36). Simetri ⇒ E[S] = 7. E[S²] = (4 + 18 + 48 + 100 + 180 + 294 + 320 + 324 + 300 + 242 + 144)/36 = 1974/36 = 329/6. Var = 329/6 − 49 = 35/6 ≈ 5,83. Puanlama: OKF 3, E 2, E[S²] 3, Var 2.
> Bağımsız zarlarda Var(X₁ + X₂) = 35/12 + 35/12 = 35/6 (8. hafta). {{neden: Bağımsız değişkenlerin toplamının varyansı varyansların toplamına eşittir}}

? klasik
Bir yazılım şirketi bir projeye teklif verip vermeme kararında: teklif hazırlamanın maliyeti 20 bin TL; kazanma olasılığı 0,3; kazanılırsa net kâr (teklif maliyeti hariç) 150 bin TL ile 0,6, 50 bin TL ile 0,4 olasılıklıdır. Teklif vermenin beklenen net kazancını ve standart sapmasını bulunuz.
= X: kaybederse −20 (0,7); kazanır ve 150 ⇒ 130 (0,3·0,6 = 0,18); kazanır ve 50 ⇒ 30 (0,3·0,4 = 0,12). E[X] = −14 + 23,4 + 3,6 = 13 bin TL > 0 ⇒ teklif verilmeli. E[X²] = 400·0,7 + 16900·0,18 + 900·0,12 = 280 + 3042 + 108 = 3430 ⇒ Var = 3430 − 169 = 3261, σ ≈ 57,1 bin TL. Puanlama: OKF 4, E 3, σ 3.
> Beklenen kazanç pozitif ama σ büyük: karar riskli.

## kolay

? klasik
Bir para tura gelene kadar, en fazla 3 kez atılıyor. X = atış sayısı. OKF'yi, E[X]'i ve Var(X)'i bulunuz.
= P(X = 1) = 1/2 (T); P(X = 2) = 1/4 (YT); P(X = 3) = 1/4 (YYT veya YYY). E[X] = 1/2 + 1/2 + 3/4 = 7/4. E[X²] = 1/2 + 1 + 9/4 = 15/4. Var = 15/4 − 49/16 = 11/16 ≈ 0,6875. Puanlama: OKF 4, E 3, Var 3.
> Üçüncü atış sonucu ne olursa olsun deney durur.

## orta

? klasik
Bir sigorta şirketi bir yıllık poliçede 0,002 olasılıkla 50 000 TL, 0,01 olasılıkla 10 000 TL tazminat ödüyor; aksi hâlde ödeme yok. (a) Beklenen tazminatı ve standart sapmayı bulunuz. (b) Şirket beklenen kârının poliçe başına 100 TL olmasını istiyorsa prim ne olmalıdır?
= (a) E[X] = 50000·0,002 + 10000·0,01 = 100 + 100 = 200 TL. E[X²] = 2,5·10⁹·0,002 + 10⁸·0,01 = 5·10⁶ + 10⁶ = 6·10⁶ ⇒ Var = 6·10⁶ − 40000 = 5 960 000, σ ≈ 2441 TL. (b) Kâr = prim − X ⇒ E[kâr] = prim − 200 = 100 ⇒ prim = 300 TL. Puanlama: (a) E 3, σ 4; (b) 3.
> σ'nın ortalamadan çok büyük olması, şirketin çok sayıda poliçeyle riski dağıtmasını gerektirir.

## zor

? klasik
X'in OKF'si p(x) = (1/2)ˣ, x = 1, 2, 3, … olsun. (a) Bunun geçerli bir OKF olduğunu gösteriniz. (b) P(X ≥ 3)'ü bulunuz. (c) E[X] = Σ x(1/2)ˣ = 2 olduğunu Σ x qˣ⁻¹ = 1/(1 − q)² formülüyle gösteriniz.
= (a) p(x) > 0 ve Σ(1/2)ˣ = (1/2)/(1 − 1/2) = 1 ✓. (b) P(X ≥ 3) = 1 − 1/2 − 1/4 = 1/4 (= (1/2)²). (c) E[X] = (1/2)Σ x(1/2)ˣ⁻¹ = (1/2)·1/(1 − 1/2)² = (1/2)·4 = 2. Puanlama: (a) 3, (b) 3, (c) 4.
> Bu, p = 1/2 olan geometrik dağılımdır (5. hafta): ilk turaya kadar atış sayısı.

? klasik
Bir yatırımda iki seçenek var. A: 0,5 olasılıkla +20, 0,5 olasılıkla −10 (bin TL). B: 0,8 olasılıkla +8, 0,2 olasılıkla −2. Her biri için beklenen kazanç, standart sapma ve değişim katsayısını hesaplayıp risk açısından karşılaştırınız.
= A: E = 10 − 5 = 5; E[X²] = 200 + 50 = 250 ⇒ Var = 225, σ = 15, DK = 3. B: E = 6,4 − 0,4 = 6; E[X²] = 51,2 + 0,8 = 52 ⇒ Var = 16, σ = 4, DK ≈ 0,67. B hem daha yüksek beklenen kazanç hem çok daha düşük risk sunar ⇒ B tercih edilir. Puanlama: A 4, B 4, karşılaştırma 2. {{neden: Kazançları olasılıklarıyla çarpıp topla ¦ Kazançların karelerini olasılıklarıyla çarpıp topla ¦ Varyans tanımını, karekökü ve değişim katsayısı oranını uygula ¦ Kazançları olasılıklarıyla çarpıp topla ¦ Kazançların karelerini olasılıklarıyla çarpıp topla ¦ Varyans tanımını, karekökü ve değişim katsayısı oranını uygula ¦ Daha yüksek beklenen kazanç ve daha düşük değişim katsayısı nedeniyle seç}}
> Beklenen değer tek başına yetmez; varyans riski ölçer.
