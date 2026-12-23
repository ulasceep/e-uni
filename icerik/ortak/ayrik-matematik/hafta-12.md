# 12. Hafta: Denklik ve Sıralama Bağıntıları

## kolay

? coktan
Bir bağıntının denklik bağıntısı olması için hangi üç özelliğe sahip olması gerekir?
- Yansıyan, ters simetrik, geçişmeli
- Simetrik, ters simetrik, geçişmeli
- Yansıyan, simetrik, ters simetrik
- Yalnızca geçişmeli
* Yansıyan, simetrik, geçişmeli
> Ters simetrik yerine simetrik olması kısmi sıralamadan ayıran özelliktir.

? coktan
−17 sayısının mod 5'teki kalanı (0 ≤ r < 5) kaçtır?
* 3
- 2
- −2
- 4
- 1
> −17 = 5 · (−4) + 3. {{neden: Bölme algoritmasıyla negatif olmayan kalanı ayır}}

? coktan
3 elemanlı bir küme üzerinde kaç farklı denklik bağıntısı vardır?
- 3
* 5
- 8
- 6
- 15
> Bell sayısı B₃ = 5.

? coktan
Aşağıdakilerden hangisi bir kısmi sıralamadır?
- (ℤ, <)
- (ℤ, ≡ mod 3)
* (ℤ⁺, |)
- (ℤ, ≠)
- (İnsanlar, "arkadaştır")
> | yansıyan, ters simetrik (ℤ⁺'da) ve geçişmelidir.

? coktan
(ℤ⁺, |) poset'inde {4, 6} kümesinin en küçük üst sınırı (lub) nedir?
- 2
- 24
- 6
* 12
- 10
> ekok(4, 6) = 12.

? dy
İki farklı denklik sınıfı ya aynıdır ya da kesişimleri boş kümedir.
= doğru
> Denklik sınıfları bir bölümleme oluşturur.

? klasik
ℤ üzerinde a R b ⇔ a ≡ b (mod 3) bağıntısının denklik bağıntısı olduğunu ispatlayınız ve denklik sınıflarını yazınız.
= a ≡ b (mod 3) ⇔ 3 | (a − b). Yansıma: a − a = 0 = 3 · 0. Simetri: a − b = 3k ⇒ b − a = 3(−k). Geçişme: a − b = 3k, b − c = 3m ⇒ a − c = 3(k + m). Sınıflar: [0] = {…, −6, −3, 0, 3, 6, …}, [1] = {…, −5, −2, 1, 4, 7, …}, [2] = {…, −4, −1, 2, 5, 8, …}. Puanlama: her özellik 2, sınıflar 4. {{neden: Modüler denklik tanımını bölünebilme biçiminde yaz ¦ Farkın sıfır olduğunu göstererek yansımayı kanıtla ¦ Bölünebilme tanımını a ve b farkı için yaz ¦ Denklemi eksiyle çarpıp simetriyi kanıtla ¦ İki çift için bölünebilme tanımını yaz ¦ İki denklemi taraf tarafa toplayarak geçişmeyi kanıtla ¦ Kalanlara göre ayrışan denklik sınıflarını listele}}
> Sınıflar ℤ'yi üç ayrık parçaya böler.

? klasik
A = {1, 2, 3, 4, 5, 6} kümesinin {{1, 2}, {3}, {4, 5, 6}} bölümlemesine karşılık gelen denklik bağıntısını sıralı ikililerle yazınız ve eleman sayısını kontrol ediniz.
= R = {(1,1), (1,2), (2,1), (2,2), (3,3), (4,4), (4,5), (4,6), (5,4), (5,5), (5,6), (6,4), (6,5), (6,6)}. Eleman sayısı: her k elemanlı parça k² çift verir: 2² + 1² + 3² = 4 + 1 + 9 = 14 ✓. Puanlama: bağıntı 7, sayım 3. {{neden: Her bölümleme parçasının kendisiyle kartezyen çarpımını birleştir}}
> Aynı parçadaki her (a, b) çifti, a = b dahil, bağıntıdadır.

? klasik
Denklik bağıntısı ve kısmi sıralama tanımlarını karşılaştırınız; her birine bilgisayar bilimlerinden bir örnek veriniz.
= Denklik: yansıyan, simetrik, geçişmeli; nesneleri ayrık sınıflara ayırır. Örnek: hash tablosunda h(k) = k mod m ile aynı kovaya düşme. Kısmi sıralama: yansıyan, ters simetrik, geçişmeli; öncelik/kapsama yapısı verir. Örnek: dosya sisteminde "klasörün içindedir" veya derslerin ön koşul ilişkisi (yansıyan kapanışı). Fark yalnızca simetri ↔ ters simetridir. Puanlama: tanımlar 4, örnekler 4, fark 2.
> Hem denklik hem kısmi sıralama olan tek bağıntı eşitliktir.

? klasik
({1, 2, 3, 4, 6, 12}, |) poset'inin Hasse diyagramının kenarlarını yazınız ve diyagramı tarif ediniz.
= Örtme ilişkileri (arada eleman olmayan): 1–2, 1–3, 2–4, 2–6, 3–6, 4–12, 6–12. Diyagram: en altta 1; üstünde 2 ve 3; 2'nin üstünde 4 ve 6; 3'ün üstünde 6; en üstte 12 (4 ve 6'ya bağlı). 1–4, 1–6, 2–12 gibi kenarlar geçişmeden elde edildiği için çizilmez. Puanlama: kenarlar 6, tarif 4.
> Hasse diyagramında yalnızca doğrudan örtme kenarları çizilir.

? klasik
7¹⁰⁰ sayısının 5'e bölümünden kalanı modüler aritmetikle bulunuz.
= 7 ≡ 2 (mod 5). 2⁴ = 16 ≡ 1 (mod 5). 100 = 4 · 25 ⇒ 7¹⁰⁰ ≡ 2¹⁰⁰ = (2⁴)²⁵ ≡ 1²⁵ = 1 (mod 5). Kalan 1. Puanlama: taban indirgeme 3, döngü 4, sonuç 3. {{neden: Tabanı verilen modüle göre indirge ¦ Kuvvetlerin modülde bire denk olduğu döngüyü bul ¦ Üssü döngü uzunluğunun katı biçiminde yaz ¦ Üs kuralları ve denklik özellikleriyle kalanı bul}}
> Kuvvetlerin döngüsünü bulmak büyük üslerde anahtar yöntemdir.

## orta

? coktan
ℤ üzerindeki "a R b ⇔ |a − b| ≤ 1" bağıntısı hangi özelliğe sahip DEĞİLDİR?
- Yansıma
- Simetri
- Hiçbiri eksik değil
- Yansıma ve simetri
* Geçişme
> 1 R 2, 2 R 3 ama |1 − 3| = 2.

? coktan
({2, 3, 4, 6, 8, 12}, |) poset'inin maksimal elemanları hangileridir?
* 8 ve 12
- Yalnızca 12
- 6, 8 ve 12
- 2 ve 3
- 4 ve 6
> 8 ve 12'yi bölen kümede başka büyük eleman yok.

? coktan
4 elemanlı bir kümenin kaç farklı bölümlemesi vardır?
- 5
* 15
- 8
- 16
- 24
> B₄ = 15. {{neden: Bölümleme sayısını ilgili Bell sayısıyla belirt}}

? coktan
3²⁰²⁶ sayısının 7'ye bölümünden kalan kaçtır?
- 1
- 2
* 4
- 3
- 5
> 3⁶ ≡ 1; 2026 = 6 · 337 + 4; 3⁴ = 81 ≡ 4. {{neden: Fermat küçük teoremiyle modülde bire denk kuvveti yaz ¦ Üssü döngü uzunluğuna bölerek kalanı ayır ¦ İndirgenen kuvvetin modüldeki kalanını bul}}

? coktan
Sözlük sıralamasına göre (ℤ × ℤ üzerinde) hangisi doğrudur?
- (2, 1) ≺ (1, 5)
- (3, 2) ≺ (3, 1)
- (1, 1) ≺ (0, 9)
* (1, 5) ≺ (2, 1)
- (2, 2) ≺ (2, 2) kesin
> İlk bileşen önce karşılaştırılır.

? dy
(P({a, b}), ⊆) bir tam (doğrusal) sıralamadır.
= yanlış
> {a} ile {b} karşılaştırılamaz.

? klasik
ℤ × (ℤ − {0}) üzerinde (a, b) R (c, d) ⇔ ad = bc bağıntısının denklik bağıntısı olduğunu ispatlayınız. (1, 2)'nin denklik sınıfını tarif ediniz.
= Yansıma: ab = ba. Simetri: ad = bc ⇒ cb = da. Geçişme: ad = bc ve cf = de (d ≠ 0). İlk denklemi f ile çarp: adf = bcf = b(de) = bde ⇒ d(af − be) = 0, d ≠ 0 ⇒ af = be ⇒ (a, b) R (e, f). Sınıf: [(1, 2)] = {(k, 2k) | k ≠ 0}, yani 1/2'ye eşit tüm kesirler: (1, 2), (2, 4), (−3, −6), … Puanlama: yansıma 1, simetri 2, geçişme 5, sınıf 2. {{neden: Çarpmanın değişme özelliğiyle yansımayı kanıtla ¦ Simetri için bağıntı koşulunu yaz ¦ Eşitliğin yönünü ve çarpım sırasını değiştirerek simetriyi kanıtla ¦ Geçişme için iki bağıntı koşulunu yaz ¦ İlk denklemi f ile çarpıp ikinci denklemi yerine koy ¦ Terimleri bir tarafa toplayıp ortak d parantezine al ¦ Sıfırdan farklı d çarpanını sadeleştir ¦ Elde edilen eşitlikten bağıntı sonucunu yaz ¦ Bağıntı koşulunu sağlayan tüm ikilileri sınıf olarak tanımla}}
> Rasyonel sayılar tam olarak bu bağıntının denklik sınıflarıdır.

? klasik
({2, 3, 4, 6, 8, 12}, |) poset'i için maksimal, minimal, en büyük ve en küçük elemanları belirleyiniz; {4, 6} alt kümesinin üst sınırlarını, alt sınırlarını, lub ve glb'sini bulunuz.
= Maksimal: 8, 12 (onları bölen daha büyük eleman yok). Minimal: 2, 3. En büyük: yok (8 ∤ 12, 12 ∤ 8). En küçük: yok (2 ∤ 3). {4, 6} üst sınırları: 4 | x ve 6 | x ⇒ {12}; lub = 12. Alt sınırları: x | 4 ve x | 6 ⇒ {2}; glb = 2. Puanlama: maksimal/minimal 4, en büyük/küçük 2, sınırlar 4. {{neden: En küçük elemanın olmadığını belirtip üst sınır koşulunu yaz ¦ Ortak kat olan elemanları ve en küçüğünü belirle ¦ Alt sınır için ortak bölen koşulunu yaz ¦ Ortak bölen elemanları ve en büyüğünü belirle}}
> Birden çok maksimal eleman varsa en büyük eleman yoktur.

? klasik
3 elemanlı A = {a, b, c} kümesinin tüm bölümlemelerini yazınız; her birine karşılık gelen denklik bağıntısının eleman sayısını belirtiniz.
= (1) {{a, b, c}}: 9 çift. (2) {{a}, {b, c}}: 1 + 4 = 5. (3) {{b}, {a, c}}: 5. (4) {{c}, {a, b}}: 5. (5) {{a}, {b}, {c}}: 3 (yalnızca köşegen). Toplam 5 bölümleme = 5 denklik bağıntısı. Puanlama: bölümlemeler 6, sayılar 4.
> En küçük denklik bağıntısı eşitlik (köşegen), en büyüğü A × A'dır.

? klasik
Bugün pazartesi ise 1000 gün sonra haftanın hangi günü olur? 5²⁰²⁵'in 11'e bölümünden kalanı bulunuz.
= 1000 = 7 · 142 + 6 ⇒ 1000 ≡ 6 (mod 7). Pazartesi + 6 gün = pazar. 5² = 25 ≡ 3, 5⁴ ≡ 9, 5⁵ ≡ 45 ≡ 1 (mod 11). 2025 = 5 · 405 ⇒ 5²⁰²⁵ ≡ 1. Puanlama: gün 4, kuvvet 6. {{neden: Bölme algoritmasıyla gün sayısını haftalara ayır ¦ Bölme sonucunu modüler denklik biçiminde yaz ¦ Kuvvetleri ardışık mod indirgemesiyle bire ulaşana dek sürdür ¦ Üssü bulunan döngü uzunluğunun katı biçiminde yaz ¦ Döngü denkliğini kullanarak kalanı sonuçlandır}}
> Haftanın günleri ℤ₇'nin denklik sınıflarıdır.

? klasik
(P({a, b, c}), ⊆) poset'inin Hasse diyagramını tarif ediniz. {a} ve {b} karşılaştırılabilir mi? {{a}, {b}} kümesinin lub ve glb'si nedir?
= Seviyeler: ∅ en altta; üstünde {a}, {b}, {c}; onların üstünde {a, b}, {a, c}, {b, c}; en üstte {a, b, c}. Her küme, bir eleman eklenmiş kümelere bağlanır (12 kenar; küp biçimi). {a} ve {b} karşılaştırılamaz (hiçbiri diğerinin alt kümesi değil). lub = {a} ∪ {b} = {a, b}; glb = {a} ∩ {b} = ∅. Puanlama: diyagram 5, karşılaştırma 2, lub/glb 3.
> Kuvvet kümesi her zaman bir kafestir: lub = birleşim, glb = kesişim.

? klasik
ℤ⁺ üzerindeki "|" (böler) bağıntısının kısmi sıralama olduğunu ispatlayınız. ℤ (negatifler dahil) üzerinde neden kısmi sıralama olmadığını gösteriniz.
= Yansıma: a = a · 1 ⇒ a | a. Ters simetri: a | b ve b | a ⇒ b = ak, a = bm ⇒ a = akm ⇒ km = 1; pozitiflerde k = m = 1 ⇒ a = b. Geçişme: b = ak, c = bm ⇒ c = a(km) ⇒ a | c. ℤ'de: 2 | −2 ve −2 | 2 ama 2 ≠ −2; ters simetri bozulur (k = m = −1 de olabilir). Puanlama: yansıma 2, ters simetri 4, geçişme 2, ℤ karşı örneği 2. {{neden: Her sayının kendisinin katı olduğunu yaz ¦ Yansımayı bitirip ters simetri hipotezini kur ¦ Bölünebilme tanımını her iki ilişki için yaz ¦ İlk eşitliği ikincide yerine koy ¦ Sıfırdan farklı a çarpanını sadeleştir ¦ Pozitif tam sayılarda çarpımı bir olan değerleri belirle ¦ Ters simetriyi bitirip geçişme için bölünebilme tanımlarını yaz ¦ İlk eşitliği ikincide yerine koyup parantezle ¦ Geçişmeyi bitirip tam sayılarda karşı örneği ver ¦ Karşı örneğin ters simetriyi nasıl bozduğunu açıkla}}
> Tanım kümesi bağıntının özelliklerini değiştirir.

## zor

? coktan
5 elemanlı bir küme üzerinde kaç farklı denklik bağıntısı vardır?
- 15
- 32
- 120
- 25
* 52
> B₅ = 52. {{neden: Denklik bağıntısı sayısını ilgili Bell sayısıyla belirt}}

? coktan
({1, 2, 3, 5, 6, 10, 15, 30}, |) Hasse diyagramında kaç kenar vardır?
* 12
- 8
- 10
- 16
- 19
> Küp yapısı: 3 asal çarpan ⇒ 3 · 2² = 12 kenar. {{neden: Bölenler posetini asal çarpan sayısına göre küp grafına benzet ¦ Küp grafı kenar sayısı formülünü uygula}}

? coktan
Ön koşullar: MAT2 ← MAT1, AYR ← MAT1, VY ← BIL1 ve AYR, ALG ← VY ve MAT2. Aşağıdakilerden hangisi geçerli bir topolojik sıralamadır?
- MAT1, VY, BIL1, AYR, MAT2, ALG
* BIL1, MAT1, AYR, VY, MAT2, ALG
- MAT1, MAT2, ALG, BIL1, AYR, VY
- AYR, MAT1, BIL1, VY, MAT2, ALG
- BIL1, VY, MAT1, AYR, MAT2, ALG
> Her ders, ön koşullarından sonra gelmelidir.

? coktan
Bir A kümesi üzerinde R₁ ve R₂ denklik bağıntıları ise hangisi her zaman bir denklik bağıntısıdır?
- R₁ ∪ R₂
- R₁ − R₂
* R₁ ∩ R₂
- R₁ ∘ R₂'nin tümleyeni
- R₁ △ R₂
> Kesişim üç özelliği de korur; birleşim geçişmeliliği bozabilir.

? coktan
2¹⁰⁰ sayısının 13'e bölümünden kalan kaçtır?
- 1
- 9
- 12
* 3
- 4
> 2¹² ≡ 1 (mod 13), 100 = 12 · 8 + 4, 2⁴ = 16 ≡ 3. {{neden: Fermat küçük teoremiyle üssü bölüp kalan kuvveti modülde indirge}}

? dy
Sonlu ve boş olmayan her poset en az bir maksimal elemana sahiptir.
= doğru
> Bir elemandan başlayıp sürekli daha büyüğüne gidilirse sonluluk nedeniyle zincir bir maksimal elemanda durur.

? klasik
A üzerinde R₁ ve R₂ denklik bağıntıları ise R₁ ∩ R₂'nin denklik bağıntısı olduğunu ispatlayınız. R₁ ∪ R₂'nin denklik bağıntısı olmayabileceğini bir örnekle gösteriniz.
= Yansıma: her a için (a, a) ∈ R₁ ve R₂ ⇒ ∈ R₁ ∩ R₂. Simetri: (a, b) ∈ R₁ ∩ R₂ ⇒ (b, a) ikisinde de ⇒ kesişimde. Geçişme: (a, b), (b, c) ∈ R₁ ∩ R₂ ⇒ (a, c) ∈ R₁ ve R₂. ∎ Karşı örnek: A = {1, 2, 3}, R₁: bölümleme {{1, 2}, {3}}, R₂: {{1}, {2, 3}}. R₁ ∪ R₂ ∋ (1, 2), (2, 3) ama (1, 3) ∉ ⇒ geçişmeli değil. Puanlama: ispat 6, karşı örnek 4. {{neden: Her iki bağıntının yansıma özelliğini kullan ¦ Ortak elemanı kesişim kümesine taşı ¦ Simetri için kesişimden bir ikili al ¦ Her iki bağıntının simetri özelliğini uygula ¦ Ortak ters ikiliyi kesişime taşı ¦ Geçişme için kesişimden zincir oluşturan iki ikili al ¦ Her iki bağıntıda geçişmeyi uygulayıp karşı örneği tanımla ¦ Birleşimde zinciri tamamlamayan eksik ikiliyi göster ¦ Eksik ikiliden dolayı geçişmesizlik sonucunu yaz}}
> Birleşimin geçişmeli kapanışı alınırsa yeniden denklik bağıntısı elde edilir.

? klasik
Bell sayıları Bₙ₊₁ = Σₖ₌₀ⁿ C(n, k) Bₖ bağıntısını sağlar (B₀ = 1). Bu bağıntıyı açıklayınız ve B₁'den B₅'e kadar hesaplayınız.
= n + 1 elemanlı kümede belirli bir x elemanını düşün. x'in parçasında x'ten başka k' eleman varsa, geri kalan n − k' eleman Bₙ₋ₖ' biçimde bölümlenir; k = n − k' ile C(n, k') = C(n, k) ⇒ Σ C(n, k) Bₖ. B₁ = 1. B₂ = 1 + 1 = 2. B₃ = B₀ + 2B₁ + B₂ = 1 + 2 + 2 = 5. B₄ = 1 + 3 + 3 · 2 + 5 = 15. B₅ = 1 + 4 + 6 · 2 + 4 · 5 + 15 = 52. Puanlama: açıklama 4, değerler 6. {{neden: İndis dönüşümüyle Bell yineleme formülünü elde et ¦ Taban değerden ilk Bell sayısını yaz ¦ Önceki değerleri Bell yineleme bağıntısında yerine koy ¦ Önceki değerleri yineleme bağıntısında yerine koy ¦ Binom katsayıları ve önceki değerlerle yinelemeyi uygula ¦ Binom katsayıları ve önceki değerlerle yinelemeyi uygula}}
> Bell sayıları, n elemanlı kümedeki denklik bağıntılarının sayısıdır.

? klasik
Ön koşullar şöyledir: MAT2 için MAT1; AYR için MAT1; VY için BIL1 ve AYR; ALG için VY ve MAT2. Bu ilişkinin (yansıyan-geçişmeli kapanışıyla) bir kısmi sıralama olduğunu açıklayınız; minimal elemanları bularak adım adım bir topolojik sıralama elde ediniz.
= Ön koşul ilişkisinde döngü yoktur; yansıyan-geçişmeli kapanış ters simetrik ve geçişmeli olur ⇒ kısmi sıralama. Topolojik sıralama: minimaller {MAT1, BIL1}; BIL1 al. Kalan minimaller {MAT1}; MAT1 al. Minimaller {AYR, MAT2}; AYR al. Minimaller {MAT2, VY}; VY al. Minimaller {MAT2}; MAT2 al. Son: ALG. Sıra: BIL1, MAT1, AYR, VY, MAT2, ALG (başka geçerli sıralar da vardır). Puanlama: kısmi sıralama 3, adımlar 5, sonuç 2.
> Ön koşul grafında döngü olsaydı hiçbir topolojik sıralama olmazdı.

? klasik
ℤ üzerinde a R b ⇔ a² ≡ b² (mod 5) bağıntısının denklik bağıntısı olduğunu gösteriniz ve denklik sınıflarını belirleyiniz.
= R, f(a) = a² mod 5 fonksiyonunun "aynı değeri vermek" bağıntısıdır; eşitlik yansıyan, simetrik ve geçişmeli olduğundan R de öyledir. Kareler mod 5: 0² ≡ 0, 1² ≡ 1, 2² ≡ 4, 3² ≡ 4, 4² ≡ 1. Sınıflar: a ≡ 0 (mod 5) olanlar (kare 0); a ≡ 1 veya 4 (kare 1); a ≡ 2 veya 3 (kare 4). Üç sınıf: {…, 0, 5, …}, {…, 1, 4, 6, 9, …}, {…, 2, 3, 7, 8, …}. Puanlama: denklik 4, kare hesabı 3, sınıflar 3. {{neden: Tüm kalanların karelerini modülde bulup ilk sınıfı yaz ¦ Aynı kare değerini veren kalanları ikinci sınıfta topla ¦ Kalan diğer kare değerini verenleri üçüncü sınıfta topla}}
> Genel ilke: f(a) = f(b) biçimindeki her bağıntı bir denklik bağıntısıdır.

? klasik
(ℤ⁺, |) poset'inde her {a, b} kümesinin lub'ının ekok(a, b), glb'sinin ebob(a, b) olduğunu açıklayınız; bu poset'in bir kafes olduğunu belirtiniz. {12, 18} için lub ve glb'yi bulunuz.
= Üst sınır: a | x ve b | x ⇒ x ortak kattır; ortak katların en küçüğü (her ortak katı bölen) ekok'tur ⇒ lub = ekok. Alt sınır: x | a ve x | b ⇒ ortak bölen; her ortak bölen ebob'u böler ⇒ glb = ebob. Her ikili için lub ve glb var ⇒ kafes. {12, 18}: lub = 36, glb = 6. Puanlama: lub 4, glb 3, örnek 3. {{neden: En küçük ortak kat tanımından en küçük üst sınırı yaz ¦ Alt sınırın bölünebilme koşulunu yaz ¦ Ortak bölenlerin en büyük ortak bölenle ilişkisini belirt ¦ En büyük ortak bölen tanımından en büyük alt sınırı yaz ¦ Kafes tanımındaki koşulun sağlandığını belirt ¦ Kafes sonucunu yaz ve verilen ikiliye uygula}}
> "En küçük" burada | sıralamasına göredir: ekok her ortak katı böler.

## kolay

? klasik
Bir kümenin bölümlemesini tanımlayınız. A = {1, 2, 3, 4} için aşağıdakilerin bölümleme olup olmadığını gerekçesiyle belirtiniz: (a) {{1, 2}, {3, 4}} (b) {{1, 2}, {2, 3, 4}} (c) {{1}, {2, 3}} (d) {{1, 2, 3, 4}, ∅}.
= Bölümleme: boş olmayan, ikişer ikişer ayrık ve birleşimi A olan alt kümeler ailesi. (a) Bölümlemedir. (b) Değil; 2 iki parçada (ayrık değil). (c) Değil; 4 hiçbir parçada yok (birleşim A değil). (d) Değil; ∅ parça olamaz. Puanlama: tanım 2, her şık 2.
> Üç koşulun her biri ayrı ayrı kontrol edilmelidir.

## orta

? klasik
Bir dizgi kümesinde (İngilizce küçük harflerden oluşan) "a R b ⇔ a ve b aynı uzunluktadır" bağıntısının denklik bağıntısı olduğunu açıklayınız. Uzunluğu en fazla 2 olan dizgiler üzerinde kaç denklik sınıfı vardır ve her sınıfta kaç eleman bulunur?
= R, f(s) = uzunluk(s) fonksiyonunun aynı değeri verme bağıntısıdır ⇒ yansıyan, simetrik, geçişmeli. Uzunluk 0, 1, 2 için 3 sınıf: [λ] = {λ} (1 eleman), uzunluk 1: 26 eleman, uzunluk 2: 26² = 676 eleman. Puanlama: denklik 4, sınıf sayısı 2, eleman sayıları 4. {{neden: Bağıntıyı fonksiyon değeri eşitliği biçiminde ifade et ¦ Eşitliğin özelliklerinden denklik özelliklerini çıkar}}
> Sınıfların toplam büyüklüğü 1 + 26 + 676 = 703, kümenin tamamıdır.

? klasik
ℝ × ℝ üzerinde (a, b) ≼ (c, d) ⇔ a ≤ c ve b ≤ d (çarpım sıralaması) bağıntısının kısmi sıralama olduğunu gösteriniz. Tam sıralama mıdır? (1, 3) ve (2, 2) için lub ve glb'yi bulunuz.
= Yansıma: a ≤ a, b ≤ b. Ters simetri: a ≤ c, c ≤ a ve b ≤ d, d ≤ b ⇒ a = c, b = d. Geçişme: ≤'nin geçişmeliliğinden bileşen bazında. Tam değil: (1, 3) ve (2, 2) karşılaştırılamaz (1 ≤ 2 ama 3 > 2). lub = (max(1, 2), max(3, 2)) = (2, 3); glb = (1, 2). Puanlama: kısmi sıralama 5, tam olmama 2, lub/glb 3. {{neden: Yansımayı bileşen bazında yazıp ters simetri hipotezini kur ¦ Ters simetriyi çıkarıp geçişmenin bileşen bazında sağlandığını belirt}}
> Sözlük sıralaması ise aynı küme üzerinde tam bir sıralamadır.

## zor

? klasik
n ≥ 2 sabit olmak üzere, a ≡ b (mod n) ve c ≡ d (mod n) ise a + c ≡ b + d ve ac ≡ bd (mod n) olduğunu ispatlayınız. Bu sonucu kullanarak 123456789'un 9'a bölümünden kalanı rakamları toplamıyla bulunuz.
= a = b + nk, c = d + nm. a + c = b + d + n(k + m) ⇒ a + c ≡ b + d. ac = bd + n(bm + dk + nkm) ⇒ ac ≡ bd. ∎ 10 ≡ 1 (mod 9) ⇒ 10ⁱ ≡ 1 ⇒ Σ dᵢ10ⁱ ≡ Σ dᵢ. Rakamlar toplamı 1 + 2 + … + 9 = 45 ≡ 0 (mod 9) ⇒ kalan 0. Puanlama: toplama 3, çarpma 3, 9 kuralı ve hesap 4. {{neden: Modüler denklik tanımını tam sayı katlarıyla yaz ¦ İki denklemi taraf tarafa toplayıp n parantezine al ¦ Toplama denkliğini çıkarıp iki denklemi taraf tarafa çarp ¦ Çarpma denkliğini çıkarıp onluk taban için mod denkliğini yaz ¦ Çarpma denkliğini yineleyerek kuvvetlere genelle ¦ Basamak açılımında her kuvveti bir ile değiştir ¦ Rakamları toplayıp modüldeki denkliğini belirle ¦ Denklikten bölme kalanını sonuçlandır}}
> Aynı mantıkla 11'e bölünebilme (10 ≡ −1) türetilir.
