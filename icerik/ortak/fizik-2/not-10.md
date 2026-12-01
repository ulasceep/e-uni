# Akımın Oluşturduğu Manyetik Alan: Biot–Savart ve Ampère Yasaları

1820'de Ørsted, akım taşıyan bir telin pusula iğnesini saptırdığını gördü: **akım manyetik alan üretir**. Bu hafta akımın oluşturduğu
alanı hesaplamak için **Biot–Savart yasasını**, düz tel, çember halka ve yay için sonuçları, **paralel teller arasındaki kuvveti**,
simetrik durumlarda kolaylık sağlayan **Ampère yasasını** ve **selenoid ile toroidi** öğreniyoruz.

## 1. Biot–Savart yasası

I akımı taşıyan dl elemanının r uzaklıktaki alanı:

**dB = (µ₀/4π) I dl × r̂ / r²**, µ₀ = 4π × 10⁻⁷ T·m/A.

Alan hem dl'ye hem r̂'ye diktir; yönü **sağ el kuralıyla** bulunur (başparmak akım yönünde, parmaklar alan çizgilerinin dönüş yönünde).

## 2. Önemli sonuçlar

| Kaynak | Alan |
|---|---|
| Sonsuz uzun düz tel, d uzaklıkta | B = µ₀I/(2πd) |
| Sonlu düz tel parçası | B = (µ₀I/4πd)(sin θ₂ − sin θ₁) |
| R yarıçaplı halkanın merkezi | B = µ₀I/(2R) (N sarımda N katı) |
| Halkanın ekseninde z uzaklıkta | B = µ₀IR²/(2(z² + R²)^(3/2)) |
| θ açılı çember yayının merkezi | B = µ₀Iθ/(4πR) |

- Düz tel, 10 A, 5 cm ⇒ **40 µT** (Dünya'nın alanıyla aynı mertebe). Telin çevresinde alan çizgileri eş merkezli çemberlerdir.
- Halka R = 10 cm, I = 5 A: merkezde 31,4 µT; 50 sarımla 1,57 mT; eksende z = 10 cm'de 11,1 µT.
- Yarım çember (θ = π), R = 5 cm, I = 4 A ⇒ B = µ₀I/(4R) ≈ 25,1 µT.
- Kare halka (kenar a): merkezde B = 2√2 µ₀I/(πa); a = 20 cm, I = 5 A ⇒ 28,3 µT.
- Uzakta halka bir **manyetik dipol** gibi davranır: eksende B ≈ µ₀µ/(2πz³).

## 3. Paralel teller arasındaki kuvvet

Birim uzunluk başına: **F/L = µ₀I₁I₂/(2πd)**. **Aynı yönlü** akımlar **çeker**, zıt yönlüler **iter**.
- 10 A ve 20 A, 5 cm ⇒ 8 × 10⁻⁴ N/m.
- 1 m arayla, 1'er amperlik iki telde 2 × 10⁻⁷ N/m (amperin tarihsel tanımı).
- Zıt yönlü 10'ar A, 10 cm arayla: ortada alanlar toplanır ⇒ 80 µT; aynı yönlüde ortada alan sıfırdır.

## 4. Ampère yasası

**∮ B · dl = µ₀ I_iç** (kapalı yol boyunca; içinden geçen net akım).

Gauss yasasının manyetik karşılığıdır; **simetrik** akım dağılımlarında kullanışlıdır.
- Düz tel: çember yol ⇒ B · 2πr = µ₀I ✓.
- **Kalın tel** (yarıçap a, düzgün akım): içeride B = µ₀Ir/(2πa²) (r ile doğrusal), dışarıda µ₀I/(2πr). a = 2 mm, I = 10 A, r = 1 mm ⇒ 0,5 mT.
- **Eş eksenli kablo**: iç ve dış iletkenlerde zıt akımlar ⇒ dışarıda B = 0 (ekranlama).

## 5. Selenoid ve toroid

- **İdeal selenoid** (birim uzunlukta n sarım): içeride **B = µ₀nI** (düzgün), dışarıda ≈ 0. n = 1000 /m, I = 2 A ⇒ **2,51 mT**.
- **Toroid** (N sarım, ortalama yarıçap r): içeride B = µ₀NI/(2πr), dışarıda 0. N = 500, I = 3 A, r = 10 cm ⇒ 3 mT.
- **Helmholtz bobinleri** (aralık = yarıçap): merkezde düzgün alan B = (4/5)^(3/2) µ₀NI/R. N = 100, I = 1 A, R = 15 cm ⇒ 0,60 mT.

**Uygulamalar**: elektromıknatıslar, MR cihazının süperiletken selenoidi (~1,5–3 T), röleler, hoparlörler, manyetik kilitler.

## Sınavda nasıl çıkar?

- Biot–Savart ile halka, yay, sonlu tel, kare halka merkezindeki alan.
- Birden çok telin alanlarının vektörel toplamı; alanın sıfır olduğu nokta.
- Paralel teller arasındaki kuvvet (yön!).
- Ampère yasasıyla kalın tel, eş eksenli kablo, selenoid ve toroid; B(r) grafiği.
