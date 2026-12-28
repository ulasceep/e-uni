# Alterne Seriler ve Mutlak Yakınsaklık

Geçen hafta pozitif terimli serileri inceledik. Terimlerin işareti değişince durum değişir: harmonik seri 1 + 1/2 + 1/3 + … ıraksarken
**alterne harmonik seri** 1 − 1/2 + 1/3 − … yakınsar (toplamı ln 2). Bu hafta **alterne seri testini**, alterne serilerde **hata
tahminini**, **mutlak** ve **koşullu** yakınsaklığı ve bir seri için **test seçme stratejisini** öğreniyoruz.

## 1. Alterne seri testi (Leibniz)

Σ (−1)ⁿ⁺¹ bₙ, bₙ > 0. Eğer
1. bₙ₊₁ ≤ bₙ (bir noktadan sonra **azalan**) ve
2. lim bₙ = 0 {{neden: -}}

ise seri **yakınsaktır**.

- Σ (−1)ⁿ⁺¹/n: 1/n azalan, → 0 ⇒ yakınsak (toplam ln 2).
- Σ (−1)ⁿ ln n/n: f(x) = ln x/x, f'(x) = (1 − ln x)/x² < 0 (x > e) ⇒ n ≥ 3'ten itibaren azalan; → 0 ⇒ yakınsak. {{neden: Pozitif kısmı sürekli fonksiyona genişletip bölüm kuralıyla türev al ¦ Türev işaretiyle azalanlığı ve L'Hôpital ile sıfır limitini gör ¦ Leibniz alterne seri testinin koşulları sağlandığından seri yakınsaktır}}
- Σ (−1)ⁿ n/(n + 1): bₙ → 1 ≠ 0 ⇒ n. terim testinden **ıraksak** (alterne test uygulanamaz).

> ⚠️ İki koşuldan biri sağlanmazsa test "ıraksak" demez; yalnızca n. terim testi ıraksaklık gösterir.

## 2. Hata tahmini

Alterne seri testinin koşulları sağlanıyorsa, S toplamı ile Sₙ kısmi toplamı arasında

**|S − Sₙ| ≤ bₙ₊₁** (ilk atılan terimin mutlak değeri)

ve hata, ilk atılan terimle **aynı işaretlidir**.

**Örnek**: Σ (−1)ⁿ⁺¹/n! = 1 − 1/e ≈ 0,63212. Hatanın 0,001'den küçük olması için bₙ₊₁ = 1/(n + 1)! < 0,001:
1/6! ≈ 0,00139 (yetmez), 1/7! ≈ 0,000198 ✓ ⇒ **6 terim** yeterli: S₆ ≈ 0,63194 (gerçek hata 0,00018). {{neden:  ¦ Alterne seri hata sınırını kullanarak ilk uygun n değerini dene ¦ İlk altı terimin kısmi toplamıyla yaklaşık değeri bul}}

**Örnek**: Σ (−1)ⁿ⁺¹/n³ için 1/(n + 1)³ < 0,001 ⇒ n + 1 ≥ 11 ⇒ **10 terim**. {{neden: Alterne seri hata sınırını ilk ihmal edilen terimle kur ¦ İki tarafın küpkökünü alıp en küçük tam sayıyı seç ¦ Eşitsizlikten n değerini çekerek gereken terim sayısını belirle}}

## 3. Mutlak ve koşullu yakınsaklık

- Σ |aₙ| yakınsaksa Σ aₙ **mutlak yakınsak**tır. **Mutlak yakınsak ⇒ yakınsak.**
- Σ aₙ yakınsak ama Σ |aₙ| ıraksaksa **koşullu yakınsak**.

| Seri | Σ \|aₙ\| | Sonuç |
|---|---|---|
| Σ (−1)ⁿ/n² | Σ 1/n² yakınsak | Mutlak yakınsak |
| Σ (−1)ⁿ⁺¹/n | Harmonik ıraksak | Koşullu yakınsak |
| Σ (−1)ⁿ/√n | p = 1/2 ıraksak | Koşullu yakınsak |
| Σ sin n/n² | ≤ 1/n² yakınsak | Mutlak yakınsak (alterne değil!) |
| Σ (−1)ⁿ n/(n + 1) | — | Iraksak |

**Genel p-sonucu**: Σ (−1)ⁿ/nᵖ: p > 1 mutlak, 0 < p ≤ 1 koşullu, p ≤ 0 ıraksak.

**Neden önemli?** Mutlak yakınsak serilerin terimleri **istenildiği gibi yeniden sıralanabilir**, toplam değişmez.
Koşullu yakınsak serilerde ise **Riemann teoremi**: terimler yeniden sıralanarak seri her istenen sayıya veya ±∞'a götürülebilir.

## 4. Oran ve kök testi (genel seriler)

Oran/kök testi |aₙ| ile uygulanır: ρ < 1 ⇒ **mutlak yakınsak**; ρ > 1 ⇒ **ıraksak** (terimler 0'a gitmez); ρ = 1 sonuç yok.
Σ (−1)ⁿ n²/2ⁿ: ρ = 1/2 ⇒ mutlak yakınsak. Σ (−3)ⁿ/n!: ρ = 0 ⇒ mutlak yakınsak. {{neden:  ¦  ¦  ¦ Genel terime oran veya kök testini uygula ¦ Limit birden küçük çıktığı için mutlak yakınsaklığa karar ver ¦ Faktöriyelli genel terime oran testini uygula ¦ Limit birden küçük çıktığı için mutlak yakınsaklığa karar ver}}

## 5. Test seçme stratejisi

1. **aₙ → 0 mı?** Değilse ıraksak.
2. Geometrik veya p-serisi mi? Doğrudan karar.
3. **Mutlak değerle** dene: Σ |aₙ| için karşılaştırma, limit karşılaştırma, oran, kök, integral. Yakınsaksa → **mutlak yakınsak**.
4. Σ |aₙ| ıraksak ve seri alterne ise **Leibniz testi** → yakınsaksa **koşullu yakınsak**.
5. Faktöriyel/üstel ⇒ oran; (…)ⁿ ⇒ kök; ln içeren ⇒ integral veya karşılaştırma.

## Sınavda nasıl çıkar?

- Alterne seri testinin koşullarını göstererek yakınsaklık (azalanlığı türevle kanıtlama).
- Belirli doğrulukta toplam için gereken terim sayısı; kısmi toplam ve hata sınırı.
- Serileri mutlak yakınsak / koşullu yakınsak / ıraksak olarak sınıflandırma.
- "Mutlak yakınsak ⇒ yakınsak", Riemann yeniden düzenleme teoremi gibi kavram soruları.
