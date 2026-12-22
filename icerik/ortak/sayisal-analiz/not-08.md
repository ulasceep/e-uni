# Lineer Denklem Sistemleri III: İteratif Yöntemler

Gauss eliminasyonu ve LU ayrıştırması sonlu sayıda adımda sonuç veren **doğrudan** yöntemlerdir. Ancak sonlu fark ve
sonlu eleman modellerinden gelen sistemler on binlerce, hatta milyonlarca bilinmeyen içerir ve matrisin elemanlarının
neredeyse tamamı sıfırdır (**seyrek matris**). Doğrudan yöntemler bu sıfırları doldurur, belleği ve süreyi tüketir.
**İteratif yöntemler** bir başlangıç tahmininden yola çıkıp onu adım adım iyileştirir; her adımda yalnızca sıfırdan farklı
elemanlarla çalışır. Bu hafta Jacobi, Gauss-Seidel ve gevşetme (SOR) yöntemlerini, ne zaman yakınsadıklarını ve nasıl
durdurulacaklarını öğreneceğiz.

## 1. Temel fikir

Ax = b sisteminin i. denklemi xᵢ için çözülür:

**xᵢ = (bᵢ − Σⱼ≠ᵢ aᵢⱼxⱼ)/aᵢᵢ** {{neden: Her denklemden kendi köşegen bilinmeyenini yalnız bırak}}

Sağ taraftaki xⱼ'lere eldeki tahminler konarak yeni xᵢ hesaplanır. Köşegen elemanları sıfırdan farklı olmalıdır (gerekirse
denklemler yeniden sıralanır). 3×3 sistem için:

x₁ = (b₁ − a₁₂x₂ − a₁₃x₃)/a₁₁
x₂ = (b₂ − a₂₁x₁ − a₂₃x₃)/a₂₂
x₃ = (b₃ − a₃₁x₁ − a₃₂x₂)/a₃₃ {{neden: İlk denklemden x₁ bilinmeyenini yalnız bırak ¦ İkinci denklemden x₂ bilinmeyenini yalnız bırak ¦ Üçüncü denklemden x₃ bilinmeyenini yalnız bırak}}

İki yöntem, sağ tarafta **hangi** tahminlerin kullanıldığıyla ayrılır.

## 2. Jacobi yöntemi

Jacobi yönteminde bir iterasyonun bütün yeni değerleri **yalnızca önceki iterasyonun değerleriyle** hesaplanır:

**xᵢ⁽ᵏ⁺¹⁾ = (bᵢ − Σⱼ≠ᵢ aᵢⱼxⱼ⁽ᵏ⁾)/aᵢᵢ** {{neden: Yeni adımdaki tüm bilinmeyenleri yalnızca önceki adım değerleriyle güncelle}}

Yeni değerler ayrı bir dizide tutulur ve iterasyon sonunda eski dizinin yerine geçer. Bütün bileşenler birbirinden
bağımsız hesaplandığından yöntem **paralel hesaplamaya** çok uygundur.

### Çözümlü örnek

3x₁ − 0,1x₂ − 0,2x₃ = 7,85
0,1x₁ + 7x₂ − 0,3x₃ = −19,3
0,3x₁ − 0,2x₂ + 10x₃ = 71,4 {{neden: -}}

Gerçek çözüm (3; −2,5; 7). Başlangıç x⁽⁰⁾ = (0, 0, 0).

1. iterasyon:
- x₁ = (7,85 + 0 + 0)/3 = 2,616667 {{neden: Başlangıç tahminlerini ilk denkleme koyarak x₁ değerini güncelle}}
- x₂ = (−19,3 − 0 + 0)/7 = −2,757143 {{neden: Başlangıç tahminlerini ikinci denkleme koyarak x₂ değerini güncelle}}
- x₃ = (71,4 − 0 + 0)/10 = 7,14 {{neden: Başlangıç tahminlerini üçüncü denkleme koyarak x₃ değerini güncelle}}

2. iterasyon (yalnızca 1. iterasyonun değerleriyle):
- x₁ = (7,85 + 0,1·(−2,757143) + 0,2·7,14)/3 = 3,000762 {{neden: İlk iterasyon değerlerini kullanarak yeni x₁ değerini bul}}
- x₂ = (−19,3 − 0,1·2,616667 + 0,3·7,14)/7 = −2,488524 {{neden: İlk iterasyon değerlerini kullanarak yeni x₂ değerini bul}}
- x₃ = (71,4 − 0,3·2,616667 + 0,2·(−2,757143))/10 = 7,006357 {{neden: İlk iterasyon değerlerini kullanarak yeni x₃ değerini bul}}

| k | x₁ | x₂ | x₃ | max \|εₐ\| (%) |
|---|---|---|---|---|
| 1 | 2,616667 | −2,757143 | 7,140000 | 100 |
| 2 | 3,000762 | −2,488524 | 7,006357 | 12,8 |
| 3 | 3,000806 | −2,499738 | 7,000207 | 0,449 |
| 4 | 3,000022 | −2,500003 | 6,999981 | 0,0261 |

## 3. Gauss-Seidel yöntemi

Gauss-Seidel yönteminde, bir bileşen hesaplanır hesaplanmaz **hemen kullanılır**:

**xᵢ⁽ᵏ⁺¹⁾ = (bᵢ − Σⱼ<ᵢ aᵢⱼxⱼ⁽ᵏ⁺¹⁾ − Σⱼ>ᵢ aᵢⱼxⱼ⁽ᵏ⁾)/aᵢᵢ** {{neden: Yeni bulunan değerleri beklemeden aynı iterasyonda hemen kullan}}

Yalnızca tek bir dizi yeterlidir (bellek tasarrufu) ve genellikle Jacobi'den daha hızlı yakınsar, çünkü elde edilen en güncel
bilgiyi kullanır.

### Aynı örnek

1. iterasyon:
- x₁ = (7,85 + 0 + 0)/3 = 2,616667 {{neden: Başlangıç tahminleriyle ilk denklemden x₁ değerini bul}}
- x₂ = (−19,3 − 0,1·**2,616667** + 0)/7 = −2,794524 {{neden: Az önce bulunan güncel x₁ değerini hemen yerine koy}}
- x₃ = (71,4 − 0,3·**2,616667** + 0,2·(**−2,794524**))/10 = 7,005610 {{neden: Güncel x₁ ve x₂ değerlerini üçüncü denklemde hemen kullan}}

| k | x₁ | x₂ | x₃ | max \|εₐ\| (%) |
|---|---|---|---|---|
| 1 | 2,616667 | −2,794524 | 7,005610 | 100 |
| 2 | 2,990557 | −2,499625 | 7,000291 | 12,5 |
| 3 | 3,000032 | −2,499988 | 6,999999 | 0,316 |
| 4 | 3,000000 | −2,500000 | 7,000000 | 0,0011 |

Dördüncü iterasyonda Gauss-Seidel 6 ondalık doğrudur; Jacobi henüz 4-5 basamaktadır.

## 4. Yakınsama koşulu: köşegen baskınlık

İteratif yöntemler her sistemde yakınsamaz. Pratikte kullanılan **yeterli** koşul, matrisin **kesin köşegen baskın**
olmasıdır:

**|aᵢᵢ| > Σⱼ≠ᵢ |aᵢⱼ|** (her satır için)

Bu koşul sağlanıyorsa hem Jacobi hem Gauss-Seidel her başlangıç değerinden yakınsar. Koşul **yeterlidir ama gerekli
değildir**: köşegen baskın olmayan bazı sistemlerde de yakınsama olabilir. Simetrik pozitif tanımlı matrislerde
Gauss-Seidel her zaman yakınsar.

Örnek sistemde: |3| > 0,1 + 0,2; |7| > 0,1 + 0,3; |10| > 0,3 + 0,2 ⇒ kesin köşegen baskın.

### Denklemleri yeniden sıralamak

x₁ + 4x₂ = 5, 3x₁ + x₂ = 4 sistemi (çözüm (1, 1)) bu sırayla köşegen baskın değildir. Gauss-Seidel (0, 0)'dan:
(5, −11), (49, −143), (577, −1727)… **ıraksar**. Denklemlerin yeri değiştirilirse 3x₁ + x₂ = 4, x₁ + 4x₂ = 5 olur ve
|3| > 1, |4| > 1 sağlanır. (0, 0)'dan: (1,3333; 0,9167), (1,0278; 0,9931), (1,0023; 0,9994), (1,0002; 0,99995)…
**hızla yakınsar**. Aynı sistem, yalnızca denklem sırası değiştirilerek ıraksaktan yakınsağa dönmüştür.

### Matris biçimi ve spektral yarıçap (ileri düzey)

A = D + L + U (köşegen, kesin alt üçgen, kesin üst üçgen) yazılırsa:

- Jacobi: x⁽ᵏ⁺¹⁾ = T_J x⁽ᵏ⁾ + c, **T_J = −D⁻¹(L + U)**
- Gauss-Seidel: x⁽ᵏ⁺¹⁾ = T_G x⁽ᵏ⁾ + c, **T_G = −(D + L)⁻¹U**

Gerekli ve yeterli koşul, yineleme matrisinin **spektral yarıçapının** (en büyük mutlak özdeğer) 1'den küçük olmasıdır:
ρ(T) < 1. Hata her iterasyonda yaklaşık ρ(T) ile çarpılır; ρ ne kadar küçükse yakınsama o kadar hızlıdır.

Örnek sistemde ρ(T_J) ≈ 0,048, ρ(T_G) ≈ 0,0065. Köşegen baskın üç köşegenli [[4, −1, 0], [−1, 4, −1], [0, −1, 4]]
matrisinde ρ(T_J) = √2/4 ≈ 0,354 ve ρ(T_G) = ρ(T_J)² = 0,125'tir. Bu tür (tutarlı sıralı) matrislerde Gauss-Seidel,
Jacobi'den yaklaşık **iki kat hızlıdır**: aynı doğruluk için yarı sayıda iterasyon yeter.

## 5. Gevşetme (SOR) yöntemi

Gauss-Seidel'in bulduğu yeni değer, eski değerle ağırlıklı ortalaması alınarak "abartılabilir" ya da "frenlenebilir":

**xᵢ_yeni = ω·xᵢ_GS + (1 − ω)·xᵢ_eski** {{neden: Gauss-Seidel sonucu ile eski değerin ω ağırlıklı ortalamasını al}}

- ω = 1: Gauss-Seidel.
- 0 < ω < 1: **alt gevşetme (under-relaxation)**. Salınımlı ya da ıraksama eğilimli sistemleri dengeler.
- 1 < ω < 2: **aşırı gevşetme (over-relaxation, SOR)**. Monoton ve yavaş yakınsayan sistemleri hızlandırır.
- ω ≤ 0 ya da ω ≥ 2 için yöntem yakınsamaz.

En iyi ω problem bağımlıdır. Tutarlı sıralı matrislerde ω_opt = 2/(1 + √(1 − ρ(T_J)²)) formülü vardır. Üç köşegenli
örnek için ω_opt = 2/(1 + √(1 − 0,125)) ≈ 1,033'tür; iyi koşullu bu matriste kazanç küçüktür. Büyük ısı iletimi ve
Laplace problemlerinde ise ρ(T_J) 1'e çok yakın olduğundan iyi seçilmiş ω (ör. 1,8-1,9) iterasyon sayısını onlarca kat
azaltabilir.

### Çözümlü örnek

4x₁ − x₂ = 2; −x₁ + 4x₂ − x₃ = 4; −x₂ + 4x₃ = 10 (çözüm (1, 2, 3)), ω = 1,1, x⁽⁰⁾ = 0: {{neden: -}}

1. iterasyon:
- x₁_GS = 2/4 = 0,5 ⇒ x₁ = 1,1·0,5 + (−0,1)·0 = 0,55 {{neden: Başlangıç değerleriyle ilk Gauss-Seidel tahminini bul ¦ Gevşetme formülüyle x₁ değerini ω katsayısıyla güncelle}}
- x₂_GS = (4 + 0,55)/4 = 1,1375 ⇒ x₂ = 1,1·1,1375 = 1,25125 {{neden: Güncel x₁ değerini kullanarak x₂ için Gauss-Seidel tahmini bul ¦ Gevşetme formülüyle x₂ değerini ω katsayısıyla güncelle}}
- x₃_GS = (10 + 1,25125)/4 = 2,8128125 ⇒ x₃ = 1,1·2,8128125 = 3,094094 {{neden: Güncel x₂ değerini kullanarak x₃ için Gauss-Seidel tahmini bul ¦ Gevşetme formülüyle x₃ değerini ω katsayısıyla güncelle}}

| k | x₁ | x₂ | x₃ |
|---|---|---|---|
| 1 | 0,550000 | 1,251250 | 3,094094 |
| 2 | 0,839094 | 2,056502 | 3,006129 |
| 3 | 1,031629 | 2,004733 | 3,000689 |
| 4 | 0,998139 | 1,999204 | 2,999712 |

Aynı problemde Gauss-Seidel'in 4. iterasyonu (0,996582; 1,998291; 2,999573), Jacobi'ninki (0,96875; 1,96875; 2,96875)'tir.

## 6. Durdurma ölçütleri

Her bileşen için yaklaşık bağıl hata hesaplanır ve en büyüğü ölçütle karşılaştırılır:

**max_i |(xᵢ⁽ᵏ⁺¹⁾ − xᵢ⁽ᵏ⁾)/xᵢ⁽ᵏ⁺¹⁾|·%100 < εₛ**

Alternatif olarak normlar kullanılır: ‖x⁽ᵏ⁺¹⁾ − x⁽ᵏ⁾‖∞ < ε ya da artığa dayalı ‖b − Ax⁽ᵏ⁾‖/‖b‖ < ε. Ayrıca her zaman bir
**en fazla iterasyon** sınırı konur. Yavaş yakınsayan yöntemlerde ardışık farkın küçük olması gerçek hatanın küçük olduğunu
garanti etmez: hata ≈ ρ/(1 − ρ) × (ardışık fark) kadar olabilir; ρ = 0,99 ise gerçek hata ardışık farkın yaklaşık 99
katıdır.

## 7. Doğrudan ve iteratif yöntemlerin karşılaştırılması

| Ölçüt | Doğrudan (Gauss, LU) | İteratif (Jacobi, GS, SOR) |
|---|---|---|
| Sonuç | Sonlu adımda kesin (yuvarlama dışında) | Yaklaşık, toleransa bağlı |
| Maliyet | ≈ 2n³/3 | İterasyon sayısı × (sıfır olmayan eleman sayısı) |
| Bellek | Dolma (fill-in) nedeniyle büyür | Yalnızca sıfır olmayan elemanlar |
| Yakınsama | Her zaman (tekil değilse) | Koşula bağlı (köşegen baskınlık, ρ < 1) |
| Yuvarlama hatası | Birikebilir | Her iterasyon kendi kendini düzeltir |
| Uygun olduğu durum | Küçük-orta, yoğun matris; çok sağ taraf | Büyük, seyrek, köşegen baskın matris |

İteratif yöntemlerin bir avantajı da **yuvarlama hatalarına dayanıklılıktır**: bir iterasyonda yapılan hata sonraki
iterasyonlarda düzeltilir, çünkü her adım asıl denklemleri yeniden kullanır. Ayrıca iyi bir başlangıç tahmini (örneğin
önceki zaman adımının çözümü) varsa çok az iterasyonla sonuca ulaşılır.

Günümüzde büyük ölçekli problemlerde eşlenik gradyan (conjugate gradient) ve GMRES gibi Krylov altuzayı yöntemleri ön
koşullandırıcılarla (preconditioner) birlikte kullanılır; Jacobi ve Gauss-Seidel bu yöntemlerde çoğu zaman ön
koşullandırıcı ya da çok ızgaralı (multigrid) yöntemlerde yumuşatıcı olarak görev yapar.

## 8. Uygulama: ısıtılan plakada sıcaklık dağılımı (Liebmann yöntemi)

Kenarları sabit sıcaklıkta tutulan ince bir kare plakada kararlı sıcaklık dağılımı Laplace denklemiyle
(∂²T/∂x² + ∂²T/∂y² = 0) verilir. Plaka bir ızgaraya bölünüp türevler sonlu farklarla yazılınca her iç düğümün sıcaklığı
**dört komşusunun ortalaması** olur:

Tᵢ,ⱼ = (Tᵢ₊₁,ⱼ + Tᵢ₋₁,ⱼ + Tᵢ,ⱼ₊₁ + Tᵢ,ⱼ₋₁)/4 {{neden: İç düğüm sıcaklığını dört komşusunun aritmetik ortalaması olarak yaz}}

Bu denklemler Gauss-Seidel ile çözüldüğünde yönteme mühendislikte **Liebmann yöntemi** denir. Matris doğal olarak köşegen
baskındır (köşegen 4, komşular −1), dolayısıyla yakınsama garantilidir.

Örnek: üst kenar 100, sol kenar 75, sağ kenar 50, alt kenar 0 derecede tutulan plakada 2×2 iç düğüm olsun: sol üst a,
sağ üst b, sol alt c, sağ alt d. Denklemler:

a = (100 + 75 + b + c)/4; b = (100 + 50 + a + d)/4; c = (0 + 75 + a + d)/4; d = (0 + 50 + b + c)/4 {{neden: Dört komşu sıcaklık ortalamasını a düğümü için yaz ¦ Dört komşu sıcaklık ortalamasını b düğümü için yaz ¦ Dört komşu sıcaklık ortalamasını c düğümü için yaz ¦ Dört komşu sıcaklık ortalamasını d düğümü için yaz}}

Sıfır başlangıçla Gauss-Seidel:

| k | a | b | c | d |
|---|---|---|---|---|
| 1 | 43,7500 | 48,4375 | 29,6875 | 32,0313 |
| 2 | 63,2813 | 61,3281 | 42,5781 | 38,4766 |
| 3 | 69,7266 | 64,5508 | 45,8008 | 40,0879 |
| 4 | 71,3379 | 65,3564 | 46,6064 | 40,4907 |
| 5 | 71,7407 | 65,5579 | 46,8079 | 40,5914 |
| 6 | 71,8414 | 65,6082 | 46,8582 | 40,6166 |

Kesin çözüm (71,875; 65,625; 46,875; 40,625)'tir. Tablodan iki gözlem çıkar: (1) Her iterasyonda hata yaklaşık **dörtte
birine** iner (a'nın hatası 4., 5. ve 6. iterasyonlarda 0,537 → 0,134 → 0,034); bu, bu küçük problemde ρ(T_G) = 0,25 olmasıyla
uyumludur. (2) Yakınsama monotondur, bu yüzden ω > 1 ile aşırı gevşetme yakınsamayı hızlandırır. Gerçek mühendislik
problemlerinde ızgara yüzlerce düğüm içerir; ρ(T_G) 1'e çok yakınlaşır ve SOR (Liebmann yönteminde tipik ω ≈ 1,2-1,9)
iterasyon sayısını büyük ölçüde azaltır.

Bu problemde matris yazılmadan, yalnızca "dört komşunun ortalaması" kuralıyla çalışıldığına dikkat edin. İteratif
yöntemlerin büyük problemlerdeki gücü buradan gelir: matrisin saklanmasına bile gerek yoktur, yalnızca her düğümün
komşularıyla ilişkisini hesaplayan bir kural yeterlidir.

## 9. Doğrusal olmayan sistemlere uzantı

Gauss-Seidel fikri doğrusal olmayan sistemlere de uygulanabilir: her denklem bir bilinmeyen için çözülür ve yeni değerler
hemen kullanılır. 5. haftadaki x = √(10 − xy), y = √((57 − y)/(3x)) iterasyonu tam olarak böyle bir doğrusal olmayan
Gauss-Seidel uygulamasıdır. Yakınsama, doğrusal durumda olduğu gibi denklemlerin sırası ve yazılış biçimine bağlıdır.

## Özet

- İteratif yöntemler: xᵢ = (bᵢ − Σⱼ≠ᵢ aᵢⱼxⱼ)/aᵢᵢ formülünü tekrar tekrar uygular.
- **Jacobi**: tüm yeni değerler eski iterasyondan; iki dizi gerekir; paralelleştirilebilir.
- **Gauss-Seidel**: yeni değer hesaplanınca hemen kullanılır; tek dizi; genellikle yaklaşık iki kat hızlı.
- **Kesin köşegen baskınlık** (|aᵢᵢ| > Σ|aᵢⱼ|) yakınsama için yeterli koşuldur; gerekirse denklemler yeniden sıralanır.
  Gerekli ve yeterli koşul ρ(T) < 1.
- **SOR**: x = ωx_GS + (1 − ω)x_eski; 0 < ω < 2; ω > 1 hızlandırır, ω < 1 dengeler. {{neden: -}}
- Durdurma: bileşenlerin en büyük εₐ'sı, norm ya da artık ölçütü ve iterasyon sınırı.
- Büyük ve seyrek sistemlerde iteratif yöntemler, küçük ve yoğun sistemlerde doğrudan yöntemler tercih edilir.

## Sınavda nasıl çıkar?

- 3×3 sistemde 2-3 Jacobi ve Gauss-Seidel iterasyonu, εₐ hesabı ve karşılaştırma.
- Köşegen baskınlık kontrolü; gerekiyorsa denklemleri yeniden sıralama.
- Verilen ω ile SOR iterasyonu.
- Doğrudan ve iteratif yöntemlerin karşılaştırılması üzerine kavram soruları.
