# 3. Hafta: Alterne Seriler ve Mutlak Yakınsaklık

## kolay

? coktan
Σ (−1)ⁿ⁺¹/n (alterne harmonik seri) için hangisi doğrudur?
* Koşullu yakınsaktır
- Mutlak yakınsaktır
- Iraksaktır
- Toplamı 1'dir
- Geometriktir
> Kendisi yakınsak, mutlak değer serisi (harmonik) ıraksak.

? coktan
Σ (−1)ⁿ/n² serisi için hangisi doğrudur?
- Koşullu yakınsaktır
* Mutlak yakınsaktır
- Iraksaktır
- Alterne seri testi uygulanamaz
- Toplamı 0'dır
> Σ 1/n² yakınsak.

? coktan
Alterne seri testinin koşulları sağlanıyorsa Sₙ kısmi toplamının hatası için hangisi doğrudur?
- |S − Sₙ| ≤ bₙ
- |S − Sₙ| ≤ 1/n
* |S − Sₙ| ≤ bₙ₊₁
- |S − Sₙ| = bₙ₊₁
- Hata tahmin edilemez
> İlk atılan terim hatayı sınırlar.

? coktan
Σ (−1)ⁿ n/(n + 1) serisi için hangisi doğrudur?
- Alterne seri testine göre yakınsar
- Koşullu yakınsar
- Mutlak yakınsar
* n. terim testine göre ıraksar
- Toplamı −1/2'dir
> Terimlerin mutlak değeri 1'e gider.

? coktan
Σ (−1)ⁿ/nᵖ serisi hangi p değerleri için koşullu yakınsaktır?
- p > 1
- p ≤ 0
- p ≥ 2
- Hiçbir p için
* 0 < p ≤ 1
> p > 1'de mutlak yakınsaktır.

? dy
Mutlak yakınsak her seri yakınsaktır.
= doğru
> 0 ≤ aₙ + |aₙ| ≤ 2|aₙ| karşılaştırmasıyla kanıtlanır.

? klasik
Alterne seri testini (Leibniz) ifade ediniz. Σ (−1)ⁿ⁺¹/n ve Σ (−1)ⁿ/√n serilerinin yakınsak olduğunu testin koşullarını göstererek kanıtlayınız. Her iki serinin mutlak yakınsak mı koşullu yakınsak mı olduğunu belirtiniz.
= Test: bₙ > 0, (bir noktadan sonra) bₙ₊₁ ≤ bₙ ve bₙ → 0 ise Σ (−1)ⁿ⁺¹bₙ yakınsaktır. (1) bₙ = 1/n: 1/(n + 1) < 1/n (azalan), 1/n → 0 ⇒ yakınsak; Σ 1/n ıraksak ⇒ koşullu yakınsak. (2) bₙ = 1/√n: azalan, → 0 ⇒ yakınsak; Σ 1/√n (p = 1/2) ıraksak ⇒ koşullu yakınsak. Puanlama: ifade 3, iki seri 3,5'er. {{neden: Pozitif terimlerin azalanlığını ve sıfıra gittiğini kontrol et ¦ Leibniz testinden yakınsaklığı yaz, mutlak değer serisini harmonik seriyle incele ¦ Kendisi yakınsak ama mutlak değer serisi ıraksaktır ¦ Leibniz testinin azalanlık ve sıfır limit koşullarını kontrol et ¦ Mutlak değer serisini p-serisi teoremiyle incele ¦ Kendisi yakınsak ama mutlak değer serisi ıraksaktır}}
> Alterne seri testi mutlak yakınsaklık hakkında bilgi vermez; ayrıca Σ |aₙ| incelenmelidir.

? klasik
Mutlak yakınsaklık ve koşullu yakınsaklık kavramlarını tanımlayınız. Aşağıdaki serileri sınıflandırınız: (a) Σ (−1)ⁿ/n² (b) Σ (−1)ⁿ⁺¹/n (c) Σ sin n/n² (d) Σ (−1)ⁿ n/(n + 1).
= Mutlak yakınsak: Σ |aₙ| yakınsak. Koşullu yakınsak: Σ aₙ yakınsak, Σ |aₙ| ıraksak. (a) Σ 1/n² yakınsak ⇒ mutlak yakınsak. (b) Leibniz ile yakınsak, harmonik ıraksak ⇒ koşullu. (c) |sin n/n²| ≤ 1/n² ⇒ mutlak yakınsak (seri alterne değildir, işaretler düzensizdir). (d) Terimler 0'a gitmez ⇒ ıraksak. Puanlama: tanımlar 2, her şık 2. {{neden: Mutlak değer serisini p-serisi teoremiyle incele ¦ Mutlak değer serisi yakınsaktır ¦  ¦ Kendisi yakınsak, mutlak değer serisi ıraksaktır ¦ Mutlak değer alıp sinüsü üstten sınırla ¦ Doğrudan karşılaştırmayla mutlak değer serisi yakınsaktır ¦  ¦ n'inci terim testinden seri ıraksaktır}}
> İşaretleri düzensiz serilerde mutlak yakınsaklık en kullanışlı araçtır.

? klasik
Σ (−1)ⁿ⁺¹/n! serisinin toplamı 1 − 1/e ≈ 0,632121'dir. Hatanın 0,001'den küçük olması için kaç terim alınması gerektiğini alterne seri hata tahminiyle bulunuz. Bu kısmi toplamı hesaplayınız ve gerçek hatayı tahminle karşılaştırınız.
= Hata ≤ bₙ₊₁ = 1/(n + 1)!. 1/6! = 1/720 ≈ 0,00139 > 0,001; 1/7! = 1/5040 ≈ 0,000198 < 0,001 ⇒ n = 6 terim. S₆ = 1 − 1/2 + 1/6 − 1/24 + 1/120 − 1/720 ≈ 0,631944. Gerçek hata |0,632121 − 0,631944| ≈ 0,000176 ≤ 0,000198 ✓. Puanlama: terim sayısı 4, kısmi toplam 4, karşılaştırma 2. {{neden: Alterne seri hata tahmininde ilk atılan terimi yaz ¦ Altıncı terimin hata sınırını aştığını kontrol et ¦ Bir sonraki terimin istenen hata sınırının altında kaldığını gör ¦ İlk atılan terim yedinci olduğundan altı terim yeterlidir ¦ Serinin ilk altı terimini işaretleriyle topla ¦ Gerçek toplamla kısmi toplam farkının hata sınırından küçük olduğunu doğrula}}
> Faktöriyel paydalar çok hızlı yakınsama sağlar.

? klasik
Σ (−1)ⁿ⁺¹/n serisinin ilk dört teriminin toplamını hesaplayınız ve gerçek toplam ln 2 ≈ 0,6931 ile farkını alterne seri hata tahminiyle karşılaştırınız. Hatanın 0,001'den küçük olması için kaç terim gerekir?
= S₄ = 1 − 1/2 + 1/3 − 1/4 = 7/12 ≈ 0,5833. Hata sınırı b₅ = 1/5 = 0,2; gerçek hata ≈ 0,1098 ≤ 0,2 ✓; ilk atılan terim (+1/5) pozitif olduğundan S > S₄ ✓. 1/(n + 1) < 0,001 ⇒ n + 1 > 1000 ⇒ n = 1000 terim. Puanlama: S₄ 3, karşılaştırma 3, terim sayısı 4. {{neden: Serinin ilk dört terimini işaretleriyle topla ¦ Alterne seri hata tahmini için beşinci terimi al ¦ Verilen gerçek toplamla kısmi toplam farkını sınırla karşılaştır ¦  ¦ İlk atılan terimi istenen hata sınırından küçük yap ¦ Pozitif terimlerde eşitsizliği ters çevir ¦ Eşitsizliği sağlayan en küçük tam sayıyı seç}}
> Koşullu yakınsak seriler genellikle çok yavaş yakınsar.

? klasik
Σ (−1)ⁿ⁺¹/n³ serisinin toplamını 0,001'den küçük hatayla hesaplamak için kaç terim yeterlidir? Toplamın S₁₀'dan büyük mü küçük mü olduğunu belirtiniz.
= Hata ≤ 1/(n + 1)³ < 0,001 ⇔ (n + 1)³ > 1000 ⇔ n + 1 > 10 ⇔ n ≥ 10 ⇒ 10 terim (1/11³ ≈ 0,00075). S₁₀'dan sonra ilk atılan terim +1/11³ (n = 11 tek ⇒ (−1)¹² = +) pozitif olduğundan S > S₁₀. (S₁₀ ≈ 0,90112, S ≈ 0,90154.) Puanlama: terim sayısı 6, işaret 4. {{neden: İlk atılan terimi hata sınırından küçük yapıp küpkök alarak n'yi çöz ¦ Eşitsizliği sağlayan en küçük tam sayıyı seç ¦ }}
> n = 9 alınsaydı hata sınırı 1/1000 olurdu; "küçük" koşulu sağlanmaz.

? klasik
Σ (−1)ⁿ ln n/n serisinin yakınsaklığını inceleyiniz. bₙ = ln n/n dizisinin hangi n'den itibaren azalan olduğunu türevle gösteriniz. Seri mutlak yakınsak mıdır?
= f(x) = ln x/x ⇒ f'(x) = (1 − ln x)/x² < 0 ⇔ ln x > 1 ⇔ x > e ⇒ n ≥ 3'ten itibaren azalan. lim ln n/n = 0 (L'Hôpital). Leibniz koşulları (n ≥ 3) sağlanır ⇒ seri yakınsak. |aₙ| = ln n/n ≥ 1/n (n ≥ 3) ve harmonik ıraksak ⇒ Σ |aₙ| ıraksak ⇒ koşullu yakınsak. Puanlama: azalanlık 4, limit 2, yakınsaklık 2, mutlak değer 2. {{neden: Azalanlığı türevle incelemek için sürekli fonksiyon tanımla ¦ Bölüm türevini alıp negatif olduğu aralığı çöz ¦ e'den büyük ilk tam sayıdan başlayarak dizi azalandır ¦  ¦  ¦ Alterne seri testinden yakınsaklık sonucunu yaz ¦ Mutlak değer serisini alttan harmonik seriyle sınırla ¦ Doğrudan karşılaştırma testini uygula ¦ Kendisi yakınsak ama mutlak değer serisi ıraksaktır}}
> Azalanlık "bir noktadan sonra" sağlanması yeterlidir; ilk birkaç terim sonucu değiştirmez.

? klasik
Aşağıdaki serilerin mutlak yakınsaklığını oran testiyle inceleyiniz: (a) Σ (−1)ⁿ n²/2ⁿ (b) Σ (−3)ⁿ/n! (c) Σ (−1)ⁿ 2ⁿ/n².
= (a) |aₙ₊₁/aₙ| = ((n + 1)/n)² · 1/2 → 1/2 < 1 ⇒ mutlak yakınsak. (b) 3/(n + 1) → 0 ⇒ mutlak yakınsak. (c) 2 (n/(n + 1))² → 2 > 1 ⇒ ıraksak (|aₙ| → ∞). Puanlama: (a) 3, (b) 3, (c) 4. {{neden: Mutlak değerle ardışık terimleri oranlayıp limite geç ¦ Oran testi limiti birden küçüktür ¦ Mutlak değerle ardışık terimleri oranlayıp faktöriyelleri sadeleştir ¦ Oran testi limiti birden küçüktür ¦ Mutlak değerle ardışık terimleri oranlayıp limite geç ¦ Oran testi limiti birden büyüktür}}
> Oran testinde ρ > 1 ise terimler sıfıra gitmez; seri yalnızca mutlak değil, kendisi de ıraksaktır.

## orta

? coktan
Σ (−1)ⁿ⁺¹/n³ toplamını 0,001'den küçük hatayla bulmak için en az kaç terim gerekir?
* 10
- 9
- 11
- 100
- 1000
> 1/11³ ≈ 0,00075 < 0,001. {{neden: Alterne seri hata tahminiyle on birinci terimin sınırın altında kaldığını doğrula}}

? coktan
Σ (−1)ⁿ ln n/n serisi için hangisi doğrudur?
- Mutlak yakınsak
* Koşullu yakınsak
- Iraksak
- Terimleri sıfıra gitmez
- Geometrik
> Leibniz ile yakınsak; Σ ln n/n ıraksak.

? coktan
Σ (−1)ⁿ(√(n + 1) − √n) serisi için hangisi doğrudur?
- Iraksak
- Mutlak yakınsak
* Koşullu yakınsak
- Toplamı 0
- Terimleri 1'e gider
> √(n + 1) − √n = 1/(√(n + 1) + √n) ~ 1/(2√n). {{neden: Eşlenikle çarpıp bölerek büyük n için asimptotik ifadeyi bul}}

? coktan
Koşullu yakınsak bir serinin terimlerinin sırası değiştirilirse ne olabilir?
- Toplam asla değişmez
- Seri mutlaka ıraksar
- Seri mutlak yakınsak olur
* Toplam değişebilir; uygun sıralamayla istenen her sayı elde edilebilir
- Terimler sıfıra gitmez
> Riemann yeniden düzenleme teoremi.

? coktan
Σ (−1)ⁿ/(2n + 1) (n ≥ 0) serisinin toplamı π/4'tür. İlk 5 terimin toplamıyla yapılan hata en fazla ne kadardır?
- 1/9
- 1/13
- 1/5
- 0
* 1/11
> İlk atılan terim n = 5: 1/11.

? dy
Σ aₙ yakınsak ise Σ |aₙ| de yakınsaktır.
= yanlış
> Alterne harmonik seri karşı örnektir.

? klasik
Σ (−1)ⁿ(n + 1)/n² serisini mutlak yakınsaklık, koşullu yakınsaklık ve ıraksaklık açısından inceleyiniz.
= |aₙ| = (n + 1)/n² ~ 1/n ⇒ limit karşılaştırma ((n + 1)/n² ÷ 1/n → 1) ile Σ |aₙ| ıraksak. Leibniz: bₙ = (n + 1)/n² = 1/n + 1/n²; iki terim de azalan ⇒ bₙ azalan; bₙ → 0 ⇒ seri yakınsak. Sonuç: koşullu yakınsak. Puanlama: mutlak değer 4, Leibniz 4, sonuç 2. {{neden: Mutlak değerin büyük n davranışını harmonik seriyle karşılaştır ¦ Harmonik seri ıraksak olduğundan mutlak seri de ıraksar ¦ Kesri iki azalan pozitif terime ayır ¦ Azalan iki dizinin toplamı azalan ve limiti sıfırdır ¦ Leibniz alterne seri testi yakınsaklığı verir}}
> bₙ'yi parçalara ayırmak azalanlığı türev almadan göstermeyi kolaylaştırır.

? klasik
Σ (−1)ⁿ(√(n + 1) − √n) serisini inceleyiniz: (a) bₙ = √(n + 1) − √n'nin azalan ve 0'a giden olduğunu gösteriniz. (b) Serinin mutlak yakınsak olmadığını gösteriniz. (c) Sonucu yazınız.
= (a) bₙ = 1/(√(n + 1) + √n); payda artan ⇒ bₙ azalan; payda → ∞ ⇒ bₙ → 0. (b) bₙ/(1/√n) = √n/(√(n + 1) + √n) → 1/2 ⇒ Σ bₙ, Σ 1/√n gibi ıraksak. (c) Leibniz ile yakınsak, mutlak değil ⇒ koşullu yakınsak. Puanlama: (a) 4, (b) 4, (c) 2. {{neden: Pay ve paydayı eşlenikle çarparak ifadeyi düzenle ¦ Artan payda terimleri küçültür ve sonsuza gider ¦ Payda sonsuza giderken kesrin limiti sıfır olur ¦ Limit karşılaştırma için p-serisi terimine böl ¦ Karşılaştırılan p-serisi ıraksak olduğundan bu seri de ıraksar ¦  ¦ Koşullu yakınsaklık tanımı gereği sonucu yaz}}
> Kök farklarında eşlenikle çarpmak hem azalanlığı hem de büyüme hızını gösterir.

? klasik
Aşağıdaki serileri mutlak yakınsak, koşullu yakınsak veya ıraksak olarak sınıflandırınız ve kullandığınız testleri belirtiniz: (a) Σ (−1)ⁿ n!/nⁿ (b) Σ (−1)ⁿ/(n ln n) (n ≥ 2) (c) Σ cos(nπ)/n^(3/2) (d) Σ (−1)ⁿ (1 + 1/n)ⁿ.
= (a) |aₙ|'ye oran testi: (n/(n + 1))ⁿ → 1/e < 1 ⇒ mutlak yakınsak. (b) Σ 1/(n ln n) integral testiyle ıraksak; 1/(n ln n) azalan ve → 0 ⇒ Leibniz ile yakınsak ⇒ koşullu. (c) cos(nπ) = (−1)ⁿ; Σ 1/n^(3/2) yakınsak ⇒ mutlak yakınsak. (d) |aₙ| → e ≠ 0 ⇒ ıraksak. Puanlama: her şık 2,5. {{neden: Ardışık terimlerin oranının limitini oran testiyle bul ¦ Oran limiti birden küçükse seri mutlak yakınsar ¦ Payda artıp sonsuza gittiğinden terimler sıfıra azalır ¦ Alterne seri testinin iki koşulu da sağlanır ¦ Kendisi yakınsak mutlak serisi ıraksak olduğundan koşulludur ¦ Kosinüs değerini işaret değiştiren üs olarak yaz ¦ Üs birden büyük olduğundan p-serisi yakınsar ¦ Mutlak değer serisi yakınsadığından seri mutlak yakınsaktır ¦ Ünlü üstel limit gereği genel terim sıfıra gitmez ¦ Genel terim testi gereği seri ıraksar}}
> cos(nπ) = (−1)ⁿ eşitliği gizli alterne serileri ortaya çıkarır.

? klasik
Σ (−1)ⁿ⁺¹/n² serisinin toplamı π²/12 ≈ 0,822467'dir. (a) S₅'i hesaplayıp hata sınırıyla karşılaştırınız. (b) 10⁻⁴'ten küçük hata için kaç terim gerekir? (c) S'nin S₅'ten büyük mü küçük mü olduğunu belirtiniz.
= (a) S₅ = 1 − 1/4 + 1/9 − 1/16 + 1/25 ≈ 0,838611. Hata sınırı b₆ = 1/36 ≈ 0,02778; gerçek hata ≈ 0,01614 ≤ 0,02778 ✓. (b) 1/(n + 1)² < 10⁻⁴ ⇔ n + 1 > 100 ⇔ n ≥ 100 ⇒ 100 terim. (c) İlk atılan terim −1/36 negatif ⇒ S < S₅ ✓ (0,8225 < 0,8386). Puanlama: (a) 4, (b) 3, (c) 3. {{neden: İlk beş terimi toplayarak kısmi toplamı yaz ¦ Alterne seri hata sınırı ilk atılan terimdir ¦ Gerçek toplamla kısmi toplamın farkını sınırla karşılaştır ¦ İlk atılan terimi istenen hata sınırından küçük tut ¦  ¦ Sıradaki terimin işaretine bak ¦ Negatif terim atıldığından gerçek toplam kısmi toplamdan küçüktür}}
> Kısmi toplamlar gerçek değerin bir üstünde, bir altında salınır.

? klasik
Mutlak yakınsak serinin yakınsak olduğunu ispatlayınız (ipucu: 0 ≤ aₙ + |aₙ| ≤ 2|aₙ|). Bu teoremin tersinin neden doğru olmadığını bir örnekle gösteriniz.
= Σ |aₙ| yakınsak olsun. Her n için −|aₙ| ≤ aₙ ≤ |aₙ| ⇒ 0 ≤ aₙ + |aₙ| ≤ 2|aₙ|. Σ 2|aₙ| yakınsak olduğundan karşılaştırma testiyle Σ (aₙ + |aₙ|) yakınsak. Σ aₙ = Σ (aₙ + |aₙ|) − Σ |aₙ|, iki yakınsak serinin farkı ⇒ yakınsak. Tersi: Σ (−1)ⁿ⁺¹/n yakınsak ama Σ 1/n ıraksak. Puanlama: ispat 7, karşı örnek 3. {{neden: Mutlak değerin temel eşitsizliğini her terim için yaz ¦ Eşitsizliğin her yanına mutlak değeri ekle ¦ Seriyi iki yakınsak serinin farkı olarak düzenle ¦ Yakınsak serilerin farkı yine yakınsaktır}}
> Karşılaştırma testi yalnızca pozitif terimli serilerde kullanılabildiği için aₙ + |aₙ| ≥ 0 seçimi önemlidir.

? klasik
arctan x = x − x³/3 + x⁵/5 − x⁷/7 + … (|x| ≤ 1) açılımı verilmektedir. arctan(1/2)'yi ilk üç terimle hesaplayınız ve alterne seri hata tahminini kullanarak hatayı sınırlayınız. arctan(1/2) ≈ 0,463648 ile karşılaştırınız.
= x = 1/2: 1/2 − (1/8)/3 + (1/32)/5 = 0,5 − 0,041667 + 0,00625 = 0,464583. Hata ≤ dördüncü terim (1/2)⁷/7 = 1/896 ≈ 0,001116. Gerçek hata ≈ 0,000935 ≤ 0,001116 ✓. Atılan terim negatif ⇒ gerçek değer hesaplanandan küçük ✓. Puanlama: toplam 4, hata sınırı 4, karşılaştırma 2. {{neden: Verilen açılımda x yerine değeri koyup ilk üç terimi topla ¦ Alterne seri hata tahminini ilk atılan terimle kur ¦ Verilen gerçek değerle farkı alıp sınırla karşılaştır ¦  ¦ İlk atılan terim negatifse toplam tahminden küçüktür}}
> Bu tür seriler hesap makinelerinin trigonometrik fonksiyonları hesaplama yöntemlerinin temelidir (5. hafta).

## zor

? coktan
Σ (−1)ⁿ/(n ln n) (n ≥ 2) serisi için hangisi doğrudur?
* Koşullu yakınsak
- Mutlak yakınsak
- Iraksak
- Oran testiyle mutlak yakınsak
- Terimler sıfıra gitmez
> Σ 1/(n ln n) integral testiyle ıraksar.

? coktan
Σ (−1)ⁿ n!/nⁿ serisi için hangisi doğrudur?
- Koşullu yakınsak
* Mutlak yakınsak (oran 1/e)
- Iraksak
- Oran testi sonuç vermez
- Alterne test uygulanamaz
> ρ = 1/e < 1. {{neden: Oran testi limiti birden küçük olduğundan mutlak yakınsar}}

? coktan
Σ (−1)ⁿ bₙ'de bₙ → 0 fakat bₙ azalan değilse hangisi doğrudur?
- Seri kesinlikle ıraksar
- Seri kesinlikle yakınsar
* Alterne seri testi uygulanamaz; seri yakınsak veya ıraksak olabilir
- Seri mutlak yakınsaktır
- Seri geometriktir
> Test koşulu sağlanmazsa sonuç çıkmaz.

? coktan
1 − 1/2 + 1/3 − 1/4 + … = ln 2 iken terimler "iki pozitif, bir negatif" sırasıyla yeniden düzenlenirse (1 + 1/3 − 1/2 + 1/5 + 1/7 − 1/4 + …) toplam (3/2) ln 2 olur. Bu durum neyi gösterir?
- Toplama hatası yapılmıştır
- Seri aslında ıraksaktır
- Mutlak yakınsak serilerde sıra önemlidir
* Koşullu yakınsak serilerde terim sırası toplamı etkiler
- ln 2 = 0'dır
> Riemann yeniden düzenleme teoremi.

? coktan
Σ (−1)ⁿ sin(1/n) serisi için hangisi doğrudur?
- Mutlak yakınsak
- Iraksak
- Terimler 1'e gider
- Toplamı 0
* Koşullu yakınsak
> sin(1/n) azalan, → 0; Σ sin(1/n) ~ Σ 1/n ıraksak.

? dy
Σ aₙ mutlak yakınsak ise Σ aₙ² de yakınsaktır.
= doğru
> |aₙ| → 0 ⇒ bir noktadan sonra aₙ² ≤ |aₙ|. {{neden: Mutlak yakınsak serinin genel terimi sıfıra gider ¦ Sıfırla bir arasındaki sayının karesi kendisinden küçüktür}}

? klasik
bₙ = 1/n (n tek) ve bₙ = 1/n² (n çift) olarak tanımlanan Σ (−1)ⁿ⁺¹ bₙ = 1 − 1/4 + 1/3 − 1/16 + 1/5 − … serisi için (a) bₙ → 0 olduğunu, (b) bₙ'nin azalan olmadığını gösteriniz. (c) Serinin ıraksak olduğunu tek ve çift terimleri ayırarak gösteriniz. Bu örnek alterne seri testinin hangi koşulunun gerekli olduğunu gösterir?
= (a) Her iki alt dizi de 0'a gider ⇒ bₙ → 0. (b) b₂ = 1/4 < b₃ = 1/3 ⇒ azalan değil. (c) S₂ₖ = Σ (tek n ≤ 2k) 1/n − Σ (çift n ≤ 2k) 1/n². İkinci toplam yakınsak (Σ 1/(4m²) = π²/24) ama ilk toplam Σ 1/(2m − 1) ~ harmonik gibi ıraksaktır ⇒ S₂ₖ → ∞ ⇒ seri ıraksak. Bu, terimlerin sıfıra gitmesinin yetmediğini; azalanlık koşulunun gerekli olduğunu gösterir. Puanlama: (a) 2, (b) 2, (c) 4, yorum 2. {{neden: Tek ve çift indisli alt dizilerin limitlerini incele ¦ Tek ve çift alt diziler sıfıra gittiğinden dizi sıfıra gider ¦ Azalanlığı çürütmek için ardışık iki terimi karşılaştır ¦ Sonraki terim daha büyük olduğundan dizi azalan değildir ¦ Kısmi toplamı tek ve çift indisli terimlere ayır ¦ Iraksak toplamdan yakınsak toplam çıkarılınca sonsuza gider ¦ Kısmi toplamlar sonsuza gittiğinden seri ıraksar}}
> Azalanlık koşulu "teknik ayrıntı" değildir; atlanırsa yanlış sonuç çıkar.

? klasik
Σ (−1)ⁿ/nᵖ serisini p'nin tüm gerçel değerleri için mutlak yakınsak, koşullu yakınsak ve ıraksak olarak sınıflandırınız; her durumu gerekçelendiriniz.
= p > 1: Σ 1/nᵖ yakınsak ⇒ mutlak yakınsak. 0 < p ≤ 1: 1/nᵖ azalan ve → 0 ⇒ Leibniz ile yakınsak; Σ 1/nᵖ (p ≤ 1) ıraksak ⇒ koşullu yakınsak. p = 0: terimler (−1)ⁿ, sıfıra gitmez ⇒ ıraksak. p < 0: |aₙ| = n^|p| → ∞ ⇒ ıraksak. Puanlama: p > 1 3, 0 < p ≤ 1 4, p ≤ 0 3. {{neden: Üs birden büyükse p-serisi yakınsaktır ¦ Mutlak değer serisi yakınsadığından seri mutlak yakınsaktır ¦ Pozitif p için terimler azalarak sıfıra gider ¦ Alterne test yakınsaklık verir ancak p-serisi ıraksar ¦ Kendisi yakınsak mutlak serisi ıraksak olduğundan koşullu yakınsaktır ¦ Genel terim salınır ve sıfıra yaklaşmaz ¦ Genel terim testi gereği seri ıraksar ¦ Negatif üs terimleri paya taşıyıp sonsuza büyütür ¦ Genel terim sıfıra gitmediğinden seri ıraksar}}
> Bu sınıflandırma, alterne serilerin p-serisi kılavuzudur.

? klasik
Σ (−1)ⁿ⁺¹/n = ln 2 serisinin terimlerinin yeniden düzenlenmesiyle toplamın değişebileceğini gösteriniz: S = 1 − 1/2 + 1/3 − 1/4 + … olsun. (1/2)S = 1/2 − 1/4 + 1/6 − … serisini S ile terim terim toplayarak 1 + 1/3 − 1/2 + 1/5 + 1/7 − 1/4 + … = (3/2) ln 2 olduğunu elde ediniz ve sonucu yorumlayınız.
= S = 1 − 1/2 + 1/3 − 1/4 + 1/5 − 1/6 + 1/7 − 1/8 + …; (1/2)S = 0 + 1/2 + 0 − 1/4 + 0 + 1/6 + 0 − 1/8 + … (aralara 0 eklenerek hizalanır). Terim terim toplam: 1 + 0 + 1/3 − 1/2 + 1/5 + 0 + 1/7 − 1/4 + … = 1 + 1/3 − 1/2 + 1/5 + 1/7 − 1/4 + … = (3/2)S = (3/2) ln 2. Elde edilen seri S'nin terimlerinin yeniden sıralanmışıdır (iki pozitif, bir negatif) ama toplamı farklıdır. Bu, koşullu yakınsak serilerde sonsuz toplamın değişme özelliğinin geçerli olmadığını gösterir (Riemann teoremi). Puanlama: hizalama 4, toplam 3, yorum 3. {{neden:  ¦ Çift paydalı terimleri alt alta getirmek için sıfırlar ekle ¦ Hizalanan iki seriyi terim terim toplayıp sıfırları at}}
> Mutlak yakınsak serilerde bu olamaz; sıra ne olursa olsun toplam aynıdır.

? klasik
Σ (−1)ⁿ⁺¹ n/(n² + 1) serisinin yakınsaklığını inceleyiniz. Toplamı 0,01'den küçük hatayla hesaplamak için kaç terim gerekir?
= bₙ = n/(n² + 1); f'(x) = (1 − x²)/(x² + 1)² < 0 (x > 1) ⇒ azalan; bₙ → 0 ⇒ Leibniz ile yakınsak. Σ bₙ ~ Σ 1/n ıraksak ⇒ koşullu yakınsak. Hata: bₙ₊₁ = (n + 1)/((n + 1)² + 1) < 0,01 ⇔ 100(n + 1) < (n + 1)² + 1. m = n + 1 ⇒ m² − 100m + 1 > 0 ⇒ m > 99,99 ⇒ m ≥ 100 ⇒ n ≥ 99 terim (b₁₀₀ = 100/10001 ≈ 0,009999 < 0,01). Puanlama: yakınsaklık 4, sınıflandırma 2, terim sayısı 4. {{neden:  ¦ Azalanlığı göstermek için bölüm kuralıyla türev al ¦ Negatif türev azalanlığı ve payda derecesi sıfır limitini verir ¦ Alterne seri testinin koşulları sağlanır ¦ Büyük n için harmonik seriyle karşılaştır ¦ Kendisi yakınsak mutlak serisi ıraksak olduğundan koşullu yakınsaktır ¦ Alterne hata sınırını yazıp içler dışlar çarpımı yap ¦ Eşitsizliği sadeleştirmek için değişken değiştir ¦ Tüm terimleri tek tarafa topla ¦ İkinci dereceden eşitsizliğin büyük kökünü bul ¦ Tam sayı koşulu gereği yukarı yuvarla ¦ Değişken dönüşümünü geri alıp gereken terim sayısını bul}}
> Koşullu yakınsak serilerde istenen doğruluk için çok sayıda terim gerekir.

? klasik
Bir aₙ dizisi için Σ aₙ'nin mutlak yakınsak olduğu biliniyor. Aşağıdaki iddiaları ispatlayınız veya karşı örnekle çürütünüz: (a) Σ aₙ² yakınsaktır. (b) Σ aₙ/n yakınsaktır. (c) Σ √|aₙ| yakınsaktır. (d) Σ (−1)ⁿ aₙ yakınsaktır.
= (a) Doğru: |aₙ| → 0 ⇒ bir N'den sonra |aₙ| < 1 ⇒ aₙ² ≤ |aₙ| ⇒ karşılaştırmayla yakınsak. (b) Doğru: |aₙ/n| ≤ |aₙ| ⇒ mutlak yakınsak. (c) Yanlış: aₙ = 1/n² için Σ |aₙ| yakınsak ama √|aₙ| = 1/n ⇒ harmonik ıraksak. (d) Doğru: |(−1)ⁿaₙ| = |aₙ| ⇒ mutlak yakınsak. Puanlama: her şık 2,5. {{neden: Mutlak yakınsak serinin genel terimi sıfıra gider ¦ Limit tanımı gereği terimler bir yerden sonra birden küçüktür ¦ Birden küçük pozitif sayının karesi kendisinden küçüktür ¦ Yakınsak mutlak seriyle karşılaştırma testi uygula ¦ Doğal sayıya bölmek mutlak değeri küçültür ¦ Karşılaştırma testiyle mutlak yakınsaklık elde edilir ¦ Karekökü harmonik seri veren bir karşı örnek seç ¦ Harmonik seri ıraksak olduğundan iddia çürütülür ¦ İşaret çarpanı mutlak değeri değiştirmez ¦ Mutlak değer serisi aynı kaldığından seri mutlak yakınsaktır}}
> Karşı örnek bulmak için en basit p-serileri çoğu zaman yeterlidir.

? klasik
Σ (−1)ⁿ 3ⁿ/(n · 4ⁿ) ve Σ (−1)ⁿ 4ⁿ/(n · 3ⁿ) serilerini inceleyiniz. Ardından x'e bağlı Σ (−1)ⁿ xⁿ/n serisinin hangi x değerleri için mutlak yakınsak, koşullu yakınsak ve ıraksak olduğunu belirleyiniz.
= (1) |aₙ| = (3/4)ⁿ/n; oran (3/4) n/(n + 1) → 3/4 < 1 ⇒ mutlak yakınsak. (2) |aₙ| = (4/3)ⁿ/n → ∞ ⇒ ıraksak. Genel: |aₙ₊₁/aₙ| → |x|. |x| < 1 ⇒ mutlak yakınsak; |x| > 1 ⇒ ıraksak. x = 1: Σ (−1)ⁿ/n ⇒ koşullu yakınsak. x = −1: Σ (−1)ⁿ(−1)ⁿ/n = Σ 1/n ⇒ ıraksak. Puanlama: iki seri 2 + 2, genel durum 3, uç noktalar 3. {{neden: Mutlak yakınsaklık için genel terimin mutlak değerini yaz ¦ Ardışık terimlerin oranının limitini oran testiyle bul ¦ Oran limiti birden küçükse seri mutlak yakınsar ¦ Üstel büyüme doğrusal büyümeyi bastırır ¦ Genel terim testi gereği seri ıraksar ¦ Oran testinde yakınsaklık koşulunu yaz ¦ Oran testiyle mutlak yakınsaklık sonucunu ve ıraksaklık koşulunu yaz ¦ Oran limiti birden büyük olduğundan seri ıraksar ¦ Sağ uç noktayı seride yerine koy ¦ Alterne harmonik seri koşullu yakınsaktır ¦ Sol uç noktayı koyup işaretleri çarp ¦ Elde edilen harmonik seri ıraksaktır}}
> Bu inceleme, gelecek haftanın konusu olan kuvvet serilerinin yakınsaklık aralığının ((−1, 1]) ilk örneğidir.

## orta

? klasik
Aşağıdaki serileri mutlak yakınsak, koşullu yakınsak veya ıraksak olarak sınıflandırınız: (a) Σ (−1)ⁿ⁺¹/(2n + 1) (b) Σ (−1)ⁿ/(n² + 1) (c) Σ (−1)ⁿ ⁿ√n (d) Σ (−1)ⁿ sin(1/n²).
= (a) bₙ = 1/(2n + 1) azalan, → 0 ⇒ yakınsak; Σ 1/(2n + 1) ~ (1/2)Σ 1/n ıraksak ⇒ koşullu yakınsak. (b) 1/(n² + 1) < 1/n² ⇒ mutlak yakınsak. (c) ⁿ√n → 1 ≠ 0 ⇒ terimler sıfıra gitmez ⇒ ıraksak. (d) 0 < sin(1/n²) ≤ 1/n² ⇒ Σ |aₙ| yakınsak ⇒ mutlak yakınsak. Puanlama: her şık 2,5. {{neden: Payda artıp sonsuza gittiğinden terimler sıfıra azalır ¦ Leibniz yakınsaklık verir ancak harmonik karşılaştırma ıraksaklık gösterir ¦ Kendisi yakınsak mutlak serisi ıraksak olduğundan koşullu yakınsaktır ¦ Yakınsak p-serisiyle üstten sınırla ¦ Karşılaştırma testiyle mutlak seri yakınsar ¦ n-inci kökün bilinen limitini kullan ¦  ¦ Genel terim testi gereği seri ıraksar ¦ Pozitif açılar için sinüs eşitsizliğini uygula ¦ Yakınsak p-serisiyle karşılaştırma testi uygula ¦ }}
> Önce mutlak değer serisine bakmak, çoğu zaman alterne seri testine gerek bırakmaz.
