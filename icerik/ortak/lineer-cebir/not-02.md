# Matrisler ve Matris İşlemleri

Geçen hafta matrisleri yalnızca bir sistemi kısa yazmak için kullandık. Bu hafta matrisleri **kendi başına cebirsel nesneler** olarak
ele alıyoruz: toplanır, sayıyla çarpılır, birbiriyle çarpılır, devrikleri alınır. Matris çarpımı sıradan çarpmaya benzemez —
**değişmeli değildir**, sıfır bölen içerir — ve bu farklar sınavların en sevilen tuzaklarıdır.

## 1. Temel kavramlar ve matris türleri

m satır, n sütunlu matris **m × n** boyutludur; A = [aᵢⱼ], aᵢⱼ i. satır j. sütundaki elemandır.

| Tür | Tanım |
|---|---|
| Kare matris | m = n |
| Köşegen matris | Köşegen dışı tüm elemanlar 0 |
| Birim matris Iₙ | Köşegeni 1, diğerleri 0 |
| Üst/alt üçgen | Köşegenin altı/üstü 0 |
| Sıfır matris | Tüm elemanlar 0 |
| Simetrik | Aᵀ = A (aᵢⱼ = aⱼᵢ) |
| Ters simetrik | Aᵀ = −A (köşegen 0 olmak zorunda) |

İki matris **eşittir** ⇔ aynı boyutta ve karşılıklı elemanları eşit.

## 2. Toplama ve skalerle çarpma

Yalnızca **aynı boyutlu** matrisler toplanır: (A + B)ᵢⱼ = aᵢⱼ + bᵢⱼ. Skalerle çarpma: (cA)ᵢⱼ = c·aᵢⱼ.
Özellikler: A + B = B + A, (A + B) + C = A + (B + C), c(A + B) = cA + cB. {{neden: -}}

**Örnek**: 2X + A = 3B, A = [1 2; 3 4], B = [2 0; 1 −1] ⇒ X = (3B − A)/2 = [2,5 −1; 0 −3,5]. {{neden:  ¦ Denklemden X matrisini yalnız bırakıp verilen matrisleri yerine koy}}

## 3. Matris çarpımı

A m × **n**, B **n** × p ise AB tanımlıdır ve **m × p** boyutludur:

**(AB)ᵢⱼ = aᵢ₁b₁ⱼ + aᵢ₂b₂ⱼ + … + aᵢₙbₙⱼ** = (A'nın i. satırı) · (B'nin j. sütunu).

**Örnek**: A = [1 2; 3 4], B = [2 0; 1 −1]:
AB = [1·2 + 2·1   1·0 + 2·(−1); 3·2 + 4·1   3·0 + 4·(−1)] = **[4 −2; 10 −4]**, oysa BA = **[2 4; −2 −2]**. {{neden:  ¦ Satır-sütun iç çarpımıyla iki çarpımı ayrı ayrı oluştur}}

**Sıradan çarpmadan farklar (yaygın hatalar)**:
- **AB ≠ BA** (genel olarak). Bu nedenle (A + B)² = A² + AB + BA + B² ≠ A² + 2AB + B². {{neden:  ¦ Çarpma değişmeli olmadığından AB ve BA terimlerini birleştiremezsin}}
- **AB = 0 iken A ≠ 0, B ≠ 0** olabilir: [1 2; 2 4][2 −4; −1 2] = 0.
- **AB = AC ⇒ B = C** çıkmaz (sadeleştirme yok), A tersinir değilse. {{neden:  ¦ Sol çarpımda sadeleştirme ancak A matrisinin tersi varsa yapılabilir}}
- AB tanımlı olsa bile BA tanımlı olmayabilir (2 × 3 ile 3 × 4).

**Geçerli özellikler**: A(BC) = (AB)C, A(B + C) = AB + AC, AI = IA = A. {{neden: -}}

**Matris kuvvetleri**: A² = AA (yalnız kare matris). Köşegen matrisin kuvveti elemanların kuvvetidir: diag(2, −1)¹⁰ = diag(1024, 1).
[1 1; 0 1]ⁿ = [1 n; 0 1]. Bazı matrisler **nilpotenttir**: Nᵏ = 0 (ör. kesin üst üçgen matrisler).

**Matris polinomu**: p(x) = x² − 5x + 6 ise p(A) = A² − 5A + 6I. M = [2 1; 0 3] için p(M) = 0. {{neden: Sabit terimi birim matrisle çarparak polinomu matrise uygula ¦ M matrisini polinomda yerine koyduğunda sıfır matrisi elde edilir}}

## 4. Devrik (transpoze) ve iz

**Aᵀ**: satırlar sütun olur, (Aᵀ)ᵢⱼ = aⱼᵢ. Özellikler: (Aᵀ)ᵀ = A, (A + B)ᵀ = Aᵀ + Bᵀ, (cA)ᵀ = cAᵀ,
**(AB)ᵀ = BᵀAᵀ** (sıra ters döner!). {{neden: -}}

- AᵀA ve AAᵀ her zaman **simetriktir**: (AᵀA)ᵀ = AᵀA.
- Her kare matris = simetrik + ters simetrik: A = (A + Aᵀ)/2 + (A − Aᵀ)/2.

**İz**: tr(A) = köşegen elemanların toplamı. tr(A + B) = tr A + tr B, **tr(AB) = tr(BA)** (boyutlar farklı olsa bile).

## 5. Ax = b ve çarpımın yorumları

- **Sütun yorumu**: Ax, A'nın sütunlarının x'in elemanlarıyla **lineer birleşimidir**:
  [1 2; 3 4](1, 1) = 1·(1, 3) + 1·(2, 4) = (3, 7). {{neden: Matris-vektör çarpımını sütunların lineer birleşimi olarak yaz}}
- Lineer sistem tek denklemle yazılır: **Ax = b**.
- **İç çarpım** uᵀv bir sayıdır (1 × 1); **dış çarpım** uvᵀ bir matristir (n × n).

## 6. Uygulamalar

- **Maliyet hesabı**: ürün × malzeme miktar matrisi ile malzeme fiyat vektörünün çarpımı ürün maliyetlerini verir.
- **Geçiş (Markov) matrisi**: iki şehir arasında yıllık göç oranları T = [0,9 0,2; 0,1 0,8], başlangıç nüfusu x₀ ⇒ x₁ = Tx₀, x₂ = T²x₀. {{neden:  ¦ Her yılın nüfusunu geçiş matrisiyle ardışık çarparak bul}}
- **Graflar**: komşuluk matrisi A ise (Aᵏ)ᵢⱼ, i'den j'ye k adımlı yol sayısıdır.
- **Döndürme**: R(θ) = [cos θ −sin θ; sin θ cos θ]; (2, 0) vektörü 30° döndürülünce (√3, 1).

## Sınavda nasıl çıkar?

- Boyut kontrolü ve çarpım hesabı; AB ile BA'yı karşılaştırma.
- (AB)ᵀ = BᵀAᵀ, tr(AB) = tr(BA), AᵀA'nın simetrikliği gibi ispatlar.
- "AB = 0 ise A = 0 veya B = 0 mı?" türü doğru/yanlış soruları.
- Matris polinomu, kuvvet (örüntü bulma), Markov ve maliyet uygulamaları.
