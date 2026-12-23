# 7. Hafta: Matematiksel Tümevarım

## kolay

? coktan
Tümevarım ispatının iki adımı hangileridir?
- Varsayım ve çelişki
- Örnek ve karşı örnek
- Önerme ve karşıt ters
* Taban adımı ve tümevarım adımı
- Tanım ve sonuç
> P(n₀) ve P(k) → P(k + 1).

? coktan
Tümevarım adımında P(k)'nin doğru olduğu varsayımına ne ad verilir?
- Taban adımı
- Aksiyom
- Lemma
- Karşı örnek
* Tümevarım hipotezi
> Bu varsayım kullanılarak P(k + 1) gösterilir.

? coktan
f(0) = 3, f(n + 1) = 2f(n) + 3 ise f(3) kaçtır?
* 45
- 21
- 24
- 48
- 93
> f(1) = 9, f(2) = 21, f(3) = 45. {{neden: Özyineleme kuralını başlangıç değerinden başlayarak sırayla uygula}}

? coktan
Fibonacci dizisinde (f₀ = 0, f₁ = 1) f₇ kaçtır?
- 8
* 13
- 21
- 11
- 5
> 0, 1, 1, 2, 3, 5, 8, 13.

? coktan
"1 + 3 + 5 + … + (2n − 1) = n²" ispatında tümevarım adımında hangi eşitlik kullanılır?
- k² + 2k = (k + 1)²
- k² + (2k − 1) = (k + 1)²
* k² + (2k + 1) = (k + 1)²
- k² + 1 = (k + 1)²
- 2k² = (k + 1)²
> (k + 1). tek sayı 2(k + 1) − 1 = 2k + 1'dir.

? coktan
"n ≥ 5 için 2ⁿ > n²" önermesinin taban adımı hangisidir?
- 2¹ > 1
- 2⁴ > 16
- 2⁰ > 0
* 2⁵ = 32 > 25
- 2³ > 9
> n₀ = 5. {{neden: Önermenin tanımlandığı en küçük başlangıç değerini seç}}

? dy
Tümevarımda taban adımı atlanırsa ispat yine geçerlidir.
= yanlış
> Domino taşları devrilir ama ilk taş itilmemişse hiçbiri düşmez.

? dy
Güçlü tümevarımda P(k + 1)'i ispatlarken P(n₀), …, P(k)'nin tamamı varsayılabilir.
= doğru
> Sıradan tümevarımdan farkı budur.

? klasik
Tümevarımla ispatlayınız: her n ≥ 1 için 1 + 2 + … + n = n(n + 1)/2.
= Taban: n = 1: sol 1, sağ 1 · 2/2 = 1 ✓. Hipotez: 1 + … + k = k(k + 1)/2. Adım: 1 + … + k + (k + 1) = k(k + 1)/2 + (k + 1) = (k + 1)(k/2 + 1) = (k + 1)(k + 2)/2 ✓. Bu, P(k + 1)'dir. ∎ Puanlama: taban 2, hipotez 2, adım 5, sonuç 1. {{neden: Başlangıç değeri için eşitliğin iki tarafını kontrol et ¦ Önermenin k için doğru olduğunu varsay ¦ Hipotezi yerine koyup ortak çarpan parantezine alarak sonraki adımı göster}}
> (k + 1) ortak çarpan parantezine alınır.

? klasik
Tümevarımla ispatlayınız: her n ≥ 1 için 1 + 3 + 5 + … + (2n − 1) = n².
= Taban: n = 1: 1 = 1² ✓. Hipotez: 1 + 3 + … + (2k − 1) = k². Adım: 1 + … + (2k − 1) + (2k + 1) = k² + 2k + 1 = (k + 1)² ✓. ∎ Puanlama: taban 2, hipotez 2, adım 5, sonuç 1. {{neden: Başlangıç değeri için eşitliği doğrula ¦ Önermenin k için doğru olduğunu varsay ¦ Hipotezi kullanıp elde edilen ifadeyi tam kare olarak yaz}}
> Geometrik yorum: k × k kareye L biçimli 2k + 1 kare eklenince (k + 1) × (k + 1) kare oluşur.

? klasik
Tümevarımla ispatlayınız: her n ≥ 0 için 1 + 2 + 4 + … + 2ⁿ = 2ⁿ⁺¹ − 1.
= Taban: n = 0: 1 = 2¹ − 1 ✓. Hipotez: 1 + … + 2ᵏ = 2ᵏ⁺¹ − 1. Adım: 1 + … + 2ᵏ + 2ᵏ⁺¹ = 2ᵏ⁺¹ − 1 + 2ᵏ⁺¹ = 2 · 2ᵏ⁺¹ − 1 = 2ᵏ⁺² − 1 ✓. ∎ Puanlama: taban 2, hipotez 2, adım 5, sonuç 1. {{neden: Başlangıç değeri için eşitliği doğrula ¦ Önermenin k için doğru olduğunu varsay ¦ Hipotezi yerine koyup üslü ifadeleri ortak tabanda birleştir}}
> n bitlik en büyük ikili sayı 2ⁿ − 1'dir.

? klasik
f(0) = 3, f(n + 1) = 2f(n) + 3 özyinelemeli fonksiyonunun f(1), f(2), f(3), f(4) değerlerini hesaplayınız.
= f(1) = 2 · 3 + 3 = 9; f(2) = 2 · 9 + 3 = 21; f(3) = 2 · 21 + 3 = 45; f(4) = 2 · 45 + 3 = 93. Puanlama: her değer 2,5. {{neden: Başlangıç değerini özyineleme bağıntısında yerine koy ¦ Önceki adımda bulunan değeri bağıntıda yerine koy ¦ Önceki adımda bulunan değeri bağıntıda yerine koy ¦ Önceki adımda bulunan değeri bağıntıda yerine koy}}
> Kapalı biçim: f(n) = 6 · 2ⁿ − 3 (kontrol: f(4) = 96 − 3 = 93).

? klasik
Tümevarım ilkesini mantık sembolleriyle yazınız ve domino benzetmesiyle açıklayınız. İki adımdan birinin eksik olması durumunda ne olacağını belirtiniz.
= [P(n₀) ∧ ∀k ≥ n₀ (P(k) → P(k + 1))] → ∀n ≥ n₀ P(n). Taban: ilk domino devrilir. Adım: her domino devrilirse bir sonrakini devirir. Sonuç: hepsi devrilir. Taban yoksa hiçbir taş başlangıçta devrilmez; adım yoksa zincir bir yerde kopabilir. Puanlama: formül 4, benzetme 3, eksik adımlar 3. {{neden: Taban ve tümevarım adımının n₀ ve sonrası için doğruluğu gerektirdiğini yaz}}
> Taban ve adım birlikte "her n için" sonucunu verir.

? klasik
Fibonacci dizisini (f₀ = 0, f₁ = 1) özyinelemeli olarak tanımlayınız ve f₀'dan f₁₀'a kadar terimleri yazınız.
= fₙ = fₙ₋₁ + fₙ₋₂ (n ≥ 2), f₀ = 0, f₁ = 1. Terimler: 0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55 (f₁₀ = 55). Puanlama: tanım 4, terimler 6. {{neden: Her terimi önceki iki terimin toplamı olarak başlangıç koşullarıyla tanımla ¦ Önceki iki terimi toplayarak dizinin ilk terimlerini sırala}}
> İki başlangıç değeri gerekir, çünkü bağıntı iki önceki terime bakar.

? klasik
Aşağıdaki özyinelemeli C fonksiyonunun toplam(n) = n(n + 1)/2 döndürdüğünü tümevarımla ispatlayınız.
```c
int toplam(int n) {
    if (n == 0) return 0;
    return n + toplam(n - 1);
}
```
= Taban: toplam(0) = 0 = 0 · 1/2 ✓. Hipotez: toplam(k) = k(k + 1)/2. Adım: toplam(k + 1) = (k + 1) + toplam(k) = (k + 1) + k(k + 1)/2 = (k + 1)(k + 2)/2 ✓. ∎ Puanlama: taban 3, hipotez 2, adım 5. {{neden: Özyinelemeli çağrıyı açıp tümevarım hipotezini yerine koyarak sadeleştir}}
> Özyinelemeli fonksiyonların doğruluğu doğal olarak tümevarımla gösterilir.

## orta

? coktan
"Her n ≥ 0 için 6 | 7ⁿ − 1" ispatının tümevarım adımında hangi yazım kullanılır?
- 7ᵏ⁺¹ − 1 = 7ᵏ − 1 + 7
- 7ᵏ⁺¹ − 1 = 6 · 7ᵏ
- 7ᵏ⁺¹ − 1 = (7 − 1)ᵏ⁺¹
- 7ᵏ⁺¹ − 1 = 7ᵏ + 6ᵏ
* 7ᵏ⁺¹ − 1 = 7(7ᵏ − 1) + 6
> Hipotezdeki ifade 7ᵏ − 1'i ortaya çıkarmak gerekir.

? coktan
"2ⁿ > n²" önermesi aşağıdaki n değerlerinden hangisi için YANLIŞTIR?
* n = 3
- n = 1
- n = 5
- n = 6
- n = 10
> 2³ = 8 < 9. {{neden: Verilen n değerini eşitsizlikte yerine koyarak yanlışlığını göster}}

? coktan
"Her n ≥ 2 tam sayısı asalların çarpımıdır" önermesi için hangi ispat yöntemi en uygundur?
- Sıradan tümevarım
* Güçlü tümevarım
- Karşı örnek
- Doğrudan ispat
- Durum incelemesi
> k + 1 = a · b'de a ve b, k'dan küçük herhangi bir sayı olabilir.

? coktan
4 ve 5 kuruşluk pullarla aşağıdaki ücretlerden hangisi ödenemez?
- 12
- 13
* 11
- 14
- 15
> 11 = 4a + 5b'nin doğal sayı çözümü yok.

? coktan
3 ∈ S ve x, y ∈ S ⇒ x + y ∈ S şeklinde özyinelemeli tanımlanan S kümesi nedir?
- Tüm pozitif tam sayılar
- Tek sayılar
- 3'ün kuvvetleri
* 3'ün pozitif katları
- {3}
> 3, 6, 9, 12, …

? coktan
"n ≥ 4 için n! > 2ⁿ" önermesinin tümevarım adımında kullanılan eşitsizlik hangisidir?
- (k + 1)! = k! + 2ᵏ
- (k + 1)! < 2ᵏ⁺¹
- k! > k²
- 2ᵏ⁺¹ = 2ᵏ + 2
* (k + 1)! = (k + 1) · k! > (k + 1) · 2ᵏ > 2 · 2ᵏ
> k + 1 > 2 olduğundan son eşitsizlik sağlanır.

? dy
Bir önermenin n = 1, 2, …, 100 için doğru olduğunu kontrol etmek tümevarım ispatı yerine geçer.
= yanlış
> Sonlu kontrol, sonsuz önermeyi ispatlamaz.

? dy
Yapısal tümevarım, özyinelemeli tanımlı kümeler üzerine ispat yapmak için kullanılır.
= doğru
> Taban elemanlar ve kurallar için özellik gösterilir.

? klasik
Tümevarımla ispatlayınız: her n ≥ 0 için 7ⁿ − 1, 6'ya bölünür.
= Taban: n = 0: 7⁰ − 1 = 0, 6 | 0 ✓. Hipotez: 7ᵏ − 1 = 6m. Adım: 7ᵏ⁺¹ − 1 = 7 · 7ᵏ − 1 = 7(7ᵏ − 1) + 7 − 1 = 7 · 6m + 6 = 6(7m + 1) ✓. ∎ Puanlama: taban 2, hipotez 2, adım 5, sonuç 1. {{neden: Başlangıç değerinde ifadenin sıfır olduğunu ve bölündüğünü göster ¦ Bölünebilme tanımıyla ifadeyi kat biçiminde yaz ¦ Üssü ayırıp hipotezi yerine koyarak ortak çarpan parantezine al}}
> Genel: (a − 1) | aⁿ − 1.

? klasik
Tümevarımla ispatlayınız: her n ≥ 0 için n³ + 2n, 3'e bölünür.
= Taban: n = 0: 0 ✓. Hipotez: k³ + 2k = 3m. Adım: (k + 1)³ + 2(k + 1) = k³ + 3k² + 3k + 1 + 2k + 2 = (k³ + 2k) + 3k² + 3k + 3 = 3m + 3(k² + k + 1) = 3(m + k² + k + 1) ✓. ∎ Puanlama: taban 2, açılım 3, hipotezin kullanımı 4, sonuç 1. {{neden: Başlangıç değerinde bölünebilmeyi doğrula ¦ Bölünebilme tanımıyla ifadeyi kat biçiminde yaz ¦ Küp açılımını yap, hipotez terimini ayırıp ortak çarpan parantezine al}}
> Açılımda hipotezdeki ifadeyi gruplamak anahtardır.

? klasik
Tümevarımla ispatlayınız: n ≥ 5 için 2ⁿ > n². Taban değerinin neden 5 seçildiğini açıklayınız.
= n = 2, 3, 4 için 4 = 4, 8 < 9, 16 = 16 olduğundan önerme sağlanmaz; ilk sağlanan 5'tir (32 > 25). Hipotez: 2ᵏ > k² (k ≥ 5). Adım: 2ᵏ⁺¹ = 2 · 2ᵏ > 2k². 2k² ≥ (k + 1)² ⇔ k² − 2k − 1 ≥ 0 ⇔ (k − 1)² ≥ 2, k ≥ 3 için doğru. Dolayısıyla 2ᵏ⁺¹ > (k + 1)² ✓. ∎ Puanlama: taban seçimi 3, hipotez 1, adım 5, sonuç 1. {{neden: Küçük değerleri deneyerek önermenin sağlanmadığını göster ¦ Önermenin sağlandığı ilk taban değerini doğrula ¦ Önermenin k için doğru olduğunu varsay ¦ Üssü ayırıp tümevarım hipotezini eşitsizliğe uygula ¦ Gerekli eşitsizliği tam kareye tamamlayarak doğruluğunu göster ¦ İki eşitsizliği geçişlilikle birleştirerek ispatı tamamla}}
> Eşitsizlik ispatlarında ara bir eşitsizlik (2k² ≥ (k + 1)²) ayrıca gösterilir.

? klasik
Tümevarımla ispatlayınız: n ≥ 4 için n! > 2ⁿ.
= Taban: 4! = 24 > 16 = 2⁴ ✓. Hipotez: k! > 2ᵏ (k ≥ 4). Adım: (k + 1)! = (k + 1) · k! > (k + 1) · 2ᵏ ≥ 5 · 2ᵏ > 2 · 2ᵏ = 2ᵏ⁺¹ ✓. ∎ (n = 1, 2, 3 için 1 < 2, 2 < 4, 6 < 8.) Puanlama: taban 3, hipotez 2, adım 4, sonuç 1. {{neden: Başlangıç değeri için eşitsizliği doğrula ¦ Önermenin k için doğru olduğunu varsay ¦ Faktöriyeli aç, hipotezi ve alt sınırı uygulayarak eşitsizliği zincirle}}
> Faktöriyel, üstelden daha hızlı büyür.

? klasik
Tümevarımla ispatlayınız: her n ≥ 1 için 1² + 2² + … + n² = n(n + 1)(2n + 1)/6.
= Taban: 1 = 1 · 2 · 3/6 ✓. Hipotez: Σ k² = k(k + 1)(2k + 1)/6. Adım: k(k + 1)(2k + 1)/6 + (k + 1)² = (k + 1)[k(2k + 1) + 6(k + 1)]/6 = (k + 1)(2k² + 7k + 6)/6 = (k + 1)(k + 2)(2k + 3)/6 ✓ (= (k + 1)((k + 1) + 1)(2(k + 1) + 1)/6). ∎ Puanlama: taban 2, ortak çarpan 3, çarpanlara ayırma 4, sonuç 1. {{neden: Başlangıç değeri için eşitliği doğrula ¦ Önermenin k için doğru olduğunu varsay ¦ Hipotezi yerine koy, ortak çarpan alıp ikinci derece ifadeyi çarpanlara ayır}}
> 2k² + 7k + 6 = (k + 2)(2k + 3). {{neden: İkinci derece ifadeyi iki doğrusal çarpanın çarpımı olarak ayır}}

? klasik
4 ve 5 kuruşluk pullarla 12 ve üzeri her ücretin ödenebileceğini güçlü tümevarımla ispatlayınız.
= Tabanlar: 12 = 4 + 4 + 4, 13 = 4 + 4 + 5, 14 = 4 + 5 + 5, 15 = 5 + 5 + 5. Hipotez: 12 ≤ j ≤ k (k ≥ 15) için j ödenebilir. Adım: k + 1 = (k − 3) + 4; 12 ≤ k − 3 ≤ k olduğundan k − 3 ödenebilir; bir 4'lük pul eklenir ✓. ∎ Puanlama: dört taban 4, hipotez 2, adım 4. {{neden: Ardışık dört başlangıç ücretinin verilen pullarla ödenebildiğini göster ¦ Tabandan k değerine kadar tüm ücretlerin ödenebildiğini varsay ¦ Sonraki ücreti dört kuruş eksilterek önceki bir değere indirge ¦ Güçlü tümevarım hipoteziyle bu değer ödendiğinden bir pul eklenir}}
> P(k − 3) kullanıldığı için sıradan tümevarım yetmez; dört taban gerekir.

? klasik
Dizgi uzunluğu özyinelemeli olarak ℓ(λ) = 0, ℓ(wa) = ℓ(w) + 1 şeklinde tanımlanır. ℓ("abc") değerini tanımı adım adım uygulayarak bulunuz.
= "abc" = ("ab")c ⇒ ℓ("abc") = ℓ("ab") + 1. "ab" = ("a")b ⇒ ℓ("ab") = ℓ("a") + 1. "a" = (λ)a ⇒ ℓ("a") = ℓ(λ) + 1 = 1. Geri yerine koyarak ℓ("ab") = 2, ℓ("abc") = 3. Puanlama: açılım 6, sonuç 4. {{neden: Dizgiyi önek ve son karakter olarak ayır ¦ Özyinelemeli uzunluk tanımını uygula ve kalan dizgiyi tekrar ayır ¦ Tanımı tekrar uygula ve tek karakterli dizgiyi boş dizgiyle yaz ¦ Boş dizginin uzunluğunu yerine koyarak taban adımı tamamla ¦ Bulunan uzunlukları geriye doğru yerine koy}}
> Programlamada strlen da bu yapıyı özyinelemeli olarak izler.

## zor

? coktan
Aşağıdaki hatalı "ispat"ın hatası nedir? "Her n atlık grupta tüm atlar aynı renktir. Taban n = 1 doğru. k atlık gruplarda doğru olsun; k + 1 atı ilk k ve son k olarak ikiye ayır; ortak atlar aynı rengi taşır."
* k = 1'den k + 1 = 2'ye geçişte iki grubun ortak atı yoktur
- Taban yanlış
- Hipotez yanlış kurulmuş
- Güçlü tümevarım gerekirdi
- Hata yoktur
> {1} ve {2} grupları kesişmez; zincir n = 2'de kopar.

? coktan
Her n ≥ 1 için Σᵢ₌₁ⁿ fᵢ² = fₙ · fₙ₊₁ (Fibonacci, f₁ = f₂ = 1). n = 5 için iki taraf kaçtır?
- 30
* 40
- 25
- 50
- 64
> 1 + 1 + 4 + 9 + 25 = 40 = 5 · 8. {{neden: İlk Fibonacci karelerini topla ve sağdaki çarpımla karşılaştır}}

? coktan
Güçlü tümevarımla ispatlanan "her n ≥ 1 için fₙ < 2ⁿ" (Fibonacci) önermesinde adımda hangi eşitsizlik kullanılır?
- fₖ₊₁ = fₖ + 1 < 2ᵏ⁺¹
- fₖ₊₁ = 2fₖ
* fₖ₊₁ = fₖ + fₖ₋₁ < 2ᵏ + 2ᵏ⁻¹ < 2ᵏ⁺¹
- fₖ₊₁ < fₖ · fₖ₋₁
- fₖ₊₁ = fₖ²
> İki önceki terim kullanıldığından güçlü tümevarım gerekir.

? coktan
3 ve 5 kuruşluk pullarla ödenemeyen en büyük ücret kaçtır?
- 4
- 8
- 11
* 7
- 1
> 8 = 3 + 5, 9 = 3 · 3, 10 = 5 + 5 ve sonra +3 ile hepsi.

? coktan
Tam ikili ağaçta (her iç düğümün 2 çocuğu var) yaprak sayısı L ile iç düğüm sayısı I arasındaki ilişki (yapısal tümevarımla ispatlanır) hangisidir?
- L = I
- L = 2I
- L = I − 1
- L = 2I + 1
* L = I + 1
> Tek düğüm: L = 1, I = 0. Birleştirme: L₁ + L₂ = (I₁ + 1) + (I₂ + 1) = (I₁ + I₂ + 1) + 1. {{neden: Tek düğümlü taban ağaçta yaprak ve iç düğüm sayısını yaz ¦ İki alt ağacı yeni kökle birleştirip hipotezi yerine koy}}

? coktan
"Her n ≥ 1 için 5ⁿ − 1, 4'e bölünür" ispatında tümevarım adımı hangisidir?
* 5ᵏ⁺¹ − 1 = 5(5ᵏ − 1) + 4
- 5ᵏ⁺¹ − 1 = 5ᵏ + 4
- 5ᵏ⁺¹ − 1 = 4 · 5ᵏ
- 5ᵏ⁺¹ − 1 = (5ᵏ − 1)²
- 5ᵏ⁺¹ − 1 = 5ᵏ − 5
> 4 | 5(5ᵏ − 1) ve 4 | 4.

? dy
Güçlü tümevarım ile sıradan tümevarım aynı önermeleri ispatlayabilir (eşdeğer güçtedir).
= doğru
> Güçlü tümevarım, Q(n) = P(n₀) ∧ … ∧ P(n) önermesine sıradan tümevarım uygulanarak elde edilir.

? klasik
"Her n ≥ 1 için n atlık her grupta tüm atlar aynı renktir" iddiasının aşağıdaki "ispatı"ndaki hatayı açıklayınız: "Taban n = 1 açıktır. k atlık her grupta doğru olsun. k + 1 atı {1, …, k} ve {2, …, k + 1} olarak ayıralım; her ikisi de tek renk ve ortak atları olduğundan hepsi aynı renktir."
= Tümevarım adımı her k ≥ 1 için geçerli olmalıdır. k = 1 iken k + 1 = 2 at {1} ve {2} gruplarına ayrılır; bu grupların ortak atı yoktur, dolayısıyla P(1) → P(2) adımı çalışmaz. Adım yalnızca k ≥ 2 için geçerli olduğundan zincir n = 2'de kopar. Puanlama: hatalı adımın belirlenmesi 5, açıklama 5.
> Tümevarım adımının tüm k ≥ n₀ için geçerli olduğu kontrol edilmelidir.

? klasik
Her n ≥ 2 tam sayısının asalların çarpımı olarak yazılabildiğini güçlü tümevarımla ispatlayınız. Neden sıradan tümevarımın yetersiz kaldığını açıklayınız.
= Taban: 2 asaldır. Hipotez: 2 ≤ j ≤ k olan her j asal çarpımıdır. Adım: k + 1 asalsa tek çarpanlı çarpımdır. Değilse k + 1 = a · b, 2 ≤ a ≤ b ≤ k; hipotezle a ve b asalların çarpımıdır; çarpımları da öyledir ✓. ∎ Sıradan tümevarımda yalnızca P(k) bilinir; ama a ve b, k'dan farklı (daha küçük) sayılardır, ör. 12 = 3 · 4 için P(3) ve P(4) gerekir, P(11) işe yaramaz. Puanlama: taban 1, hipotez 2, iki durum 5, açıklama 2.
> Aritmetiğin temel teoreminin varlık kısmı budur.

? klasik
Fibonacci sayıları için (f₁ = f₂ = 1) her n ≥ 1 için f₁² + f₂² + … + fₙ² = fₙ · fₙ₊₁ olduğunu tümevarımla ispatlayınız.
= Taban: n = 1: f₁² = 1 = f₁ · f₂ = 1 · 1 ✓. Hipotez: Σᵢ₌₁ᵏ fᵢ² = fₖ fₖ₊₁. Adım: Σᵢ₌₁ᵏ⁺¹ fᵢ² = fₖ fₖ₊₁ + fₖ₊₁² = fₖ₊₁(fₖ + fₖ₊₁) = fₖ₊₁ fₖ₊₂ ✓. ∎ (Kontrol n = 5: 1 + 1 + 4 + 9 + 25 = 40 = 5 · 8.) Puanlama: taban 2, hipotez 2, adım 5, kontrol 1. {{neden: Başlangıç değeri için eşitliği doğrula ¦ Önermenin k için doğru olduğunu varsay ¦ Hipotezi koy, ortak çarpan al ve Fibonacci tanımını uygula}}
> Fibonacci tanımı fₖ + fₖ₊₁ = fₖ₊₂ adımda kullanılır.

? klasik
Fibonacci sayıları için (f₁ = f₂ = 1) her n ≥ 1 için fₙ < 2ⁿ olduğunu güçlü tümevarımla ispatlayınız.
= Tabanlar: f₁ = 1 < 2, f₂ = 1 < 4 ✓. Hipotez: 1 ≤ j ≤ k (k ≥ 2) için fⱼ < 2ʲ. Adım: fₖ₊₁ = fₖ + fₖ₋₁ < 2ᵏ + 2ᵏ⁻¹ < 2ᵏ + 2ᵏ = 2ᵏ⁺¹ ✓. ∎ Puanlama: iki taban 3, hipotez 2, adım 5. {{neden: İlk iki başlangıç değeri için eşitsizliği doğrula ¦ Tabandan k değerine kadar tüm terimler için önermeyi varsay ¦ Fibonacci tanımını aç, güçlü hipotezi uygula ve üstten sınırla}}
> Adım iki önceki terimi kullandığından iki taban değeri gerekir.

? klasik
Tam ikili ağaç özyinelemeli olarak tanımlanır: tek bir düğüm tam ikili ağaçtır; T₁ ve T₂ tam ikili ağaçsa, bir kök ve altında T₁, T₂'den oluşan yapı da tam ikili ağaçtır. Yaprak sayısı L(T) ve iç düğüm sayısı I(T) için L(T) = I(T) + 1 olduğunu yapısal tümevarımla ispatlayınız.
= Taban: tek düğüm: L = 1, I = 0 ⇒ L = I + 1 ✓. Adım: T = kök(T₁, T₂) ve hipotez L(Tᵢ) = I(Tᵢ) + 1. T'nin yaprakları T₁ ve T₂'nin yapraklarıdır: L(T) = L(T₁) + L(T₂) = I(T₁) + I(T₂) + 2. T'nin iç düğümleri: I(T) = I(T₁) + I(T₂) + 1 (kök). Dolayısıyla L(T) = I(T) + 1 ✓. ∎ Puanlama: taban 2, yaprak sayısı 3, iç düğüm sayısı 3, sonuç 2. {{neden: Tek düğümlü taban ağaç için yaprak ve iç düğüm sayısını yaz ¦ Taban durumda istenen eşitliğin sağlandığını doğrula ¦ İki alt ağaçtan oluşan bileşik ağaç için yapısal hipotezi yaz ¦ Alt ağaçların yaprak sayılarını toplayıp hipotezi yerine koy ¦ Alt ağaçların iç düğümlerine yeni kökü ekle ¦ Yaprak ve iç düğüm ifadelerini karşılaştırarak eşitliği göster}}
> Turnuva benzetmesi: L takım, I maç; her maç bir takım eler, şampiyon kalır.

? klasik
3 ve 5 kuruşluk pullarla 8 ve üzeri her ücretin ödenebileceğini güçlü tümevarımla ispatlayınız; 8'den küçük ödenemeyen ücretleri listeleyiniz.
= Tabanlar: 8 = 3 + 5, 9 = 3 + 3 + 3, 10 = 5 + 5. Hipotez: 8 ≤ j ≤ k (k ≥ 10) için j ödenebilir. Adım: k + 1 = (k − 2) + 3; 8 ≤ k − 2 olduğundan ödenebilir ✓. ∎ Ödenemeyenler (pozitif): 1, 2, 4, 7. Puanlama: tabanlar 3, adım 4, liste 3. {{neden: Ardışık üç başlangıç ücretinin verilen pullarla ödenebildiğini göster ¦ Tabandan k değerine kadar tüm ücretlerin ödenebildiğini varsay ¦ Sonraki ücreti üç kuruş eksilterek önceki bir değere indirge ¦ Güçlü hipotezle ispatı tamamla ve ödenemeyen küçük değerleri sırala}}
> Aralarında asal a, b için ödenemeyen en büyük değer ab − a − b = 15 − 8 = 7'dir.

? klasik
Döngü değişmezi (loop invariant) kavramını tümevarımla ilişkilendirerek açıklayınız. Aşağıdaki kodda "her tur başında s = 1 + 2 + … + (i − 1)" değişmezini kullanarak döngü sonunda s = n(n + 1)/2 olduğunu gösteriniz.
```c
int s = 0, i = 1;
while (i <= n) { s = s + i; i = i + 1; }
```
= Değişmez, her tur başında doğru olan önermedir; tümevarımla ispatlanır. Taban: ilk tur başında i = 1, s = 0 = boş toplam ✓. Adım: tur başında s = 1 + … + (i − 1) ise tur sonunda s' = s + i = 1 + … + i ve i' = i + 1, yani s' = 1 + … + (i' − 1) ✓. Döngü i = n + 1 iken biter: s = 1 + … + n = n(n + 1)/2. Puanlama: kavram 3, taban 2, adım 3, sonuç 2. {{neden: Döngü bitiş koşulunu değişmezde yerine koyarak kapalı toplamı elde et}}
> Sonlanma için ayrıca n + 1 − i niceliğinin her turda azaldığı gösterilir.
