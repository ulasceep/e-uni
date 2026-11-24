# 3. Hafta: Yüklem Mantığı ve Niceleyiciler

## kolay

? coktan
∀x P(x) ifadesi nasıl okunur?
* Her x için P(x) doğrudur
- Bazı x ler için P(x) doğrudur
- Hiçbir x için P(x) doğru değildir
- Tek bir x için P(x) doğrudur
- P(x) yanlıştır
> ∀ evrensel niceleyicidir.

? coktan
∃x P(x) ifadesi nasıl okunur?
- Her x için P(x) doğrudur
* P(x) i doğru yapan en az bir x vardır
- P(x) hiçbir x için doğru değildir
- Tam olarak bir x için doğrudur
- Tüm x ler için P(x) yanlıştır
> ∃ varlık niceleyicisidir.

? coktan
Tanım kümesi tam sayılar olmak üzere ∃x (x² = 4) ifadesinin doğruluk değeri nedir?
* Doğru
- Yanlış
- Belirsiz
- x e bağlıdır
- Anlamsız
> x = 2 (veya −2) ifadeyi doğru yapar.

? coktan
Tanım kümesi tam sayılar olmak üzere ∀x (x² > 0) ifadesinin doğruluk değeri nedir?
- Doğru
* Yanlış
- Belirsiz
- x e bağlıdır
- Anlamsız
> x = 0 için 0² = 0 > 0 yanlıştır; bir karşı örnek yeterlidir.

? coktan
¬∀x P(x) ifadesi neye denktir?
- ∀x ¬P(x)
* ∃x ¬P(x)
- ¬∃x P(x)
- ∃x P(x)
- ∀x P(x)
> "Her x için doğru değil" = "doğru olmayan bir x var".

? dy
¬∃x P(x) ifadesi ∀x ¬P(x) ifadesine denktir.
= doğru
> Niceleyiciler için De Morgan kuralı.

? dy
∃x P(x) doğruysa ∀x P(x) de doğrudur.
= yanlış
> En az bir x için doğru olması, hepsi için doğru olmasını gerektirmez.

? klasik
"Sınıftaki her öğrenci en az bir programlama dili biliyor." cümlesini yüklem mantığıyla yazınız ve olumsuzunu hem sembolik olarak hem Türkçe ifade ediniz.
= B(x, d): x öğrencisi d dilini biliyor; tanım kümesi: x sınıftaki öğrenciler, d programlama dilleri. İfade: ∀x ∃d B(x, d). Olumsuzu: ¬∀x ∃d B(x, d) ≡ ∃x ∀d ¬B(x, d). Türkçe: "Sınıfta hiçbir programlama dili bilmeyen en az bir öğrenci vardır." Puanlama: doğru sembolleştirme (4), doğru olumsuzlama (4), Türkçe ifade (2).
> Olumsuzlamada her niceleyici tersine döner ve olumsuzluk içeri taşınır.

## orta

? coktan
Tanım kümesi tam sayılar olmak üzere ∀x ∃y (x + y = 0) ifadesinin doğruluk değeri nedir?
* Doğru
- Yanlış
- Belirsiz
- x e bağlı
- y ye bağlı
> Her x için y = −x seçilebilir.

? coktan
Tanım kümesi tam sayılar olmak üzere ∃y ∀x (x + y = x) ifadesinin doğruluk değeri nedir?
* Doğru
- Yanlış
- Belirsiz
- x e bağlı
- y ye bağlı
> y = 0 tüm x ler için x + 0 = x yapar.

? coktan
Tanım kümesi tam sayılar olmak üzere ∃y ∀x (x + y = 0) ifadesinin doğruluk değeri nedir?
- Doğru
* Yanlış
- Belirsiz
- x e bağlı
- y ye bağlı
> Tek bir y tüm x ler için x + y = 0 yapamaz; niceleyici sırası anlamı değiştirir.

? coktan
¬∀x (P(x) → Q(x)) ifadesi neye denktir?
- ∀x (P(x) ∧ ¬Q(x))
* ∃x (P(x) ∧ ¬Q(x))
- ∃x (¬P(x) → Q(x))
- ∀x (¬P(x) ∨ Q(x))
- ∃x (P(x) → ¬Q(x))
> ¬(P → Q) ≡ P ∧ ¬Q; ∀ olumsuzlanınca ∃ olur.

? coktan
"Bazı öğrenciler matematiği sever." cümlesinin doğru sembolleştirilmesi hangisidir? (Ö(x): x öğrencidir, M(x): x matematiği sever)
- ∀x (Ö(x) → M(x))
* ∃x (Ö(x) ∧ M(x))
- ∃x (Ö(x) → M(x))
- ∀x (Ö(x) ∧ M(x))
- ∃x Ö(x) ∧ ∀x M(x)
> ∃ ile genellikle ∧, ∀ ile genellikle → kullanılır; ∃x (Ö(x) → M(x)) öğrenci olmayan biriyle bile doğru olur.

? dy
∀x ∀y P(x, y) ile ∀y ∀x P(x, y) ifadeleri denktir.
= doğru
> Aynı türden niceleyicilerin sırası değiştirilebilir.

? dy
∀x ∃y P(x, y) ile ∃y ∀x P(x, y) ifadeleri denktir.
= yanlış
> ∃y ∀x daha güçlüdür; tüm x ler için aynı y nin çalışmasını ister.

? klasik
"Her tam sayının kendisinden büyük bir asal sayısı vardır." cümlesini A(p): p asaldır yüklemiyle sembolleştiriniz ve olumsuzunu yazınız. Orijinal ifade doğru mudur?
= ∀n ∃p (A(p) ∧ p > n). Olumsuzu: ∃n ∀p (¬A(p) ∨ p ≤ n), yani "Kendisinden büyük hiçbir asal sayının olmadığı bir tam sayı vardır." Orijinal ifade doğrudur; asal sayıların sonsuz olduğu (Öklid) teoremine denktir. Puanlama: sembolleştirme (4), olumsuzlama (4), doğruluk değeri ve gerekçe (2).
> Olumsuzlamada ¬(A ∧ B) ≡ ¬A ∨ ¬B kuralı da kullanılır.

## zor

? coktan
Tanım kümesi pozitif tam sayılar olmak üzere ∀x ∃y (y < x) ifadesinin doğruluk değeri nedir?
- Doğru
* Yanlış
- Belirsiz
- y ye bağlı
- Anlamsız
> x = 1 için 1 den küçük pozitif tam sayı yoktur.

? coktan
"Tam olarak bir x için P(x) doğrudur" (∃!x P(x)) ifadesinin karşılığı hangisidir?
- ∃x P(x) ∧ ∀x P(x)
* ∃x (P(x) ∧ ∀y (P(y) → y = x))
- ∀x ∃y (P(x) → x = y)
- ∃x ∃y (P(x) ∧ P(y))
- ∀x (P(x) → ∃y P(y))
> Var ve onu sağlayan herkes ona eşittir.

? coktan
Aşağıdakilerden hangisi ∀x (P(x) ∨ Q(x)) ifadesinden çıkarılabilir AMA ona denk DEĞİLDİR?
- ∀x P(x) ∨ ∀x Q(x)
* ∃x P(x) ∨ ∃x Q(x) (tanım kümesi boş değilse)
- ∀x P(x) ∧ ∀x Q(x)
- ∃x (P(x) ∧ Q(x))
- ¬∃x P(x)
> Her eleman P veya Q yu sağlıyorsa en az bir eleman P veya Q yu sağlar; tersi doğru değildir.

? coktan
Aşağıdaki denkliklerden hangisi YANLIŞTIR?
- ∀x (P(x) ∧ Q(x)) ≡ ∀x P(x) ∧ ∀x Q(x)
- ∃x (P(x) ∨ Q(x)) ≡ ∃x P(x) ∨ ∃x Q(x)
* ∀x (P(x) ∨ Q(x)) ≡ ∀x P(x) ∨ ∀x Q(x)
- ¬∃x P(x) ≡ ∀x ¬P(x)
- ∀x ∀y P(x, y) ≡ ∀y ∀x P(x, y)
> Örnek: tam sayılarda "çift veya tek" her sayı için doğrudur ama "her sayı çift" veya "her sayı tek" yanlıştır.

? coktan
Gerçel sayılarda limitin tanımı ∀ε > 0 ∃δ > 0 ∀x (0 < |x − a| < δ → |f(x) − L| < ε) dir. Olumsuzu hangisidir?
- ∀ε > 0 ∃δ > 0 ∀x (0 < |x − a| < δ ∧ |f(x) − L| ≥ ε)
* ∃ε > 0 ∀δ > 0 ∃x (0 < |x − a| < δ ∧ |f(x) − L| ≥ ε)
- ∃ε > 0 ∃δ > 0 ∃x (|f(x) − L| ≥ ε)
- ∀ε > 0 ∀δ > 0 ∃x (0 < |x − a| < δ → |f(x) − L| ≥ ε)
- ∃ε > 0 ∀δ > 0 ∀x (0 < |x − a| ≥ δ)
> Her niceleyici tersine döner ve koşullu ifade P ∧ ¬Q haline gelir.

? dy
Tanım kümesi boş olduğunda ∀x P(x) ifadesi doğru kabul edilir.
= doğru
> Karşı örnek bulunamayacağı için evrensel ifade boşluk (vacuous) gereği doğrudur; ∃x P(x) ise yanlıştır.

? dy
∃x (P(x) ∧ Q(x)) ile ∃x P(x) ∧ ∃x Q(x) ifadeleri denktir.
= yanlış
> İkincisi P yi ve Q yu farklı elemanların sağlamasına izin verir; ilki aynı elemanı ister.

? klasik
Tanım kümesi gerçel sayılar olmak üzere aşağıdaki iki ifadenin doğruluk değerlerini gerekçesiyle belirleyiniz: (a) ∀x ∃y (x = y²), (b) ∀x ∃y (y = x²).
= (a) Yanlış: x = −1 için y² = −1 olacak gerçel y yoktur (karşı örnek). (b) Doğru: her gerçel x için y = x² gerçel bir sayıdır; bu y ifadeyi sağlar. Puanlama: (a) doğru değer ve karşı örnek (5), (b) doğru değer ve gerekçe (5).
> Evrensel ifadeyi çürütmek için tek bir karşı örnek yeter; doğrulamak için genel bir gerekçe gerekir.
