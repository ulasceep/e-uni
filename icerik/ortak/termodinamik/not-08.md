# Kontrol Hacimleri II: Diğer Cihazlar ve Zamana Bağlı Akış

Geçen hafta iş üreten/tüketen cihazları inceledik. Bu hafta iş içermeyen ama mühendislikte her yerde karşımıza çıkan cihazları
(**kısılma vanası, karışma odası, ısı değiştirici, boru akışı**) ve **zamana bağlı akışı** (tank doldurma/boşaltma)
öğreniyoruz.

## 1. Kısılma vanaları

Akışa direnç göstererek **basıncı önemli ölçüde düşüren** elemanlar (vana, kılcal boru, gözenekli tıkaç). Buzdolabı ve
klimalarda kullanılır.
- Küçük cihaz, hızlı akış ⇒ q ≈ 0; w = 0; Δke, Δpe ≈ 0 ⇒ **h₁ = h₂** (izentalpik süreç). {{neden:  ¦ Kısa temas süresi ve küçük alan yüzünden ısı transferi ihmal edilir ¦ Hareketli parça olmadığından mil işi sıfırdır ¦  ¦ Sürekli akış denkleminde diğer terimler sıfırlanınca entalpi sabit kalır}}
- İdeal gazda h = h(T) ⇒ **sıcaklık değişmez**. Gerçek akışkanlarda (soğutucu, buhar) genellikle **büyük sıcaklık düşüşü**
  olur ve kısmi buharlaşma gerçekleşir. {{neden:  ¦ Entalpi sabit kalıp yalnızca sıcaklığa bağlı olduğundan T değişmez}}

Örnek: R-134a, 0,8 MPa'da doymuş sıvı (h₁ = 95,47 kJ/kg, T = 31,3 °C) 0,12 MPa'ya kısılıyor (h_f = 22,49, h_fg = 214,48,
T_doy = −22,3 °C) ⇒ x₂ = (95,47 − 22,49)/214,48 ≈ **0,340**; sıcaklık 31,3 °C'den **−22,3 °C**'ye düşer. {{neden:  ¦ İzentalpik kısılma nedeniyle h₁ değerini çıkış kuruluk bağıntısında kullan}}

**Kısılma kalorimetresi**: ıslak buharın kuruluk derecesini ölçer. 2 MPa'daki ıslak buhar 100 kPa'ya kısılınca 120 °C ölçülürse
h₂ = 2716,6 kJ/kg = h₁ ⇒ x₁ = (2716,6 − 908,5)/1889,8 ≈ **0,957**. {{neden: Kızgın buhar tablosundan çıkış entalpisini okuyup giriş entalpisine eşitle ¦ Giriş basıncındaki doyma değerleriyle ilk kuruluk derecesini bul}}

## 2. Karışma odaları

İki veya daha fazla akış karışır, tek akış çıkar. Genellikle q ≈ 0, w = 0.
**Kütle**: ṁ₁ + ṁ₂ = ṁ₃. **Enerji**: ṁ₁h₁ + ṁ₂h₂ = ṁ₃h₃. {{neden: -}}
- Sıvılarda h ≈ h_f@T; sabit c ile: ṁ₁(T₁ − T₃) = ṁ₂(T₃ − T₂). {{neden:  ¦ Kütle dengesini enerji denkleminde yerine koyup özgül ısıları sadeleştir}}
- Örnek: 80 °C ve 20 °C su karıştırılıp 40 °C elde ediliyor ⇒ ṁ_soğuk/ṁ_sıcak = (80 − 40)/(40 − 20) = **2**. {{neden:  ¦ Karışma odası sıcaklık dengesinden debi oranını çek}}
- Örnek: 200 kPa, 200 °C buhar (h = 2870,7) 20 °C su (h = 84,1) ile karıştırılıp 80 °C su (h = 335,1) elde ediliyor ⇒
  ṁ_su/ṁ_buhar = (2870,7 − 335,1)/(335,1 − 84,1) ≈ **10,1**. {{neden:  ¦ Karışma odası entalpi dengesinden su-buhar debi oranını çek}}

## 3. Isı değiştiriciler

İki akış **karışmadan** ısı alışverişi yapar. Tüm cihaz kontrol hacmi seçilirse (dışa yalıtılmış) Q = 0:
**ṁ_A(h_A1 − h_A2) = ṁ_B(h_B2 − h_B1)** ⇒ sıcak akışın verdiği = soğuk akışın aldığı.
Tek akış kontrol hacmi seçilirse Q ≠ 0 ve aktarılan ısı bulunur. {{neden: -}}

Örnek (kondenser): 20 kPa, x = 0,95 buhar (h = 2491,1) 2 kg/s ile doymuş sıvıya (h_f = 251,4) yoğuşuyor; soğutma suyu
20 → 30 °C ⇒ Q̇ = 2·(2491,1 − 251,4) ≈ **4479 kW**; ṁ_su = 4479/(4,18·10) ≈ **107 kg/s**. {{neden: Buhar debisini entalpi düşüşüyle çarparak aktarılan ısıyı bul ¦ Aktarılan ısıyı suyun özgül ısısı ve sıcaklık artışına böl}}

## 4. Boru ve kanal akışı

Genellikle iş yok (elektrikli ısıtıcı veya fan varsa var), ısı geçişi önemli olabilir:
**Q̇ − Ẇ = ṁ(h₂ − h₁)** ≈ ṁc_pΔT. Örnek: 0,5 kg/s hava 15 kW'lık ısıtıcıdan geçiyor, kanal 1 kW ısı kaybediyor ⇒
ΔT = 14/(0,5·1,005) ≈ **27,9 K**.

## 5. Zamana bağlı (düzensiz) akış

Tank doldurma/boşaltma gibi süreçler. **Düzgün akış** varsayımı: giriş/çıkıştaki özellikler zamanla değişmez; kontrol hacminin
hali her an düzgündür.
- Kütle: **m_giriş − m_çıkış = m₂ − m₁**.
- Enerji: **Q − W + Σm_g·θ_g − Σm_ç·θ_ç = m₂e₂ − m₁e₁** (θ = h + ke + pe; durağan tankta e = u).

**Boş (vakumlu) adyabatik tankın doldurulması**: m₁ = 0 ⇒ **u₂ = h_hat**. {{neden: Tank başlangıçta boş olduğundan ilk kütle sıfırdır ¦ Düzensiz akış enerji dengesinde ilk kütle ve ısı-iş terimlerini sıfırla}}
- İdeal gaz, sabit özgül ısı: c_vT₂ = c_pT_hat ⇒ **T₂ = kT_hat**. 300 K'deki hatla dolan tank ⇒ **420 K**! (Akış işi iç enerjiye
  dönüşür.) {{neden: Enerji dengesinden u₂ ve h_hat yerine özgül ısıları yaz ¦ İki tarafı c_v'ye böl ve k oranını kullan ¦  ¦ Hava için k katsayısıyla hat sıcaklığını çarp}}
- Buhar: 1 MPa, 300 °C hattan (h = 3051,6) boş tank 1 MPa'ya kadar doluyor ⇒ u₂ = 3051,6 kJ/kg ⇒ T₂ ≈ **456 °C**. {{neden:  ¦ Boş tank dolumunda son iç enerji hat entalpisine eşitlenir ¦ Kızgın buhar tablosunda basınç ve u₂ ile sıcaklığı oku}}

## Sınavda nasıl çıkar?

- Kısılma: h₁ = h₂, kuruluk derecesi, sıcaklık düşüşü; kalorimetre.
- Karışma odası kütle ve enerji dengesi; debi oranı.
- Isı değiştirici/kondenser: soğutma suyu debisi, aktarılan ısı.
- Tank doldurma/boşaltma; boş tank doldurmada T₂ = kT_hat.
