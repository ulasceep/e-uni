# Gauss Yasası

Geçen hafta sürekli yük dağılımlarının alanını integrallerle hesapladık. Dağılım **simetrik** ise (küre, silindir, düzlem) çok daha kısa
bir yol vardır: **Gauss yasası**. Bu hafta **elektrik akısını**, Gauss yasasını, küresel, silindirik ve düzlemsel simetride uygulamasını
ve **iletkenlerin** elektrostatik özelliklerini öğreniyoruz.

## 1. Elektrik akısı

Bir yüzeyden geçen alan çizgilerinin "miktarı":

- Düzgün alan, düz yüzey: **Φ = E · A = EA cos θ** (θ: alan ile yüzey normali arası açı).
- Genel: **Φ = ∫ E · dA** (birim N·m²/C).
- Kapalı yüzeyde normal **dışa** doğrudur: çıkan akı pozitif, giren akı negatif.

Örnek: E = 10⁴ N/C, 20 cm × 30 cm dikdörtgen, normal alanla 30° ⇒ Φ = 10⁴ · 0,06 · cos 30° ≈ **520 N·m²/C**. {{neden:  ¦ Alanı metrekareye çevirip elektrik akısı formülünde yerine koy}}

Düzgün alandaki kapalı yüzeyin (ör. küp) net akısı **sıfırdır** (giren = çıkan).

## 2. Gauss yasası

**∮ E · dA = Q_iç / ε₀** {{neden: -}}

- Kapalı yüzeyden çıkan net akı yalnızca **içerideki net yüke** bağlıdır; yüzeyin şekli ve dışarıdaki yükler önemli değildir
  (dış yükler E'yi değiştirir, ama net akıyı değiştirmez).
- 4 nC'u çevreleyen herhangi bir yüzeyde Φ = 4 × 10⁻⁹/8,85 × 10⁻¹² ≈ **452 N·m²/C**. {{neden: Gauss yasasıyla kapalı yüzeydeki toplam akıyı iç yükten bul}}
- Küpün merkezindeki q yükü için her yüzden geçen akı **q/(6ε₀)**; küpün köşesindeki yük için bu küpten geçen akı **q/(8ε₀)**.

**Gauss yüzeyi seçimi**: yüzeyde E ya sabit ve yüzeye dik, ya da yüzeye paralel (akı sıfır) olmalı.

## 3. Uygulamalar

| Dağılım | Gauss yüzeyi | Sonuç |
|---|---|---|
| Noktasal yük / yüklü küre dışı | Küre | E = kQ/r² |
| Düzgün yüklü dolu küre, içi (r < R) | Küre | E = kQr/R³ (r ile doğrusal) |
| İnce küresel kabuk, içi | Küre | E = 0 |
| Sonsuz çizgi (λ) | Silindir | E = λ/(2πε₀r) = 2kλ/r |
| Sonsuz düzlem (σ) | Silindir ("hap kutusu") | E = σ/(2ε₀) |
| İletken yüzeyinin hemen dışı | Hap kutusu | E = σ/ε₀ |

**Örnek (dolu küre)**: R = 10 cm, Q = 6 nC: r = 5 cm ⇒ 2697 N/C; r = 10 cm ⇒ 5394 N/C (en büyük); r = 20 cm ⇒ 1349 N/C. {{neden:  ¦ Küre içi alan formülüyle r yarıçapındaki alanı bul ¦ Yüzeyde r yerine R koyarak en büyük alanı bul ¦ Küre dışında tüm yükü merkezde toplayıp noktasal yük formülünü uygula}}

**Türetme (dolu küre içi)**: Q_iç = Q(r/R)³; E · 4πr² = Q r³/(ε₀R³) ⇒ E = Qr/(4πε₀R³). {{neden: Düzgün yük yoğunluğundan r yarıçaplı iç kürenin yükünü hacim oranıyla yaz ¦ Küresel Gauss yüzeyine Gauss yasasını uygula ¦ İki tarafı küre yüzey alanına bölerek E'yi yalnız bırak}}

**Eş eksenli silindirler**: iç telde +λ, dış kabukta −λ ⇒ arada E = 2kλ/r, dışarıda E = 0. {{neden:  ¦ Silindirik Gauss yüzeyiyle aradaki alanı, toplam sıfır yükle dış alanı bul}}

## 4. İletkenler (elektrostatik dengede)

1. İletkenin **içinde E = 0** (aksi hâlde serbest elektronlar hareket ederdi).
2. Net yük **dış yüzeyde** toplanır.
3. Yüzeyin hemen dışında alan **yüzeye diktir** ve E = σ/ε₀ (σ = 2 µC/m² ⇒ 2,26 × 10⁵ N/C).
4. Yük, **eğrilik yarıçapı küçük** (sivri) noktalarda yoğunlaşır ⇒ paratonerler.
5. İçi boş iletkenin boşluğunda yük yoksa boşlukta E = 0: **Faraday kafesi** (asansörde ve arabada telefonun çekmemesi, yıldırımdan korunma).

**Boşlukta yük varsa**: iletkenin iç boşluğunda +q yükü varsa iç yüzeyde −q indüklenir; iletkenin net yükü Q ise dış yüzeyde Q + q bulunur.

**Hava delinmesi**: hava ≈ 3 × 10⁶ N/C'de iletken olur. R = 10 cm'lik küre en fazla Q = ER²/k ≈ 3,3 µC yük taşıyabilir.

**Dünya**: yüzeyde ≈ 150 N/C aşağı yönlü alan ⇒ Dünya'nın yükü ≈ −E 4πR²ε₀ ≈ **−6,8 × 10⁵ C**. {{neden:  ¦ Gauss yasasından yükü çek, içe dönük alan nedeniyle işareti negatif al}}

## Sınavda nasıl çıkar?

- Düz ve kapalı yüzeylerden akı; Gauss yasasıyla içerideki yük.
- Küre (dolu, kabuk), silindir, düzlem simetrisinde alanı her bölge için bulma ve E(r) grafiği.
- İletkenlerin özellikleri; boşluklu iletkende iç/dış yüzey yükleri.
- Eş eksenli silindirler, eş merkezli küreler.
