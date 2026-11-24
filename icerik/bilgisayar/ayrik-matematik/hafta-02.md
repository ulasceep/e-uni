# 2. Hafta: Mantıksal Denklik ve Çıkarım

## kolay

? coktan
p ∧ (p ∨ q) ifadesi neye denktir?
* p
- q
- p ∧ q
- p ∨ q
- Doğru (T)
> Yutma (absorption) kuralı.

? coktan
¬(¬p) ifadesi neye denktir?
- ¬p
* p
- Doğru
- Yanlış
- p ∨ ¬p
> Çift olumsuzlama kuralı.

? coktan
"p → q ve p doğru ise q doğrudur" çıkarım kuralının adı nedir?
* Modus ponens
- Modus tollens
- Hipotetik kıyas
- Ayrık kıyas
- Basitleştirme
> Koşul ve hipotez doğruysa sonuç doğrudur.

? coktan
"p ∨ q ve ¬p ise q" çıkarım kuralının adı nedir?
- Modus ponens
- Modus tollens
* Ayrık (disjunctive) kıyas
- Birleştirme
- Hipotetik kıyas
> İki seçenekten biri yanlışsa diğeri doğrudur.

? coktan
p ∨ F (F: her zaman yanlış) ifadesi neye denktir?
- F
- T
* p
- ¬p
- p ∧ F
> Etkisiz eleman (identity) kuralı.

? dy
p ∧ q ≡ q ∧ p (değişme özelliği) geçerlidir.
= doğru
> ∧ ve ∨ değişmelidir.

? dy
"q doğru ve p → q ise p doğrudur" geçerli bir çıkarımdır.
= yanlış
> Bu "sonucu onaylama" safsatasıdır; p yanlışken de p → q ve q doğru olabilir.

? klasik
¬(p ∨ ¬q) ∨ (¬p ∧ ¬q) ifadesini denklik kurallarıyla sadeleştiriniz; her adımda kullandığınız kuralı belirtiniz.
= ¬(p ∨ ¬q) ≡ ¬p ∧ q (De Morgan ve çift olumsuzlama). İfade: (¬p ∧ q) ∨ (¬p ∧ ¬q) ≡ ¬p ∧ (q ∨ ¬q) (dağılma) ≡ ¬p ∧ T (tümleyen) ≡ ¬p (etkisiz eleman). Sonuç: ¬p. Puanlama: De Morgan (3), dağılma (3), tümleyen ve etkisiz (2), sonuç (2).
> Doğruluk tablosuyla da sonucun ¬p olduğu doğrulanabilir.

## orta

? coktan
¬(p → q) ifadesi neye denktir?
- ¬p → ¬q
* p ∧ ¬q
- ¬p ∨ q
- ¬p ∧ q
- q → p
> p → q ≡ ¬p ∨ q; olumsuzu De Morgan ile p ∧ ¬q.

? coktan
Aşağıdaki çıkarımlardan hangisi GEÇERSİZDİR?
- p → q, p ⊢ q
- p → q, ¬q ⊢ ¬p
- p → q, q → r ⊢ p → r
* p → q, ¬p ⊢ ¬q
- p ∨ q, ¬p ⊢ q
> Hipotezi inkar etme safsatasıdır; p yanlışken q doğru olabilir.

? coktan
p ∨ (q ∧ r) ifadesi neye denktir?
- (p ∨ q) ∨ r
* (p ∨ q) ∧ (p ∨ r)
- (p ∧ q) ∨ (p ∧ r)
- p ∧ (q ∨ r)
- (p ∨ q) ∧ r
> ∨ nin ∧ üzerine dağılma kuralı.

? coktan
"Çözüm (resolution)" kuralı hangi çıkarımdır?
* p ∨ q ve ¬p ∨ r öncüllerinden q ∨ r
- p ve q dan p ∧ q
- p ∧ q dan p
- p dan p ∨ q
- p → q ve q → p den p ↔ q
> Otomatik teorem ispatında ve mantık programlamada kullanılır.

? coktan
(p → q) ∧ (p → r) ifadesi neye denktir?
- (p ∧ q) → r
* p → (q ∧ r)
- p → (q ∨ r)
- (q ∨ r) → p
- (p → q) ∨ r
> ¬p ∨ q ve ¬p ∨ r → ¬p ∨ (q ∧ r) (dağılma).

? dy
(p → r) ∧ (q → r) ifadesi (p ∨ q) → r ifadesine denktir.
= doğru
> (¬p ∨ r) ∧ (¬q ∨ r) ≡ (¬p ∧ ¬q) ∨ r ≡ ¬(p ∨ q) ∨ r.

? dy
p → (q ∨ r) ile (p → q) ∧ (p → r) denktir.
= yanlış
> p doğru, q doğru, r yanlış için ilki doğru, ikincisi yanlıştır; doğru denklik (p → q) ∨ (p → r) dir.

? klasik
Aşağıdaki öncüllerden "Toplantı iptal edildi" sonucunu çıkarım kurallarıyla adım adım türetiniz: (1) Yağmur yağarsa piknik yapılmaz. (2) Piknik yapılmazsa toplantı iptal edilir. (3) Yağmur yağıyor.
= y: yağmur yağar, p: piknik yapılır, t: toplantı iptal edilir. Öncüller: y → ¬p, ¬p → t, y. Adım 1: y → ¬p ve y den ¬p (modus ponens). Adım 2: ¬p → t ve ¬p den t (modus ponens). Alternatif: önce hipotetik kıyasla y → t, sonra modus ponens. Sonuç: t. Puanlama: sembolleştirme (3), adımlar ve kural adları (5), sonuç (2).
> Her adımda hangi öncüllerin kullanıldığını belirtmek resmi ispatın parçasıdır.

## zor

? coktan
Aşağıdaki çıkarımın geçerli olması için eksik öncül hangisi olmalıdır? Öncüller: p → q, r ∨ ¬q, ?; Sonuç: ¬p.
- r
* ¬r
- q
- p
- r → q
> ¬r ile r ∨ ¬q dan ¬q (ayrık kıyas), ardından p → q ve ¬q dan ¬p (modus tollens).

? coktan
(p ∧ q) → r ifadesinin denki hangisidir?
- (p → r) ∧ (q → r)
* (p → r) ∨ (q → r)
- p → r
- (p ∨ q) → r
- (p ∧ r) → q
> ¬p ∨ ¬q ∨ r ≡ (¬p ∨ r) ∨ (¬q ∨ r).

? coktan
Bir ifade, değişkenlerinin olası tüm değerleri için doğruysa ona ne denir; bir ifadenin en az bir değer ataması için doğru olmasına ne denir?
- Çelişki; totoloji
* Totoloji; sağlanabilir (satisfiable)
- Olumsal; totoloji
- Sağlanabilir; totoloji
- Denklik; çıkarım
> Bir ifadenin sağlanabilir olup olmadığını belirlemek (SAT problemi) NP-tamdır.

? coktan
(p ↔ q) ↔ r ifadesi hangi durumda doğrudur?
- p, q, r hepsi doğruyken asla
* Doğru olan değişkenlerin sayısı tek iken
- Doğru olan değişkenlerin sayısı çift iken
- Yalnızca p = q = r iken
- Her zaman
> ↔ ile birleştirme XNOR zinciridir; (p ↔ q) ↔ r ≡ p ⊕ q ⊕ r. Örneğin üçü de doğruysa doğrudur (3 tek).

? coktan
Aşağıdaki ifadelerden hangisi p ∨ q → p ∧ q ifadesine denktir?
- p ⊕ q
* p ↔ q
- p → q
- ¬p ∨ q
- Doğru (totoloji)
> (p ∨ q) → (p ∧ q) yalnızca tam biri doğruyken yanlıştır; bu da p ↔ q dur.

? dy
Bir öncül kümesi çelişkili (tutarsız) ise bu öncüllerden herhangi bir önerme geçerli olarak çıkarılabilir.
= doğru
> (p ∧ ¬p) → q bir totolojidir (ex falso quodlibet).

? dy
p → q, q → r ve r → p öncüllerinden p ↔ r sonucu çıkarılamaz.
= yanlış
> p → q ve q → r den p → r; r → p ile birlikte p ↔ r elde edilir.

? klasik
"Eğer sistem güvenliyse şifre karmaşıktır. Şifre karmaşık değil veya kullanıcı eğitilmiştir. Kullanıcı eğitilmemiştir." öncüllerinden sistem hakkında ne sonuç çıkarılır? Adım adım türetiniz.
= g: sistem güvenli, s: şifre karmaşık, e: kullanıcı eğitilmiş. Öncüller: g → s, ¬s ∨ e, ¬e. Adım 1: ¬s ∨ e ve ¬e den ¬s (ayrık kıyas). Adım 2: g → s ve ¬s den ¬g (modus tollens). Sonuç: Sistem güvenli değildir. Puanlama: sembolleştirme (3), ayrık kıyas adımı (3), modus tollens adımı (3), sonuç (1).
> Çözüm kuralıyla da aynı sonuca ulaşılır: ¬g ∨ s ve ¬s ∨ e den ¬g ∨ e, sonra ¬e ile ¬g.
