# Yüklem Mantığı ve Niceleyiciler

Önermeler mantığı "Ali öğrencidir" gibi tek tek cümleleri ifade eder, ama "**Her** öğrenci sınava girer" veya "**Bazı** sayılar asaldır"
gibi genel ifadeleri yazamaz. **Yüklem mantığı** değişken içeren ifadeleri ve **niceleyicileri** (∀ her, ∃ bazı/en az bir) kullanarak
matematiğin ve programlamanın dilini kurar. Bu hafta yüklemleri, niceleyicileri, niceleyicilerin değilini, iç içe niceleyicilerde sıranın
önemini ve Türkçe cümleleri mantık diline çevirmeyi öğreneceğiz.

## 1. Yüklem

**Yüklem** (P(x)), değişkene değer verildiğinde önermeye dönüşen ifadedir.

- P(x): "x > 3". P(5) doğru, P(2) yanlış; P(x) tek başına önerme değildir.
- Birden çok değişken: Q(x, y): "x + y = 0". Q(2, −2) doğru.
- **Tanım kümesi (evren, domain)**: x'in alabileceği değerler (tam sayılar, öğrenciler…). Bir ifadenin doğruluğu tanım kümesine bağlıdır.

## 2. Niceleyiciler

| Niceleyici | Gösterim | Anlamı | Doğru olması için | Yanlış olması için |
|---|---|---|---|---|
| **Evrensel** | ∀x P(x) | Her x için P(x) | Tüm x'ler için P doğru | **Bir karşı örnek** yeter |
| **Varlıksal** | ∃x P(x) | En az bir x için P(x) | **Bir örnek** yeter | Hiçbir x için doğru değil |

Sonlu tanım kümesinde (x₁, …, xₙ): ∀x P(x) ≡ P(x₁) ∧ … ∧ P(xₙ); ∃x P(x) ≡ P(x₁) ∨ … ∨ P(xₙ).

Örnekler (x tam sayı):

- ∀x (x² ≥ 0) — doğru.
- ∃x (x² = 2) — yanlış (tam sayılarda); gerçek sayılarda doğru (√2). **Tanım kümesi önemlidir.**
- Pozitif tam sayılarda ∀n (n² ≥ n) — doğru; ∃n (n² < n) — yanlış. {{neden: Her pozitif tam sayının karesi kendisinden küçük değildir ¦ Karesi kendisinden küçük pozitif tam sayı bulunmaz}}

### Kısıtlı niceleyiciler

- "Her pozitif x için x² > 0": **∀x (x > 0 → x² > 0)** — evrenselde **→** kullanılır.
- "Bazı pozitif x'ler için x² = 4": **∃x (x > 0 ∧ x² = 4)** — varlıksalda **∧** kullanılır.

> ⚠️ ∀x (x > 0 ∧ x² > 0) "her x pozitiftir ve…" demek olur (yanlış anlam). ∃x (x > 0 → x² = 4) ise negatif bir x ile kolayca doğru olur
> (yanlış anlam).

## 3. Niceleyicilerin değili (De Morgan)

| İfade | Değili |
|---|---|
| ∀x P(x) | **∃x ¬P(x)** |
| ∃x P(x) | **∀x ¬P(x)** |

- "Her öğrenci ödevi yaptı" değili: "**Ödevi yapmayan en az bir öğrenci var**" (≠ "hiçbir öğrenci yapmadı").
- ¬∀x (x > 0 → x² > 0) ≡ ∃x (x > 0 ∧ x² ≤ 0). {{neden: De Morgan ve koşullu önerme değili kurallarını uygula}}

## 4. İç içe niceleyiciler

**Sıra önemlidir** (farklı niceleyiciler yer değiştirince anlam değişir; aynı türler değişebilir).

Tanım kümesi tam sayılar, Q(x, y): x + y = 0:

| İfade | Anlamı | Doğruluk |
|---|---|---|
| ∀x ∃y (x + y = 0) | Her x'in bir toplamsal tersi var | **Doğru** (y = −x) |
| ∃y ∀x (x + y = 0) | Tüm x'lerle toplamı 0 olan tek bir y var | **Yanlış** |

- ∀x ∃y: y, x'e **bağlı** olarak seçilebilir.
- ∃y ∀x: **tek bir y** tüm x'ler için çalışmalı.

Doğal sayılarda (pozitif):

- ∀x ∃y (y > x) — doğru (en büyük sayı yok).
- ∃x ∀y (x ≤ y) — doğru (en küçük eleman 1).

İç içe niceleyicinin değili: ¬∀x ∃y P(x, y) ≡ ∃x ∀y ¬P(x, y) (her niceleyici çevrilir, yüklem olumsuzlanır).

## 5. Türkçeden mantık diline çeviri

Tanım kümesi: tüm insanlar; Ö(x): x öğrenci, S(x): x sınava girdi, A(x, y): x, y'yi tanıyor.

| Cümle | Mantık ifadesi |
|---|---|
| Her öğrenci sınava girdi. | ∀x (Ö(x) → S(x)) |
| Bazı öğrenciler sınava girdi. | ∃x (Ö(x) ∧ S(x)) |
| Hiçbir öğrenci sınava girmedi. | ∀x (Ö(x) → ¬S(x)) ≡ ¬∃x (Ö(x) ∧ S(x)) |
| Herkes birini tanır. | ∀x ∃y A(x, y) |
| Herkesin tanıdığı biri var. | ∃y ∀x A(x, y) |

## 6. Karşı örnek ve "örnek yeterli mi?"

- ∀ ifadesini **çürütmek** için tek karşı örnek yeter: "Her n için n² + n + 41 asaldır" iddiası n = 0…39 için doğru ama n = 40'ta
  1681 = 41² asal değil.
- ∃ ifadesini **kanıtlamak** için tek örnek yeter; ∀ ifadesini kanıtlamak için örnekler **yetmez** — genel ispat gerekir (gelecek hafta).

## 7. Programlamayla bağlantı

- ∀x ∈ L: P(x) → Python `all(P(x) for x in L)`; ∃ → `any(...)`.
- Boş tanım kümesinde ∀ **doğru**, ∃ **yanlış**tır (`all([])` True, `any([])` False).

## Sınavda nasıl çıkar?

- Yüklemli ifadenin verilen tanım kümesinde doğruluğu.
- ∀/∃'li ifadelerin değilini alma (olumsuzlamayı içeri itme).
- İç içe niceleyicilerde sıranın etkisi (∀x∃y vs ∃y∀x).
- Türkçe cümleleri sembollere ve tersine çevirme; ∀ ile →, ∃ ile ∧ kullanımı.
- Karşı örnek bulma.
