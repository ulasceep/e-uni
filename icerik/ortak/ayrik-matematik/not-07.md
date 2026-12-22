# Matematiksel Tümevarım

"Her n doğal sayısı için P(n) doğrudur" gibi sonsuz sayıda önermeyi tek tek kontrol edemeyiz. **Tümevarım**, domino taşları gibi çalışır:
ilk taş düşer ve her taş bir sonrakini düşürürse hepsi düşer. Özyinelemeli algoritmaların ve döngülerin doğruluğu da bu yöntemle
ispatlanır. Bu hafta tümevarım ilkesini, toplam/eşitsizlik/bölünebilme ispatlarını, güçlü tümevarımı ve özyinelemeli tanımları göreceğiz.

## 1. Tümevarım ilkesi

∀n ≥ n₀ P(n)'yi ispatlamak için:

1. **Taban adımı**: P(n₀) doğrudur.
2. **Tümevarım adımı**: Her k ≥ n₀ için P(k) → P(k + 1). (P(k)'ye **tümevarım hipotezi** denir.)

Mantık biçimi: [P(n₀) ∧ ∀k (P(k) → P(k + 1))] → ∀n ≥ n₀ P(n).

> ⚠️ İki adım da zorunludur. Taban olmadan "n = n + 1" gibi saçma bir önermenin de tümevarım adımı "ispatlanabilir".

## 2. Toplam formülleri

**Teorem**: 1 + 2 + … + n = n(n + 1)/2 (n ≥ 1). {{neden: -}}

- Taban: n = 1: 1 = 1 · 2/2 ✓.
- Adım: 1 + … + k = k(k + 1)/2 varsayalım. 1 + … + k + (k + 1) = k(k + 1)/2 + (k + 1) = (k + 1)(k + 2)/2 ✓. ∎ {{neden: Tümevarım hipotezini k için yaz ¦ Hipotezi yerine koyup ortak çarpan parantezine al}}

**Teorem**: 1 + 3 + 5 + … + (2n − 1) = n².
Adım: k² + (2k + 1) = (k + 1)² ✓. {{neden:  ¦ Hipoteze sıradaki tek sayıyı ekleyip tam kare yap}}

**Teorem**: 1 + 2 + 4 + … + 2ⁿ = 2ⁿ⁺¹ − 1 (n ≥ 0).
Adım: (2ᵏ⁺¹ − 1) + 2ᵏ⁺¹ = 2ᵏ⁺² − 1 ✓. {{neden:  ¦ Hipoteze sıradaki kuvveti ekleyip üslü ifadeyi düzenle}}

> 💡 Taktik: P(k + 1)'in sol tarafını yaz, içinde P(k)'nin sol tarafını bul, hipotezi uygula, cebirle P(k + 1)'in sağ tarafına ulaş.

## 3. Eşitsizlikler

**Teorem**: n ≥ 5 için 2ⁿ > n².
- Taban: 2⁵ = 32 > 25 ✓. (n = 2, 3, 4 için yanlış: 4 = 4, 8 < 9, 16 = 16.) {{neden: Başlangıç değeri için eşitsizliği doğrula ¦ }}
- Adım: 2ᵏ⁺¹ = 2 · 2ᵏ > 2k². 2k² ≥ (k + 1)² ⇔ k² − 2k − 1 ≥ 0, k ≥ 3 için doğru ✓. ∎ {{neden: Üssü ayırıp tümevarım hipotezini uygula ¦ Parantezi açıp tüm terimleri tek tarafta topla}}

**Teorem**: n ≥ 4 için n! > 2ⁿ. Taban: 24 > 16. Adım: (k + 1)! = (k + 1) · k! > (k + 1) · 2ᵏ > 2 · 2ᵏ ✓. {{neden:  ¦ Faktöriyel tanımını ve tümevarım hipotezini uygula}}

## 4. Bölünebilme

**Teorem**: Her n ≥ 0 için 6 | 7ⁿ − 1.
- Taban: 7⁰ − 1 = 0 ✓.
- Adım: 7ᵏ⁺¹ − 1 = 7 · 7ᵏ − 1 = 7(7ᵏ − 1) + 6. İki terim de 6'ya bölünür ✓. ∎ {{neden: İfadeyi tümevarım hipotezini içerecek biçimde ayır}}

**Teorem**: Her n ≥ 0 için 3 | n³ + 2n.
Adım: (k + 1)³ + 2(k + 1) = (k³ + 2k) + 3k² + 3k + 3 = (k³ + 2k) + 3(k² + k + 1) ✓. {{neden:  ¦ Küpü açıp hipotez terimini ayırarak ortak paranteze al}}

## 5. Güçlü tümevarım

Tümevarım adımında yalnızca P(k) değil, **P(n₀), …, P(k)'nin hepsi** varsayılır.

**Teorem**: n ≥ 2 olan her tam sayı asalların çarpımıdır.
- Taban: 2 asaldır.
- Adım: 2, …, k için doğru olsun. k + 1 asalsa tamam. Değilse k + 1 = a · b, 2 ≤ a, b ≤ k; hipotezle a ve b asal çarpımıdır ⇒
  k + 1 de öyledir. ∎ (Burada P(k) yetmez; a ve b'nin herhangi bir küçük sayı olabilmesi gerekir.)

**Pul problemi**: n ≥ 12 her posta ücreti 4 ve 5 kuruşluk pullarla ödenebilir.
- Tabanlar: 12 = 4+4+4, 13 = 4+4+5, 14 = 4+5+5, 15 = 5+5+5.
- Adım (k ≥ 15): k + 1 = (k − 3) + 4; k − 3 ≥ 12 için hipotez geçerli ✓. (Ödenemeyenler: 1, 2, 3, 6, 7, 11.) {{neden: Hedef tutarı daha küçük bir tutar ile sabit eklemenin toplamı yap ¦ Güçlü tümevarım hipotezini bu küçük değere uygula}}

## 6. Özyinelemeli tanımlar

Bir nesneyi kendisinin daha küçük örnekleriyle tanımlamak:

- **Fonksiyon**: f(0) = 3, f(n + 1) = 2f(n) + 3 ⇒ f(1) = 9, f(2) = 21, f(3) = 45. {{neden:  ¦ Başlangıç değerinden itibaren yineleme kuralını sırayla uygula}}
- **Faktöriyel**: 0! = 1, (n + 1)! = (n + 1) · n!. {{neden: -}}
- **Fibonacci**: f₀ = 0, f₁ = 1, fₙ = fₙ₋₁ + fₙ₋₂ ⇒ 0, 1, 1, 2, 3, 5, 8, 13, … {{neden:  ¦ Her terimi önceki iki terimin toplamı olarak yaz}}
- **Küme**: 3 ∈ S; x, y ∈ S ⇒ x + y ∈ S. S = 3'ün pozitif katları. {{neden:  ¦ Kuralın tekrarlı uygulanmasıyla oluşan kümeyi belirle}}
- **Dizgi**: λ (boş dizgi) bir dizgidir; w dizgi ve a ∈ Σ ise wa dizgidir. Uzunluk: ℓ(λ) = 0, ℓ(wa) = ℓ(w) + 1.
- **Tam ikili ağaç**: tek düğüm bir ağaçtır; T₁, T₂ ağaçsa kök + (T₁, T₂) bir ağaçtır.

Özyinelemeli tanımlı yapılar üzerine **yapısal tümevarım** ile ispat yapılır: taban elemanlar için göster, kurallar özelliği koruyorsa
tüm elemanlar için doğrudur.

## 7. Program doğruluğu

```c
int toplam(int n) {          /* 1 + 2 + ... + n */
    if (n == 0) return 0;
    return n + toplam(n - 1);
}
```
Tümevarımla: toplam(0) = 0 ✓; toplam(k) = k(k + 1)/2 varsayılırsa toplam(k + 1) = (k + 1) + k(k + 1)/2 = (k + 1)(k + 2)/2 ✓.

## Sınavda nasıl çıkar?

- Toplam formülünü tümevarımla ispatlama (en sık).
- Bölünebilme ve eşitsizlik ispatları (taban değerine dikkat!).
- Güçlü tümevarım: asal çarpanlara ayırma, pul problemi.
- Özyinelemeli tanımdan terim hesaplama; hatalı tümevarım ispatını bulma.
