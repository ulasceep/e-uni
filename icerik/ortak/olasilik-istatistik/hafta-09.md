# 9. Hafta: Örnekleme Dağılımları ve Merkezi Limit Teoremi

## kolay

? coktan
σ = 10 olan bir anakütleden n = 25'lik örneklem alınıyor. X̄'nin standart hatası kaçtır?
* 2
- 10
- 0,4
- 4
- 25
> σ/√n.

? coktan
E[X̄] neye eşittir?
- μ/n
* μ
- σ/√n
- nμ
- 0
> X̄ yansızdır.

? coktan
Standart hatayı yarıya indirmek için örneklem büyüklüğü kaç katına çıkarılmalıdır?
- 2
- √2
* 4
- 8
- 1/2
> SH ∝ 1/√n.

? coktan
Merkezi limit teoremine göre büyük n için X̄'nin dağılımı yaklaşık olarak nedir?
- Anakütleyle aynı
- Düzgün
- Üstel
* Normal
- Poisson
> Anakütlenin şeklinden bağımsız olarak.

? coktan
p = 0,4 ve n = 100 için p̂'nin standart hatası yaklaşık kaçtır?
- 0,024
- 0,4
- 0,0024
- 0,24
* 0,049
> √(0,24/100).

? dy
Anakütle normal ise X̄ her n için tam olarak normal dağılır.
= doğru
> Normallerin doğrusal birleşimi normaldir.

? klasik
Bir anakütlede μ = 50, σ = 10. n = 25'lik rastgele örneklem alınıyor (anakütle normal). (a) X̄'nin dağılımını yazınız. (b) P(X̄ > 53), (c) P(48 < X̄ < 52) olasılıklarını bulunuz.
= (a) X̄ ~ N(50, 10²/25) = N(50, 4), SH = 2. (b) z = 1,5 ⇒ 1 − 0,9332 = 0,0668. (c) z = ±1 ⇒ 0,6827. Puanlama: (a) 3, (b) 3, (c) 4. {{neden: Örneklem ortalamasının varyansı anakütle varyansının örneklem büyüklüğüne bölümüdür ¦ Sınırı standart hata ile standartlaştır ¦ Sağ kuyruk için tablo değerini birden çıkar ¦ Aralık uçlarını standart hata ile standartlaştır ¦ Simetrik aralık olasılığını standart normal tablodan oku}}
> Tek bir gözlem için P(X > 53) = 1 − Φ(0,3) ≈ 0,382 olurdu; ortalama çok daha kararlıdır.

? klasik
Ampul ömürleri N(800, 40²) saat. 16 ampullük bir örneklemin ortalama ömrünün 780 saatin altında kalma olasılığını bulunuz; tek bir ampulün 780 saatin altında kalma olasılığıyla karşılaştırınız.
= SH = 40/4 = 10. P(X̄ < 780) = Φ(−2) = 0,0228. Tek ampul: Φ(−0,5) = 0,3085. Ortalama, tek gözleme göre çok daha az değişkendir. Puanlama: SH 2, ortalama 4, tek ampul 2, yorum 2. {{neden: Örneklem ortalamasının standart hatasını anakütle sapmasını kök n'ye bölerek bul ¦ Ortalamayı standartlaştır ve standart normal dağılım tablosundan sol kuyruk olasılığını oku ¦ Tek gözlem için anakütle standart sapmasıyla standartlaştırıp normal tablodan olasılığı oku}}
> Kalite kontrolde örneklem ortalamaları bu yüzden izlenir.

? klasik
Bir banka gişesinde servis süreleri üstel dağılımlı, ortalama 5 dakikadır. 36 müşterinin ortalama servis süresinin 6 dakikayı aşma olasılığını MLT ile bulunuz. Neden normal yaklaşım kullanılabilir?
= Üstel: μ = σ = 5. SH = 5/6 ≈ 0,833. P(X̄ > 6) ≈ 1 − Φ(1/0,833) = 1 − Φ(1,2) = 0,1151. Anakütle normal değil ama n = 36 ≥ 30 olduğundan MLT gereği X̄ yaklaşık normaldir. Puanlama: parametreler 3, SH 2, olasılık 3, gerekçe 2. {{neden: Üstel dağılımda ortalama ile standart sapma birbirine eşittir ¦ Anakütle standart sapmasını örneklem büyüklüğünün kareköküne bölerek standart hatayı bul ¦ MLT ile ortalamayı standartlaştırıp sol kuyruk olasılığını birden çıkar}}
> Çarpık anakütlelerde MLT için daha büyük n gerekebilir.

? klasik
Bir asansörün kapasitesi 1300 kg'dır. Kişilerin ağırlığı ortalama 75 kg, standart sapma 12 kg. 16 kişi bindiğinde kapasitenin aşılma olasılığını bulunuz.
= Toplam T: E = 16·75 = 1200, σ_T = 12·√16 = 48. P(T > 1300) ≈ 1 − Φ(100/48) = 1 − Φ(2,083) ≈ 0,0186. (Eşdeğer: X̄ > 81,25, SH = 3.) Puanlama: E/σ 4, z 3, olasılık 3. {{neden: Bağımsız gözlemlerin toplamı için beklenen değeri ve standart sapmayı ölçekle ¦ Toplamı standartlaştır ve sağ kuyruk olasılığını standart normal tablodan oku ¦ Aynı olasılığı toplam yerine örneklem ortalaması üzerinden ifade et}}
> Toplam için σ_T = σ√n, ortalama için σ/√n.

? klasik
Bir seçimde bir adayın gerçek oy oranı p = 0,52. 1000 kişilik rastgele ankette p̂'nin 0,50'nin altında çıkma (yani adayın kaybediyor görünme) olasılığını bulunuz.
= SH = √(0,52·0,48/1000) ≈ 0,0158. P(p̂ < 0,50) ≈ Φ(−0,02/0,0158) = Φ(−1,266) ≈ 0,103. Puanlama: SH 4, z 3, olasılık 3. {{neden: Örneklem oranının standart hatasını gerçek oran ve örneklem büyüklüğüyle bul ¦ Normal yaklaşımla p̂ değerini standartlaştırıp standart normal tablodan olasılığı oku}}
> Yaklaşık %10 olasılıkla anket yanıltıcı sonuç verir; örneklem büyüdükçe bu azalır.

? klasik
X̄'nin beklenen değerinin μ, varyansının σ²/n olduğunu (bağımsız gözlemler için) ispatlayınız.
= E[X̄] = (1/n)ΣE[Xᵢ] = (1/n)nμ = μ. Var(X̄) = (1/n²)Var(ΣXᵢ) = (1/n²)ΣVar(Xᵢ) (bağımsızlık ⇒ kovaryanslar 0) = (1/n²)nσ² = σ²/n. Puanlama: E 4, Var 6. {{neden: Beklenen değerin doğrusallığını ve bağımsızlıkta toplam varyansın toplanabilirliğini uygula}}
> Bağımsızlık yalnızca varyans adımında kullanılır.

## orta

? coktan
16 kişi, μ = 75 kg, σ = 12 kg. Toplam ağırlığın standart sapması kaçtır?
* 48
- 12
- 3
- 192
- 75
> σ√n.

? coktan
σ = 12 ve 0,95 olasılıkla |X̄ − μ| < 2 isteniyorsa en küçük n kaçtır?
- 36
* 139
- 100
- 138
- 144
> (1,96·12/2)² = 138,3, yukarı yuvarla.

? coktan
Serbestlik derecesi 9 olan t dağılımında t₀,₀₂₅ değeri kaçtır?
- 1,96
- 1,833
* 2,262
- 2,064
- 2,776
> t tablosu.

? coktan
t dağılımı ile standart normal karşılaştırıldığında hangisi doğrudur?
- t'nin kuyrukları daha incedir
- t sağa çarpıktır
- t'nin ortalaması 1'dir
* t'nin kuyrukları daha kalındır
- Serbestlik derecesi arttıkça t normalden uzaklaşır
> S'nin belirsizliği kuyrukları kalınlaştırır.

? coktan
Normal anakütleden n = 10 için (n − 1)S²/σ² hangi dağılıma uyar?
- t(9)
- N(0, 1)
- F(9, 1)
- χ²(10)
* χ²(9)
> Ki-kare, n − 1 serbestlik derecesi.

? dy
Merkezi limit teoremi yalnızca anakütle normal olduğunda geçerlidir.
= yanlış
> Sonlu varyanslı her anakütle için geçerlidir.

? klasik
Bir süreçte kusur oranı p = 0,05. 200 parçalık örneklemde örneklem kusur oranının 0,08'i aşma olasılığını bulunuz. Normal yaklaşımın koşullarını kontrol ediniz.
= np = 10 ≥ 5, n(1 − p) = 190 ≥ 5 ✓. SH = √(0,05·0,95/200) = √0,0002375 ≈ 0,01541. P(p̂ > 0,08) ≈ 1 − Φ(0,03/0,01541) = 1 − Φ(1,947) ≈ 0,0258. Puanlama: koşullar 2, SH 3, z 3, olasılık 2. {{neden: Oran için normal yaklaşım koşullarının sağlandığını doğrula ¦ Örneklem oranının standart hatasını anakütle oranıyla bul ¦ Örneklem oranını standartlaştırıp sağ kuyruk olasılığını standart normal tablodan oku}}
> Bu küçük olasılık, gözlenen %8'in süreçte bozulma işareti olabileceğini düşündürür (12. hafta: hipotez testi).

? klasik
Hilesiz 50 zarın toplamı S için E[S], Var(S) ve P(S ≥ 190)'ı (süreklilik düzeltmeli) MLT ile bulunuz.
= Tek zar: μ = 3,5, σ² = 35/12. E[S] = 175, Var(S) = 50·35/12 ≈ 145,83, σ ≈ 12,08. P(S ≥ 190) ≈ 1 − Φ((189,5 − 175)/12,08) = 1 − Φ(1,20) ≈ 0,115. Puanlama: E/Var 4, düzeltme 2, olasılık 4.
> Düzgün kesikli dağılımdan bile toplam hızla çan biçimine yaklaşır.

? klasik
Bir şişeleme makinesi şişeleri ortalama 500 ml, σ = 4 ml dolduruyor. 24'lük bir kolideki şişelerin ortalama dolumunun 498 ml'nin altında kalma olasılığını bulunuz.
= SH = 4/√24 ≈ 0,8165. P(X̄ < 498) ≈ Φ(−2/0,8165) = Φ(−2,449) ≈ 0,0072. Puanlama: SH 4, z 3, olasılık 3. {{neden: Anakütle standart sapmasını örneklem büyüklüğünün kareköküne bölerek standart hatayı bul ¦ Ortalamayı standartlaştır ve sol kuyruk olasılığını standart normal tablodan oku}}
> Koli ortalaması tek şişeye göre çok daha kararlıdır.

? klasik
Erkeklerin boyları N(176, 7²), kadınların N(163, 6²) cm. Her gruptan bağımsız 10'ar kişi seçiliyor. Erkek ortalamasının kadın ortalamasından 15 cm'den fazla büyük olma olasılığını bulunuz.
= X̄₁ − X̄₂ ~ N(13, 49/10 + 36/10) = N(13; 8,5), σ ≈ 2,915. P(fark > 15) = 1 − Φ(2/2,915) = 1 − Φ(0,686) ≈ 0,246. Puanlama: dağılım 5, z 2, olasılık 3. {{neden: Bağımsız iki normal örneklem ortalamasını çıkarıp varyanslarını toplayarak dağılımı kur ¦ Farkı standartlaştır ve sağ kuyruk olasılığını standart normal tablodan oku}}
> İki bağımsız ortalamanın farkında varyanslar toplanır.

? klasik
Bir ölçüm sürecinde σ = 12 biliniyor. Ortalamayı ±2 birim hassasiyetle %95 olasılıkla tahmin etmek için kaç ölçüm gerekir? Hassasiyet ±1 isteniyorsa ne olur?
= P(|X̄ − μ| < E) = 0,95 ⇒ 1,96·12/√n ≤ E. E = 2: n ≥ (11,76)² = 138,3 ⇒ n = 139. E = 1: n ≥ (23,52)² = 553,2 ⇒ n = 554 (yaklaşık 4 kat). Puanlama: formül 4, E = 2 3, E = 1 3. {{neden: İstenen olasılık ve hata payı koşulunu olasılık ifadesi olarak yaz ¦ Normal kritik değerle eşitsizliği kurup ilk hata payı için n'yi çek ¦ Gerekli örneklem büyüklüğünü bir üst tam sayıya yuvarla ¦ Yarıya inen hata payı için aynı eşitsizlikten yeni n sınırını çek ¦ Yeni örneklem büyüklüğünü bir üst tam sayıya yuvarla}}
> Daima yukarı yuvarlanır.

## zor

? coktan
U(0, 1)'den bağımsız 48 sayının toplamı için P(toplam > 26) yaklaşık kaçtır?
* 0,1587
- 0,0228
- 0,3085
- 0,5
- 0,0668
> μ = 24, σ² = 48/12 = 4 ⇒ z = 1. {{neden: Düzgün dağılımın tek gözlem momentlerini örneklem büyüklüğüyle çarp ¦ Toplamı standartlaştırarak z değerini elde et}}

? coktan
Anakütle normal, σ bilinmiyor ve n = 10 ise (X̄ − μ)/(S/√10) hangi dağılıma uyar?
- N(0, 1)
* t(9)
- t(10)
- χ²(9)
- F(1, 9)
> σ yerine S kullanılınca t(n − 1).

? coktan
χ²(9) dağılımında P(χ² > c) = 0,025 için c kaçtır?
- 2,700
- 16,919
* 19,023
- 21,666
- 9
> Ki-kare tablosu.

? coktan
Anakütle büyüklüğü N = 500, n = 100 iken (iade etmeden) SH'ye uygulanan sonlu anakütle düzeltme çarpanı yaklaşık kaçtır?
- 0,80
- 0,95
- 1
* 0,895
- 0,64
> √((N − n)/(N − 1)) = √(400/499). {{neden: İadesiz örneklemede sonlu anakütle düzeltme çarpanı tanımını uygula}}

? coktan
Normal anakütleden alınan örneklemde S² = Σ(xᵢ − x̄)²/(n − 1) için hangisi doğrudur?
- S² yanlıdır
- E[S] = σ'dır
- Var(S²) = 0
- S² ~ N(σ², 1)
* S² yansızdır
> E[S] genelde σ'dan küçüktür ama E[S²] = σ².

? dy
n arttıkça t dağılımı standart normal dağılıma yaklaşır.
= doğru
> t₀,₀₂₅ değerleri 2,262 (9), 2,064 (24), …, 1,96 (∞).

? klasik
Bir bilgisayar 100 sayıyı tam sayıya yuvarlıyor; her yuvarlama hatası bağımsız ve U(−0,5; 0,5). Toplam yuvarlama hatasının mutlak değerinin 5'i aşma olasılığını MLT ile bulunuz.
= Tek hata: μ = 0, σ² = 1/12. Toplam T: μ = 0, σ² = 100/12 ≈ 8,333, σ ≈ 2,887. P(|T| > 5) ≈ 2(1 − Φ(5/2,887)) = 2(1 − Φ(1,732)) ≈ 2·0,0416 = 0,083. Puanlama: tek hata momentleri 3, toplam 3, olasılık 4. {{neden: Düzgün dağılımın ortalama ve varyans formüllerini tek hata için uygula ¦ Bağımsız hataların toplamı için ortalama ve varyansı örneklem büyüklüğüyle çarp ¦ MLT ile iki kuyruk olasılığını simetri kullanarak standart normal tablodan bul}}
> Hataların toplamı √n ile büyür, n ile değil.

? klasik
U(0, 1)'den bağımsız 48 sayı üretiliyor. Toplamın dağılımını MLT ile yaklaşıklayınız; P(toplam > 26)'yı ve P(X̄ < 0,45)'i bulunuz.
= Tek değişken μ = 1/2, σ² = 1/12. Toplam: μ = 24, σ² = 4, σ = 2 ⇒ P(> 26) ≈ 1 − Φ(1) = 0,1587. X̄: μ = 0,5, SH = 2/48 = 1/24 ≈ 0,04167 ⇒ P(X̄ < 0,45) ≈ Φ(−1,2) = 0,1151. Puanlama: parametreler 4, iki olasılık 6. {{neden: Düzgün dağılımın tek değişken için ortalama ve varyans formüllerini uygula ¦ Bağımsız değişkenlerin toplamı için ortalama ve varyansı n ile çarp ¦ MLT ile toplamı standartlaştırıp sağ kuyruk olasılığını normal tablodan oku ¦ Örneklem ortalamasının ortalamasını ve standart hatasını bul ¦ Örneklem ortalamasını standartlaştırıp sol kuyruk olasılığını normal tablodan oku}}
> Eski yöntem: 12 düzgün sayının toplamından 6 çıkarmak yaklaşık N(0, 1) üretir.

? klasik
Normal bir anakütleden n = 10 gözlem alınmış: x̄ = 52, s = 4. Gerçek ortalama μ = 50 ise T = (X̄ − μ)/(S/√n) istatistiğini hesaplayınız ve t(9) tablosunu (t₀,₀₅ = 1,833; t₀,₀₂₅ = 2,262) kullanarak gözlenen x̄ değerinin ne kadar olağan dışı olduğunu yorumlayınız.
= T = 2/(4/√10) = 2/1,265 ≈ 1,581. 1,581 < 1,833 ⇒ P(T > 1,581) > 0,05: μ = 50 iken x̄ = 52 gibi bir sonucu görmek olağan dışı değildir (gerçek değer ≈ 0,074). Puanlama: T 4, tablo karşılaştırması 3, yorum 3. {{neden: Verilen değerleri t test istatistiği tanımında yerine koy ¦ Bulunan T istatistiğini verilen tablo kritik değeriyle karşılaştır}}
> Bu düşünce 12. haftadaki t testinin temelidir.

? klasik
Normal anakütleden n = 10 gözlem alınıyor ve σ² = 16. (n − 1)S²/σ² ~ χ²(9) bilgisini (χ²₀,₉₇₅ = 2,700; χ²₀,₀₂₅ = 19,023) kullanarak S²'nin %95 olasılıkla içinde kalacağı aralığı bulunuz.
= P(2,700 < 9S²/16 < 19,023) = 0,95 ⇒ P(2,700·16/9 < S² < 19,023·16/9) = P(4,80 < S² < 33,82) = 0,95. Puanlama: dağılım 3, eşitsizlik dönüşümü 4, aralık 3. {{neden: Ki-kare dağılımının iki yönlü kritik değerleri arasına istatistiği yerleştir ¦ Eşitsizliğin tüm taraflarını uygun katsayıyla çarparak S²'yi yalnız bırak}}
> Varyans tahmini, ortalamaya göre çok daha geniş bir belirsizlik taşır.

? klasik
N = 500 öğrencilik bir bölümden iade etmeden n = 100 öğrenci seçiliyor; çalışma süresinde σ = 6 saat. (a) Düzeltmesiz SH'yi, (b) sonlu anakütle düzeltmeli SH'yi bulunuz. (c) Düzeltme ne zaman ihmal edilebilir?
= (a) 6/√100 = 0,6. (b) 0,6·√((500 − 100)/499) = 0,6·0,8953 ≈ 0,537. (c) n/N < 0,05 ise çarpan ≈ 1; burada n/N = 0,2 olduğundan düzeltme gereklidir. Puanlama: (a) 3, (b) 4, (c) 3. {{neden: Anakütle standart sapmasını kök n'ye bölerek düzeltmesiz standart hatayı bul ¦ Düzeltmesiz standart hatayı sonlu anakütle düzeltme çarpanıyla çarp ¦ Örnekleme oranı eşiğine göre düzeltmenin ihmal koşulunu belirt ¦ Verilen örnekleme oranı eşiği aştığı için düzeltme gerektiğini vurgula}}
> Anakütlenin tamamı örneklenirse (n = N) SH = 0 olur.

## kolay

? klasik
"Örnekleme dağılımı", "standart hata" ve "merkezi limit teoremi" kavramlarını kısaca açıklayınız. Bir anakütleden n = 4 ve n = 64'lük örneklemler alındığında X̄'nin standart hatalarını (σ = 8) karşılaştırınız.
= Örnekleme dağılımı: bir istatistiğin (x̄, p̂ …) tüm olası örneklemler üzerindeki dağılımı. Standart hata: bu dağılımın standart sapması (x̄ için σ/√n). MLT: n büyükken x̄'nin dağılımı, anakütle ne olursa olsun yaklaşık normaldir. SH: n = 4 ⇒ 4; n = 64 ⇒ 1 (16 kat örneklem, 4 kat hassasiyet). Puanlama: üç kavram 6, hesap 4. {{neden:  ¦ İlk örneklem için standart hatayı bulup ikinci örneklem büyüklüğüne geç ¦ İkinci standart hatayı bulup örneklem büyüklüğünün hassasiyete etkisini özetle}}
> Standart sapma veriyi, standart hata tahmini tanımlar.

## orta

? klasik
Bir bölümde öğrencilerin %20'si yurtta kalıyor. 400 öğrencilik rastgele örneklemde yurtta kalanların oranının %17'nin altında çıkma olasılığını bulunuz.
= SH = √(0,2·0,8/400) = √0,0004 = 0,02. P(p̂ < 0,17) ≈ Φ((0,17 − 0,20)/0,02) = Φ(−1,5) = 0,0668. Puanlama: SH 4, z 3, olasılık 3. {{neden: Örneklem oranının standart hatasını anakütle oranı ve n ile bul ¦ Oranı standartlaştırıp sol kuyruk olasılığını standart normal tablodan oku}}
> np = 80 ve n(1 − p) = 320 olduğundan normal yaklaşım çok iyidir.

? klasik
X ~ N(100, 15²) olan bir anakütleden n = 9'luk örneklem alınıyor. (a) P(X̄ > 102), (b) P(X > 102) (tek gözlem) olasılıklarını bulunuz ve farkı açıklayınız.
= (a) SH = 15/3 = 5 ⇒ z = 0,4 ⇒ 1 − 0,6554 = 0,3446. (b) z = 2/15 ≈ 0,133 ⇒ 1 − 0,553 ≈ 0,447. Ortalamanın yayılımı (5) tek gözleminkinden (15) üç kat küçük olduğundan, x̄'nin μ'den aynı miktarda sapması daha az olasıdır. Puanlama: (a) 4, (b) 3, açıklama 3. {{neden: Anakütle standart sapmasını kök n'ye bölerek standart hatayı bul ¦ Örneklem ortalamasını standart hata ile standartlaştır ¦ Sol kuyruk olasılığını standart normal tablodan okuyup birden çıkar ¦ Tek gözlemi anakütle standart sapmasıyla standartlaştır ¦ Tek gözlem için sağ kuyruk olasılığını normal tablodan bul}}
> n arttıkça (a)'daki olasılık 0'a yaklaşır.

## zor

? klasik
Bir paketleme hattında paket ağırlıkları ortalama 1000 g, σ = 1 g olacak şekilde ayarlıdır. Her saat 10 paketin ortalaması kontrol ediliyor ve x̄ > 1000,5 g ise alarm veriliyor. (a) Süreç ayarındayken yanlış alarm olasılığını, (b) ortalama 1001 g'a kaydığında alarm verme olasılığını bulunuz.
= SH = 1/√10 ≈ 0,3162. (a) P(X̄ > 1000,5 | μ = 1000) = 1 − Φ(1,581) ≈ 0,0569. (b) P(X̄ > 1000,5 | μ = 1001) = 1 − Φ(−1,581) ≈ 0,9431. Puanlama: SH 2, (a) 4, (b) 4. {{neden: Anakütle standart sapmasını kök n'ye bölerek standart hatayı bul ¦ Süreç ayarındayken ortalamayı standartlaştırıp yanlış alarm olasılığını normal tablodan oku ¦ Kaymış ortalama altında standartlaştırıp alarm verme olasılığını normal tablodan oku}}
> (a) I. tip hata, 1 − (b) ise II. tip hata olasılığıdır (12. hafta).
