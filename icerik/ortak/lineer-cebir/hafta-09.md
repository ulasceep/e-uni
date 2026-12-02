# 9. Hafta: Satır, Sütun ve Sıfır Uzayı; Rank

## kolay

? coktan
Rank–sıfırlık teoremi m × n bir A için neyi söyler?
* rank A + dim N(A) = n
- rank A + dim N(A) = m
- rank A = dim N(A)
- rank A · dim N(A) = n
- rank A − dim N(A) = n
> n = sütun (bilinmeyen) sayısı.

? coktan
A 5 × 7 ve rank A = 4 ise dim N(A) kaçtır?
- 1
* 3
- 4
- 2
- 7
> 7 − 4.

? coktan
Ax = b'nin çözümü olması için gerek ve yeter koşul nedir?
- b ∈ N(A)
- b ∈ R(A)
* b ∈ C(A)
- b = 0
- A kare
> Ax, sütunların lineer birleşimidir.

? coktan
[1 2; 2 4; 3 6] matrisinin rankı kaçtır?
- 0
- 2
- 3
* 1
- 6
> Tüm satırlar (1, 2)'nin katı.

? coktan
İSBB'den sütun uzayının tabanı nasıl alınır?
- İSBB'nin öncü sütunları
- İSBB'nin sıfır olmayan satırları
- A'nın tüm sütunları
- Serbest değişkenlerin sütunları
* Öncü sütunlara karşılık gelen orijinal A sütunları
> Satır işlemleri sütun uzayını değiştirir, bağıntıları korur.

? dy
Her matris için satır rankı sütun rankına eşittir.
= doğru
> İkisi de öncü sayısıdır.

? klasik
A = [1 3 1 2; 2 6 4 8; 3 9 5 10] matrisinin İSBB'sini bulunuz; rankını, satır uzayı, sütun uzayı ve sıfır uzayı tabanlarını yazınız.
= R₂ − 2R₁ ⇒ (0, 0, 2, 4); R₃ − 3R₁ ⇒ (0, 0, 2, 4); R₃ − R₂ ⇒ 0; R₂/2 ⇒ (0, 0, 1, 2); R₁ − R₂ ⇒ (1, 3, 0, 0). İSBB = [1 3 0 0; 0 0 1 2; 0 0 0 0]. Rank 2. R(A): {(1, 3, 0, 0), (0, 0, 1, 2)}. C(A): 1. ve 3. sütunlar {(1, 2, 3), (1, 4, 5)}. N(A): x₂ = s, x₄ = t ⇒ x₁ = −3s, x₃ = −2t ⇒ {(−3, 1, 0, 0), (0, 0, −2, 1)}. Kontrol: 2 + 2 = 4 ✓. Puanlama: İSBB 3, rank 1, her taban 2.
> Rank–sıfırlık: 2 + 2 = 4 sütun.

? klasik
Bir matrisin rankını tanımlayınız. A = [1 2 3; 2 4 6; 1 1 1] matrisinin rankını bulunuz ve sıfır uzayını hesaplayınız.
= Rank: İSBB'deki öncü sayısı (= satır uzayının ve sütun uzayının boyutu). R₂ = 2R₁ ⇒ R₂ − 2R₁ = 0; R₁ ve R₃ paralel değil ⇒ rank 2. N(A): x + 2y + 3z = 0, x + y + z = 0 ⇒ çıkar: y + 2z = 0 ⇒ y = −2z, x = −y − z = z ⇒ N(A) = {t(1, −2, 1)}, boyut 1. Kontrol: 1 − 4 + 3 = 0 ✓; 1 − 2 + 1 = 0 ✓; 2 + 1 = 3 ✓. Puanlama: tanım 2, rank 3, sıfır uzayı 4, kontrol 1.
> Rank 2 olduğundan 3 × 3 matris tekildir (det = 0).

? klasik
Rank–sıfırlık teoremini ifade ediniz ve aşağıdaki durumlarda istenen değeri bulunuz: (a) 4 × 6 matris, rank 3: dim N(A)? (b) 6 × 4 matris, dim N(A) = 1: rank? (c) 5 × 5 matris, N(A) = {0}: rank ve tersinirlik? (d) 3 × 8 matris: dim N(A)'nın en küçük değeri?
= rank A + dim N(A) = n (sütun sayısı). (a) 6 − 3 = 3. (b) rank = 4 − 1 = 3. (c) rank = 5 ⇒ tersinir. (d) rank ≤ 3 ⇒ dim N(A) ≥ 8 − 3 = 5. Puanlama: ifade 2, her şık 2.
> Teoremde m değil n (bilinmeyen sayısı) kullanılır; en sık hata budur.

? klasik
B = [1 −1 2; 2 1 1; 3 0 3] için Bx = b sisteminin çözülebilir olması için b = (b₁, b₂, b₃) üzerindeki koşulu bulunuz. b = (1, 3, 4) ve b = (1, 3, 2) için çözüm durumunu belirleyiniz.
= [B | b]: R₂ − 2R₁ ⇒ (0, 3, −3 | b₂ − 2b₁); R₃ − 3R₁ ⇒ (0, 3, −3 | b₃ − 3b₁); R₃ − R₂ ⇒ (0, 0, 0 | b₃ − b₁ − b₂). Koşul: b₃ = b₁ + b₂. (1, 3, 4): 4 = 1 + 3 ✓ ⇒ rank A = rank [A | b] = 2 < 3 ⇒ sonsuz çözüm. (1, 3, 2): 2 ≠ 4 ⇒ rank [A | b] = 3 > 2 ⇒ çözüm yok. Puanlama: koşul 5, her durum 2,5.
> C(B) = {b : b₃ = b₁ + b₂} bir düzlemdir; B'nin üçüncü satırı ilk ikisinin toplamıdır.

? klasik
Ax = b sisteminin çözüm sayısını rank ile nasıl belirleyeceğinizi yazınız. A 3 × 3 ve rank A = 2 ise hangi durumlar mümkündür?
= rank A < rank [A | b] ⇒ çözüm yok; rank A = rank [A | b] = n ⇒ tek çözüm; rank A = rank [A | b] < n ⇒ sonsuz çözüm (n − rank parametre). rank A = 2 < 3: b ∈ C(A) ise sonsuz çözüm (1 parametre), değilse çözüm yok. Tek çözüm mümkün değildir. Puanlama: kurallar 6, örnek 4.
> Homojen sistemde rank [A | 0] = rank A olduğundan çözüm hep vardır.

? klasik
Satır işlemlerinin bir matrisin satır uzayını değiştirmediğini, sütun uzayını ise değiştirebildiğini [1 2; 2 4] örneğiyle açıklayınız.
= Satır işlemleriyle elde edilen her satır, eski satırların lineer birleşimidir (ve işlemler tersinirdir) ⇒ satır uzayı aynı kalır. Örnek: A = [1 2; 2 4] → R₂ − 2R₁ → [1 2; 0 0]. Satır uzayı ikisinde de span{(1, 2)}. Sütun uzayı: A için span{(1, 2)}; İSBB için span{(1, 0)} — farklı! Ama sütunlar arası bağıntı (c₂ = 2c₁) ikisinde de aynıdır. Puanlama: satır uzayı 4, sütun uzayı 4, bağıntı 2.
> Bu yüzden sütun uzayı tabanı için orijinal sütunlar kullanılır.

## orta

? coktan
C = [1 2 1; 2 k 3; 3 6 k] matrisinin rankı hangi k değerlerinde 2'dir?
* k = 3 ve k = 4
- k = 0 ve k = 1
- k = −3 ve k = −4
- Yalnızca k = 4
- Hiçbir k için
> det = (k − 3)(k − 4).

? coktan
A 4 × 4 ve Ax = 0'ın aşikâr olmayan çözümü varsa rank A için ne söylenebilir?
- rank A = 4
* rank A ≤ 3
- rank A = 0
- rank A = 1
- rank A > 4
> dim N(A) ≥ 1.

? coktan
rank A = rank Aᵀ eşitliği neyi ifade eder?
- A simetriktir
- A karedir
* Satır uzayı ve sütun uzayı aynı boyuttadır
- A tersinirdir
- N(A) = N(Aᵀ)
> Satır rankı = sütun rankı.

? coktan
A 3 × 5 bir matrisin rankı en fazla kaçtır?
- 5
- 15
- 2
* 3
- 8
> rank ≤ min(m, n).

? coktan
Ax = b'nin özel çözümü x_p ise genel çözüm kümesi nedir?
- C(A)
- R(A)
- N(Aᵀ)
- {x_p}
* x_p + N(A)
> Çözüm kümesi sıfır uzayının kaydırılmışıdır.

? dy
Satır işlemleri bir matrisin sıfır uzayını değiştirmez.
= doğru
> Satır denk matrislerin Ax = 0 çözümleri aynıdır.

? klasik
A = [1 2 0 1 3; 2 4 1 4 7; 1 2 2 3 5; 3 6 1 5 10] için İSBB [1 2 0 0 3; 0 0 1 0 1; 0 0 0 1 0; 0 0 0 0 0] veriliyor. (a) Rankı, (b) sütun uzayı tabanını, (c) sıfır uzayı tabanını bulunuz ve rank–sıfırlık teoremini doğrulayınız. (d) 5. sütunu öncü sütunlar cinsinden yazınız.
= (a) Öncüler 1, 3, 4. sütunlarda ⇒ rank 3. (b) A'nın 1., 3., 4. sütunları: (1, 2, 1, 3), (0, 1, 2, 1), (1, 4, 3, 5). (c) x₂ = s, x₅ = t serbest: x₁ = −2s − 3t, x₃ = −t, x₄ = 0 ⇒ (−2, 1, 0, 0, 0), (−3, 0, −1, 0, 1). 3 + 2 = 5 ✓. (d) İSBB 5. sütun (3, 1, 0, 0) ⇒ c₅ = 3c₁ + c₃: (3 + 0, 6 + 1, 3 + 2, 9 + 1) = (3, 7, 5, 10) ✓. Puanlama: (a) 2, (b) 3, (c) 3, (d) 2.
> İSBB'deki serbest sütunlar, öncü sütunların hangi katsayılarla birleştiğini doğrudan gösterir.

? klasik
C = [1 2 1; 2 k 3; 3 6 k] matrisinin rankını k'ya göre inceleyiniz.
= det C = 1(k² − 18) − 2(2k − 9) + 1(12 − 3k) = k² − 18 − 4k + 18 + 12 − 3k = k² − 7k + 12 = (k − 3)(k − 4). k ≠ 3, 4: det ≠ 0 ⇒ rank 3. k = 3: [1 2 1; 2 3 3; 3 6 3] — 1. ve 3. satır orantılı, 1. ve 2. değil ⇒ rank 2. k = 4: [1 2 1; 2 4 3; 3 6 4] — 1. ve 2. satır bağımsız; R₃ = R₁ + R₂ ⇒ rank 2. Puanlama: determinant 4, her durum 2.
> Rank hiçbir zaman 1'e düşmez çünkü ilk iki satır hiçbir k için orantılı olamaz (1:2 oranı ile 1:3 çelişir).

? klasik
G = [1 2 1; 0 1 1; 1 3 2; 2 5 3] (4 × 3) için Gx = b sisteminin çözülebilir olduğu b'leri tanımlayan koşulları bulunuz. G'nin sütun uzayının boyutu nedir?
= [G | b]: R₃ − R₁ ⇒ (0, 1, 1 | b₃ − b₁); R₄ − 2R₁ ⇒ (0, 1, 1 | b₄ − 2b₁); R₃ − R₂ ⇒ (0, 0, 0 | b₃ − b₁ − b₂); R₄ − R₂ ⇒ (0, 0, 0 | b₄ − 2b₁ − b₂). Koşullar: b₃ = b₁ + b₂ ve b₄ = 2b₁ + b₂. rank G = 2 ⇒ dim C(G) = 2 (ℝ⁴'te bir düzlem). Puanlama: eliminasyon 4, koşullar 4, boyut 2.
> İki koşul ⇒ 4 − 2 = 2 boyutlu sütun uzayı.

? klasik
H = [1 1 2; 1 2 3; 2 3 a] ve b = (1, 2, 3) için Hx = b sistemini a'ya göre rank yardımıyla tartışınız.
= det H = 1(2a − 9) − 1(a − 6) + 2(3 − 4) = 2a − 9 − a + 6 − 2 = a − 5. a ≠ 5: rank H = 3 = rank [H | b] ⇒ tek çözüm. a = 5: R₃ = R₁ + R₂ ⇒ rank H = 2; b₃ = b₁ + b₂ (3 = 1 + 2) ⇒ rank [H | b] = 2 < 3 ⇒ sonsuz çözüm. Çözümsüz durum yoktur (bu b için). Puanlama: determinant 4, a ≠ 5 3, a = 5 3.
> b = (1, 2, 4) olsaydı a = 5'te çözüm olmazdı.

? klasik
A m × n ise rank(AᵀA) = rank A olduğunu N(AᵀA) = N(A) eşitliğini göstererek ispatlayınız.
= x ∈ N(A) ⇒ Ax = 0 ⇒ AᵀAx = 0 ⇒ x ∈ N(AᵀA). Tersi: AᵀAx = 0 ⇒ xᵀAᵀAx = 0 ⇒ (Ax)ᵀ(Ax) = ‖Ax‖² = 0 ⇒ Ax = 0. Sıfır uzayları eşit ⇒ (ikisi de n sütunlu) rank–sıfırlıktan rank(AᵀA) = n − dim N = rank A. Puanlama: ⊆ 3, ⊇ 4, sonuç 3.
> Bu sonuç en küçük kareler yönteminde AᵀA'nın ne zaman tersinir olduğunu belirler (14. hafta).

## zor

? coktan
A m × n, rank A = r ise sol sıfır uzayı N(Aᵀ)'nın boyutu nedir?
* m − r
- n − r
- r
- m + n − r
- n
> Aᵀ'ye rank–sıfırlık: m sütun.

? coktan
rank(AB) için hangisi her zaman doğrudur?
- rank(AB) = rank A + rank B
* rank(AB) ≤ min(rank A, rank B)
- rank(AB) = rank A · rank B
- rank(AB) ≥ rank A
- rank(AB) = rank(BA)
> C(AB) ⊆ C(A), R(AB) ⊆ R(B).

? coktan
A 3 × 3 ve A² = 0 ise rank A en fazla kaçtır?
- 0
- 2
* 1
- 3
- Belirlenemez
> C(A) ⊆ N(A) ⇒ r ≤ 3 − r.

? coktan
uvᵀ (u, v sıfırdan farklı) dış çarpım matrisinin rankı kaçtır?
- 0
- 2
- n
* 1
- min(m, n)
> Tüm sütunlar u'nun katı.

? coktan
A ve B aynı boyutlu ise rank(A + B) için hangisi doğrudur?
- rank(A + B) = rank A + rank B
- rank(A + B) ≥ rank A + rank B
- rank(A + B) = max(rank A, rank B)
- rank(A + B) = 0
* rank(A + B) ≤ rank A + rank B
> C(A + B) ⊆ C(A) + C(B).

? dy
Tersinir bir P ile çarpmak rankı değiştirmez: rank(PA) = rank A.
= doğru
> P elementer matrislerin çarpımıdır; satır işlemleri rankı korur.

? klasik
(a) rank(AB) ≤ rank A ve rank(AB) ≤ rank B olduğunu gösteriniz. (b) A 3 × 3 ve A² = 0 ise rank A ≤ 1 olduğunu gösteriniz.
= (a) ABx = A(Bx) ⇒ C(AB) ⊆ C(A) ⇒ rank(AB) ≤ rank A. Benzer şekilde (AB)ᵀ = BᵀAᵀ ⇒ rank(AB) = rank(BᵀAᵀ) ≤ rank Bᵀ = rank B. (b) A² = 0 ⇒ A(Ax) = 0 ⇒ C(A) ⊆ N(A) ⇒ rank A ≤ dim N(A) = 3 − rank A ⇒ 2 rank A ≤ 3 ⇒ rank A ≤ 1. Puanlama: (a) 6, (b) 4.
> Örnek: [0 1 0; 0 0 0; 0 0 0], rank 1 ve kare sıfır.

? klasik
u = (1, 2, 3), v = (4, −1, 2) için A = uvᵀ dış çarpım matrisinin rankını, sütun uzayını, satır uzayını ve sıfır uzayının boyutunu bulunuz. Genel olarak rankı 1 olan her matrisin uvᵀ biçiminde yazılabileceğini açıklayınız.
= A = [4 −1 2; 8 −2 4; 12 −3 6]. Her sütun u'nun katı ⇒ C(A) = span{u}, rank 1. Her satır v'nin katı ⇒ R(A) = span{v}. dim N(A) = 3 − 1 = 2 (v'ye dik düzlem: 4x − y + 2z = 0). Genel: rank 1 ⇒ sütun uzayı span{u}; her sütun cⱼu ⇒ A = u(c₁, …, cₙ) = uvᵀ, v = (cⱼ). Puanlama: rank ve uzaylar 6, genel ifade 4.
> Rank-1 matrisler veri sıkıştırma (tekil değer ayrışımı) yöntemlerinin yapı taşlarıdır.

? klasik
A m × n matris için dört temel uzayın boyutlarını rank r cinsinden yazınız ve 4 × 6, rank 3 olan bir matris için sayısal değerleri veriniz. Hangi uzaylar ℝ⁴'te, hangileri ℝ⁶'da yaşar?
= dim R(A) = r, dim N(A) = n − r (ℝⁿ'de); dim C(A) = r, dim N(Aᵀ) = m − r (ℝᵐ'de). 4 × 6, r = 3: R(A) 3, N(A) 3 (ℝ⁶'da; 3 + 3 = 6); C(A) 3, N(Aᵀ) 1 (ℝ⁴'te; 3 + 1 = 4). Puanlama: genel formüller 4, sayısal 4, yaşadıkları uzaylar 2.
> Her uzay çifti (R, N) ve (C, N(Aᵀ)) birbirinin dik tümleyenidir.

? klasik
A ve B n × n matrisler ve AB = 0 ise rank A + rank B ≤ n olduğunu gösteriniz. 3 × 3 için rank A = 2 ve AB = 0 ise B'nin rankı en fazla kaçtır?
= AB = 0 ⇒ B'nin her sütunu b için Ab = 0 ⇒ C(B) ⊆ N(A) ⇒ rank B ≤ dim N(A) = n − rank A ⇒ rank A + rank B ≤ n. 3 × 3, rank A = 2 ⇒ rank B ≤ 1. Puanlama: ispat 7, örnek 3.
> Örnek: A = [1 0 0; 0 1 0; 0 0 0], B = [0 0 0; 0 0 0; 0 0 1].

? klasik
A m × n, rank A = r. Aşağıdakilerin r, m, n cinsinden koşullarını yazınız: (a) Ax = b her b için en az bir çözümlüdür. (b) Ax = b her b için en fazla bir çözümlüdür. (c) Her b için tam bir çözüm vardır.
= (a) C(A) = ℝᵐ ⇔ r = m (her satırda öncü; tam satır rankı). (b) N(A) = {0} ⇔ r = n (her sütunda öncü; tam sütun rankı). (c) İkisi birden: r = m = n (kare ve tersinir). Puanlama: (a) 4, (b) 4, (c) 2.
> Tam satır rankı ⇒ m ≤ n; tam sütun rankı ⇒ n ≤ m.

## kolay

? klasik
Sıfır uzayının bir alt uzay olduğunu belirtip A = [1 −1 2; 2 1 1; 3 0 3] için N(A)'yı bulunuz; N(A)'nın geometrik anlamını yazınız.
= N(A) = {x : Ax = 0} homojen sistemin çözüm kümesidir ⇒ alt uzaydır. İSBB: [1 0 1; 0 1 −1; 0 0 0] ⇒ x₃ = t, x₁ = −t, x₂ = t ⇒ N(A) = {t(−1, 1, 1)}. Kontrol: A(−1, 1, 1) = (−1 − 1 + 2, −2 + 1 + 1, −3 + 0 + 3) = 0 ✓. Geometrik: orijinden geçen bir doğru; A bu doğrudaki tüm vektörleri sıfıra götürür. Puanlama: alt uzay 2, hesap 5, kontrol 1, yorum 2.
> dim N(A) = 1 ⇒ rank A = 2.

## kolay

? klasik
A = [1 2 3; 2 4 6; 1 1 1] matrisinin satır uzayı ve sütun uzayı için birer taban bulunuz.
= İSBB: R₂ − 2R₁ ⇒ 0; R₃ − R₁ ⇒ (0, −1, −2) ⇒ satır değiştir, −1 ile çarp: (0, 1, 2); R₁ − 2R₂ ⇒ (1, 0, −1). İSBB = [1 0 −1; 0 1 2; 0 0 0]. Satır uzayı tabanı: {(1, 0, −1), (0, 1, 2)}. Öncüler 1. ve 2. sütunda ⇒ sütun uzayı tabanı A'nın 1. ve 2. sütunları: {(1, 2, 1), (2, 4, 1)}. Puanlama: İSBB 4, satır uzayı 3, sütun uzayı 3.
> Satır uzayı için A'nın 1. ve 3. satırları da taban olurdu; taban tek değildir.

## orta

? klasik
B = [1 −1 2; 2 1 1; 3 0 3] ve b = (1, 3, 4) için Bx = b'nin genel çözümünü "özel çözüm + sıfır uzayı" biçiminde yazınız.
= x₁ − x₂ + 2x₃ = 1, 2x₁ + x₂ + x₃ = 3 (3. denklem bu ikisinin toplamı). Toplayınca 3x₁ + 3x₃ = 4 ⇒ x₁ = 4/3 − x₃; x₂ = x₁ + 2x₃ − 1 = 1/3 + x₃. x₃ = t: x = (4/3, 1/3, 0) + t(−1, 1, 1). Özel çözüm (4/3, 1/3, 0), N(B) = span{(−1, 1, 1)}. Kontrol: 3·(4/3) + 0 + 0 = 4 ✓. Puanlama: çözüm 6, ayrıştırma 3, kontrol 1.
> Çözüm kümesi, N(B) doğrusunun (4/3, 1/3, 0) kadar kaydırılmış hâlidir.

## zor

? klasik
C(A) = N(A) olan bir kare matris var mıdır? (a) 3 × 3 için olamayacağını, (b) 2 × 2 için bir örnek olduğunu gösteriniz.
= C(A) = N(A) ⇒ boyutlar eşit: r = n − r ⇒ n = 2r ⇒ n çift olmalı. (a) n = 3 tek ⇒ imkânsız. (b) A = [0 1; 0 0]: C(A) = span{(1, 0)} (sütunlar (0, 0), (1, 0)); N(A): x₂ = 0 ⇒ span{(1, 0)}. Eşit ✓ (ayrıca A² = 0). Puanlama: (a) 5, (b) 5.
> C(A) = N(A) ⇒ A² = 0; tersi her zaman doğru değildir (A = 0 örneği).
