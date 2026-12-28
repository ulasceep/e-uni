# 8. Hafta: Ortak Dağılımlar, Kovaryans ve Korelasyon

## kolay

? coktan
Ortak tabloda P(X = 0, Y = 0) = 0,1, P(X = 0, Y = 1) = 0,2 ise P(X = 0) kaçtır?
* 0,3
- 0,1
- 0,2
- 0,02
- 0,15
> Marjinal: satır toplamı.

? coktan
Cov(X, Y) aşağıdakilerden hangisine eşittir?
- E[X]E[Y]
* E[XY] − E[X]E[Y]
- E[X + Y] − E[X] − E[Y]
- Var(X)Var(Y)
- E[X²] − E[Y²]
> Kısa yol formülü.

? coktan
Korelasyon katsayısı ρ hangi aralıkta değer alır?
- [0, 1]
- (−∞, ∞)
* [−1, 1]
- [0, ∞)
- [−1, 0]
> Cauchy–Schwarz eşitsizliği.

? coktan
X ve Y bağımsız, Var(X) = 4, Var(Y) = 9 ise Var(X − Y) kaçtır?
- −5
- 5
- 36
* 13
- 1
> Bağımsızlıkta varyanslar toplanır.

? coktan
Cov(X, Y) = 3 ise Cov(2X, −Y) kaçtır?
- 3
- 6
- −3
- 12
* −6
> Cov(aX, cY) = ac Cov(X, Y). {{neden: Kovaryansın doğrusal ölçekleme özelliğini kullan}}

? dy
X ve Y bağımsızsa Cov(X, Y) = 0'dır.
= doğru
> E[XY] = E[X]E[Y].

? klasik
Ortak OKF tablosu: p(0,0) = 0,1; p(0,1) = 0,2; p(1,0) = 0,2; p(1,1) = 0,1; p(2,0) = 0,3; p(2,1) = 0,1. (a) Marjinal dağılımları, (b) E[X] ve E[Y]'yi, (c) X ile Y'nin bağımsız olup olmadığını bulunuz.
= (a) p_X: 0,3; 0,3; 0,4. p_Y: 0,6; 0,4. (b) E[X] = 0,3 + 0,8 = 1,1; E[Y] = 0,4. (c) p(0, 0) = 0,1 ≠ p_X(0)p_Y(0) = 0,3·0,6 = 0,18 ⇒ bağımlı. Puanlama: (a) 4, (b) 3, (c) 3.
> Bağımsızlık için tüm hücreler kontrol edilmeli; bozulan tek hücre yeter.

? klasik
X ve Y'nin ortak olasılıkları p(0,0) = 0,1; p(0,1) = 0,2; p(1,0) = 0,2; p(1,1) = 0,1; p(2,0) = 0,3; p(2,1) = 0,1'dir (ilk sayı X). E[XY], Cov(X, Y), Var(X), Var(Y) ve ρ'yu bulunuz; işaretini yorumlayınız.
= E[XY] = 1·1·0,1 + 2·1·0,1 = 0,3. Cov = 0,3 − 1,1·0,4 = −0,14. E[X²] = 0,3 + 1,6 = 1,9 ⇒ Var(X) = 1,9 − 1,21 = 0,69. Var(Y) = 0,4 − 0,16 = 0,24. ρ = −0,14/√(0,1656) ≈ −0,344. Zayıf-orta negatif ilişki: X büyüdükçe Y = 1 olma eğilimi azalır. Puanlama: E[XY] 2, Cov 2, varyanslar 3, ρ 2, yorum 1.
> Y Bernoulli olduğundan Var(Y) = p(1 − p) = 0,24.

? klasik
X ve Y'nin ortak olasılıkları p(0,0) = 0,1; p(0,1) = 0,2; p(1,0) = 0,2; p(1,1) = 0,1; p(2,0) = 0,3; p(2,1) = 0,1'dir (ilk sayı X). P(X = x | Y = 1) koşullu dağılımını, E[X | Y = 1]'i ve P(Y = 1 | X = 0)'ı bulunuz.
= P(X = 0 | Y = 1) = 0,2/0,4 = 0,5; P(X = 1 | Y = 1) = 0,1/0,4 = 0,25; P(X = 2 | Y = 1) = 0,25. E[X | Y = 1] = 0,25 + 0,5 = 0,75. P(Y = 1 | X = 0) = 0,2/0,3 = 2/3. Puanlama: koşullu dağılım 5, koşullu E 3, son olasılık 2. {{neden: Ortak olasılığı Y marjinal olasılığına böl ¦ Ortak olasılığı Y marjinal olasılığına böl ¦ Ortak olasılığı Y marjinal olasılığına böl ¦ X değerlerini koşullu olasılıklarıyla çarpıp topla ¦ Ortak olasılığı X marjinal olasılığına böl}}
> E[X | Y = 1] = 0,75 < E[X] = 1,1: negatif kovaryansla tutarlı.

? klasik
X ∈ {1, 2} (olasılıklar 1/4, 3/4) ve Y ∈ {0, 1} (1/3, 2/3) bağımsız değişkenlerdir. Ortak OKF tablosunu kurunuz, E[XY]'yi hesaplayıp E[X]E[Y]'ye eşit olduğunu doğrulayınız.
= p(x, y) = p_X(x)p_Y(y): p(1,0) = 1/12, p(1,1) = 2/12, p(2,0) = 3/12, p(2,1) = 6/12. E[XY] = 1·(2/12) + 2·(6/12) = 14/12 = 7/6. E[X] = 1/4 + 3/2 = 7/4, E[Y] = 2/3 ⇒ E[X]E[Y] = 14/12 = 7/6 ✓ ⇒ Cov = 0. Puanlama: tablo 4, E[XY] 3, doğrulama 3.
> Bağımsızlık ⇒ kovaryans sıfır (tersi genelde doğru değildir).

? klasik
Var(X) = 4, Var(Y) = 9, Cov(X, Y) = −2 olsun. (a) Var(X + Y), (b) Var(X − Y), (c) Var(2X − Y), (d) ρ'yu bulunuz.
= (a) 4 + 9 − 4 = 9. (b) 4 + 9 + 4 = 17. (c) 4·4 + 9 − 2·2·(−2) = 16 + 9 + 8 = 33. (d) ρ = −2/(2·3) = −1/3. Puanlama: her şık 2,5. {{neden: Toplamın varyans formülünde verilenleri yerine koy ¦ Farkın varyans formülünde kovaryans terimini çıkar ¦ Doğrusal bileşimin varyans formülünü uygula ¦ Kovaryansı standart sapmaların çarpımına böl}}
> Var(aX + bY) = a²Var(X) + b²Var(Y) + 2ab Cov(X, Y). {{neden: Doğrusal bileşimin genel varyans formülünü yaz}}

? klasik
Kovaryans ve korelasyonun farkını açıklayınız. Bir veri setinde uzunluk cm cinsinden ölçüldüğünde Cov(uzunluk, ağırlık) = 50 bulunmuş. Uzunluk mm'ye çevrilirse kovaryans ve korelasyon nasıl değişir?
= Kovaryans birime bağlıdır (değişkenlerin birimlerinin çarpımı); büyüklüğü yorumlanamaz. Korelasyon kovaryansın standart sapmalara bölünmüş hâlidir; birimsizdir ve [−1, 1]'dedir. mm = 10·cm ⇒ Cov(10X, Y) = 10·50 = 500; ρ değişmez (pay ve payda aynı oranda büyür). Puanlama: fark 4, kovaryans 3, korelasyon 3. {{neden: Birim dönüşüm katsayısını belirle ¦ Kovaryansın ölçekleme özelliğini uygula}}
> İlişkinin gücünü karşılaştırmak için korelasyon kullanılır.

## orta

? coktan
f(x, y) = kxy, 0 ≤ x, y ≤ 1 bir ortak yoğunluk ise k kaçtır?
* 4
- 1
- 2
- 1/4
- 8
> ∬xy = 1/4. {{neden: Ortak yoğunluğu birim kare üzerinde integre et}}

? coktan
f(x, y) = 2, 0 < y < x < 1 için f_X(x) nedir?
- 2
* 2x
- 2(1 − x)
- x
- 1
> ∫₀ˣ 2 dy.

? coktan
X ∈ {−1, 0, 1} eş olasılıklı ve Y = X² ise Cov(X, Y) kaçtır?
- 1/3
- 2/3
* 0
- 1
- −1/3
> E[X³] = 0, E[X] = 0; ama X ve Y bağımlıdır.

? coktan
Y = −3X + 5 ise ρ(X, Y) kaçtır?
- −3
- 3
- 1
* −1
- 0
> Negatif eğimli tam doğrusal ilişki.

? coktan
f(x, y) = x + y, 0 ≤ x, y ≤ 1 için P(X + Y < 1) kaçtır?
- 1/2
- 1/4
- 2/3
- 1/6
* 1/3
> ∫₀¹∫₀^(1−x) (x + y) dy dx.

? dy
Cov(X, Y) = 0 ise X ve Y kesinlikle bağımsızdır.
= yanlış
> Y = X² örneği (X simetrik).

? klasik
f(x, y) = x + y, 0 ≤ x, y ≤ 1. (a) Geçerli bir ortak yoğunluk olduğunu gösteriniz. (b) f_X(x)'i ve E[X]'i bulunuz. (c) P(X < 1/2, Y < 1/2)'yi hesaplayınız. (d) X ile Y bağımsız mıdır?
= (a) ∬(x + y) = 1/2 + 1/2 = 1, f ≥ 0 ✓. (b) f_X(x) = ∫₀¹ (x + y) dy = x + 1/2; E[X] = ∫₀¹ (x² + x/2) dx = 1/3 + 1/4 = 7/12. (c) ∫₀^½∫₀^½ (x + y) dy dx = 1/16 + 1/16 = 1/8. (d) f_X f_Y = (x + 1/2)(y + 1/2) ≠ x + y ⇒ bağımlı. Puanlama: (a) 2, (b) 3, (c) 3, (d) 2.
> (c): ∫₀^½∫₀^½ x dy dx = (1/2)(1/8) = 1/16; y için de 1/16.

? klasik
Aynı yoğunluk f(x, y) = x + y için E[XY], Cov(X, Y) ve ρ'yu bulunuz.
= E[XY] = ∫₀¹∫₀¹ xy(x + y) dy dx = ∫₀¹ (x²/2 + x/3) dx = 1/6 + 1/6 = 1/3. E[X] = E[Y] = 7/12 ⇒ Cov = 1/3 − 49/144 = −1/144. E[X²] = ∫₀¹ x²(x + 1/2) dx = 1/4 + 1/6 = 5/12 ⇒ Var(X) = 5/12 − 49/144 = 11/144. ρ = (−1/144)/(11/144) = −1/11 ≈ −0,091. Puanlama: E[XY] 3, Cov 3, Var 2, ρ 2.
> Çok zayıf negatif ilişki.

? klasik
f(x, y) = 2, 0 < y < x < 1 (üçgensel bölge). (a) Marjinal yoğunlukları, (b) E[X], E[Y], (c) Cov(X, Y) ve ρ'yu, (d) P(X < 1/2)'yi bulunuz.
= (a) f_X(x) = ∫₀ˣ 2 dy = 2x (0 < x < 1); f_Y(y) = ∫ᵧ¹ 2 dx = 2(1 − y). (b) E[X] = 2/3, E[Y] = 1/3. (c) E[XY] = ∫₀¹∫₀ˣ 2xy dy dx = ∫₀¹ x³ dx = 1/4 ⇒ Cov = 1/4 − 2/9 = 1/36. Var(X) = 1/2 − 4/9 = 1/18, Var(Y) = 1/6 − 1/9 = 1/18 ⇒ ρ = (1/36)/(1/18) = 1/2. (d) ∫₀^½ 2x dx = 1/4. Puanlama: (a) 3, (b) 2, (c) 4, (d) 1.
> Bölge dikdörtgen olmadığından değişkenler bağımlıdır (Y < X kısıtı).

? klasik
X ∈ {−1, 0, 1} eş olasılıklı ve Y = X² olsun. Cov(X, Y) = 0 olduğunu gösteriniz ve X ile Y'nin bağımsız olmadığını kanıtlayınız. Bu örnekten çıkan dersi yazınız.
= E[X] = 0, E[XY] = E[X³] = (−1 + 0 + 1)/3 = 0 ⇒ Cov = 0 − 0·E[Y] = 0. Bağımlılık: P(X = 0, Y = 1) = 0 ama P(X = 0)P(Y = 1) = (1/3)(2/3) = 2/9 ≠ 0. Ders: kovaryans yalnızca doğrusal ilişkiyi ölçer; doğrusal olmayan (burada parabolik) güçlü bir ilişkiyi kaçırabilir. Puanlama: Cov 4, bağımlılık 4, yorum 2.
> "Korelasyonsuz" ≠ "bağımsız".

? klasik
İki yatırımın yıllık getirileri: σ₁ = σ₂ = 10 (%), ρ = −0,5. Paranın yarısı birine, yarısı diğerine yatırılıyor. Portföy getirisinin standart sapmasını bulunuz; ρ = 1 ve ρ = 0 durumlarıyla karşılaştırınız.
= Var = 0,25·100 + 0,25·100 + 2·0,5·0,5·ρ·10·10 = 50 + 50ρ. ρ = −0,5: 25 ⇒ σ = 5. ρ = 0: 50 ⇒ σ ≈ 7,07. ρ = 1: 100 ⇒ σ = 10. Korelasyon azaldıkça çeşitlendirmenin riski azaltma etkisi artar. Puanlama: formül 4, üç durum 4, yorum 2. {{neden: Eşit ağırlıklı portföyün varyansını korelasyon cinsinden yaz ¦ Korelasyon değerini varyans ifadesinde yerine koy ¦ Standart sapma için varyansın karekökünü al ¦ Korelasyon değerini varyans ifadesinde yerine koy ¦ Standart sapma için varyansın karekökünü al ¦ Korelasyon değerini varyans ifadesinde yerine koy ¦ Standart sapma için varyansın karekökünü al}}
> ρ = −1 olsaydı risk tamamen sıfırlanırdı.

? klasik
Ortak OKF: p(1,1) = 0,2; p(1,2) = 0,1; p(2,1) = 0,1; p(2,2) = 0,3; p(3,1) = 0,1; p(3,2) = 0,2. E[X], E[Y], Cov(X, Y), Var(X + Y) ve E[X | Y = 2]'yi bulunuz.
= p_X: 0,3; 0,4; 0,3 ⇒ E[X] = 2, Var(X) = 4,6 − 4 = 0,6. p_Y: 0,4; 0,6 ⇒ E[Y] = 1,6, Var(Y) = 0,24. E[XY] = 0,2 + 0,2 + 0,2 + 1,2 + 0,3 + 1,2 = 3,3 ⇒ Cov = 3,3 − 3,2 = 0,1. Var(X + Y) = 0,6 + 0,24 + 0,2 = 1,04. E[X | Y = 2] = (0,1 + 0,6 + 0,6)/0,6 = 13/6 ≈ 2,17. Puanlama: marjinaller 2, Cov 3, Var(X + Y) 2, koşullu E 3.
> E[X | Y = 1] = 0,7/0,4 = 1,75 < 2,17: Y büyüdükçe X'in ortalaması artıyor (Cov > 0). {{neden: -}}

## zor

? coktan
Var(X) = Var(Y) = σ² ve ρ = −1 ise Var(X + Y) kaçtır?
* 0
- σ²
- 2σ²
- 4σ²
- −2σ²
> 2σ² + 2(−σ²).

? coktan
X₁, …, Xₙ bağımsız ve her birinin varyansı σ² ise X̄'nin varyansı nedir?
- σ²
* σ²/n
- nσ²
- σ/√n
- σ²/n²
> Var(ΣXᵢ/n) = nσ²/n². {{neden: Bağımsız toplamın varyansını n kareye böl}}

? coktan
X ve Y bağımsız ise E[XY] için hangisi doğrudur?
- E[X] + E[Y]
- 0
* E[X]E[Y]
- E[X]/E[Y]
- E[X²]E[Y²]
> Bağımsızlığın sonucu.

? coktan
σ₁ = 10, σ₂ = 20 ve bağımsız iki getiride w ve 1 − w ağırlıklı portföyün varyansını en küçükleyen w kaçtır?
- 0,2
- 0,5
- 0,67
* 0,8
- 1
> w = σ₂²/(σ₁² + σ₂²) = 400/500. {{neden: En küçük varyanslı portföy ağırlık formülünü uygula}}

? coktan
Bir zar iki kez atılıyor; X₁ ilk zar, S = X₁ + X₂. ρ(X₁, S) kaçtır?
- 0
- 1/2
- 1
- 35/12
* 1/√2
> Cov = Var(X₁), σ_S = √2·σ. {{neden: Bağımsızlıkla kovaryansı ve toplamın standart sapmasını yaz}}

? dy
Her X, Y için |Cov(X, Y)| ≤ σ_X σ_Y'dir.
= doğru
> Bu, |ρ| ≤ 1 demektir.

? klasik
Var(X + Y) = Var(X) + Var(Y) + 2Cov(X, Y) eşitliğini tanımdan ispatlayınız. Buradan bağımsız X₁, …, Xₙ (her biri σ²) için Var(X̄) = σ²/n sonucunu çıkarınız.
= Var(X + Y) = E[((X − μ_X) + (Y − μ_Y))²] = E[(X − μ_X)²] + E[(Y − μ_Y)²] + 2E[(X − μ_X)(Y − μ_Y)] = Var(X) + Var(Y) + 2Cov. Genelleşme: Var(ΣXᵢ) = ΣVar(Xᵢ) + 2Σ_{i<j}Cov(Xᵢ, Xⱼ); bağımsızlıkta kovaryanslar 0 ⇒ nσ². Var(X̄) = Var(ΣXᵢ)/n² = σ²/n. Puanlama: ispat 5, genelleme 2, X̄ 3. {{neden: Kareyi açıp beklenen değerin doğrusallığını uygula ¦  ¦ Özdeş varyanslı n terimi topla ¦ Sabit çarpanı varyans dışına karesiyle çıkar}}
> Bu sonuç örneklem ortalamasının neden daha güvenilir olduğunu açıklar (9. hafta).

? klasik
Bir zar iki kez atılıyor; X₁ ilk zar, X₂ ikinci zar, S = X₁ + X₂, D = X₁ − X₂. (a) Cov(X₁, S) ve ρ(X₁, S)'yi, (b) Cov(S, D)'yi bulunuz. (c) S ve D bağımsız mıdır?
= Var(Xᵢ) = 35/12. (a) Cov(X₁, X₁ + X₂) = Var(X₁) + 0 = 35/12. Var(S) = 35/6 ⇒ ρ = (35/12)/√(35/12·35/6) = 1/√2 ≈ 0,707. (b) Cov(S, D) = Var(X₁) − Var(X₂) = 0. (c) Bağımsız değil: S = 12 ise D = 0 kesin; P(S = 12, D = 1) = 0 ≠ P(S = 12)P(D = 1) = (1/36)(5/36). Puanlama: (a) 4, (b) 3, (c) 3. {{neden: Hilesiz tek zarın bilinen varyansını yaz ¦ Kovaryansın doğrusallığını ve zarların bağımsızlığını kullan ¦ Bağımsız iki zarın varyanslarını topla ¦ Kovaryansı standart sapmaların çarpımına böl ¦ Kovaryansı açıp özdeş zarların varyans farkını al ¦ Karşı örnek oluşturarak bağımlılığı göster ¦ Ortak olasılığın marjinal olasılıklar çarpımına eşit olmadığını göster}}
> Yine korelasyonsuz ama bağımlı bir örnek.

? klasik
Bağımsız iki getiride σ₁ = 10, σ₂ = 20; portföy wX₁ + (1 − w)X₂. Varyansı en küçükleyen w'yi türevle bulunuz ve en küçük standart sapmayı hesaplayınız. Bu değer neden her iki yatırımın σ'sından da küçüktür?
= V(w) = 100w² + 400(1 − w)². V'(w) = 200w − 800(1 − w) = 0 ⇒ w = 0,8. V = 100·0,64 + 400·0,04 = 64 + 16 = 80 ⇒ σ ≈ 8,94 < 10. Bağımsız riskler kısmen birbirini götürür; çeşitlendirme toplam riski en düşük riskli tek varlığın altına indirebilir. Puanlama: V(w) 3, türev 3, sonuç 2, yorum 2. {{neden: Bağımsız portföyün varyansını w cinsinden yaz ¦ Minimum için w değişkenine göre türev alıp sıfıra eşitle ¦ Birinci derece denklemden w ağırlığını çöz ¦ Optimal ağırlığı varyans fonksiyonunda yerine koy ¦ Standart sapma için varyansın karekökünü al}}
> Genel formül (ρ = 0): w* = σ₂²/(σ₁² + σ₂²).

? klasik
Cauchy–Schwarz eşitsizliği (E[UV])² ≤ E[U²]E[V²] kullanılarak |ρ| ≤ 1 olduğunu gösteriniz. ρ = ±1 ne zaman olur?
= U = X − μ_X, V = Y − μ_Y alınırsa: Cov² = (E[UV])² ≤ E[U²]E[V²] = σ_X²σ_Y² ⇒ |Cov| ≤ σ_Xσ_Y ⇒ |ρ| ≤ 1. Eşitlik ⇔ V = cU (olasılık 1 ile) ⇔ Y = aX + b; a > 0 ise ρ = 1, a < 0 ise ρ = −1. Puanlama: eşitsizlik uygulaması 6, eşitlik durumu 4.
> Bu yüzden korelasyon "doğrusal ilişkinin gücü"nü ölçer.

? klasik
f(x, y) = kxy, 0 ≤ x ≤ 1, 0 ≤ y ≤ 1. (a) k'yı bulunuz. (b) X ve Y bağımsız mıdır? (c) P(Y < X)'i hesaplayınız. (d) E[X + Y]'yi bulunuz.
= (a) k∫₀¹x dx∫₀¹y dy = k/4 = 1 ⇒ k = 4. (b) f_X(x) = 2x, f_Y(y) = 2y ⇒ f = f_X f_Y ⇒ bağımsız. (c) ∫₀¹∫₀ˣ 4xy dy dx = ∫₀¹ 2x³ dx = 1/2 (simetri de verir). (d) E[X] = ∫₀¹ 2x² dx = 2/3 ⇒ E[X + Y] = 4/3. Puanlama: (a) 2, (b) 3, (c) 3, (d) 2.
> Dikdörtgen bölgede yoğunluk g(x)h(y) biçiminde çarpanlara ayrılıyorsa değişkenler bağımsızdır.

## kolay

? klasik
Bir fabrikada 100 parçalık kayıtta "ölçü hatası var" (A) ve "yüzey hatası var" (B) sayıları: ikisi de var 5, yalnız A 10, yalnız B 15, hiçbiri 70. X = 1{A}, Y = 1{B} göstergeleri için ortak tabloyu kurunuz, Cov(X, Y)'yi bulunuz ve iki hata türünün bağımsız olup olmadığını yorumlayınız.
= p(1,1) = 0,05; p(1,0) = 0,10; p(0,1) = 0,15; p(0,0) = 0,70. E[X] = 0,15, E[Y] = 0,20, E[XY] = 0,05 ⇒ Cov = 0,05 − 0,03 = 0,02 > 0. p(1,1) = 0,05 ≠ 0,15·0,20 = 0,03 ⇒ bağımlı; iki hata birlikte görülme eğiliminde (ortak bir kök neden olabilir). Puanlama: tablo 3, Cov 4, yorum 3.
> Gösterge değişkenlerinde E[X] = P(A), E[XY] = P(A ∩ B).

## orta

? klasik
X ve Y bağımsız, E[X] = 3, Var(X) = 2, E[Y] = −1, Var(Y) = 5. W = 2X − 3Y + 4 için E[W] ve Var(W)'yi; E[XY] ve E[X²Y²]'yi bulunuz.
= E[W] = 6 + 3 + 4 = 13. Var(W) = 4·2 + 9·5 = 8 + 45 = 53 (sabit varyansı etkilemez). E[XY] = E[X]E[Y] = −3. E[X²] = 2 + 9 = 11, E[Y²] = 5 + 1 = 6 ⇒ E[X²Y²] = E[X²]E[Y²] = 66 (bağımsızlık fonksiyonlara da geçer). Puanlama: E[W] 2, Var(W) 3, E[XY] 2, E[X²Y²] 3.
> Bağımsız X, Y için g(X) ve h(Y) de bağımsızdır.

## zor

? klasik
n bağımsız denemede başarı sayıları X (olasılık p₁) ve Y (olasılık p₂) değil, tek bir denemede üç sonuçtan biri çıkıyor: A (p₁), B (p₂), C (1 − p₁ − p₂). n denemede X = A sayısı, Y = B sayısı. Gösterge değişkenleri kullanarak Cov(X, Y) = −np₁p₂ olduğunu gösteriniz ve işaretini yorumlayınız. (n = 10, p₁ = 0,2, p₂ = 0,3 için ρ'yu hesaplayınız.)
= X = ΣIᵢ, Y = ΣJᵢ (Iᵢ: i. denemede A, Jᵢ: B). Aynı denemede A ve B birlikte olamaz ⇒ E[IᵢJᵢ] = 0 ⇒ Cov(Iᵢ, Jᵢ) = −p₁p₂. Farklı denemeler bağımsız ⇒ Cov(Iᵢ, Jⱼ) = 0. Cov(X, Y) = Σᵢ Cov(Iᵢ, Jᵢ) = −np₁p₂ < 0: A sayısı arttıkça B'ye kalan deneme azalır. Sayısal: Cov = −0,6; Var(X) = 1,6, Var(Y) = 2,1 ⇒ ρ = −0,6/√3,36 ≈ −0,327. Puanlama: gösterge kurulumu 3, Cov ispatı 4, sayısal 3. {{neden:  ¦  ¦ Çarpım her zaman sıfır olduğundan beklenen değeri sıfırdır ¦ Kovaryans formülünde sıfırdan beklenen değerlerin çarpımını çıkar ¦  ¦ Bağımsız göstergelerin kovaryansı sıfırdır ¦ Kovaryansın çift doğrusallığıyla yalnızca aynı deneme terimlerini topla ¦ Verilen değerleri kovaryans formülünde yerine koy ¦ X ve Y için binom varyans formülünü uygula ¦ Kovaryansı standart sapmaların çarpımına böl}}
> Bu, çok terimli (multinom) dağılımın kovaryansıdır.
