# Limit

Limit, kalkülüsün temel taşıdır: türev de integral de limit üzerine kuruludur. Bu hafta "bir fonksiyon bir noktaya
yaklaşırken neye yaklaşıyor?" sorusunu cevaplamayı, limit kurallarını ve en çok sorulan belirsizlik türlerini çözmeyi öğreneceğiz.

## 1. Limit kavramı

**lim (x → a) f(x) = L** ifadesi şunu söyler: x, a'ya yeterince yakın (ama a'dan farklı) alındığında f(x) değerleri L'ye istenildiği kadar yakın olur.

- Limit, fonksiyonun **a noktasındaki değeriyle ilgilenmez**; a'nın **etrafındaki** davranışla ilgilenir.
- f(a) tanımsız olsa bile limit var olabilir; f(a) tanımlı olsa bile limit ondan farklı olabilir.

### Örnek

f(x) = (x² − 1)/(x − 1) fonksiyonu x = 1'de tanımsızdır. Ama x ≠ 1 için f(x) = x + 1 olduğundan: {{neden: Payda sıfır olduğu için fonksiyon bu noktada tanımsızdır ¦ Payı iki kare farkıyla çarpanlara ayırıp paydadaki ortak çarpanı sadeleştir}}

lim (x → 1) f(x) = 1 + 1 = **2** {{neden: Sadeleşen ifadede x yerine yaklaşma değerini koy}}

| x | 0,9 | 0,99 | 0,999 | 1,001 | 1,01 |
|---|---|---|---|---|---|
| f(x) | 1,9 | 1,99 | 1,999 | 2,001 | 2,01 |

> 💡 Limitin var olması için **sağdan ve soldan** aynı değere yaklaşılmalıdır. Tek taraflı limitleri gelecek hafta ayrıntılı göreceğiz.

## 2. Limit kuralları

lim f(x) = L ve lim g(x) = M (x → a) ise:

| Kural | Sonuç |
|---|---|
| Toplam/fark | lim [f ± g] = L ± M |
| Sabitle çarpım | lim [c · f] = c · L |
| Çarpım | lim [f · g] = L · M |
| Bölüm | lim [f / g] = L / M (M ≠ 0 ise) |
| Kuvvet | lim [f(x)]ⁿ = Lⁿ |
| Kök | lim ⁿ√f(x) = ⁿ√L (çift n için L ≥ 0) |

**Doğrudan yerine koyma:** Polinomlar, rasyonel fonksiyonlar (payda sıfır değilse), kök, üstel, logaritma ve trigonometrik
fonksiyonlar tanım kümelerinin içinde **süreklidir**. Bu fonksiyonlarda limit, değeri yerine koyarak bulunur.

### Örnek

lim (x → 2) (3x² − x + 4) = 3·4 − 2 + 4 = **14** {{neden: Polinom fonksiyonlarda x yerine doğrudan yaklaşma değerini koy}}

## 3. Belirsizlikler ve sadeleştirme

Yerine koyunca **0/0** çıkıyorsa limit bitmedi demektir; ifade sadeleştirilmelidir. Başlıca yöntemler:

### a) Çarpanlara ayırma

lim (x → 3) (x² − 9)/(x − 3) = lim (x → 3) (x − 3)(x + 3)/(x − 3) = lim (x → 3) (x + 3) = **6** {{neden: Payı iki kare farkıyla ayır, ortak çarpanı sadeleştir ve sınır değerini koy}}

### b) Eşlenikle çarpma (köklü ifadeler)

lim (x → 0) (√(x + 4) − 2)/x

Pay ve paydayı eşlenik (√(x + 4) + 2) ile çarp:

= lim (x → 0) [(x + 4) − 4] / [x(√(x + 4) + 2)] = lim (x → 0) 1/(√(x + 4) + 2) = **1/4** {{neden: Paydaki eşlenik çarpımıyla kökü kaldır, x çarpanını sadeleştirip sınır değerini koy}}

### c) Payda eşitleme

lim (x → 0) [1/(x + 2) − 1/2] / x = lim (x → 0) [(2 − x − 2) / (2(x + 2))] / x = lim (x → 0) −1/(2(x + 2)) = **−1/4** {{neden: Paydaki kesirlerin paydasını eşitle, x çarpanını sadeleştirip sınır değerini koy}}

> ⚠️ **0/0 bir sonuç değildir**, "daha çalışmam gerekiyor" demektir. Buna karşılık **5/0** gibi sıfır olmayan bir sayının sıfıra bölümü
> limitin sonsuz olduğunu ya da var olmadığını gösterir (tek taraflı limitlere bakılır).

## 4. Sıkıştırma (sandviç) teoremi

a'nın çevresinde **g(x) ≤ f(x) ≤ h(x)** ve **lim g(x) = lim h(x) = L** ise **lim f(x) = L** olur.

### Örnek

lim (x → 0) x² sin(1/x)

sin(1/x) −1 ile 1 arasında salınır: −1 ≤ sin(1/x) ≤ 1 ⇒ −x² ≤ x² sin(1/x) ≤ x² {{neden:  ¦ Eşitsizliğin her yanını negatif olmayan x² ile yön değiştirmeden çarp}}

x → 0 iken −x² → 0 ve x² → 0 olduğundan limit **0**'dır.

> 💡 "Sınırlı bir ifade × sıfıra giden bir ifade" görünce sandviç teoremini düşün: sonuç 0'dır.

## 5. Özel trigonometrik limitler

Kalkülüste en çok kullanılan iki limit (x radyan):

- **lim (x → 0) sin x / x = 1** {{neden: -}}
- **lim (x → 0) (1 − cos x) / x = 0** {{neden: -}}

Bunlardan türeyen kullanışlı sonuçlar:

| Limit (x → 0) | Sonuç |
|---|---|
| sin(ax) / x | a |
| sin(ax) / sin(bx) | a / b |
| tan x / x | 1 |
| (1 − cos x) / x² | 1/2 |

### Örnek

lim (x → 0) sin(5x) / (3x) = (5/3) · lim sin(5x)/(5x) = **5/3** {{neden: Paydayı sinüsün içindeki ifadeye benzetip özel trigonometrik limit kuralını uygula}}

### Örnek

lim (x → 0) (1 − cos x)/x²: pay ve paydayı (1 + cos x) ile çarp:

= lim (x → 0) sin²x / [x²(1 + cos x)] = (sin x / x)² · 1/(1 + cos x) → 1 · 1/2 = **1/2** {{neden: Pisagor özdeşliğiyle payı sinüse çevir, çarpım olarak ayırıp özel trigonometrik limiti uygula}}

> ⚠️ sin x / x → 1 sonucu yalnızca **x → 0** iken ve açı **radyan** iken geçerlidir. lim (x → ∞) sin x / x = 0'dır (sandviç).

## Sınavda nasıl çıkar?

1. Önce **yerine koy**. Sayı çıkıyorsa cevap odur.
2. **0/0** çıkıyorsa: çarpanlara ayır, eşlenikle çarp ya da payda eşitle.
3. Trigonometrik ifade varsa sin x / x → 1 kalıbına benzet.
4. Salınan (sin, cos) ve sıfıra giden ifadelerin çarpımında sandviç teoremini kullan.
5. Cevabı kontrol et: x'i limite çok yakın bir sayı alıp hesap makinesiyle dene.
