# 2. Hafta: Sonsuz Seriler ve Yakınsaklık Testleri

## kolay

? coktan
Σ (n = 1'den ∞'a) 3 (2/5)ⁿ serisinin toplamı nedir?
* 2
- 5
- 3
- 6/5
- 5/3
> İlk terim 6/5, oran 2/5: (6/5)/(3/5).

? coktan
Σ 1/nᵖ serisi hangi p değerleri için yakınsaktır?
- p ≥ 1
* p > 1
- p < 1
- p > 0
- Tüm p
> Harmonik seri (p = 1) ıraksaktır.

? coktan
Σ 1/(n(n + 1)) serisinin toplamı nedir?
- 1/2
- 2
* 1
- ∞
- ln 2
> Teleskopik: 1 − 1/(n + 1) → 1.

? coktan
Σ n/(2n + 1) serisi için hangisi doğrudur?
- Yakınsar, toplamı 1/2
- Oran testiyle yakınsar
- p-serisidir
* n. terim testine göre ıraksar
- Teleskopiktir
> Terimler 1/2'ye gider.

? coktan
0,272727… devirli ondalığının kesir karşılığı nedir?
- 27/100
- 27/90
- 2/7
- 9/33
* 3/11
> 27/99 = 3/11. {{neden: Devirli ondalığı geometrik seri toplamı olarak kesre çevirip sadeleştir}}

? dy
lim aₙ = 0 ise Σ aₙ serisi yakınsaktır.
= yanlış
> Harmonik seri karşı örnektir.

? klasik
Aşağıdaki geometrik serilerin yakınsaklığını inceleyiniz, yakınsak olanların toplamını bulunuz: (a) Σ (n ≥ 1) 3 (2/5)ⁿ (b) Σ (n ≥ 0) 2ⁿ/3ⁿ⁺¹ (c) Σ (n ≥ 1) 3ⁿ⁺¹/4ⁿ (d) Σ (n ≥ 0) (−3/2)ⁿ.
= (a) r = 2/5, ilk terim 6/5 ⇒ (6/5)/(3/5) = 2. (b) (1/3) Σ (2/3)ⁿ = (1/3) · 1/(1 − 2/3) = 1. (c) 3 Σ (3/4)ⁿ, ilk terim 3 · 3/4 = 9/4 ⇒ (9/4)/(1/4) = 9. (d) |r| = 3/2 ≥ 1 ⇒ ıraksak. Puanlama: her şık 2,5. {{neden: Ortak oranı ve başlangıç indisine göre ilk terimi belirle ¦ Geometrik seri toplam formülünü uygula ¦ Sabit çarpanı dışarı alıp geometrik seri toplam formülünü uygula ¦ Sabit çarpanı ayırıp ilk terimi ve ortak oranı belirle ¦ Geometrik seri toplam formülünü uygula ¦ Ortak oranın mutlak değerini kontrol et ¦ Mutlak oran birden büyük veya eşitse geometrik seri ıraksaktır}}
> Toplam = ilk terim / (1 − oran); ilk terimi indisin başlangıcına göre hesaplamaya dikkat.

? klasik
0,7777… ve 0,123123123… devirli ondalıklarını geometrik seri yardımıyla kesre çeviriniz.
= 0,777… = 7/10 + 7/100 + … = (7/10)/(1 − 1/10) = 7/9. 0,123123… = 123/1000 + 123/10⁶ + … = (123/1000)/(1 − 1/1000) = 123/999 = 41/333. Puanlama: her biri 5. {{neden: Ondalığı geometrik seri olarak açıp toplam formülünü uygula ¦ Üçlü devirli bloğu geometrik seri yapıp toplam formülünü uygula}}
> Devirli kısmı k basamaklıysa oran 10⁻ᵏ olur.

? klasik
Σ (n ≥ 1) 1/(n(n + 2)) serisinin kısmi toplamını kısmi kesirlere ayırarak bulunuz ve serinin toplamını hesaplayınız.
= 1/(n(n + 2)) = (1/2)(1/n − 1/(n + 2)). Sₙ = (1/2)[(1 − 1/3) + (1/2 − 1/4) + (1/3 − 1/5) + … + (1/n − 1/(n + 2))] = (1/2)(1 + 1/2 − 1/(n + 1) − 1/(n + 2)). n → ∞ ⇒ S = (1/2)(3/2) = 3/4. Puanlama: kısmi kesir 3, kısmi toplam 4, toplam 3. {{neden: Genel terimi kısmi kesirlere ayır ¦ Teleskopik toplamda ara terimleri birbirini götürecek biçimde sadeleştir ¦ Kısmi toplamın limitini al ¦ Sıfıra giden son terimleri atıp kalanı topla}}
> Teleskopikte iki adım atlayan terimlerde başta ve sonda ikişer terim kalır.

? klasik
n. terim testini ifade ediniz. Aşağıdaki serilere uygulayıp sonuç çıkıp çıkmadığını belirtiniz: (a) Σ n/(2n + 1) (b) Σ (1 + 1/n)ⁿ (c) Σ 1/n (d) Σ cos(1/n).
= Test: lim aₙ ≠ 0 (veya yoksa) seri ıraksaktır; lim aₙ = 0 ise test sonuç vermez. (a) aₙ → 1/2 ⇒ ıraksak. (b) aₙ → e ⇒ ıraksak. (c) aₙ → 0 ⇒ test sonuç vermez (seri aslında ıraksaktır). (d) cos(1/n) → 1 ⇒ ıraksak. Puanlama: ifade 2, her şık 2. {{neden:  ¦  ¦ Genel terimin limitini al ¦ Limit sıfırdan farklı olduğundan n'inci terim testini uygula ¦ Temel e limitini uygula ¦ Limit sıfırdan farklı olduğundan seri ıraksaktır ¦ Genel terimin limitini al ¦  ¦ Kosinüsün sürekliliğinden genel terimin limitini al ¦ Limit sıfırdan farklı olduğundan seri ıraksaktır}}
> Test yalnızca ıraksaklığı kanıtlayabilir.

? klasik
p-serisi teoremini ifade ediniz ve integral testiyle ispatlayınız. Σ 1/√n, Σ 1/n² ve Σ 1/n^1,001 serilerinin yakınsaklığını belirtiniz.
= Σ 1/nᵖ yakınsak ⇔ p > 1. f(x) = 1/xᵖ (p > 0) pozitif, sürekli, azalandır. p ≠ 1: ∫₁^b x⁻ᵖ dx = (b^(1 − p) − 1)/(1 − p) → p > 1 ise 1/(p − 1) (yakınsak), p < 1 ise ∞. p = 1: ln b → ∞. p ≤ 0 ise terimler 0'a gitmez ⇒ ıraksak. Σ 1/√n (p = 1/2) ıraksak, Σ 1/n² yakınsak, Σ 1/n^1,001 yakınsak (p > 1). Puanlama: ifade 2, ispat 5, örnekler 3. {{neden: İntegral testinin koşullarını sağlayan sürekli fonksiyonu tanımla ¦ Kuvvet kuralıyla integrali alıp üst sınırın sonsuza limitini incele ¦ Özel durumda logaritmik integrali alıp sonsuza limitini al ¦  ¦ n'inci terim testinden seri ıraksaktır ¦ Her seride p üssünü belirleyip p-serisi teoremini uygula}}
> p = 1,001 için toplam çok büyüktür ama sonludur.

? klasik
Doğrudan karşılaştırma testiyle aşağıdaki serilerin yakınsaklığını inceleyiniz: (a) Σ sin²n/n² (b) Σ ln n/n (c) Σ 1/(2ⁿ + n) (d) Σ 1/(n − 0,5) (n ≥ 1).
= (a) 0 ≤ sin²n/n² ≤ 1/n², Σ 1/n² yakınsak ⇒ yakınsak. (b) n ≥ 3 için ln n > 1 ⇒ ln n/n > 1/n, harmonik ıraksak ⇒ ıraksak. (c) 1/(2ⁿ + n) < 1/2ⁿ, geometrik yakınsak ⇒ yakınsak. (d) 1/(n − 0,5) > 1/n, harmonik ıraksak ⇒ ıraksak. Puanlama: her şık 2,5. {{neden: Sinüs karesini üstten sınırlayıp yakınsak p-serisiyle karşılaştır ¦ Doğrudan karşılaştırma testini uygula ¦ Logaritma için alt sınır belirle ¦ İki tarafı n'ye bölüp ıraksak harmonik seriyle karşılaştır ¦ Doğrudan karşılaştırma testini uygula ¦ Paydayı küçülterek yakınsak geometrik seriyle üstten sınırla ¦ Doğrudan karşılaştırma testini uygula ¦ Paydayı büyüterek ıraksak harmonik seriyle alttan sınırla ¦ Doğrudan karşılaştırma testini uygula}}
> Yakınsaklık için büyüğü yakınsak, ıraksaklık için küçüğü ıraksak bir seri bulunmalıdır.

? klasik
Oran testini ifade ediniz. Σ 3ⁿ/n!, Σ n²/3ⁿ ve Σ n!/2ⁿ serilerine uygulayınız.
= ρ = lim |aₙ₊₁/aₙ|: ρ < 1 yakınsak, ρ > 1 ıraksak, ρ = 1 sonuç yok. Σ 3ⁿ/n!: (3ⁿ⁺¹/(n + 1)!)(n!/3ⁿ) = 3/(n + 1) → 0 ⇒ yakınsak. Σ n²/3ⁿ: ((n + 1)²/n²)(1/3) → 1/3 ⇒ yakınsak. Σ n!/2ⁿ: (n + 1)/2 → ∞ ⇒ ıraksak. Puanlama: ifade 2, üç seri 8/3'er. {{neden:  ¦ Ardışık terimleri oranlayıp faktöriyel ve üsleri sadeleştir ¦ Oran birden küçük olduğundan seri yakınsaktır ¦ Ardışık terimleri oranlayıp polinom ve üstel çarpanları ayır ¦ Oran birden küçük olduğundan seri yakınsaktır ¦ Ardışık terimleri oranlayıp faktöriyel ve üsleri sadeleştir ¦ Oran birden büyük olduğundan seri ıraksaktır}}
> Faktöriyel içeren serilerde ilk tercih oran testidir.

## orta

? coktan
Σ n/(n² + 1) serisi için hangisi doğrudur?
* Iraksar (limit karşılaştırma, 1/n)
- Yakınsar (p = 2)
- Oran testi ρ < 1 verir
- Toplamı 1'dir
- Geometriktir
> aₙ ~ 1/n.

? coktan
Σ n!/nⁿ serisine oran testi uygulandığında ρ nedir?
- 0
* 1/e
- 1
- e
- ∞
> (n/(n + 1))ⁿ → 1/e.

? coktan
Σ (n/(2n + 1))ⁿ serisine kök testi uygulanırsa sonuç nedir?
- ρ = 1, sonuç yok
- ρ = 2, ıraksak
* ρ = 1/2, yakınsak
- ρ = 0, yakınsak
- ρ = e, ıraksak
> n. kök n/(2n + 1) → 1/2.

? coktan
Σ 1/(n ln n) (n ≥ 2) serisi için hangisi doğrudur?
- p-serisi olarak yakınsar
- Oran testiyle yakınsar
- Karşılaştırmayla yakınsar
* İntegral testine göre ıraksar
- Toplamı 1/ln 2'dir
> ∫ dx/(x ln x) = ln(ln x) → ∞. {{neden: Değişken değiştirmeyle integrali alıp integral testini uygula}}

? coktan
Σ ln((n + 1)/n) serisi için hangisi doğrudur?
- Terimler 0'a gittiği için yakınsar
- Toplamı 1'dir
- Toplamı ln 2'dir
- Geometriktir
* Kısmi toplamlar ln(n + 1) olduğundan ıraksar
> Teleskopik ama ıraksak.

? dy
Σ 1/n² serisine oran testi uygulandığında test sonuç vermez.
= doğru
> ρ = lim n²/(n + 1)² = 1. {{neden: Ardışık terim oranının limiti bir çıktığı için test sonuç vermez}}

? klasik
Limit karşılaştırma testiyle aşağıdaki serilerin yakınsaklığını inceleyiniz; karşılaştırma serisini ve limiti açıkça yazınız: (a) Σ (2n + 1)/(n³ + 5) (b) Σ n/(n² + 1) (c) Σ 1/√(n³ + 1) (d) Σ (n² + n)/(√(n⁷) + 1).
= (a) bₙ = 1/n²: aₙ/bₙ = (2n³ + n²)/(n³ + 5) → 2 ⇒ yakınsak. (b) bₙ = 1/n: n²/(n² + 1) → 1 ⇒ ıraksak. (c) bₙ = 1/n^(3/2): n^(3/2)/√(n³ + 1) → 1 ⇒ yakınsak. (d) Baskın terim n²/n^(7/2) = 1/n^(3/2): oran → 1 ⇒ yakınsak. Puanlama: her şık 2,5. {{neden: Baskın derecelerden p-serisi seçip oran limitini al ¦ Limit sonlu ve pozitif olduğundan bₙ ile aynı davranır ¦ Harmonik seriyle oranlayıp limitini al ¦ Limit sonlu ve pozitif olduğundan harmonik seri gibi ıraksar ¦ Baskın kuvvetle p-serisi seçip oran limitini al ¦ Karşılaştırma p-serisi yakınsak ve oran limiti pozitif sonludur ¦ Pay ve paydanın baskın kuvvetlerini oranlayıp limit karşılaştırma yap ¦ Seçilen p-serisi yakınsak olduğundan seri de yakınsaktır}}
> Karşılaştırma serisi, pay ve paydanın en yüksek dereceli terimlerinin oranıdır.

? klasik
İntegral testinin koşullarını yazınız. Σ (n ≥ 2) 1/(n ln n) ve Σ (n ≥ 2) 1/(n ln² n) serilerinin yakınsaklığını integral testiyle inceleyiniz.
= Koşullar: f(x) sürekli, pozitif ve (bir noktadan sonra) azalan; aₙ = f(n). (1) u = ln x: ∫₂^b dx/(x ln x) = ln(ln b) − ln(ln 2) → ∞ ⇒ seri ıraksak. (2) ∫₂^b dx/(x ln² x) = [−1/ln x]₂^b = 1/ln 2 − 1/ln b → 1/ln 2 ⇒ seri yakınsak. (İntegralin değeri serinin toplamı değildir.) Puanlama: koşullar 3, iki seri 3,5'er. {{neden: Değişken değiştirip genelleştirilmiş integralin limitini al ¦ İntegral ıraksak olduğundan integral testiyle seri de ıraksaktır ¦ Aynı değişken değiştirmeyle kuvvet kuralından integrali al ¦ İntegral sonlu olduğundan integral testiyle seri de yakınsaktır}}
> ln'nin küçük bir kuvvet farkı bile yakınsaklığı değiştirir.

? klasik
Kök testini ifade ediniz. Σ (n/(2n + 1))ⁿ, Σ (1 + 1/n)^(−n²) ve Σ 2ⁿ/n³ serilerinin yakınsaklığını kök testiyle (veya uygun testle) inceleyiniz.
= ρ = lim |aₙ|^(1/n); ρ < 1 yakınsak, ρ > 1 ıraksak, ρ = 1 sonuç yok. (1) n/(2n + 1) → 1/2 < 1 ⇒ yakınsak. (2) (1 + 1/n)^(−n) → 1/e < 1 ⇒ yakınsak. (3) 2/n^(3/n) → 2/1 = 2 > 1 ⇒ ıraksak (terimler zaten ∞'a gider). Puanlama: ifade 2, üç seri 8/3'er. {{neden:  ¦  ¦ n'inci kökü alıp baskın katsayılarla limite geç ¦ Kök testi limiti birden küçüktür ¦ n'inci kökü alıp temel e limitini uygula ¦ Kök testi limiti birden küçüktür ¦ n'inci kökü alıp n'inci kök n limitini uygula ¦ Kök testi limiti birden büyüktür}}
> n^(1/n) → 1 sonucu kök testinde sürekli kullanılır.

? klasik
Σ 1/n² serisinin ilk 10 teriminin toplamı S₁₀ ≈ 1,5498'dir. İntegral testindeki kalan tahminini kullanarak S − S₁₀ için alt ve üst sınır bulunuz; S için bir aralık veriniz ve π²/6 ≈ 1,6449 ile karşılaştırınız.
= ∫₁₁^∞ dx/x² ≤ R₁₀ ≤ ∫₁₀^∞ dx/x² ⇒ 1/11 ≤ R₁₀ ≤ 1/10 ⇒ 0,0909 ≤ R₁₀ ≤ 0,1. S ∈ [1,5498 + 0,0909; 1,5498 + 0,1] = [1,6407; 1,6498]. π²/6 ≈ 1,6449 bu aralıktadır ✓. Puanlama: sınırlar 4, aralık 4, karşılaştırma 2. {{neden: İntegral testinin kalan tahmin eşitsizliğini yaz ¦ Genelleştirilmiş integralleri kuvvet kuralıyla değerlendir ¦ Kalan sınırlarını verilen kısmi toplama ekle ¦ }}
> Aralığın ortası (≈ 1,6453) gerçek değere çok yakındır.

? klasik
Σ (n ≥ 2) 4/(n² − 1) serisinin toplamını bulunuz.
= 4/(n² − 1) = 4/((n − 1)(n + 1)) = 2(1/(n − 1) − 1/(n + 1)). Sₙ = 2[(1 − 1/3) + (1/2 − 1/4) + (1/3 − 1/5) + … + (1/(n − 1) − 1/(n + 1))] = 2(1 + 1/2 − 1/n − 1/(n + 1)) → 2 · 3/2 = 3. Puanlama: kısmi kesir 3, kısmi toplam 4, toplam 3. {{neden: Paydayı iki kare farkıyla çarpanlarına ayırıp kısmi kesirlere böl ¦ Teleskopik toplamda ara terimleri götürüp n sonsuza giderken limite geç}}
> Seri n = 1'den başlasaydı ilk terim tanımsız olurdu.

? klasik
Bir top 10 m yükseklikten bırakılmaktadır; her yere çarpışta düştüğü yüksekliğin 3/4'ü kadar yükselmektedir. Topun durana kadar aldığı toplam düşey yolu bulunuz.
= İlk düşüş 10 m. Sonra her sıçrama yukarı ve aşağı aynı yolu gider: yükseklikler 7,5; 5,625; … ⇒ toplam = 10 + 2 Σ (n ≥ 1) 10 (3/4)ⁿ = 10 + 2 · (7,5/(1 − 3/4)) = 10 + 2 · 30 = 70 m. Puanlama: seri kurulumu 5, toplam 5. {{neden: İlk düşüşe iniş-çıkış geometrik serisinin toplamını ekle}}
> Sonsuz sayıda sıçrama olsa da toplam yol sonludur.

## zor

? coktan
Σ (1 − cos(1/n)) serisi için hangisi doğrudur?
* 1/(2n²) ile limit karşılaştırmadan yakınsar
- n. terim testiyle ıraksar
- 1/n ile karşılaştırmadan ıraksar
- Oran testi ρ = 1/2 verir
- Toplamı 1'dir
> 1 − cos x ≈ x²/2. {{neden: Küçük açı yaklaşımıyla karşılaştırma p-serisini belirle}}

? coktan
Σ 1/n^(1 + 1/n) serisi için hangisi doğrudur?
- p > 1 olduğu için yakınsar
* 1/n ile limit karşılaştırmadan ıraksar
- Oran testiyle yakınsar
- Kök testiyle yakınsar
- Geometriktir
> aₙ/(1/n) = 1/n^(1/n) → 1; üs sabit değildir.

? coktan
Σ n/2ⁿ serisinin toplamı nedir?
- 1
- 4
* 2
- 1/2
- ∞
> Σ n xⁿ = x/(1 − x)², x = 1/2. {{neden: Türevlenmiş geometrik seri formülünde verilen oranı yerine koy}}

? coktan
Σ ln n / n² serisi için hangisi doğrudur?
- Iraksar (1/n ile karşılaştırma)
- Oran testi ρ < 1 verir
- n. terim testiyle ıraksar
* Yakınsar (ör. 1/n^(3/2) ile karşılaştırma)
- Kök testi ρ > 1 verir
> ln n < n^(1/2) (büyük n) ⇒ aₙ < 1/n^(3/2).

? coktan
Hem Σ aₙ hem Σ bₙ ıraksaksa Σ (aₙ + bₙ) için hangisi kesinlikle doğrudur?
- Iraksar
- Yakınsar
- Toplamı 0'dır
- Geometriktir
* Yakınsayabilir de ıraksayabilir de
> aₙ = 1, bₙ = −1 ⇒ toplam seri 0'a yakınsar. {{neden: İki ıraksak serinin toplamının yakınsayabildiğine karşı örnek seç ¦ Terimler birbirini sıfırladığı için toplam seri yakınsaktır}}

? dy
Σ aₙ yakınsak ve Σ bₙ ıraksak ise Σ (aₙ + bₙ) ıraksaktır.
= doğru
> Yakınsak olsaydı Σ bₙ = Σ (aₙ + bₙ) − Σ aₙ de yakınsak olurdu.

? klasik
Aşağıdaki serilerin yakınsaklığını, kullandığınız testi gerekçelendirerek belirleyiniz: (a) Σ sin(1/n) (b) Σ (1 − cos(1/n)) (c) Σ ln n / n² (d) Σ 1/n^(1 + 1/n).
= (a) bₙ = 1/n: sin(1/n)/(1/n) → 1 ⇒ ıraksak (limit karşılaştırma). (b) bₙ = 1/n²: (1 − cos(1/n))/(1/n²) → 1/2 ⇒ yakınsak. (c) ln n/n² ÷ 1/n^(3/2) = ln n/√n → 0 ve Σ 1/n^(3/2) yakınsak ⇒ yakınsak (limit 0 hâlinde büyük seri yakınsaksa küçük de yakınsar); ya da integral testi: ∫ ln x/x² dx sonludur. (d) bₙ = 1/n: (1/n^(1 + 1/n))/(1/n) = 1/n^(1/n) → 1 ⇒ ıraksak. Puanlama: her şık 2,5. {{neden: Harmonik seriyle oranlayıp temel trigonometrik limiti uygula ¦  ¦ Yakınsak p-serisiyle oranlayıp küçük açı limitini uygula ¦ Limit karşılaştırma testinden seri yakınsaktır ¦ Daha büyük yakınsak p-serisiyle oranlayıp büyüme hızından limiti al ¦ Harmonik seriyle oranlayıp n'inci kök n limitini uygula ¦ Limit karşılaştırma testinden seri ıraksaktır}}
> (d) bir tuzaktır: her terimde üs 1'den büyük ama 1'e gittiği için p-serisi kuralı uygulanamaz.

? klasik
|x| < 1 için Σ (n ≥ 0) xⁿ = 1/(1 − x) eşitliğinin türevini alarak Σ (n ≥ 1) n xⁿ⁻¹ = 1/(1 − x)² olduğunu kabul ediniz. Bu sonucu kullanarak Σ n/2ⁿ ve Σ n/3ⁿ toplamlarını bulunuz. Σ n/2ⁿ'nin yakınsadığını oran testiyle doğrulayınız.
= Σ n xⁿ = x · Σ n xⁿ⁻¹ = x/(1 − x)². x = 1/2: (1/2)/(1/4) = 2. x = 1/3: (1/3)/(4/9) = 3/4. Oran: ((n + 1)/2ⁿ⁺¹)(2ⁿ/n) = (n + 1)/(2n) → 1/2 < 1 ⇒ yakınsak. Puanlama: formül 3, iki toplam 2 + 2, oran testi 3. {{neden: Verilen türevli seri eşitliğinin iki tarafını x ile çarp ¦ Elde edilen formülde x yerine ortak oranı koy ¦ Elde edilen formülde x yerine ortak oranı koy ¦ Ardışık terimleri oranlayıp üsleri sadeleştirerek limite geç ¦ Oran testi limiti birden küçüktür}}
> Kuvvet serilerinin terim terim türevi 4. haftada gerekçelendirilecektir.

? klasik
Σ aₙ, aₙ = (2ⁿ + 3ⁿ)/6ⁿ serisinin toplamını bulunuz. Ayrıca Σ bₙ, bₙ = (2ⁿ + 3ⁿ)/5ⁿ serisinin yakınsaklığını inceleyiniz.
= aₙ = (1/3)ⁿ + (1/2)ⁿ. n ≥ 1: Σ (1/3)ⁿ = (1/3)/(2/3) = 1/2; Σ (1/2)ⁿ = 1 ⇒ toplam 3/2. bₙ = (2/5)ⁿ + (3/5)ⁿ, iki geometrik seri de yakınsak ⇒ toplam (2/5)/(3/5) + (3/5)/(2/5) = 2/3 + 3/2 = 13/6 (n ≥ 1). Puanlama: (a) 5, (b) 5. {{neden: Payı iki geometrik terimin toplamı olarak ayır ¦ İlk geometrik seriye toplam formülünü uygula ¦ İkinci geometrik seriye toplam formülünü uygula ¦ İki toplamı birleştir, sonra bₙ'yi de iki geometrik seriye ayır ¦ Her iki geometrik serinin toplam formülünü uygulayıp topla}}
> Yakınsak serilerin toplamı terim terim alınabilir.

? klasik
Σ (n ≥ 1) 1/(n² + 3n + 2) ve Σ (n ≥ 1) 1/((2n − 1)(2n + 1)) serilerinin toplamlarını bulunuz.
= (1) n² + 3n + 2 = (n + 1)(n + 2) ⇒ 1/(n + 1) − 1/(n + 2) ⇒ Sₙ = 1/2 − 1/(n + 2) → 1/2. (2) 1/((2n − 1)(2n + 1)) = (1/2)(1/(2n − 1) − 1/(2n + 1)) ⇒ Sₙ = (1/2)(1 − 1/(2n + 1)) → 1/2. Puanlama: her biri 5. {{neden: Paydayı çarpanlarına ayır ¦ Kesri kısmi kesirlere ayır ¦ Teleskopik toplamda ara terimleri götürüp n sonsuza giderken limite geç ¦ Genel terimi kısmi kesirlere ayır ¦ Teleskopik toplamda ara terimleri götürüp limite geç}}
> (1) n = 0'dan başlasaydı toplam 1 olurdu.

? klasik
Harmonik serinin ıraksak olduğunu, terimleri gruplayarak (Oresme yöntemi) gösteriniz: 1 + 1/2 + (1/3 + 1/4) + (1/5 + … + 1/8) + … . Ayrıca S₂ᵏ ≥ 1 + k/2 eşitsizliğini kullanarak kısmi toplamın 10'u aşması için yeterli terim sayısını bulunuz.
= Her parantez grubunda 2ᵏ⁻¹ terim vardır ve her terim grubun son terimi olan 1/2ᵏ'den büyük veya eşittir ⇒ her grup ≥ 2ᵏ⁻¹/2ᵏ = 1/2. Böylece S₂ᵏ ≥ 1 + k/2 → ∞ ⇒ ıraksak. 1 + k/2 ≥ 10 ⇒ k ≥ 18 ⇒ n = 2¹⁸ = 262.144 terim yeterlidir (gerçekte yaklaşık 12.367 terim yeter, çünkü Sₙ ≈ ln n + 0,577). Puanlama: gruplama 5, eşitsizlik 2, terim sayısı 3. {{neden: Gruptaki terim sayısını en küçük terimle çarp ¦ k adet grubun alt sınırlarını ilk terime ekle ¦ Kısmi toplamlar sınırsız büyüdüğü için seri ıraksaktır ¦ Alt sınırın istenen hedef değeri aşması için eşitsizlik kur ¦ Eşitsizlikten k'yi yalnız bırak ¦ Bulunan k değerini grup indisinde yerine koy}}
> Harmonik seri çok yavaş, logaritmik hızla büyür.

? klasik
Σ aₙ ve Σ bₙ pozitif terimli seriler olsun ve lim aₙ/bₙ = 0 olsun. Σ bₙ yakınsak ise Σ aₙ'nin yakınsak olduğunu gösteriniz. Bu sonucu Σ (ln n)²/n² serisine uygulayınız. Σ bₙ ıraksak ise Σ aₙ hakkında ne söylenebilir? Bir örnekle açıklayınız.
= lim aₙ/bₙ = 0 ⇒ bir N'den sonra aₙ/bₙ < 1 ⇒ aₙ < bₙ; doğrudan karşılaştırmadan Σ aₙ yakınsak. Uygulama: bₙ = 1/n^(3/2), aₙ/bₙ = (ln n)²/√n → 0 (ln'in her kuvveti n'nin her pozitif kuvvetinden yavaş büyür), Σ bₙ yakınsak ⇒ Σ (ln n)²/n² yakınsak. Σ bₙ ıraksaksa sonuç çıkmaz: bₙ = 1/n, aₙ = 1/n² (oran → 0, Σ aₙ yakınsak) ile aₙ = 1/(n ln n) (oran → 0, Σ aₙ ıraksak) örnekleri iki durumun da mümkün olduğunu gösterir. Puanlama: ispat 4, uygulama 3, ıraksak durumu 3. {{neden:  ¦ ε yerine bir seçerek limit tanımını uygula ¦ İki tarafı pozitif bₙ ile çarp}}
> Limit karşılaştırmanın 0 ve ∞ uç durumları tek yönlü sonuç verir.

## orta

? klasik
Aşağıdaki serilerin her biri için en uygun testi seçip yakınsaklık kararını gerekçeleriyle veriniz: (a) Σ 5ⁿ/(n · 4ⁿ) (b) Σ (n + 1)!/(3ⁿ n!) (c) Σ 1/(n² + n + 1) (d) Σ n³ e^(−n⁴).
= (a) Oran: ((5ⁿ⁺¹/((n + 1)4ⁿ⁺¹))·(n 4ⁿ/5ⁿ)) = (5/4) · n/(n + 1) → 5/4 > 1 ⇒ ıraksak (terimler de ∞'a gider). (b) (n + 1)!/n! = n + 1 ⇒ aₙ = (n + 1)/3ⁿ; oran ((n + 2)/(n + 1))(1/3) → 1/3 < 1 ⇒ yakınsak. (c) 1/(n² + n + 1) < 1/n² ⇒ doğrudan karşılaştırmayla yakınsak. (d) İntegral testi: f(x) = x³e^(−x⁴) pozitif ve (x ≥ 1 için) azalan; ∫₁^∞ x³e^(−x⁴) dx = [−e^(−x⁴)/4]₁^∞ = 1/(4e) sonlu ⇒ yakınsak. Puanlama: her şık 2,5. {{neden: Ardışık terimleri oranlayıp üstel terimleri sadeleştirerek limite geç ¦ Oran testi limiti birden büyüktür ¦ Pay ve paydadaki faktöriyelleri sadeleştir ¦ Sadeleştirilmiş genel terimi yaz ¦ Ardışık terimleri oranlayıp limite geç ¦ Oran testi limiti birden küçüktür ¦ Paydayı küçülterek yakınsak p-serisiyle üstten sınırla ¦  ¦ İntegral testi için sürekli fonksiyonun koşullarını doğrula ¦ Üstteki kuvvete değişken değiştirerek genelleştirilmiş integrali al ¦ İntegral sonlu olduğundan integral testiyle seri yakınsaktır}}
> Bir seri için birden fazla test işe yarayabilir; en kısa gerekçeyi veren seçilmelidir.
