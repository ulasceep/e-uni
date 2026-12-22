# Özgül Isılar; İç Enerji ve Entalpi

Buhar için tablolar kullandık. İdeal gazlar, katılar ve sıvılar için ise iç enerji ve entalpi değişimini **özgül ısılarla**
çok daha kolay hesaplayabiliriz. Bu hafta c_v ve c_p'yi, ideal gazlarda Δu ve Δh hesabını ve katı/sıvı problemlerini öğreniyoruz.

## 1. Tanımlar

**Özgül ısı**: birim kütlenin sıcaklığını 1 derece artırmak için gereken enerji.
- **c_v = (∂u/∂T)_v**: sabit hacimde özgül ısı.
- **c_p = (∂h/∂T)_P**: sabit basınçta özgül ısı.
- c_p > c_v: sabit basınçta verilen enerjinin bir kısmı genleşme işine gider.
- Birim: kJ/kg·K = kJ/kg·°C (sıcaklık farkı aynı).
- c_v ve c_p **özelliktir** (tanımları süreçten bağımsız); adlarındaki "sabit hacim/basınç" yalnızca tanımın biçimidir.

## 2. İdeal gazlar

- İdeal gazda **u = u(T)**, **h = h(T)** (Joule deneyi): iç enerji yalnızca sıcaklığa bağlıdır.
- **Δu = ∫c_v dT ≈ c_v,ort·ΔT**, **Δh = ∫c_p dT ≈ c_p,ort·ΔT** — süreç ne olursa olsun (sabit hacim olmasa da!).
- Üç yol: (1) **ideal gaz tabloları** (u(T), h(T); en doğru), (2) c_p(T) polinomları, (3) **sabit (ortalama) özgül ısı**.
- **c_p − c_v = R**, **k = c_p/c_v**. {{neden: -}}
- Hava (300 K): **c_p = 1,005, c_v = 0,718 kJ/kg·K, k = 1,4**. Tek atomlu gazlar (He, Ar): k ≈ 1,667 (He: c_p = 5,1926, c_v = 3,1156). {{neden: -}}
- Molar özgül ısılar: c̄_p = M·c_p; c̄_p − c̄_v = R_u. {{neden: -}}

Örnek: 1 kg hava 300 K → 500 K. Tablo: u(300) = 214,07, u(500) = 359,49 ⇒ Δu = 145,42 kJ/kg; sabit c_v ile 0,718·200 = 143,6
(fark ≈ %1,3). Geniş sıcaklık aralıklarında ortalama sıcaklıktaki c değeri kullanılmalıdır. {{neden:  ¦ Tablodan okunan son ve ilk iç enerjilerin farkını al ¦ Sabit özgül ısıyı sıcaklık farkıyla çarpıp tablo sonucuyla karşılaştır}}

## 3. Kapalı sistem problemleri (ideal gaz)

- **Rijit tank**: Q = mc_v(T₂ − T₁). 2 kg hava 300 → 500 K ⇒ Q = 2·0,718·200 = **287,2 kJ**. {{neden: Rijit tankta ideal gaz iç enerji değişimini ısıya eşitle ¦  ¦ Kütle, özgül ısı ve sıcaklık farkını formülde yerine koy}}
- **Sabit basınç**: Q = mc_p(T₂ − T₁) (başka iş yoksa); W_b = mR(T₂ − T₁). {{neden: Sabit basınçta ısıyı ideal gaz entalpi değişimine eşitle ¦ Sabit basınç sınır işinde ideal gaz denklemini yerine koy}}
- **Politropik**: W_b = mR(T₂ − T₁)/(1 − n), ΔU = mc_v(T₂ − T₁), Q = ΔU + W_b. {{neden: -}}
  Örnek: 0,2 kg hava, n = 1,25, 300 → 454,7 K: W_b ≈ −35,5 kJ, ΔU ≈ 22,2 kJ ⇒ Q ≈ **−13,3 kJ** (ısı atılır). {{neden:  ¦ Birinci yasaya göre iç enerji değişimiyle sınır işini topla}}
- **Elektrikli ısıtıcılı pistonlu silindir (sabit P)**: W_e − Q_kayıp = mc_pΔT. {{neden: Sabit basınçta net enerji girişini entalpi değişimine eşitle}}
- **Serbest genleşme** (yalıtılmış rijit kapta gazın vakuma genleşmesi): Q = W = 0 ⇒ ΔU = 0 ⇒ ideal gazda **T değişmez**. {{neden:  ¦ Birinci yasada ısı ve işi sıfırlayarak iç enerji değişimini bul ¦ İdeal gazda iç enerji yalnızca sıcaklığa bağlı olduğundan sıcaklık sabit kalır}}

## 4. Katılar ve sıvılar

**Sıkıştırılamaz madde** (v ≈ sabit): **c_p = c_v = c**.
- **Δu = cΔT**. {{neden: -}}
- **Δh = Δu + vΔP = cΔT + vΔP**. Katılarda vΔP ihmal edilir; sıvılarda: sabit basınçta Δh = cΔT, sabit sıcaklıkta (pompa) {{neden: Sıkıştırılamaz madde için entalpi tanımında özgül hacmi sabit tut}}
  Δh = vΔP. {{neden: Sabit sıcaklıkta cΔT terimi sıfırlandığından yalnızca basınç terimi kalır}}
- Değerler: su 4,18; buz 2,11; demir 0,45; alüminyum 0,90; bakır 0,385 kJ/kg·K.

**Isıl denge örneği**: 5 kg demir (300 °C) yalıtılmış kapta 20 kg suya (20 °C) atılıyor.
ΔU_toplam = 0 ⇒ 5·0,45·(T − 300) + 20·4,18·(T − 20) = 0 ⇒ **T ≈ 27,3 °C**. {{neden: Yalıtılmış kapta ısı ve iş olmadığından toplam iç enerji korunur ¦ Demir ve suyun iç enerji değişimlerini toplayıp sıfıra eşitle ¦ Denklemden ortak denge sıcaklığı T terimini çöz}}

**Fren örneği**: 1500 kg araç 90 km/h'den duruyor; kinetik enerji 468,75 kJ, 4 adet 10 kg çelik diske (c = 0,5) gidiyor ⇒
ΔT ≈ 468,75/(40·0,5) ≈ **23,4 °C**.

## Sınavda nasıl çıkar?

- c_v, c_p tanımları, c_p − c_v = R, k.
- İdeal gazda Δu, Δh: tablodan veya sabit özgül ısıyla; rijit tank, sabit basınç, politropik süreçlerde Q.
- Isıtıcılı pistonlu silindir; yalıtılmış tankta karışma; serbest genleşme.
- Katı/sıvı ısıl denge, pişirme, fren problemleri.
