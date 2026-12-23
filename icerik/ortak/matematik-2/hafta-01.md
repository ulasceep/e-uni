# 1. Hafta: Diziler

## kolay

? coktan
aₙ = (3n² + 2n)/(5n² − 1) dizisinin limiti nedir?
* 3/5
- 0
- 2/5
- 1
- ∞
> Pay ve paydayı n²'ye bölün.

? coktan
aₙ = (1 + 2/n)ⁿ dizisinin limiti nedir?
- 1
* e²
- 2
- e
- ∞
> (1 + x/n)ⁿ → eˣ.

? coktan
Aşağıdaki dizilerden hangisi ıraksaktır?
- 1/n
- (0,9)ⁿ
* (−1)ⁿ
- (sin n)/n
- n^(1/n)
> −1 ve 1 arasında salınır.

? coktan
aₙ = n^(1/n) dizisinin limiti nedir?
- 0
- e
- n
* 1
- ∞
> ln aₙ = (ln n)/n → 0. {{neden: İki tarafın doğal logaritmasını alıp üstel fonksiyonla limite geç}}

? coktan
a₁ = 1, aₙ₊₁ = 2aₙ + 1 özyinelemeli dizisinin 4. terimi nedir?
- 7
- 9
- 31
- 8
* 15
> 1, 3, 7, 15.

? dy
Yakınsak her dizi sınırlıdır.
= doğru
> Tersi doğru değildir: (−1)ⁿ sınırlı ama ıraksaktır.

? klasik
Aşağıdaki dizilerin limitlerini bulunuz: (a) aₙ = (3n² + 2n)/(5n² − 1) (b) bₙ = (2n + 1)/√(4n² + n) (c) cₙ = (n³ + 1)/(2n² + 5).
= (a) n²'ye bölünür: (3 + 2/n)/(5 − 1/n²) → 3/5. (b) Payı ve paydayı n'ye bölünce (2 + 1/n)/√(4 + 1/n) → 2/2 = 1. (c) Payın derecesi büyük: n²'ye bölünce (n + 1/n²)/(2 + 5/n²) → ∞ ⇒ ıraksak. Puanlama: (a) 3, (b) 4, (c) 3. {{neden: Pay ve paydayı en yüksek dereceye böl, sıfıra giden terimleri at ¦ n'yi karekök içine karesiyle al, sıfıra giden terimleri at ¦ Paydanın en yüksek derecesine böl, pay sonsuza giderken payda sabit kalır ¦ Sonlu bir limite gitmediği için dizi ıraksaktır}}
> Rasyonel dizilerde pay ve paydanın en yüksek dereceli terimleri karşılaştırılır.

? klasik
aₙ = √(n² + 3n) − n dizisinin limitini eşlenikle çarparak bulunuz. Aynı yöntemle bₙ = √n (√(n + 1) − √n) dizisinin limitini hesaplayınız.
= aₙ = (n² + 3n − n²)/(√(n² + 3n) + n) = 3n/(√(n² + 3n) + n) = 3/(√(1 + 3/n) + 1) → 3/2. bₙ = √n · 1/(√(n + 1) + √n) = 1/(√(1 + 1/n) + 1) → 1/2. Puanlama: (a) 5, (b) 5. {{neden: Eşlenikle çarpıp iki kare farkını uygula, sonra pay ve paydayı n'ye böl ¦ Eşlenikle çarpıp iki kare farkını kullan, sonra pay ve paydayı karekök n'ye böl}}
> ∞ − ∞ belirsizliğinde kökler eşlenikle kaldırılır.

? klasik
Sıkıştırma teoremini ifade ediniz. Teoremi kullanarak lim (sin n)/n ve lim cos(nπ)/n limitlerini bulunuz.
= Teorem: her n ≥ N için bₙ ≤ aₙ ≤ cₙ ve lim bₙ = lim cₙ = L ise lim aₙ = L. −1 ≤ sin n ≤ 1 ⇒ −1/n ≤ (sin n)/n ≤ 1/n; iki uç da 0'a gider ⇒ limit 0. cos(nπ) = (−1)ⁿ ⇒ |cos(nπ)/n| = 1/n → 0 ⇒ limit 0 (|aₙ| → 0 ⇒ aₙ → 0). Puanlama: ifade 3, iki limit 3,5'er. {{neden: Sinüs fonksiyonunun sınırlılığından eşitsizliği kur ¦ Eşitsizliğin her tarafını pozitif n'ye böl ¦ Sıkıştırma teoreminden limiti yaz, kosinüsü tek ve çift n'ye göre sadeleştir ¦ Mutlak değer alarak işaret değişimini kaldır ¦ }}
> Sınırlı bir dizi ile sıfıra giden bir dizinin çarpımı sıfıra gider.

? klasik
lim (ln n)/n ve lim n³/2ⁿ limitlerini, ilgili fonksiyonlara L'Hôpital kuralı uygulayarak bulunuz. Bu sonuçların dizi limitlerine neden aktarılabildiğini açıklayınız.
= f(x) = ln x / x: ∞/∞ ⇒ (1/x)/1 → 0. g(x) = x³/2ˣ: üç kez L'Hôpital ⇒ 3x²/(2ˣ ln 2) → 6x/(2ˣ ln² 2) → 6/(2ˣ ln³ 2) → 0. lim (x→∞) f(x) = L ise f'nin tam sayılardaki değerleri olan aₙ = f(n) dizisi de L'ye gider; L'Hôpital doğrudan dizilere (türevlenemeyen n'ye) değil, sürekli değişkenli fonksiyona uygulanır. Puanlama: iki limit 3 + 4, açıklama 3. {{neden: Sürekli değişkenli fonksiyon tanımlayıp belirsizlik türünü belirle ¦ Pay ve paydanın ayrı ayrı türevini alarak L'Hôpital kuralını uygula}}
> Üstel fonksiyon her polinomdan hızlı büyür.

? klasik
aₙ = n/(n² + 1) dizisinin monoton ve sınırlı olduğunu gösteriniz; limitini bulunuz. İlk beş terimi yazarak sonucunuzu kontrol ediniz.
= f(x) = x/(x² + 1) ⇒ f'(x) = (x² + 1 − 2x²)/(x² + 1)² = (1 − x²)/(x² + 1)² ≤ 0 (x ≥ 1) ⇒ dizi azalan. Sınırlılık: 0 < aₙ ≤ a₁ = 1/2. Monoton sınırlı ⇒ yakınsak; limit (1/n)/(1 + 1/n²) → 0. Terimler: 1/2, 2/5, 3/10, 4/17, 5/26 (azalan ✓). Puanlama: monotonluk 4, sınırlılık 2, limit 2, terimler 2. {{neden: Azalanlığı türevle incelemek için sürekli fonksiyon tanımla ¦ Bölüm türevini al ve işaretini incele ¦ Türev negatif veya sıfır olduğundan dizi azalandır ¦ Terimler pozitif ve azalan olduğu için ilk terim üst sınırdır ¦  ¦ Monoton yakınsaklık teoremini uygula, pay ve paydayı n kareye böl}}
> Monotonluğu göstermek için f'(x)'in işareti, aₙ₊₁ − aₙ farkı veya aₙ₊₁/aₙ oranı kullanılabilir.

? klasik
(a) rⁿ dizisinin r'ye göre yakınsaklığını tartışınız. (b) aₙ = (2ⁿ + 3ⁿ)/4ⁿ ve bₙ = (5ⁿ + 2 · 3ⁿ)/(5ⁿ⁺¹ + 1) dizilerinin limitlerini bulunuz.
= (a) |r| < 1 ⇒ 0; r = 1 ⇒ 1; r > 1 ⇒ ∞ (ıraksak); r = −1 ⇒ ±1 salınır (ıraksak); r < −1 ⇒ işaret değiştirerek büyür (ıraksak). (b) aₙ = (1/2)ⁿ + (3/4)ⁿ → 0 + 0 = 0. bₙ: 5ⁿ'e bölünce (1 + 2(3/5)ⁿ)/(5 + 5⁻ⁿ) → 1/5. Puanlama: (a) 4, (b) 3 + 3. {{neden:  ¦ Tabanın mutlak değeri birden küçükse kuvvet sıfıra gider ¦ Birin tüm kuvvetleri birdir ¦ Birden büyük tabanın kuvveti sınırsız büyür ¦ Tek ve çift kuvvetler farklı işaret verir ¦ Mutlak değer büyürken işaret her adımda değişir ¦ Kesri ayırıp en büyük üstel tabana böl, birden küçük tabanlı kuvvetleri sıfırla}}
> Üstel ifadelerde en büyük tabana bölmek baskın terimi ortaya çıkarır.

? klasik
ε–N tanımını kullanarak lim (2n + 1)/(n + 3) = 2 olduğunu ispatlayınız. ε = 0,01 için uygun bir N değeri bulunuz.
= |aₙ − 2| = |(2n + 1 − 2n − 6)/(n + 3)| = 5/(n + 3). 5/(n + 3) < ε ⇔ n + 3 > 5/ε ⇔ n > 5/ε − 3. N ≥ 5/ε − 3 seçilirse her n > N için |aₙ − 2| < ε ⇒ limit 2. ε = 0,01: n > 500 − 3 = 497 ⇒ N = 497 (n ≥ 498 için sağlanır). Puanlama: fark ifadesi 3, N seçimi ve sonuç 4, sayısal N 3. {{neden: Payda eşitleyip n pozitif olduğundan mutlak değeri kaldır ¦ Eşitsizlikte n'yi yalnız bırakıp N eşiğini buna göre seç ¦ Verilen ε değerini bulduğun eşitsizlikte yerine koy ¦ }}
> İspatta önce |aₙ − L| sadeleştirilir, sonra n için çözülür.

## orta

? coktan
aₙ = (1 − 1/n)^(2n) dizisinin limiti nedir?
* e⁻²
- 1
- e²
- e⁻¹
- 0
> (1 + x/n)ⁿ ile x = −1, üs 2n ⇒ (e⁻¹)². {{neden: Üssü temel e limit kalıbına uyacak biçimde düzenle ¦ Temel e limitini uygulayıp üssün üssünü al}}

? coktan
aₙ = (2ⁿ + 3ⁿ)^(1/n) dizisinin limiti nedir?
- 2
* 3
- 5
- 1
- ∞
> 3 · ((2/3)ⁿ + 1)^(1/n) → 3.

? coktan
a₁ = √2, aₙ₊₁ = √(2 + aₙ) dizisinin limiti nedir?
- √2
- 1
* 2
- 4
- Iraksaktır
> L = √(2 + L) ⇒ L = 2. {{neden: Özyineleme bağıntısında her iki tarafın limitini al ¦ Karesini alıp ikinci derece denklemin pozitif kökünü seç}}

? coktan
aₙ = n!/nⁿ dizisinin limiti nedir?
- 1
- 1/e
- e
* 0
- ∞
> 0 < aₙ ≤ 1/n. {{neden: Sıkıştırma teoremi için faktöriyeli n kuvvetiyle terim terim karşılaştır}}

? coktan
aₙ = n sin(1/n) dizisinin limiti nedir?
- 0
- π
- ∞
- Yoktur
* 1
> x = 1/n ⇒ (sin x)/x → 1. {{neden: Sıfıra giden yeni değişken tanımla ¦ Temel trigonometrik limiti uygula}}

? dy
Sınırlı her dizi yakınsaktır.
= yanlış
> (−1)ⁿ sınırlı ama ıraksaktır; monotonluk da gerekir.

? klasik
Aşağıdaki 1^∞ belirsizliklerinin limitlerini bulunuz: (a) (1 − 1/n)^(2n) (b) (n/(n + 2))ⁿ (c) (1 + 1/(2n))^(3n) (d) (n²/(n² + 1))^(n²).
= (a) [(1 − 1/n)ⁿ]² → (e⁻¹)² = e⁻². (b) n/(n + 2) = 1 − 2/(n + 2); ln aₙ = n ln(1 − 2/(n + 2)) ≈ −2n/(n + 2) → −2 ⇒ e⁻². (c) [(1 + 1/(2n))^(2n)]^(3/2) → e^(3/2). (d) n²/(n² + 1) = 1 − 1/(n² + 1); m = n² ⇒ (1 − 1/(m + 1))^m → e⁻¹. Puanlama: her şık 2,5. {{neden: Üssü ayırıp temel e limitini uygula ¦ Polinom bölmesiyle kesri tam kısım ve kalan olarak yaz ¦ Doğal logaritma alıp küçük argüman yaklaşımını uygula ¦ Logaritmadan kurtulmak için üstel fonksiyona geç ¦ Üssü tabandaki paydaya uyacak biçimde ayırıp temel e limitini uygula ¦ Payı payda cinsinden yazıp kesri ayır ¦ İfadeyi sadeleştirmek için değişken değiştir ¦ Temel e limitini uygula}}
> Genel kural: aₙ → 1 ve bₙ → ∞ ise aₙ^bₙ → e^(lim bₙ(aₙ − 1)).

? klasik
a₁ = √2, aₙ₊₁ = √(2 + aₙ) dizisinin (a) her n için aₙ < 2 olduğunu, (b) artan olduğunu tümevarımla gösteriniz ve (c) limitini bulunuz.
= (a) a₁ = √2 < 2. aₙ < 2 ise aₙ₊₁ = √(2 + aₙ) < √4 = 2 ✓. (b) a₂ = √(2 + √2) > √2 = a₁. aₙ₊₁ > aₙ ise aₙ₊₂ = √(2 + aₙ₊₁) > √(2 + aₙ) = aₙ₊₁ ✓. (c) Monoton ve sınırlı ⇒ yakınsak, limit L. L = √(2 + L) ⇒ L² − L − 2 = 0 ⇒ (L − 2)(L + 1) = 0; aₙ > 0 olduğundan L = 2. Puanlama: (a) 3, (b) 4, (c) 3. {{neden: Tümevarımın başlangıç adımını doğrula ¦ Tümevarım hipotezini özyineleme bağıntısında yerine koy ¦ Artanlık için tümevarımın başlangıç adımını kontrol et ¦ Karekök fonksiyonunun artanlığını tümevarım hipotezine uygula ¦  ¦ Monoton yakınsaklık teoreminden özyineleme bağıntısının limitini al ¦ İki tarafın karesini alıp terimleri bir tarafta topla ¦ İkinci derece ifadeyi çarpanlarına ayır ¦ }}
> Terimler: 1,414; 1,848; 1,962; 1,990; 1,998 … → 2.

? klasik
a₁ = 1, aₙ₊₁ = (aₙ + 6)/2 dizisinin ilk dört terimini bulunuz. Dizinin artan ve 6 ile üstten sınırlı olduğunu gösteriniz; limitini bulunuz. aₙ için kapalı bir formül elde ediniz.
= a₂ = 3,5; a₃ = 4,75; a₄ = 5,375. Sınırlılık: a₁ < 6; aₙ < 6 ⇒ aₙ₊₁ < (6 + 6)/2 = 6. Artanlık: aₙ₊₁ − aₙ = (6 − aₙ)/2 > 0. Limit: L = (L + 6)/2 ⇒ L = 6. Kapalı formül: bₙ = aₙ − 6 ⇒ bₙ₊₁ = bₙ/2, b₁ = −5 ⇒ aₙ = 6 − 5/2ⁿ⁻¹ (n = 2: 3,5 ✓). Puanlama: terimler 2, sınırlılık 2, artanlık 2, limit 2, formül 2. {{neden: Özyineleme bağıntısında a₁ değerini yerine koy ¦ Özyineleme bağıntısında a₂ değerini yerine koy ¦ Özyineleme bağıntısında a₃ değerini yerine koy ¦ Tümevarımın başlangıç adımını kontrol et ¦ Tümevarım hipotezini varsay ¦ Hipotezi özyineleme bağıntısına uygula ¦ Ardışık iki terimin farkını alıp üst sınırla işareti belirle ¦ Özyineleme bağıntısında her iki tarafın limitini al ¦ Birinci derece denklemden L'yi yalnız bırak ¦ Sabit noktayı çıkararak yardımcı geometrik dizi tanımla ¦ Yeni diziyi özyineleme bağıntısında yerine koy ¦ Geometrik dizinin genel terimini yazıp aₙ'ye geri dön}}
> Doğrusal özyinelemelerde sabit noktayı çıkarmak diziyi geometrik diziye çevirir.

? klasik
a₁ = 2, aₙ₊₁ = (aₙ + 3/aₙ)/2 dizisinin a₂ ve a₃ terimlerini hesaplayınız. Dizinin yakınsadığı kabul edilirse limitini bulunuz. aₙ ≥ √3 olduğunu aritmetik–geometrik ortalama eşitsizliğiyle gösteriniz.
= a₂ = (2 + 1,5)/2 = 1,75; a₃ = (1,75 + 3/1,75)/2 = (1,75 + 1,7143)/2 ≈ 1,73214. Limit: L = (L + 3/L)/2 ⇒ 2L² = L² + 3 ⇒ L = √3 ≈ 1,73205 (pozitif). AG eşitsizliği: aₙ > 0 için (aₙ + 3/aₙ)/2 ≥ √(aₙ · 3/aₙ) = √3 ⇒ aₙ₊₁ ≥ √3. Puanlama: terimler 3, limit 4, eşitsizlik 3. {{neden: Özyineleme bağıntısında a₁ değerini yerine koy ¦ Özyineleme bağıntısında a₂ değerini yerine koy ¦ Özyineleme bağıntısında her iki tarafın limitini al ¦ Paydalardan kurtulmak için iki tarafı ortak paydayla çarp ¦ Terimler pozitif olduğundan pozitif karekökü seç ¦ İki pozitif sayıya aritmetik-geometrik ortalama eşitsizliğini uygula ¦ Sol tarafı özyineleme tanımıyla değiştir}}
> Bu dizi √3'ü hesaplayan Newton (Heron) yöntemidir; her adımda doğru basamak sayısı yaklaşık iki katına çıkar.

? klasik
Aşağıdaki dizilerin yakınsak mı ıraksak mı olduğunu belirleyip yakınsaksa limitini bulunuz: (a) aₙ = ln(2n + 1) − ln n (b) bₙ = n(e^(1/n) − 1) (c) cₙ = (−1)ⁿ n/(n + 1) (d) dₙ = (n + 3)ⁿ/nⁿ.
= (a) ln((2n + 1)/n) → ln 2 (ln sürekli). (b) x = 1/n: (eˣ − 1)/x → 1. (c) Çift n için → 1, tek n için → −1 ⇒ iki alt dizi farklı limitlere gider ⇒ ıraksak. (d) (1 + 3/n)ⁿ → e³. Puanlama: her şık 2,5. {{neden: Logaritma farkını bölüme çevirip iç kısmın limitini al ¦ Değişken değiştirip üstel fonksiyonun temel limitini uygula ¦ Çift ve tek indisli alt dizilerin limitlerini ayrı ayrı al ¦  ¦ Yakınsak dizinin tüm alt dizileri aynı limite gitmelidir ¦ Ortak üs altında kesri ayırıp temel e limitini uygula}}
> Bir dizinin iki alt dizisi farklı limitlere gidiyorsa dizi ıraksaktır.

? klasik
Büyüme sıralamasını (ln n ≪ nᵏ ≪ aⁿ ≪ n! ≪ nⁿ) kullanarak aşağıdaki limitleri bulunuz: (a) (3ⁿ + n⁵)/(4ⁿ + 1) (b) 5ⁿ/n! (c) (n! + 2ⁿ)/(nⁿ) (d) n¹⁰⁰/1,01ⁿ.
= (a) 4ⁿ'e bölünce ((3/4)ⁿ + n⁵/4ⁿ)/(1 + 4⁻ⁿ) → 0. (b) aⁿ/n! → 0 (n > 10 için her yeni çarpan 5/n < 1/2). (c) n!/nⁿ → 0 ve 2ⁿ/nⁿ = (2/n)ⁿ → 0 ⇒ 0. (d) Üstel taban 1'den büyük olduğu sürece polinomu yener ⇒ 0 (çok büyük n'lerde). Puanlama: her şık 2,5. {{neden: En hızlı büyüyen üstel terime böl, küçük oranlar sıfıra gider ¦ Faktöriyel üstel fonksiyondan hızlı büyür ¦ Kesri ayırıp büyüme sıralamasını her terime ayrı uygula ¦ İki sıfır limitinin toplamını al ¦  ¦ }}
> (d)'de terimler n ≈ 10⁵ civarına kadar büyür; limit "sonunda" ne olduğunu söyler.

## zor

? coktan
aₙ = (n² + 1)^(1/n) dizisinin limiti nedir?
* 1
- 0
- e
- 2
- ∞
> ln aₙ = ln(n² + 1)/n → 0. {{neden: İki tarafın doğal logaritmasını alıp üstel fonksiyonla limite geç}}

? coktan
a₁ = 1, aₙ₊₁ = (aₙ + 6)/2 dizisinin genel terimi hangisidir?
- 6 − 5/2ⁿ
* 6 − 5/2ⁿ⁻¹
- 6 + 5/2ⁿ⁻¹
- 3 − 2/2ⁿ
- 6 − 2ⁿ⁻¹
> n = 1 ⇒ 1, n = 2 ⇒ 3,5. {{neden: Seçenekleri verilen ilk terimlerle test et ¦ İkinci terimi özyineleme bağıntısından kontrol et ¦ }}

? coktan
aₙ = (1 + 1/n)^(n²) dizisi için hangisi doğrudur?
- e'ye yakınsar
- 1'e yakınsar
* ∞'a ıraksar
- e²'ye yakınsar
- 0'a yakınsar
> [(1 + 1/n)ⁿ]ⁿ ≈ eⁿ → ∞. {{neden: Üssün üssü kuralıyla temel e limitini ayır}}

? coktan
aₙ₊₁ = 2aₙ, a₁ = 1 dizisi için L = 2L denkleminden L = 0 bulunması neden hatalıdır?
- Denklem yanlış kurulmuştur
- L = 0 doğrudur
- Tümevarım kullanılmamıştır
* Dizinin limiti olmadığı için L = f(L) yöntemi uygulanamaz
- L negatif olmalıdır
> aₙ = 2ⁿ⁻¹ → ∞. {{neden: Geometrik dizinin genel terimini yazıp limitin olmadığını göster}}

? coktan
aₙ = (n!)^(1/n) dizisi için hangisi doğrudur?
- 1'e yakınsar
- e'ye yakınsar
- 0'a yakınsar
- n/e'ye eşittir
* ∞'a ıraksar
> Stirling: (n!)^(1/n) ≈ n/e.

? dy
lim aₙ = 0 ise lim |aₙ| = 0 olur; tersine lim |aₙ| = 0 ise lim aₙ = 0 olur.
= doğru
> −|aₙ| ≤ aₙ ≤ |aₙ| ile sıkıştırma.

? klasik
aₙ = 1/(n + 1) + 1/(n + 2) + … + 1/(2n) dizisi için (a) aₙ₊₁ − aₙ farkını hesaplayıp dizinin artan olduğunu, (b) 1/2 ≤ aₙ < 1 olduğunu gösteriniz. (c) Dizi yakınsak mıdır? (Limitin ln 2 olduğu bilinmektedir.)
= (a) aₙ₊₁ = 1/(n + 2) + … + 1/(2n) + 1/(2n + 1) + 1/(2n + 2). aₙ₊₁ − aₙ = 1/(2n + 1) + 1/(2n + 2) − 1/(n + 1) = 1/(2n + 1) − 1/(2n + 2) = 1/((2n + 1)(2n + 2)) > 0 ⇒ artan. (b) n terim vardır; en küçüğü 1/(2n) ⇒ aₙ ≥ n/(2n) = 1/2; en büyüğü 1/(n + 1) ⇒ aₙ ≤ n/(n + 1) < 1. (c) Artan ve üstten sınırlı ⇒ yakınsak; limit ln 2 ≈ 0,693. Puanlama: (a) 4, (b) 4, (c) 2. {{neden: Genel terimde n yerine n artı bir yaz ¦ Ortak terimleri sadeleştirip kalan kesirlerde payda eşitle ¦ Ardışık terim farkı pozitif olduğundan dizi artandır ¦  ¦ Her terimi en küçük terimle değiştirerek alt sınır kur ¦  ¦ Her terimi en büyük terimle değiştirerek üst sınır kur ¦  ¦ Monoton yakınsaklık teoremini uygula}}
> Limit, ∫₁² dx/x = ln 2 Riemann toplamıyla bulunur.

? klasik
aₙ = (2ⁿ + 3ⁿ + 5ⁿ)^(1/n) dizisinin limitini sıkıştırma teoremiyle bulunuz. Genelleme olarak, a₁, …, aₖ > 0 için (a₁ⁿ + … + aₖⁿ)^(1/n) dizisinin limitini yazınız.
= 5ⁿ ≤ 2ⁿ + 3ⁿ + 5ⁿ ≤ 3 · 5ⁿ ⇒ 5 ≤ aₙ ≤ 3^(1/n) · 5. 3^(1/n) → 1 ⇒ sağ taraf 5'e gider ⇒ lim aₙ = 5. Genel: M = max(a₁, …, aₖ) ⇒ Mⁿ ≤ toplam ≤ k · Mⁿ ⇒ limit M (en büyük taban). Puanlama: sıkıştırma eşitsizliği 4, limit 3, genelleme 3. {{neden: Toplamı en büyük terimle alttan ve katıyla üstten sınırla ¦ Eşitsizliğin her tarafının n'inci kökünü al ¦  ¦ Sıkıştırma teoremini uygula ¦ En büyük tabanı M olarak adlandır ¦ Aynı alt ve üst sınır eşitsizliğini genel duruma yaz ¦ n'inci kökü alıp sıkıştırma teoremini uygula}}
> Bu limit, "n-norm"un n → ∞ iken maksimum normuna gitmesinin bir örneğidir.

? klasik
aₙ = n!/nⁿ dizisinin limitini sıkıştırma teoremiyle bulunuz. Ayrıca aₙ₊₁/aₙ oranını hesaplayarak dizinin azalan olduğunu gösteriniz ve bu oranın limitini bulunuz.
= aₙ = (1 · 2 · … · n)/(n · n · … · n) = (1/n) · (2/n) · … · (n/n) ≤ 1/n (ilk çarpan 1/n, diğerleri ≤ 1). 0 < aₙ ≤ 1/n → 0 ⇒ lim aₙ = 0. Oran: aₙ₊₁/aₙ = (n + 1)! nⁿ / (n! (n + 1)ⁿ⁺¹) = nⁿ/(n + 1)ⁿ = (n/(n + 1))ⁿ < 1 ⇒ azalan. lim (n/(n + 1))ⁿ = lim 1/(1 + 1/n)ⁿ = 1/e. Puanlama: sıkıştırma 4, oran 3, oran limiti 3. {{neden: Faktöriyeli ve kuvveti açıp çarpanları bire göre sınırla ¦  ¦ Sıkıştırma teoremini uygula ¦ Ardışık terimleri oranlayıp faktöriyel ve kuvvetleri sadeleştir ¦ Pozitif terimli dizide oran birden küçükse dizi azalandır ¦ Kesri ters çevirip temel e limitini uygula}}
> Oran limitinin 1'den küçük olması (1/e) gelecek haftaki oran testinin temelidir.

? klasik
Bir ilaç vücutta her 12 saatte yarısı atılacak şekilde azalmaktadır; hasta her 12 saatte bir 100 mg doz almaktadır. n. dozdan hemen sonra vücuttaki ilaç miktarı aₙ olmak üzere a₁ = 100 ve aₙ₊₁ = aₙ/2 + 100 bağıntısı vardır. (a) a₂, a₃, a₄'ü bulunuz. (b) Kapalı formülü bulunuz. (c) Uzun vadede vücuttaki ilaç miktarı neye yaklaşır?
= (a) a₂ = 150, a₃ = 175, a₄ = 187,5 mg. (b) Sabit nokta L = L/2 + 100 ⇒ L = 200. bₙ = aₙ − 200 ⇒ bₙ₊₁ = bₙ/2, b₁ = −100 ⇒ aₙ = 200 − 100/2ⁿ⁻¹ = 200 − 200/2ⁿ. (c) aₙ → 200 mg (kararlı düzey). Puanlama: (a) 3, (b) 4, (c) 3. {{neden: Özyineleme bağıntısını sırayla uygula ¦ Özyineleme bağıntısında her iki tarafın limitini al ¦ Denklemden L'yi yalnız bırak ¦ Sabit noktayı çıkararak yardımcı geometrik dizi tanımla ¦ Yeni diziyi özyineleme bağıntısında yerine koy ¦ Geometrik dizinin genel terimini yazıp aₙ'ye geri dön}}
> Tıpta bu değer "kararlı durum" (steady-state) konsantrasyonu olarak bilinir.

? klasik
Fibonacci dizisi F₁ = F₂ = 1, Fₙ₊₂ = Fₙ₊₁ + Fₙ olarak tanımlanır. rₙ = Fₙ₊₁/Fₙ oranlarından r₁, …, r₆'yı hesaplayınız. rₙ'nin bir L limitine yakınsadığı kabul edilerek L'yi bulunuz.
= Fibonacci: 1, 1, 2, 3, 5, 8, 13. r₁ = 1, r₂ = 2, r₃ = 1,5, r₄ ≈ 1,667, r₅ = 1,6, r₆ = 1,625. Bağıntı: rₙ₊₁ = Fₙ₊₂/Fₙ₊₁ = 1 + Fₙ/Fₙ₊₁ = 1 + 1/rₙ. Limit: L = 1 + 1/L ⇒ L² − L − 1 = 0 ⇒ L = (1 + √5)/2 ≈ 1,618 (pozitif kök; altın oran). Puanlama: oranlar 3, bağıntı 3, limit 4. {{neden: Her terimi önceki ikisinin toplamıyla bulup ardışık oranları yaz ¦ Fibonacci tanımını paya yazıp kesri iki parçaya ayır ¦ Oran bağıntısında her iki tarafın limitini al ¦ İki tarafı L ile çarpıp terimleri bir tarafta topla ¦ İkinci derece diskriminant formülüyle pozitif kökü seç}}
> Oranlar limitin bir altında bir üstünde salınarak yakınsar (monoton değildir).

? klasik
aₙ = (1 + 1/n)ⁿ dizisinin artan ve 3 ile üstten sınırlı olduğu bilinmektedir. Bu bilgiden hangi sonuç çıkar? a₁, a₂, a₁₀ değerlerini hesaplayınız. Ayrıca bₙ = (1 + 1/n)ⁿ⁺¹ dizisinin azalan olduğu bilindiğine göre e için aₙ < e < bₙ eşitsizliğini n = 10 ile kullanarak e'yi aralığa sıkıştırınız.
= Monoton yakınsaklık teoremine göre dizi yakınsaktır; limiti e sayısıdır. a₁ = 2, a₂ = 2,25, a₁₀ = 1,1¹⁰ ≈ 2,5937. b₁₀ = 1,1¹¹ ≈ 2,8531. a₁₀ < e < b₁₀ ⇒ 2,5937 < e < 2,8531 (e ≈ 2,71828). Puanlama: sonuç 3, terimler 3, aralık 4. {{neden: Verilen n değerlerini aₙ formülünde yerine koy ¦ bₙ formülünde verilen n değerini yerine koy ¦ Verilen sıkıştırma eşitsizliğini uygula ¦ Hesaplanan sayısal sınırları eşitsizliğe yerleştir}}
> Bu iki dizi e'ye çok yavaş yakınsar; e'yi hesaplamak için Σ 1/k! serisi çok daha hızlıdır (5. hafta).

## orta

? klasik
aₙ = (−1)ⁿ + 1/n dizisinin ilk altı terimini yazınız. Dizinin sınırlı olup olmadığını, monoton olup olmadığını ve yakınsaklığını çift ve tek indisli alt dizileri kullanarak inceleyiniz.
= Terimler: a₁ = 0, a₂ = 1,5, a₃ ≈ −0,667, a₄ = 1,25, a₅ = −0,8, a₆ ≈ 1,167. Sınırlı: −1 < aₙ ≤ 1,5 (her n için). Monoton değildir (artış ve azalış sırayla gelir). Çift alt dizi a₂ₖ = 1 + 1/(2k) → 1; tek alt dizi a₂ₖ₋₁ = −1 + 1/(2k − 1) → −1. İki alt dizi farklı limitlere gittiği için dizi ıraksaktır. Puanlama: terimler 2, sınırlılık 2, monotonluk 2, alt diziler ve sonuç 4. {{neden: İlk altı n değerini genel terimde yerine koy ¦ En küçük ve en büyük olası değerlerle aralığı belirle ¦ Çift indislerde işaret artı olur, kesir sıfıra gider ¦ Tek indislerde işaret eksi olur, kesir sıfıra gider}}
> Sınırlı ama monoton olmayan dizilerde yakınsaklık garanti değildir.
