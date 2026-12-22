# Ters Matris ve Elementer Matrisler

Sayılarda ax = b denklemini a ≠ 0 iken x = a⁻¹b diye çözeriz. Matrislerde bunun karşılığı **ters matristir**: A tersinirse
Ax = b'nin tek çözümü **x = A⁻¹b**'dir. Bu hafta ters matrisin tanımını, 2 × 2 formülünü, **elementer matrisleri**,
**Gauss–Jordan ile ters bulmayı** ve tersinirliğin birbirine denk koşullarını (**tersinir matris teoremi**) öğreniyoruz.

## 1. Tanım ve temel özellikler

n × n A matrisi için **AB = BA = I** sağlayan B varsa A **tersinirdir** (düzgün, singüler olmayan), B = A⁻¹ yazılır.
Tersi olmayan matrise **singüler (tekil)** denir.

- Ters varsa **tektir**: B ve C ikisi de ters ise B = BI = B(AC) = (BA)C = C.
- Kare matrislerde AB = I ise BA = I de sağlanır (birini kontrol etmek yeter).
- **(A⁻¹)⁻¹ = A**, **(AB)⁻¹ = B⁻¹A⁻¹** (sıra ters döner!), **(Aᵀ)⁻¹ = (A⁻¹)ᵀ**, (cA)⁻¹ = A⁻¹/c, (Aᵏ)⁻¹ = (A⁻¹)ᵏ.
- Köşegen matrisin tersi: diag(2, −1, 4)⁻¹ = diag(1/2, −1, 1/4) (hiçbir köşegen eleman 0 değilse).

## 2. 2 × 2 ters formülü

A = [a b; c d], **ad − bc ≠ 0** ise **A⁻¹ = (1/(ad − bc)) [d −b; −c a]**.
("Köşegeni yer değiştir, diğerlerinin işaretini değiştir, determinanta böl.")

**Örnek**: A = [2 1; 5 3] ⇒ ad − bc = 1 ⇒ A⁻¹ = [3 −1; −5 2].
2x + y = 4, 5x + 3y = 11 ⇒ x = A⁻¹b = [3 −1; −5 2](4, 11) = **(1, 2)**. {{neden:  ¦ Kare matrisin tersinirliğini kontrol etmek için determinantı belirle ¦ Köşegeni yer değiştirip diğerlerinin işaretini çevirerek tersi yaz ¦  ¦ Sistemi matris biçimine alıp ters matrisle soldan çarp}}

## 3. Elementer matrisler

Birim matrise **tek bir elementer satır işlemi** uygulanarak elde edilen matris **elementer matristir** (E).
**EA**, A'ya aynı satır işlemini uygulamakla aynıdır.

| İşlem | E (3 × 3 örnek) | E⁻¹ |
|---|---|---|
| R₁ ↔ R₂ | [0 1 0; 1 0 0; 0 0 1] | Kendisi |
| R₂ → 5R₂ | diag(1, 5, 1) | diag(1, 1/5, 1) |
| R₂ → R₂ − 2R₁ | [1 0 0; −2 1 0; 0 0 1] | [1 0 0; 2 1 0; 0 0 1] |

Her elementer matris tersinirdir ve tersi de elementer matristir (işlemi geri alan işlem).

**A tersinir ⇔ A elementer matrislerin çarpımıdır.**
**Örnek**: A = [1 2; 3 7]: R₂ − 3R₁ (E₁ = [1 0; −3 1]), R₁ − 2R₂ (E₂ = [1 −2; 0 1]) ⇒ E₂E₁A = I ⇒
A⁻¹ = E₂E₁ = [7 −2; −3 1] ve A = E₁⁻¹E₂⁻¹ = [1 0; 3 1][1 2; 0 1]. {{neden: A matrisini birim matrise indirgeyen satır işlemlerinin elementer matrislerini yaz ¦ Satır işlemlerini soldan elementer matris çarpımı olarak ifade et ¦ Tersinirlikten A tersini ve A matrisinin elementer çarpanlarını çıkar}}

## 4. Gauss–Jordan ile ters bulma

**[A | I]** matrisini satır işlemleriyle **[I | A⁻¹]** biçimine getir. Sol tarafta sıfır satırı çıkarsa A **tersinir değildir**.

**Örnek**: A = [1 2 3; 2 5 3; 1 0 8]:
[A | I] → … → [I | A⁻¹], **A⁻¹ = [−40 16 9; 13 −5 −3; 5 −2 −1]**. Kontrol: ilk satır × ilk sütun: −40 + 32 + 9 = 1 ✓. {{neden:  ¦ Genişletilmiş matrisi satır işlemleriyle indirgeyerek sağ bloktan tersi oku ¦ Matris ile tersinin çarpımının birim matris verdiğini denetle}}

**Tekil örnek**: [1 2 1; 2 4 3; 3 6 4] ⇒ İSBB [1 2 0; 0 0 1; 0 0 0], sıfır satırı ⇒ ters yok.

## 5. Tersinir matris teoremi

n × n A için aşağıdakiler **denktir** (biri doğruysa hepsi doğru):
1. A tersinirdir.
2. Ax = b her b için **tek** çözümlüdür.
3. Ax = 0'ın yalnızca **aşikâr** çözümü vardır.
4. A'nın İSBB'si **Iₙ**'dir (n öncü).
5. A elementer matrislerin çarpımıdır.
6. **det A ≠ 0** (4. hafta).
7. A'nın sütunları (satırları) lineer bağımsızdır (7. hafta); rank A = n (9. hafta).

## 6. Matris denklemleri

- AX = B ⇒ **X = A⁻¹B** (soldan çarp); XA = B ⇒ **X = BA⁻¹** (sağdan çarp). İkisi genelde farklıdır! {{neden:  ¦ X matrisini yalnız bırakmak için denklemi soldan A tersiyle çarp ¦  ¦ X matrisini yalnız bırakmak için denklemi sağdan A tersiyle çarp}}
  A = [1 2; 3 4], B = [5 6; 7 8]: A⁻¹B = [−3 −4; 4 5], BA⁻¹ = [−1 2; −2 3]. {{neden: A tersini bulup B ile soldan ve sağdan ayrı ayrı çarp}}
- Aynı A ile birçok b için Ax = b çözülecekse A⁻¹'i bir kez hesaplamak işe yarar; tek sistem için eliminasyon daha ucuzdur.

## Sınavda nasıl çıkar?

- 2 × 2 formülle, 3 × 3 Gauss–Jordan ile ters bulma ve kontrol.
- Parametreye göre tersinirlik (determinant sıfır yapan değerler).
- Elementer matris yazma, A'yı elementer matrislerin çarpımı olarak ifade etme.
- (AB)⁻¹, (Aᵀ)⁻¹ özellikleri; AX = B, XA = B denklemleri; tersinir matris teoremi soruları.
