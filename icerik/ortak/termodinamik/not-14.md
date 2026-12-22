# Buharlı Güç ve Soğutma Çevrimleri; Final Tekrarı

Dünyadaki elektriğin büyük kısmı **buharlı güç santrallerinde** (kömür, nükleer, jeotermal, güneş-termal) üretilir; ideal
modelleri **Rankine çevrimidir**. Buzdolapları, klimalar ve ısı pompaları ise **buhar sıkıştırmalı soğutma çevrimiyle**
çalışır. Bu hafta iki çevrimi tablolarla analiz ediyor ve dönemi tekrar ediyoruz.

## 1. Basit ideal Rankine çevrimi

1–2 **pompa**: doymuş sıvı izantropik olarak kazan basıncına basılır. w_p = v₁(P₂ − P₁).
2–3 **kazan**: sabit basınçta ısı girişi; su kızgın buhara dönüşür. q_giriş = h₃ − h₂.
3–4 **türbin**: izantropik genleşme. w_t = h₃ − h₄ (s₄ = s₃).
4–1 **kondenser**: sabit basınçta ısı atılır; buhar doymuş sıvıya yoğuşur. q_çıkış = h₄ − h₁.
**η = w_net/q_giriş = 1 − q_çıkış/q_giriş**. {{neden: Kondenser enerji dengesinden giriş ve çıkış entalpi farkını al ¦ Net iş yerine giren ve atılan ısı farkını yaz}}

Örnek: kazan 3 MPa, 350 °C; kondenser 75 kPa.
- h₁ = 384,44 kJ/kg, v₁ = 0,001037 ⇒ w_p ≈ 3,03 ⇒ h₂ ≈ 387,47. {{neden: Kondenser basıncında doymuş sıvı tablosundan h₁ ve v₁ değerlerini oku ¦ Özgül hacmi kazan ile kondenser basınç farkıyla çarp ¦ Pompa işini h₁ entalpisine ekle}}
- h₃ = 3116,1, s₃ = 6,7449 ⇒ 75 kPa'da (s_f = 1,2132, s_fg = 6,2425) x₄ ≈ 0,886, h₄ ≈ 2403,0. {{neden: Kızgın buhar tablosundan türbin girişi özelliklerini oku ¦ İzantropik genleşmede s₄ yerine s₃ koyup x₄ ve h₄ değerlerini yaz}}
- w_t ≈ 713,0; w_net ≈ 710,0 kJ/kg; q_giriş ≈ 2728,6 ⇒ **η ≈ %26,0**. Geri iş oranı ≈ **%0,4** (gaz türbininde %40'ın üstünde!). {{neden: Türbin giriş ve çıkış entalpilerinin farkını al ¦ Türbin işinden pompa işini çıkar ¦ Kazan çıkış ve giriş entalpilerinin farkını al ¦ Net işi kazanda giren ısıya böl}}

## 2. Rankine verimini artırma yolları

Fikir: ısıyı daha yüksek ortalama sıcaklıkta almak, daha düşük ortalama sıcaklıkta atmak.
- **Kondenser basıncını düşürmek**: 75 kPa → 10 kPa ⇒ η %26,0 → **%33,4**. Sakıncası: türbin çıkışında nem artar (x₄ = 0,813), {{neden:  ¦ Düşen kondenser basıncı ortalama ısı atma sıcaklığını azaltır ¦ }}
  kanat erozyonu; kondenserde vakum ve hava sızıntısı.
- **Buharı daha fazla kızdırmak**: 350 °C → 600 °C (3 MPa, 75 kPa) ⇒ η ≈ **%30,3**; türbin çıkışı kuru hale gelir. {{neden:  ¦ Artan kızdırma sıcaklığı ortalama ısı giriş sıcaklığını yükseltir}}
  Sınır: malzeme (≈ 620 °C).
- **Kazan basıncını artırmak**: 10 MPa, 500 °C, 10 kPa ⇒ η ≈ **%40,2** (ama x₄ ≈ 0,79, nem artar ⇒ ara ısıtma gerekir). {{neden:  ¦ Yüksek kazan basıncı kaynama sıcaklığını yükselterek verimi artırır}}
- **Ara ısıtma** (reheat) ve **rejenerasyon** (besleme suyu ısıtıcıları) gerçek santrallerde kullanılır.
- Gerçek çevrim: η_T = η_P = 0,85 ile son örnek ⇒ η ≈ **%34,1**. {{neden:  ¦ İzantropik verimlerle gerçek türbin ve pompa işlerini güncelleyip oranı al}}

## 3. Buhar sıkıştırmalı soğutma çevrimi (ideal)

1–2 **kompresör**: doymuş buhar izantropik olarak sıkıştırılır. w = h₂ − h₁.
2–3 **kondenser**: sabit basınçta ısı atılır (q_H = h₂ − h₃); doymuş sıvı çıkar.
3–4 **kısılma vanası**: h₄ = h₃ (tersinmez; türbin yerine vana kullanılır, çünkü kazanılacak iş küçük, maliyet yüksek).
4–1 **buharlaştırıcı**: sabit basınçta soğutulan ortamdan ısı çekilir (q_L = h₁ − h₄).
**COP_R = q_L/w = (h₁ − h₄)/(h₂ − h₁)**, **COP_HP = q_H/w**. {{neden: Buharlaştırıcı ısısını ve kompresör işini entalpi farklarıyla yaz}}

Örnek (R-134a, buharlaştırıcı 0,14 MPa, kondenser 0,8 MPa):
h₁ = 239,18 (T = −18,8 °C), s₁ = 0,94462; h₂ = 275,39 (T₂ ≈ 39 °C); h₃ = h₄ = 95,50; x₄ ≈ 0,323.
q_L ≈ 143,7, w ≈ 36,2 kJ/kg ⇒ **COP_R ≈ 3,97**; COP_HP ≈ 4,97. 5 kW soğutma için ṁ = 5/143,7 ≈ 0,0348 kg/s.
Carnot sınırı (−18,8 °C ile 31,3 °C): 254,4/50,1 ≈ 5,08. {{neden: Buharlaştırıcı basıncında doymuş buhar tablosundan h₁ ve s₁ oku ¦ Kondenser basıncı ve s₁ entropisiyle kızgın buhar tablosundan h₂'yi oku ¦ Kondenser basıncında doymuş sıvı entalpisini kısılma vanasında sabit tut ¦ Buharlaştırıcı basıncında h₄ değerinden kuruluk derecesini çöz ¦ Entalpi farklarından soğutma yükünü ve kompresör işini yaz ¦ Soğutma yükünü kompresör işine böl ¦ Soğutma etkinlik katsayısına bir ekle ¦ İstenen soğutma kapasitesini birim soğutma yüküne böl ¦ Doyma sıcaklıklarını Kelvin'e çevirip tersinir COP formülüne koy}}

Buharlaştırıcı basıncı 0,2 MPa'ya çıkarılırsa COP ≈ **5,17**; kondenser 1 MPa'ya çıkarılırsa COP ≈ **3,21**: sıcaklık farkı
büyüdükçe COP düşer.

## 4. Isı pompası uygulamaları

Aynı çevrim, amaç ısıtma olunca ısı pompasıdır. Hava kaynaklı ısı pompalarının COP'u dış hava soğudukça düşer; toprak/su
kaynaklı sistemler daha kararlıdır. Dört yollu vana ile kış/yaz modu değiştirilir (klima ↔ ısı pompası).

## 5. Final tekrarı: konu haritası

| Konu | Anahtar bağıntılar |
|---|---|
| Temel kavramlar | P_mutlak = P_gösterge + P_atm; ΔP = ρgh; T(K) = T(°C) + 273,15 |
| Birinci yasa | E_giriş − E_çıkış = ΔE; η = çıktı/girdi |
| Saf madde | x = (v − v_f)/v_fg; y = y_f + x·y_fg |
| İdeal gaz | Pv = RT; Z = Pv/RT |
| Kapalı sistem | W_b = ∫P dV; Q − W = ΔU; sabit P: Q = ΔH |
| Özgül ısılar | Δu = c_vΔT, Δh = c_pΔT, c_p − c_v = R |
| Kontrol hacmi | ṁ = ρVA; q − w = Δh + Δke + Δpe; kısılma h₁ = h₂ |
| İkinci yasa | η = 1 − Q_L/Q_H; COP_R = Q_L/W; COP_HP = COP_R + 1 |
| Carnot | η_tr = 1 − T_L/T_H; COP_R,tr = T_L/(T_H − T_L) |
| Entropi | ΔS = ∫δQ/T + S_üretim; S_üretim ≥ 0 |
| İdeal gaz entropisi | Δs = c_p ln(T₂/T₁) − R ln(P₂/P₁); T₂/T₁ = (P₂/P₁)^((k−1)/k) |
| İzantropik verim | η_T = w_a/w_s; η_K = w_s/w_a |
| Gaz çevrimleri | η_Otto = 1 − r^(1−k); η_Brayton = 1 − r_p^((1−k)/k) |
| Buhar/soğutma çevrimleri | η = w_net/q_giriş; COP = q_L/w; h₄ = h₃ (vana) |

**Sık yapılan hatalar**: °C ile verim/ideal gaz hesabı; gösterge basıncı kullanmak; V²/2'yi 1000'e bölmeyi unutmak; ısı/iş
işaretlerini karıştırmak; kısılmada sıcaklığı sabit sanmak (ideal gaz değilse); izantropik verimi ters yazmak.

## Sınavda nasıl çıkar?

- Rankine çevriminde dört hal, pompa/türbin işi, ısılar, verim; parametre etkileri.
- Soğutma çevriminde h değerleri, COP, debi, kompresör gücü; Carnot ile karşılaştırma.
- Final: her haftadan birleşik problemler (enerji + entropi dengesi, verim, çevrim analizi).
