# 5. Hafta: Kesikli Dağılımlar

## kolay

? coktan
X ~ B(10; 0,2) ise E[X] kaçtır?
* 2
- 0,2
- 1,6
- 5
- 8
> np.

? coktan
X ~ B(10; 0,2) ise Var(X) kaçtır?
- 2
* 1,6
- 0,16
- 0,8
- 4
> np(1 − p).

? coktan
X ~ Poisson(4) ise Var(X) kaçtır?
- 2
- 16
* 4
- 1/4
- 8
> Poisson'da E = Var = λ.

? coktan
Başarı olasılığı 0,2 olan bağımsız denemelerde ilk başarıya kadar beklenen deneme sayısı kaçtır?
- 2
- 4
- 8
* 5
- 20
> Geometrik: 1/p.

? coktan
Bir saatte ortalama 2 çağrı gelen bir hatta 30 dakikadaki çağrı sayısı için λ kaçtır?
- 0,5
- 2
- 4
- 30
* 1
> λ aralık uzunluğuyla orantılıdır.

? dy
Binom dağılımında denemelerin bağımsız ve başarı olasılığının sabit olması gerekir.
= doğru
> Bernoulli denemeleri koşulu.

? klasik
Bir üretim hattında parçaların %20'si kusurludur. Bağımsız olarak 10 parça seçiliyor. (a) Hiç kusurlu olmama, (b) tam 2 kusurlu, (c) en az 2 kusurlu olma olasılıklarını; E[X] ve Var(X)'i bulunuz.
= X ~ B(10; 0,2). (a) 0,8¹⁰ ≈ 0,1074. (b) C(10,2)·0,2²·0,8⁸ = 45·0,04·0,16777 ≈ 0,3020. (c) 1 − P(0) − P(1); P(1) = 10·0,2·0,8⁹ ≈ 0,2684 ⇒ 1 − 0,1074 − 0,2684 ≈ 0,6242. E = 2, Var = 1,6. Puanlama: (a) 2, (b) 3, (c) 3, E/Var 2. {{neden: Binom formülünde hiç kusurlu olmama durumunu yaz ¦ Binom olasılık kütle fonksiyonunu uygula ¦ Tümleyen olay için sıfır ve bir kusurlu olasılıklarını kullan ¦ İki olasılığı birden çıkar ¦ Binom dağılımının beklenen değer ve varyans formüllerini uygula}}
> "En az" sorularında tümleyen en kısa yoldur.

? klasik
Hilesiz bir para 6 kez atılıyor. (a) Tam 3 tura, (b) en az 1 tura, (c) en çok 2 tura olasılığını bulunuz.
= X ~ B(6; 0,5), P(X = k) = C(6, k)/64. (a) 20/64 = 0,3125. (b) 1 − 1/64 = 63/64 ≈ 0,9844. (c) (1 + 6 + 15)/64 = 22/64 ≈ 0,3438. Puanlama: (a) 3, (b) 3, (c) 4. {{neden: Eşit olasılıklı bağımsız atışları binom dağılımıyla modelle ¦ Üç tura için kombinasyon değerini yerine koy ¦ Hiç tura gelmeme olasılığını birden çıkar ¦ Sıfır, bir ve iki tura olasılıklarını topla}}
> p = 0,5'te binom simetriktir.

? klasik
Bir çağrı merkezine saatte ortalama 2 çağrı Poisson sürecine göre geliyor. 30 dakikalık bir aralıkta (a) hiç çağrı gelmemesi, (b) en çok 1 çağrı gelmesi, (c) en az 2 çağrı gelmesi olasılıklarını bulunuz.
= λ = 2·0,5 = 1. (a) e⁻¹ ≈ 0,3679. (b) e⁻¹(1 + 1) = 2e⁻¹ ≈ 0,7358. (c) 1 − 0,7358 ≈ 0,2642. Puanlama: λ 3, (a) 2, (b) 3, (c) 2. {{neden: Saatlik ortalamayı yarım saatlik aralığa ölçekle ¦ Poisson formülünde sıfır çağrı durumunu yaz ¦ Sıfır ve bir çağrı olasılıklarını topla ¦ En çok bir çağrı olasılığının tümleyenini al}}
> λ'nın ölçeklenmesi en sık yapılan hatadır.

? klasik
X ~ Poisson(3) için P(X = 0), P(X = 1), P(X = 2), P(X ≥ 3) ve P(X ≤ 2) olasılıklarını bulunuz.
= P(0) = e⁻³ ≈ 0,0498. P(1) = 3e⁻³ ≈ 0,1494. P(2) = (9/2)e⁻³ ≈ 0,2240. P(X ≤ 2) ≈ 0,4232. P(X ≥ 3) ≈ 0,5768. Puanlama: üç olasılık 6, iki birikimli 4. {{neden: Poisson olasılık formülünü sıfır için uygula ¦ Poisson olasılık formülünü bir için uygula ¦ Poisson olasılık formülünü iki için uygula ¦ Bulunan ilk üç olasılığı topla ¦ En çok iki olasılığını birden çıkar}}
> λ tam sayıysa P(X = λ − 1) = P(X = λ) olur (burada P(2) = P(3) ≈ 0,224).

? klasik
Petrol arama kuyularında her sondajın başarı olasılığı 0,1 ve sondajlar bağımsızdır. (a) İlk başarının 5. sondajda gelme, (b) ilk 5 sondajda en az bir başarı olasılığını ve (c) ilk başarıya kadar beklenen sondaj sayısını bulunuz.
= Geometrik, p = 0,1. (a) 0,9⁴·0,1 ≈ 0,0656. (b) 1 − 0,9⁵ ≈ 0,4095. (c) E = 1/p = 10. Puanlama: (a) 4, (b) 3, (c) 3. {{neden: İlk başarıya kadarki bağımsız deneme sayısını geometrik dağılımla modelle ¦ İlk dört başarısızlık ve beşinci başarı olasılıklarını çarp ¦ İlk beş denemenin tümünde başarısız olma olasılığını birden çıkar ¦ Geometrik dağılımın beklenen değer formülünü uygula}}
> P(X > k) = (1 − p)ᵏ ⇒ (b) = 1 − P(X > 5). {{neden: İlk k denemenin başarısız olma olasılığını yaz ¦ En az bir başarı için tümleyen olayı kullan}}

? klasik
10 ampulden 3'ü bozuk. Rastgele 3 ampul (iade etmeden) seçiliyor. X = seçilen bozuk ampul sayısı. OKF'yi bulunuz ve P(X ≥ 1)'i hesaplayınız.
= Hipergeometrik N = 10, K = 3, n = 3; C(10,3) = 120. P(0) = C(7,3)/120 = 35/120 ≈ 0,2917; P(1) = 3·21/120 = 63/120 = 0,525; P(2) = 3·7/120 = 21/120 = 0,175; P(3) = 1/120 ≈ 0,0083. Toplam 1 ✓. P(X ≥ 1) = 85/120 ≈ 0,7083. E = 3·3/10 = 0,9. Puanlama: OKF 6, P(X ≥ 1) 2, E 2. {{neden: İadesiz seçimi hipergeometrik dağılım parametreleriyle tanımla ¦ Tüm olası üçlü seçimlerin sayısını kombinasyonla yaz ¦ Üç sağlam ampul seçme durumunu toplam duruma böl ¦ Bir bozuk ve iki sağlam seçme kombinasyonlarını çarpıp böl ¦ İki bozuk ve bir sağlam seçme kombinasyonlarını çarpıp böl ¦ Üç bozuk ampul seçme durumunu toplam duruma böl ¦ Hiç bozuk olmama olasılığını birden çıkar ¦ Hipergeometrik dağılımın beklenen değer formülünü uygula}}
> İade olmadığından binom değil hipergeometrik kullanılır.

## orta

? coktan
X ~ Poisson(3) ise P(X = 2) yaklaşık kaçtır?
* 0,224
- 0,050
- 0,149
- 0,423
- 0,577
> e⁻³·9/2.

? coktan
Kusur oranı %1 olan 200 parçalık bir partideki kusur sayısı için en uygun yaklaşım hangisidir?
- Normal(200; 1)
* Poisson(2)
- Geometrik(0,01)
- Poisson(200)
- B(2; 0,01)
> n büyük, p küçük ⇒ λ = np. {{neden: Poisson yaklaşımının geçerlilik koşulunu kontrol et ¦ Yaklaşık Poisson parametresini binom ortalamasına eşitle}}

? coktan
Geometrik dağılımda p = 0,2 ise P(X > 4) kaçtır?
- 0,2
- 0,0016
* 0,4096
- 0,5904
- 0,8
> (1 − p)⁴.

? coktan
N = 20 parçanın 5'i kusurlu; iade etmeden 4 parça seçiliyor. Beklenen kusurlu sayısı kaçtır?
- 0,5
- 1,25
- 2
* 1
- 4
> nK/N.

? coktan
5 şıklı 10 soruluk testte tüm soruları rastgele işaretleyen bir öğrencinin doğru sayısının dağılımı nedir?
- Poisson(2)
- Geometrik(0,2)
- Hipergeometrik(10, 5, 2)
- B(5; 0,1)
* B(10; 0,2)
> Bağımsız, sabit p = 1/5 denemeler.

? dy
Geometrik dağılım belleksizdir: P(X > s + t | X > s) = P(X > t).
= doğru
> (1 − p)^(s+t)/(1 − p)^s = (1 − p)^t. {{neden: Koşullu olasılık oranında üslü ifadeleri sadeleştir}}

? klasik
5 şıklı 10 soruluk bir testte öğrenci tüm soruları rastgele işaretliyor. (a) Hiç doğru yapmama, (b) tam 2 doğru, (c) geçme notu olan en az 6 doğru yapma olasılıklarını; beklenen doğru sayısını bulunuz.
= X ~ B(10; 0,2). (a) 0,8¹⁰ ≈ 0,1074. (b) ≈ 0,3020. (c) P(X ≥ 6) = Σ_{k=6}^{10} C(10,k)0,2ᵏ0,8¹⁰⁻ᵏ ≈ 0,0055 + 0,0008 + 0,0001 + … ≈ 0,0064. E = 2. Puanlama: (a) 2, (b) 2, (c) 4, E 2. {{neden: Altıdan ona kadar tüm binom olasılıklarını topla ¦ Binom dağılımında n ile p değerlerini çarp}}
> Rastgele işaretlemeyle geçme olasılığı yaklaşık %0,6'dır.

? klasik
Kusur oranı %1 olan bir süreçten 200 parça alınıyor. En çok 2 kusurlu olma olasılığını (a) binomla, (b) Poisson yaklaşımıyla hesaplayınız ve karşılaştırınız.
= (a) Σ_{k=0}^{2} C(200,k)0,01ᵏ0,99²⁰⁰⁻ᵏ: 0,99²⁰⁰ ≈ 0,1340; 200·0,01·0,99¹⁹⁹ ≈ 0,2707; C(200,2)·0,0001·0,99¹⁹⁸ ≈ 0,2720 ⇒ ≈ 0,6767. (b) λ = 2: e⁻²(1 + 2 + 2) = 5e⁻² ≈ 0,6767. Dört basamakta aynı; yaklaşım çok iyidir. Puanlama: (a) 5, (b) 3, yorum 2. {{neden: Binom toplamında sıfır kusurlu terimini yaz ¦ Binom toplamında bir kusurlu terimini yaz ¦ Binom toplamında iki kusurlu terimini yaz ¦ Üç binom olasılığını topla ¦ Poisson yaklaşımıyla ilk üç olasılığı topla}}
> Kural: n ≥ 20 ve p ≤ 0,05 iken Poisson yaklaşımı yeterlidir.

? klasik
Bir web sunucusuna dakikada ortalama 5 istek geliyor (Poisson). Sunucu dakikada en fazla 8 isteği sorunsuz işliyor. Bir dakikada aşırı yüklenme (X > 8) olasılığını bulunuz.
= λ = 5. P(X ≤ 8) = e⁻⁵ Σ_{k=0}^{8} 5ᵏ/k! = e⁻⁵(1 + 5 + 12,5 + 20,833 + 26,042 + 26,042 + 21,701 + 15,501 + 9,688) ≈ 0,006738·138,307 ≈ 0,9319. P(X > 8) ≈ 0,0681. Puanlama: model 2, toplam 6, sonuç 2. {{neden:  ¦ Sıfırdan sekize kadar Poisson olasılıklarını topla ¦ Tümleyen kuralıyla birikimli olasılığı birden çıkar}}
> Kapasite planlamasında kuyruk olasılıkları bu şekilde hesaplanır.

? klasik
Bir kitapta sayfa başına ortalama 0,5 yazım hatası var (Poisson). (a) Rastgele bir sayfanın hatasız olma, (b) 10 sayfalık bir bölümün tamamen hatasız olma olasılığını iki yoldan (λ = 5 ile ve sayfaların bağımsızlığıyla) bulunuz.
= (a) e^(−0,5) ≈ 0,6065. (b) λ = 10·0,5 = 5 ⇒ e⁻⁵ ≈ 0,00674. Bağımsız sayfalarla: (e^(−0,5))¹⁰ = e⁻⁵ ✓. Puanlama: (a) 3, (b) iki yol 3 + 3, tutarlılık 1. {{neden: Tek sayfa için sıfır hata Poisson olasılığını yaz ¦ On sayfa için ortalama hata sayısını ölçekle ¦ Yeni λ ile sıfır hata olasılığını yaz ¦ Bağımsız on sayfanın hatasız olma olasılıklarını çarp}}
> Bağımsız Poisson değişkenlerinin toplamı Poisson'dur; parametreler toplanır.

? klasik
N = 20 parçalık bir partide 5 kusurlu var; iade etmeden 4 parça seçiliyor. X = kusurlu sayısı. P(X = 0), P(X = 1), E[X] ve Var(X)'i bulunuz.
= C(20,4) = 4845. P(0) = C(15,4)/4845 = 1365/4845 ≈ 0,2817. P(1) = 5·C(15,3)/4845 = 5·455/4845 = 2275/4845 ≈ 0,4696. E = 4·5/20 = 1. Var = 4·0,25·0,75·(16/19) = 0,75·16/19 ≈ 0,632. Puanlama: P(0) 3, P(1) 3, E 1, Var 3. {{neden: Tüm olası dörtlü seçim sayısını kombinasyonla yaz ¦ Dört sağlam parça seçme kombinasyonunu toplam duruma böl ¦ Bir kusurlu ve üç sağlam seçme durumlarını çarpıp böl ¦ Hipergeometrik dağılımın beklenen değer formülünü uygula ¦ Hipergeometrik varyans formülünü sonlu anakütle düzeltmesiyle uygula}}
> Binom olsaydı Var = 0,75 olurdu; (N − n)/(N − 1) = 16/19 düzeltmesi varyansı küçültür. {{neden: -}}

? klasik
Bir kalite kontrol planında 20 parçalık örneklemde en çok 1 kusurlu varsa parti kabul ediliyor. Kusur oranı p = 0,05 ise partinin kabul edilme olasılığını bulunuz.
= X ~ B(20; 0,05). P(0) = 0,95²⁰ ≈ 0,3585. P(1) = 20·0,05·0,95¹⁹ ≈ 0,3774. P(kabul) ≈ 0,7358. Puanlama: model 2, P(0) 3, P(1) 3, sonuç 2. {{neden: Binom formülünde sıfır kusurlu olasılığını yaz ¦ Binom formülünde bir kusurlu olasılığını yaz}}
> p'ye karşı kabul olasılığının grafiği "işletim karakteristiği (OC) eğrisi"dir.

## zor

? coktan
Bir partide kusur oranı %5 ise, en az bir kusurlu görme olasılığının en az 0,9 olması için kaç parça incelenmelidir (bağımsız)?
* 45
- 20
- 30
- 44
- 90
> 1 − 0,95ⁿ ≥ 0,9 ⇒ n ≥ ln 0,1/ln 0,95 ≈ 44,9. {{neden: En az bir kusurlu olasılığını tümleyenle yazıp koşulu kur ¦ İki tarafın doğal logaritmasını alıp negatif sayıya bölerek yönü çevir}}

? coktan
X ~ B(8; 0,3) için en olası (mod) değer hangisidir?
- 1
* 2
- 3
- 4
- 2,4
> ⌊(n + 1)p⌋ = ⌊2,7⌋. {{neden: Binom dağılımının mod formülünü uygula}}

? coktan
X ve Y bağımsız, X ~ Poisson(2), Y ~ Poisson(3) ise X + Y'nin dağılımı nedir?
- Poisson(6)
- Poisson(2,5)
* Poisson(5)
- B(5; 0,5)
- Poisson(√13)
> Bağımsız Poisson'lar toplanır.

? coktan
N = 1000 parçanın 50'si kusurlu; 10 parça iade etmeden seçiliyor. Hiç kusurlu olmama olasılığı için binom yaklaşımı ne verir?
- 0,05
- 0,40
- 0,95
* 0,60
- 0,90
> 0,95¹⁰ ≈ 0,599 (hipergeometrik ≈ 0,597).

? coktan
Geometrik dağılımda (p) bir deney 3 kez başarısız olmuşsa, ilk başarı için en az 2 deneme daha gerekmesi olasılığı nedir?
- p²
- (1 − p)³
- (1 − p)⁵
- p(1 − p)
* 1 − p
> Belleksizlik: P(X > 1) = 1 − p.

? dy
Hipergeometrik dağılımın varyansı, aynı n ve p = K/N ile binom varyansından büyüktür.
= yanlış
> (N − n)/(N − 1) < 1 olduğundan küçüktür.

? klasik
Geometrik dağılımın belleksizlik özelliğini ispatlayınız: P(X > s + t | X > s) = P(X > t). Bir sistemin her gün bağımsız olarak 0,1 olasılıkla arızalandığı biliniyor; sistem 5 gündür sorunsuz çalışıyorsa önümüzdeki 3 günde de arızalanmama olasılığı nedir?
= P(X > k) = (1 − p)ᵏ (ilk k deneme başarısız). P(X > s + t | X > s) = P(X > s + t)/P(X > s) = (1 − p)^(s+t)/(1 − p)^s = (1 − p)^t = P(X > t). Uygulama: 0,9³ = 0,729 (geçmiş 5 gün önemsiz). Puanlama: P(X > k) 3, ispat 4, uygulama 3. {{neden:  ¦ Koşullu olasılık tanımını uygulayıp üslü ifadeleri sadeleştir ¦ Belleksizlik özelliğiyle yalnızca sonraki üç günü değerlendir}}
> Kesikli dağılımlar içinde belleksiz olan tek dağılım geometriktir.

? klasik
Binom dağılımı için E[X] = np ve Var(X) = np(1 − p) sonuçlarını, X'i n bağımsız Bernoulli değişkeninin toplamı olarak yazarak türetiniz.
= X = X₁ + … + Xₙ, Xᵢ ~ Bernoulli(p): E[Xᵢ] = p, E[Xᵢ²] = p ⇒ Var(Xᵢ) = p − p² = p(1 − p). Beklenen değerin doğrusallığı: E[X] = Σ E[Xᵢ] = np. Bağımsızlık ⇒ Var(X) = Σ Var(Xᵢ) = np(1 − p). Puanlama: Bernoulli momentleri 4, E 3, Var 3.
> Bağımsızlık yalnızca varyans adımında gereklidir.

? klasik
Bir uçağın 4 motoru var; her motor uçuş boyunca bağımsız olarak 0,9 olasılıkla çalışıyor ve uçak en az 2 motorla güvenle uçabiliyor. İki motorlu bir uçak en az 1 motorla uçabiliyorsa (her motor 0,9), hangi uçak daha güvenlidir?
= 4 motor: X ~ B(4; 0,9). P(X ≥ 2) = 1 − P(0) − P(1) = 1 − 0,0001 − 4·0,9·0,001 = 1 − 0,0001 − 0,0036 = 0,9963. 2 motor: P(Y ≥ 1) = 1 − 0,1² = 0,99. 4 motorlu uçak daha güvenlidir (0,9963 > 0,99). Puanlama: 4 motor 5, 2 motor 3, karşılaştırma 2. {{neden: Tümleyen kuralıyla sıfır ve bir çalışan motor olasılıklarını çıkar ¦ İki motorun da arızalanma olasılığını birden çıkar ¦ Güvenli uçuş olasılıklarını karşılaştırarak karar ver}}
> p düşerse sonuç tersine dönebilir; karşılaştırma p'ye bağlıdır.

? klasik
Bir partide kusur oranı %5'tir. (a) En az bir kusurlu bulma olasılığının en az 0,9 olması için kaç parça incelenmelidir? (b) n = 45 için kusurlu sayısının beklenen değeri ve P(X ≥ 1) nedir?
= (a) 1 − 0,95ⁿ ≥ 0,9 ⇒ 0,95ⁿ ≤ 0,1 ⇒ n ≥ ln 0,1/ln 0,95 = (−2,3026)/(−0,0513) ≈ 44,89 ⇒ n = 45. (b) E = 45·0,05 = 2,25. P(X ≥ 1) = 1 − 0,95⁴⁵ ≈ 1 − 0,0994 = 0,9006. Puanlama: (a) 6, (b) 4. {{neden: En az bir kusurlu olasılığını tümleyenle yazıp eşitsizliği kur ¦ Üslü terimi yalnız bırakıp eşitsizliği düzenle ¦ Doğal logaritma alıp negatif sayıya bölerken eşitsizliği çevir ¦ Örneklem sayısı tam olduğundan yukarı yuvarla ¦ Binom ortalaması için n ile p değerlerini çarp ¦ Hiç kusurlu olmama olasılığını birden çıkar}}
> Eşitsizlik yönü, logaritma negatif olduğundan bölmede değişir.

? klasik
Poisson dağılımının binomun limiti olduğunu gösteriniz: n → ∞, p = λ/n iken C(n, k)pᵏ(1 − p)ⁿ⁻ᵏ → e^(−λ)λᵏ/k!.
= C(n, k)(λ/n)ᵏ(1 − λ/n)ⁿ⁻ᵏ = (λᵏ/k!)·[n(n − 1)…(n − k + 1)/nᵏ]·(1 − λ/n)ⁿ·(1 − λ/n)^(−k). n → ∞: köşeli parantez → 1 (k sabit), (1 − λ/n)ⁿ → e^(−λ), (1 − λ/n)^(−k) → 1. Limit = e^(−λ)λᵏ/k!. Puanlama: yeniden yazma 4, üç limit 5, sonuç 1. {{neden: Kombinasyonu açıp çarpanlara ayır ve her çarpanın limitini al}}
> "Nadir olaylar yasası": çok sayıda küçük olasılıklı bağımsız denemenin toplamı Poisson'a yaklaşır.

## kolay

? klasik
Aşağıdaki durumlar için uygun dağılımı ve parametresini belirtiniz: (a) bir zar 12 kez atıldığında gelen 6 sayısı, (b) bir otoyolda bir saatte meydana gelen kaza sayısı (ortalama 0,3), (c) 52 kartlık desteden çekilen 5 karttaki as sayısı, (d) bir basketbolcunun (%70 isabet) ilk isabetine kadarki atış sayısı.
= (a) Binom B(12; 1/6). (b) Poisson(0,3). (c) Hipergeometrik N = 52, K = 4, n = 5. (d) Geometrik p = 0,7. Puanlama: her biri 2,5. {{neden: İadesiz kart çekimi olduğundan hipergeometrik dağılımı seç ¦ İlk isabete kadarki bağımsız atış sayısını geometrik dağılımla modelle}}
> Anahtar sorular: deneme sayısı sabit mi, iade var mı, aralıkta olay mı sayılıyor, ilk başarı mı bekleniyor?

## orta

? klasik
X ~ B(8; 0,3) için P(X = 0), P(X = 1), P(X = 2), P(X = 3) değerlerini hesaplayınız; en olası değeri (modu) belirleyiniz ve P(X ≤ 2)'yi bulunuz.
= P(0) = 0,7⁸ ≈ 0,0576. P(1) = 8·0,3·0,7⁷ ≈ 0,1977. P(2) = 28·0,09·0,7⁶ ≈ 0,2965. P(3) = 56·0,027·0,7⁵ ≈ 0,2541. Olasılıklar 2'ye kadar artıp sonra azalıyor ⇒ mod = 2 (kural: ⌊(n + 1)p⌋ = ⌊2,7⌋ = 2). P(X ≤ 2) ≈ 0,5518. Puanlama: dört olasılık 6, mod 2, birikimli 2. {{neden: Binom olasılık formülünü sıfır için uygula ¦ Binom olasılık formülünü bir için uygula ¦ Binom olasılık formülünü iki için uygula ¦ Binom olasılık formülünü üç için uygula ¦  ¦  ¦ İlk üç olasılığı topla}}
> Ardışık oran P(k + 1)/P(k) = [(n − k)/(k + 1)]·[p/(1 − p)] > 1 iken olasılıklar artar. {{neden: -}}

? klasik
Bir zar 12 kez atılıyor. X = gelen 6 sayısı. E[X], Var(X) ve P(X ≥ 2)'yi bulunuz.
= X ~ B(12; 1/6). E = 2, Var = 12·(1/6)(5/6) = 5/3 ≈ 1,667. P(0) = (5/6)¹² ≈ 0,1122; P(1) = 12·(1/6)(5/6)¹¹ ≈ 0,2692 ⇒ P(X ≥ 2) ≈ 1 − 0,3813 = 0,6187. Puanlama: E/Var 3, P(0) 2, P(1) 2, sonuç 3. {{neden: Binom beklenen değer ve varyans formüllerini uygula ¦ Hiç altı gelmeme olasılığını yaz ¦ Tam bir altı gelme olasılığını binom formülüyle yaz ¦ Sıfır ve bir olasılıklarının toplamını birden çıkar}}
> Beklenen değer 2 olsa da 2 veya daha fazla 6 gelme olasılığı yalnızca yaklaşık %62'dir.
