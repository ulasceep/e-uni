# Önermeler Mantığı

Bilgisayarlar mantıkla çalışır: her `if` koşulu, her devre kapısı, her veritabanı sorgusu bir mantık ifadesidir. Ayrık Matematik bu
mantığın kurallarını öğreterek başlar. Bu hafta **önerme** kavramını, mantıksal bağlaçları, **doğruluk tablolarını**, totoloji ve
çelişkiyi, **mantıksal denklikleri** (özellikle De Morgan kurallarını ve "ise"nin dönüşümlerini) öğreneceğiz.

## 1. Önerme

**Önerme**, doğru (D) ya da yanlış (Y) olan, ama ikisi birden olmayan **bildirim cümlesidir**.

| Cümle | Önerme mi? |
|---|---|
| "Ankara Türkiye'nin başkentidir." | Evet (D) |
| "2 + 3 = 7" | Evet (Y) |
| "Saat kaç?" | Hayır (soru) |
| "Kapıyı kapat." | Hayır (emir) |
| "x + 1 = 5" | Hayır (x bilinmeden doğruluğu belirsiz; yüklem — gelecek hafta) |

Önermeler p, q, r gibi harflerle gösterilir.

## 2. Mantıksal bağlaçlar

| Bağlaç | Gösterim | Okunuşu | Doğru olduğu durum |
|---|---|---|---|
| Değil (olumsuzlama) | ¬p | p değil | p yanlışsa |
| Ve (kesişim) | p ∧ q | p ve q | İkisi de doğruysa |
| Veya (birleşim) | p ∨ q | p veya q | En az biri doğruysa |
| Özel veya (XOR) | p ⊕ q | ya p ya q | Tam olarak biri doğruysa |
| İse (koşullu) | p → q | p ise q | **p doğru, q yanlış olmadıkça** her zaman doğru |
| Ancak ve ancak | p ↔ q | p ancak ve ancak q | İkisi aynı değerdeyse |

### Doğruluk tablosu

| p | q | ¬p | p ∧ q | p ∨ q | p ⊕ q | p → q | p ↔ q |
|---|---|---|---|---|---|---|---|
| D | D | Y | D | D | Y | **D** | D |
| D | Y | Y | Y | D | D | **Y** | Y |
| Y | D | D | Y | D | D | **D** | Y |
| Y | Y | D | Y | Y | Y | **D** | D |

> ⚠️ p → q, **p yanlışken her zaman doğrudur** ("boş yere doğru"). "Yağmur yağarsa şemsiye alırım" sözü, yağmur yağmadığı günlerde
> bozulmuş sayılmaz.

n önermeli bir ifadenin doğruluk tablosunda **2ⁿ satır** vardır.

### Koşullu önermenin türevleri

p → q için:

| Ad | Biçim | p → q'ya denk mi? |
|---|---|---|
| Karşıt (converse) | q → p | Hayır |
| Ters (inverse) | ¬p → ¬q | Hayır |
| **Karşıt ters (contrapositive)** | ¬q → ¬p | **Evet** |

"Bir sayı 4'e bölünürse çifttir" (D) → karşıtı "çiftse 4'e bölünür" (Y; 6), karşıt tersi "çift değilse 4'e bölünmez" (D).

## 3. İşlem önceliği

¬ > ∧ > ∨ > → > ↔. Örneğin p ∨ q ∧ r = p ∨ (q ∧ r); belirsizlikte parantez kullanın.

## 4. Totoloji, çelişki, olumsallık

- **Totoloji**: her durumda doğru. Örnek: p ∨ ¬p, (p ∧ q) → p, [p ∧ (p → q)] → q (modus ponens).
- **Çelişki**: her durumda yanlış. Örnek: p ∧ ¬p.
- **Olumsallık**: bazı durumlarda doğru, bazılarında yanlış. Örnek: p → q.

## 5. Mantıksal denklik

P ≡ Q: P ↔ Q bir totolojidir (doğruluk tablolarındaki son sütunlar aynıdır).

### Temel denklikler

| Ad | Denklik |
|---|---|
| Değişme | p ∧ q ≡ q ∧ p, p ∨ q ≡ q ∨ p |
| Birleşme | (p ∧ q) ∧ r ≡ p ∧ (q ∧ r) |
| Dağılma | p ∧ (q ∨ r) ≡ (p ∧ q) ∨ (p ∧ r); p ∨ (q ∧ r) ≡ (p ∨ q) ∧ (p ∨ r) |
| **De Morgan** | **¬(p ∧ q) ≡ ¬p ∨ ¬q**; **¬(p ∨ q) ≡ ¬p ∧ ¬q** |
| Çift değil | ¬(¬p) ≡ p |
| Yutma | p ∨ (p ∧ q) ≡ p; p ∧ (p ∨ q) ≡ p |
| Etkisizlik | p ∧ D ≡ p; p ∨ Y ≡ p |
| Yutan eleman | p ∨ D ≡ D; p ∧ Y ≡ Y |
| **Koşullu** | **p → q ≡ ¬p ∨ q** |
| Koşullunun değili | ¬(p → q) ≡ p ∧ ¬q |
| Karşıt ters | p → q ≡ ¬q → ¬p |
| İhraç | p → (q → r) ≡ (p ∧ q) → r |
| Çift koşullu | p ↔ q ≡ (p → q) ∧ (q → p) |

> ⚠️ "→" birleşme özelliğine sahip değildir: (p → q) → r ≢ p → (q → r).

### Denklik ile sadeleştirme örneği

¬(p ∨ (¬p ∧ q))
≡ ¬p ∧ ¬(¬p ∧ q) (De Morgan)
≡ ¬p ∧ (p ∨ ¬q) (De Morgan, çift değil)
≡ (¬p ∧ p) ∨ (¬p ∧ ¬q) (dağılma)
≡ Y ∨ (¬p ∧ ¬q)
≡ **¬p ∧ ¬q**

## 6. Programlamayla bağlantı

- C'de `!`, `&&`, `||`; Python'da `not`, `and`, `or`.
- De Morgan: `!(a > 0 && b > 0)` ≡ `a <= 0 || b <= 0`.
- Mantık devreleri (Sayısal Tasarım dersi) bu bağlaçların donanım karşılığıdır.

## Sınavda nasıl çıkar?

- Cümlenin önerme olup olmadığı; Türkçe cümleyi sembollere çevirme.
- Doğruluk tablosu kurma; totoloji/çelişki/olumsallık belirleme.
- p → q'nun karşıtı, tersi, karşıt tersi.
- Denklik kurallarıyla sadeleştirme ve denklik kanıtlama (tablo veya kurallarla).
