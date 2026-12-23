# 7. Hafta: Lineer Birleşim, Germe ve Lineer Bağımsızlık

## kolay

? coktan
{(1, 2), (2, 4)} kümesi için hangisi doğrudur?
* Lineer bağımlıdır
- Lineer bağımsızdır
- ℝ²'yi gerer
- Sıfır vektörünü içerir
- Tek elemanlıdır
> İkinci vektör birincinin 2 katı.

? coktan
ℝ³'te 4 vektörden oluşan bir küme için ne kesindir?
- Bağımsızdır
* Bağımlıdır
- ℝ³'ü gerer
- ℝ³'ü germez
- Sıfır vektörünü içerir
> ℝⁿ'de n'den fazla vektör bağımlıdır.

? coktan
span{(1, 0, 0), (0, 1, 0)} geometrik olarak nedir?
- x ekseni
- ℝ³
* xy düzlemi
- Bir nokta
- z ekseni
> Tüm (a, b, 0) vektörleri.

? coktan
Sıfır vektörünü içeren bir küme için hangisi doğrudur?
- Her zaman bağımsızdır
- Bağımsızlığı diğer vektörlere bağlıdır
- Her zaman uzayı gerer
* Her zaman bağımlıdır
- Tek elemanlıysa bağımsızdır
> 1·0 = 0 sıfır olmayan katsayılı bağıntıdır.

? coktan
(2, 5, 3) vektörü (1, 1, 0) ve (0, 1, 1) cinsinden nasıl yazılır?
- (1, 1, 0) + 3(0, 1, 1)
- 3(1, 1, 0) + 2(0, 1, 1)
- 2(1, 1, 0) + 5(0, 1, 1)
- Yazılamaz
* 2(1, 1, 0) + 3(0, 1, 1)
> İlk bileşen a = 2, son bileşen b = 3.

? dy
İki vektör lineer bağımlı ise biri diğerinin skaler katıdır.
= doğru
> c₁v₁ + c₂v₂ = 0, c₁ ≠ 0 ise v₁ = −(c₂/c₁)v₂.

? klasik
Lineer bağımsızlığı tanımlayınız. v₁ = (1, 2, 1), v₂ = (2, 1, 0), v₃ = (1, −1, 2) vektörlerinin lineer bağımsız olduğunu gösteriniz.
= {v₁, …, vₖ} lineer bağımsızdır ⇔ c₁v₁ + … + cₖvₖ = 0 denkleminin tek çözümü c₁ = … = cₖ = 0'dır. Burada 3 vektör ℝ³'te: det [1 2 1; 2 1 −1; 1 0 2] (sütunlar vᵢ) = 1(2 − 0) − 2(4 + 1) + 1(0 − 1) = 2 − 10 − 1 = −9 ≠ 0 ⇒ homojen sistemin tek çözümü sıfır ⇒ bağımsız. Puanlama: tanım 3, determinant 5, sonuç 2. {{neden: Vektörleri sütun yapıp ilk satıra göre aç ¦ Determinant sıfırdan farklı olduğundan sistem tek çözümlü ¦ Lineer bağımsızlık tanımı sağlanıyor}}
> n vektör ℝⁿ'de: bağımsız ⇔ det ≠ 0 ⇔ ℝⁿ'i gerer.

? klasik
(1, 2, 4) vektörünü v₁ = (1, 2, 1), v₂ = (2, 1, 0), v₃ = (1, −1, 2) vektörlerinin lineer birleşimi olarak yazınız.
= c₁ + 2c₂ + c₃ = 1; 2c₁ + c₂ − c₃ = 2; c₁ + 2c₃ = 4. Üçüncüden c₁ = 4 − 2c₃. Birinciye: 4 − 2c₃ + 2c₂ + c₃ = 1 ⇒ 2c₂ − c₃ = −3. İkinciye: 8 − 4c₃ + c₂ − c₃ = 2 ⇒ c₂ − 5c₃ = −6. Çözüm: c₂ = −1, c₃ = 1, c₁ = 2. (1, 2, 4) = 2v₁ − v₂ + v₃. Kontrol: (2 − 2 + 1, 4 − 1 − 1, 2 − 0 + 2) = (1, 2, 4) ✓. Puanlama: sistem 3, çözüm 5, kontrol 2. {{neden: İlk bileşenleri eşitle ¦ İkinci bileşenleri eşitle ¦ Üçüncü bileşenleri eşitle ¦ c₁'i c₃ cinsinden çek ¦ c₁ ifadesini ilk denklemde yerine koy ¦ Benzer terimleri topla ¦ c₁ ifadesini ikinci denklemde yerine koy ¦ Benzer terimleri topla ¦ İki bilinmeyenli sistemi çözüp c₁'i bul ¦ Katsayıları lineer birleşimde yerine yaz ¦ Bileşenleri toplayarak sonucu doğrula}}
> Lineer birleşim sorusu her zaman bir lineer sistem sorusudur.

? klasik
(2, 5, 3) ve (2, 5, 4) vektörlerinin span{(1, 1, 0), (0, 1, 1)} içinde olup olmadığını belirleyiniz. Bu span'ı bir düzlem denklemiyle ifade ediniz.
= a(1, 1, 0) + b(0, 1, 1) = (a, a + b, b). (2, 5, 3): a = 2, b = 3, a + b = 5 ✓ ⇒ içinde. (2, 5, 4): a = 2, b = 4 ⇒ a + b = 6 ≠ 5 ⇒ değil. Genel: (x, y, z) ∈ span ⇔ y = x + z ⇔ x − y + z = 0. Kontrol: (2, 5, 3): 2 − 5 + 3 = 0 ✓; (2, 5, 4): 1 ≠ 0. Puanlama: iki kontrol 6, düzlem 4. {{neden: Genel lineer birleşimi bileşenlerine ayır ¦ İlk ve son bileşenden a, b'yi bulup ortayı kontrol et ¦ Tüm bileşenler uyuştuğundan span içindedir ¦ İlk ve son bileşenden a ve b'yi oku ¦ Orta bileşen koşulu sağlanmıyor ¦ Çözüm olmadığından span içinde değildir ¦ a ve b'yi x, z cinsinden orta bileşene yaz ¦ İlk vektörü düzlem denkleminde doğrula ¦ İkinci vektörün düzlem denklemini sağlamadığını kontrol et}}
> Düzlemin normali (1, −1, 1) = (1, 1, 0) × (0, 1, 1)'dir.

? klasik
u₁ = (1, 2, 3), u₂ = (2, 5, 7), u₃ = (1, 3, 4) vektörlerinin lineer bağımlı olduğunu gösteriniz ve aralarındaki bağıntıyı bulunuz.
= Sütun matrisi: R₂ − 2R₁, R₃ − 3R₁ ⇒ [1 2 1; 0 1 1; 0 1 1] ⇒ R₃ − R₂ ⇒ [1 2 1; 0 1 1; 0 0 0]. c₃ = t serbest ⇒ bağımlı. c₂ = −t, c₁ = −2c₂ − c₃ = t. t = 1: u₁ − u₂ + u₃ = 0. Kontrol: (1 − 2 + 1, 2 − 5 + 3, 3 − 7 + 4) = (0, 0, 0) ✓. Puanlama: eliminasyon 4, bağıntı 4, kontrol 2. {{neden: İlk sütundaki öncünün altını sıfırla ¦ Satır işlemleri sonrası elde edilen matris ¦ İkinci sütundaki öncünün altını sıfırla ¦ Basamak biçimine ulaşan matris ¦ Üçüncü sütunda öncü olmadığından serbest değişken ata ¦ Sıfır olmayan çözüm olduğundan bağımlıdır ¦ Geriye yerine koyup t seçerek bağıntıyı yaz ¦ Bağıntıyı vektör bileşenleriyle doğrula}}
> Bağıntıdan u₂ = u₁ + u₃: u₂ gereksizdir, span{u₁, u₃} = span{u₁, u₂, u₃}.

? klasik
1 + x, x + x², 1 + x² polinomlarının P₂'de lineer bağımsız olduğunu gösteriniz.
= a(1 + x) + b(x + x²) + c(1 + x²) = 0 ⇒ sabit: a + c = 0; x: a + b = 0; x²: b + c = 0. Katsayı matrisi [1 0 1; 1 1 0; 0 1 1], det = 1(1 − 0) − 0 + 1(1 − 0) = 2 ≠ 0 ⇒ yalnızca a = b = c = 0 ⇒ bağımsız. Puanlama: sistem 4, determinant 4, sonuç 2. {{neden: Lineer bağımsızlık denklemini kur ¦ Sabit terim katsayılarını sıfıra eşitle ¦ x terimi katsayılarını sıfıra eşitle ¦ x² terimi katsayılarını sıfıra eşitle ¦ Katsayı matrisinin determinantını ilk satırdan aç ¦ Determinant sıfırdan farklı olduğundan tek çözüm sıfır ¦ Lineer bağımsızlık tanımı sağlanıyor}}
> Polinomların katsayı vektörleriyle çalışmak sorunu ℝⁿ'e taşır.

? klasik
Aşağıdaki kümelerin lineer bağımlı/bağımsız olduğunu hesap yapmadan gerekçelendiriniz: (a) {(1, 2, 3), (0, 0, 0), (4, 5, 6)}, (b) {(1, −2), (−3, 6)}, (c) {(1, 0), (0, 1), (2, 3)}, (d) {(1, 0, 0, 0), (0, 1, 0, 0)}.
= (a) Bağımlı: sıfır vektörü içeriyor. (b) Bağımlı: (−3, 6) = −3(1, −2). (c) Bağımlı: ℝ²'de 3 vektör (n'den fazla). (d) Bağımsız: standart taban vektörlerinin alt kümesi; a(1, 0, 0, 0) + b(0, 1, 0, 0) = (a, b, 0, 0) = 0 ⇒ a = b = 0. Puanlama: her şık 2,5. {{neden: Lineer birleşimi sıfır vektörüne eşitle ¦ Bileşenleri sıfıra eşitleyerek katsayıları bul}}
> Sınavda önce bu hızlı kuralları kontrol etmek zaman kazandırır.

## orta

? coktan
(1, k, 0), (0, 1, k), (k, 0, 1) vektörleri hangi k için bağımlıdır?
* k = −1
- k = 0
- k = 1
- k = ±1
- Hiçbir k için
> det = 1 + k³ = 0. {{neden: Bağımlılık için sütun matrisinin determinantını sıfıra eşitle}}

? coktan
W(eˣ, e²ˣ, e³ˣ) Wronskiyeni nedir?
- 0
* 2e⁶ˣ
- e⁶ˣ
- 6e⁶ˣ
- 2eˣ
> Sıfırdan farklı ⇒ bağımsız.

? coktan
{sin²x, cos²x, 1} kümesi için hangisi doğrudur?
- Bağımsızdır
- Bağımsızdır; Wronskiyen 1'dir
* Bağımlıdır; sin²x + cos²x − 1 = 0
- Yalnızca x = 0'da bağımlıdır
- Sonsuz boyutlu uzayı gerer
> Bilinen özdeşlik bağımlılık bağıntısıdır.

? coktan
span{v₁, v₂, v₃} = span{v₁, v₂} ise ne söylenebilir?
- v₃ = 0
- v₁, v₂, v₃ bağımsızdır
- v₁ = v₂
* v₃, v₁ ve v₂'nin lineer birleşimidir
- v₃ ⊥ v₁
> v₃ yeni bir yön eklemez.

? coktan
A 4 × 6 bir matrisse sütunları için ne kesindir?
- Bağımsızdır
- ℝ⁶'yı gerer
- Hepsi sıfırdır
- ℝ⁴'ü gerer
* Bağımlıdır
> ℝ⁴'te 6 vektör.

? dy
{v₁, v₂, v₃} bağımsız ise {v₁, v₂} de bağımsızdır.
= doğru
> Alt kümede bir bağıntı olsaydı tüm kümede de olurdu (v₃ katsayısı 0).

? klasik
(1, k, 0), (0, 1, k), (k, 0, 1) vektörlerinin hangi k değerlerinde lineer bağımlı olduğunu bulunuz; o değer için bağıntıyı yazınız.
= Sütun matrisi [1 0 k; k 1 0; 0 k 1]: det = 1(1 − 0) − 0 + k(k² − 0) = 1 + k³. Bağımlı ⇔ k³ = −1 ⇔ k = −1 (gerçek). k = −1: vektörler (1, −1, 0), (0, 1, −1), (−1, 0, 1); toplamları (0, 0, 0) ⇒ v₁ + v₂ + v₃ = 0. Puanlama: determinant 5, k 2, bağıntı 3. {{neden: Vektörleri sütun yapıp ilk satıra göre aç ¦ Determinantı sıfır yapan gerçek k değerini bul ¦ k değerini vektörlerde yerine koyup topla ¦ Toplam sıfır olduğundan bağıntıyı yaz}}
> Karmaşık sayılarda başka kökler de olurdu; gerçek vektör uzayında yalnızca k = −1.

? klasik
W(eˣ, e²ˣ, e³ˣ) Wronskiyenini hesaplayarak bu fonksiyonların lineer bağımsız olduğunu gösteriniz.
= W = det [eˣ e²ˣ e³ˣ; eˣ 2e²ˣ 3e³ˣ; eˣ 4e²ˣ 9e³ˣ] = eˣ·e²ˣ·e³ˣ · det [1 1 1; 1 2 3; 1 4 9] = e⁶ˣ · (2 − 1)(3 − 1)(3 − 2) = 2e⁶ˣ ≠ 0 ⇒ bağımsız. Puanlama: matris 3, ortak çarpan 3, Vandermonde 3, sonuç 1. {{neden: Sütunlardan ortak çarpanları çıkarıp Vandermonde formülünü uygula ¦ Wronskiyen sıfırdan farklı olduğundan bağımsızdır}}
> Farklı üslü üstel fonksiyonlar her zaman bağımsızdır; Diferansiyel Denklemler dersinde temel çözüm kümesi böyle gösterilir.

? klasik
p₁ = 1 − x + 2x², p₂ = 2 + x + x², p₃ = 1 + 5x − 4x² polinomlarının bağımlı olduğunu gösterip bağıntıyı bulunuz. span{p₁, p₂, p₃}'ün boyutu nedir?
= Katsayı sütunları (1, −1, 2), (2, 1, 1), (1, 5, −4). Eliminasyon: R₂ + R₁ ⇒ (0, 3, 6); R₃ − 2R₁ ⇒ (0, −3, −6); R₃ + R₂ ⇒ 0. c₃ = t: 3c₂ + 6c₃ = 0 ⇒ c₂ = −2t; c₁ = −2c₂ − c₃ = 3t. Bağıntı: 3p₁ − 2p₂ + p₃ = 0. Kontrol: sabit 3 − 4 + 1 = 0, x: −3 − 2 + 5 = 0, x²: 6 − 2 − 4 = 0 ✓. Span 2 boyutludur (p₁, p₂ bağımsız). Puanlama: eliminasyon 4, bağıntı 3, kontrol 2, boyut 1. {{neden: İkinci satırın ilk elemanını sıfırla ¦ Üçüncü satırın ilk elemanını sıfırla ¦ Üçüncü satırın ikinci elemanını sıfırla ¦ Serbest değişken atayıp ikinci satır denklemini yaz ¦ c₂'yi t cinsinden çek ¦ İlk satır denkleminden c₁'i bul ¦ Parametreye değer verip katsayıları yerine yaz ¦ Her derece için katsayıları doğrulayarak kontrol et}}
> p₃ = 2p₂ − 3p₁ olarak yazılabilir.

? klasik
A₁ = [1 0; 0 1], A₂ = [1 1; 0 0], A₃ = [0 1; 1 0] matrislerinin M₂ₓ₂'de bağımsız olduğunu gösteriniz. Bu üç matris M₂ₓ₂'yi gerer mi?
= aA₁ + bA₂ + cA₃ = [a + b  b + c; c  a] = 0 ⇒ a = 0, c = 0, b + c = 0 ⇒ b = 0 ⇒ bağımsız. Germe: M₂ₓ₂ 4 boyutlu; 3 matris germeye yetmez. Örnek: [0 0; 0 1]'i yazmak için a = 1, c = 0, b = −1, ama b + c = −1 ≠ 0 ⇒ yazılamaz. Puanlama: bağımsızlık 5, germe 5. {{neden: Lineer birleşimi sıfır matrisine eşitle ¦ Matris elemanlarını sıfıra eşitle ¦ c değerini b + c denkleminde yerine koy ¦ Tüm katsayılar sıfır olduğundan bağımsızdır ¦ Hedef matrisle elemanları eşitleyip çelişki göster ¦ Çelişki olduğundan matris span içinde değil}}
> Boyut = taban eleman sayısı; 8. haftada formel olarak.

? klasik
v₁ = (1, 0, 1), v₂ = (0, 1, 1), v₃ = (1, 1, 0) vektörlerinin ℝ³'ü gerdiğini gösteriniz ve (a, b, c) genel vektörünü bu vektörlerin lineer birleşimi olarak yazınız.
= x(1, 0, 1) + y(0, 1, 1) + z(1, 1, 0) = (x + z, y + z, x + y) = (a, b, c). Toplam: 2(x + y + z) = a + b + c ⇒ x + y + z = s = (a + b + c)/2. x = s − b, y = s − a, z = s − c ⇒ x = (a − b + c)/2, y = (−a + b + c)/2, z = (a + b − c)/2. Her (a, b, c) için çözüm var ⇒ gerer (det = −2 ≠ 0 ile de görülür). Kontrol (1, 1, 1): x = y = z = 1/2 ⇒ (1, 1, 1) ✓. Puanlama: sistem 3, çözüm 5, sonuç 2. {{neden: Genel vektörü lineer birleşime eşitle ¦ Üç bileşen denklemini taraf tarafa topla ¦ İki tarafı ikiye bölüp toplama s adını ver ¦ Her bir bileşen denklemini s'ten çıkar ¦ s ifadesini yerine koyup sadeleştir ¦  ¦ Her vektör yazıldığı için küme ℝ³'ü gerer ¦ Örnek vektörde formülü yerine koy ¦ Katsayılarla birleşimi doğrulayarak kontrol et}}
> Germe sorusu: "her b için Ax = b çözülebilir mi?"

## zor

? coktan
{v₁, v₂, v₃} bağımsız ise {v₁ + v₂, v₂ + v₃, v₃ + v₁} için ne söylenebilir?
* Bağımsızdır
- Bağımlıdır
- Sıfır vektörünü içerir
- Bağımsızlığı belirlenemez
- Yalnızca ℝ³'te bağımsızdır
> Katsayı matrisinin determinantı 2 ≠ 0.

? coktan
{v₁, v₂, v₃} bağımsız ise {v₁ − v₂, v₂ − v₃, v₃ − v₁} için ne söylenebilir?
- Bağımsızdır
* Bağımlıdır
- v₁'i içerir
- Ortogonaldir
- Hiçbir şey söylenemez
> Üçünün toplamı 0.

? coktan
W(1, x, x²) Wronskiyeni nedir?
- 0
- 1
* 2
- 2x
- x²
> det [1 x x²; 0 1 2x; 0 0 2] = 2. {{neden: Üst üçgen matrisin köşegen elemanlarını çarp}}

? coktan
f(x) = x ve g(x) = |x| fonksiyonları ℝ üzerinde için hangisi doğrudur?
- Bağımlıdır
- Wronskiyen sıfırdan farklıdır
- g = −f
* Bağımsızdır, ama W(f, g) = 0 her x ≠ 0'da
- f ve g aynı fonksiyondur
> x > 0'da g = f, x < 0'da g = −f; tek bir sabitle orantılı değil.

? coktan
Lineer bağımsız {v₁, …, vₖ} kümesine bir v eklendiğinde küme bağımlı oluyorsa ne söylenebilir?
- v = 0 olmalıdır
- v ⊥ vᵢ
- k > n
- v = v₁
* v ∈ span{v₁, …, vₖ}
> Bağıntıda v'nin katsayısı sıfır olamaz.

? dy
Bir fonksiyon kümesinin Wronskiyeni her noktada sıfırsa küme her zaman lineer bağımlıdır.
= yanlış
> x ve |x| örneği; Wronskiyen testi tek yönlüdür.

? klasik
{v₁, v₂, v₃} lineer bağımsız ise (a) {v₁ + v₂, v₂ + v₃, v₃ + v₁} kümesinin bağımsız, (b) {v₁ − v₂, v₂ − v₃, v₃ − v₁} kümesinin bağımlı olduğunu gösteriniz.
= (a) a(v₁ + v₂) + b(v₂ + v₃) + c(v₃ + v₁) = (a + c)v₁ + (a + b)v₂ + (b + c)v₃ = 0. vᵢ bağımsız ⇒ a + c = 0, a + b = 0, b + c = 0 ⇒ toplayınca 2(a + b + c) = 0 ⇒ a + b + c = 0 ⇒ b = 0, c = 0, a = 0 ⇒ bağımsız. (b) (v₁ − v₂) + (v₂ − v₃) + (v₃ − v₁) = 0, katsayılar (1, 1, 1) ≠ 0 ⇒ bağımlı. Puanlama: (a) 6, (b) 4. {{neden: Lineer birleşimi v₁, v₂, v₃ parantezine al ¦ Bağımsızlıktan her vektörün katsayısını sıfıra eşitle ¦ Üç denklemi taraf tarafa topla ¦ İki tarafı ikiye böl ¦ Önceki denklemleri toplamdan çıkar ¦ Tüm katsayılar sıfır olduğundan bağımsızdır ¦ Üç vektörü toplayarak sıfır elde et ¦ Sıfır olmayan katsayılarla sıfır elde edildi}}
> Yeni vektörlerin vᵢ cinsinden katsayı matrisinin determinantı bağımsızlığı belirler: (a) 2, (b) 0.

? klasik
{v₁, …, vₖ} bağımsız ve v ∉ span{v₁, …, vₖ} ise {v₁, …, vₖ, v} kümesinin de bağımsız olduğunu ispatlayınız.
= c₁v₁ + … + cₖvₖ + cv = 0 varsayalım. c ≠ 0 olsaydı v = −(c₁/c)v₁ − … − (cₖ/c)vₖ ∈ span olurdu; çelişki ⇒ c = 0. O zaman c₁v₁ + … + cₖvₖ = 0 ve bağımsızlıktan tüm cᵢ = 0. Hepsi sıfır ⇒ bağımsız. Puanlama: c = 0 gösterimi 6, sonuç 4. {{neden: Lineer bağımsızlık denklemini kur ¦ v'yi çekerek v ∉ span varsayımıyla çelişki kur ¦ Çelişkiden dolayı c sıfır olmalıdır ¦ c'yi sıfır alıp kalan kümenin bağımsızlığını kullan ¦  ¦ Lineer bağımsızlık tanımı sağlanıyor}}
> Bu sonuç, bağımsız bir kümeyi tabana "genişletme" işleminin temelidir (8. hafta).

? klasik
Bir kümenin lineer bağımlı olması ile kümedeki bir vektörün diğerlerinin lineer birleşimi olması arasındaki denkliği ispatlayınız.
= (⇒) Bağımlı ⇒ c₁v₁ + … + cₖvₖ = 0, bazı cⱼ ≠ 0 ⇒ vⱼ = −Σᵢ≠ⱼ (cᵢ/cⱼ)vᵢ. (⇐) vⱼ = Σᵢ≠ⱼ aᵢvᵢ ⇒ Σᵢ≠ⱼ aᵢvᵢ − 1·vⱼ = 0, vⱼ'nin katsayısı −1 ≠ 0 ⇒ bağımlı. Puanlama: her yön 5. {{neden:  ¦ Lineer bağımlılık tanımını yaz ¦ Sıfır olmayan katsayılı terimi yalnız bırak ¦ Bir vektörün diğerlerinin birleşimi olduğunu varsay ¦ Tüm terimleri aynı tarafa topla ¦ Sıfır olmayan katsayı bulunduğundan bağımlıdır}}
> Uyarı: "her vektör diğerlerinin birleşimi" gerekmez; en az bir vektör yeter.

? klasik
f(x) = x ve g(x) = |x| fonksiyonları için (a) her x ≠ 0'da W(f, g) = 0 olduğunu gösteriniz, (b) yine de ℝ üzerinde lineer bağımsız olduklarını gösteriniz. Bu örnek Wronskiyen testi hakkında ne söyler?
= (a) x > 0: g = x, W = det [x x; 1 1] = 0. x < 0: g = −x, W = det [x −x; 1 −1] = −x + x = 0. (b) af + bg = 0 olsun. x = 1: a + b = 0; x = −1: −a + b = 0 ⇒ a = b = 0 ⇒ bağımsız. Sonuç: W ≠ 0 ⇒ bağımsız doğrudur, ama tersi (W = 0 ⇒ bağımlı) genel fonksiyonlar için doğru değildir. (Aynı lineer diferansiyel denklemin çözümleri için ise doğrudur.) Puanlama: (a) 4, (b) 4, yorum 2. {{neden: Mutlak değeri açıp iki eşit sütundan sıfır bul ¦ Mutlak değeri negatif açıp determinantı al ¦ Lineer bağımsızlık denklemini kur ¦ Denklemde pozitif bir nokta dene ¦ Denklemde negatif bir nokta dene ¦ İki denklemi toplayıp çıkararak çöz ¦ Yalnızca sıfır çözümü olduğundan bağımsızdır ¦ }}
> Bağımsızlığı göstermek için uygun noktalarda değer vermek de güçlü bir yöntemdir.

? klasik
A m × n bir matris olsun. (a) A'nın sütunlarının bağımsız olması ile Ax = 0'ın yalnızca aşikâr çözümü olması arasındaki ilişkiyi açıklayınız. (b) A'nın sütunlarının ℝᵐ'yi germesi ile Ax = b'nin her b için çözülebilmesi arasındaki ilişkiyi açıklayınız. (c) m = n ise bu iki koşulun denk olduğunu gösteriniz.
= (a) Ax = x₁a₁ + … + xₙaₙ (sütunların lineer birleşimi). Sütunlar bağımsız ⇔ x₁a₁ + … + xₙaₙ = 0'ın tek çözümü x = 0 ⇔ Ax = 0'ın yalnız aşikâr çözümü. (b) Sütunlar gerer ⇔ her b sütunların birleşimi ⇔ her b için Ax = b çözülebilir. (c) m = n: bağımsız ⇔ her sütunda öncü ⇔ n öncü ⇔ her satırda öncü ⇔ gerer (tersinir matris teoremi). Puanlama: (a) 3, (b) 3, (c) 4.
> Kare olmayan matrislerde iki koşul ayrışır: uzun matris (m > n) germez, geniş matris (m < n) bağımsız olamaz.

## kolay

? klasik
Germe (span) kavramını tanımlayınız. ℝ³'te (a) span{(1, 2, 3)}, (b) span{(1, 0, 0), (0, 0, 1)}, (c) span{(1, 1, 0), (2, 2, 0)} kümelerini geometrik olarak tanımlayınız.
= span{v₁, …, vₖ}: v₁, …, vₖ'nin tüm lineer birleşimlerinin kümesi (en küçük alt uzay). (a) Orijinden geçen, (1, 2, 3) doğrultulu doğru. (b) xz düzlemi (y = 0). (c) (2, 2, 0) = 2(1, 1, 0) olduğundan yalnızca bir doğru: {t(1, 1, 0)}. Puanlama: tanım 2, (a) 2, (b) 3, (c) 3. {{neden: -}}
> İki vektör her zaman bir düzlem germez; paralellerse bir doğru gerer.

## kolay

? klasik
{(1, 2), (3, 7)} kümesinin ℝ²'yi gerdiğini gösteriniz ve (5, 12) vektörünü bu vektörlerin lineer birleşimi olarak yazınız.
= det [1 3; 2 7] = 7 − 6 = 1 ≠ 0 ⇒ her b için sistem tek çözümlü ⇒ gerer (ve bağımsız). a(1, 2) + b(3, 7) = (5, 12): a + 3b = 5, 2a + 7b = 12 ⇒ ikinciden 2·birinci: b = 2, a = −1. (5, 12) = −(1, 2) + 2(3, 7). Kontrol: (−1 + 6, −2 + 14) = (5, 12) ✓. Puanlama: germe 4, katsayılar 4, kontrol 2. {{neden: Vektörleri sütun yapıp determinantını al ¦ Determinant sıfırdan farklı olduğundan matris tersinir ¦ Her hedef vektörün çözümü vardır ¦ Lineer birleşimi bileşen denklemlerine dönüştür ¦ a'yı yok edip b ve a'yı bul ¦ Bulunan katsayıları lineer birleşimde yaz ¦ Bileşenleri toplayarak sonucu doğrula}}
> ℝ²'de paralel olmayan iki vektör her zaman ℝ²'yi gerer.

## orta

? klasik
A = [1 0 2 1; 2 1 3 4; 1 1 1 3] matrisinin sütunları c₁, c₂, c₃, c₄ olsun. Sütunlar arasındaki lineer bağıntıları bulunuz ve span{c₁, c₂, c₃, c₄}'ün hangi sütunlar tarafından gerildiğini belirtiniz.
= İSBB: [1 0 2 1; 0 1 −1 2; 0 0 0 0]. Öncüler 1. ve 2. sütunda. Satır işlemleri sütunlar arası bağıntıları korur; İSBB'den: c₃ = 2c₁ − c₂, c₄ = c₁ + 2c₂. Kontrol: 2(1, 2, 1) − (0, 1, 1) = (2, 3, 1) ✓; (1, 2, 1) + 2(0, 1, 1) = (1, 4, 3) ✓. span{c₁, …, c₄} = span{c₁, c₂} (bir düzlem). Puanlama: İSBB 4, bağıntılar 4, sonuç 2. {{neden: İlk sütun bağıntısını orijinal sütunlarla doğrula ¦ İkinci bağıntıyı doğrula; bağımlı sütunları spandan at}}
> Öncü sütunlar sütun uzayının tabanını verir (9. hafta).

## zor

? klasik
ℝⁿ'de n + 1 (veya daha fazla) vektörün her zaman lineer bağımlı olduğunu ispatlayınız.
= v₁, …, vₖ ∈ ℝⁿ, k > n. c₁v₁ + … + cₖvₖ = 0, n denklem ve k bilinmeyenli homojen bir sistemdir ([v₁ … vₖ]c = 0). Basamak biçimde en fazla n öncü olabilir; k > n sütun olduğundan en az k − n ≥ 1 serbest değişken vardır ⇒ sonsuz çözüm, özellikle sıfır olmayan bir c ⇒ bağımlı. Puanlama: sistem kurma 3, öncü sayısı argümanı 5, sonuç 2. {{neden: Serbest değişken varlığı sıfır olmayan çözüm verir ¦ Sıfır olmayan çözüm olduğundan bağımlıdır}}
> Bu sonuç, "boyut" kavramının iyi tanımlı olmasını sağlar (8. hafta).
