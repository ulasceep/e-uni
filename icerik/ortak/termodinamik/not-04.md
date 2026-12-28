# İdeal Gaz ve Gerçek Gazlar

Tablolar doğru ama hantaldır. Düşük yoğunluklu gazlar için P, v ve T'yi bağlayan basit bir **hal denklemi** vardır: **ideal gaz
denklemi**. Bu hafta ideal gaz denklemini, ne zaman geçerli olduğunu ve gerçek gazların sapmasını **sıkıştırılabilirlik faktörü**
ile nasıl düzelttiğimizi öğreniyoruz.

## 1. İdeal gaz hal denklemi

**Pv = RT** veya **PV = mRT** veya **PV = nR_uT** (P ve T mutlak!).
- **R_u = 8,314 kJ/kmol·K** (evrensel gaz sabiti). **R = R_u/M** (gaza özgü sabit). {{neden: -}}
- Hava: M = 28,97 ⇒ R = **0,287 kJ/kg·K**. N₂: 0,2968; O₂: 0,2598; CO₂: 0,1889; He: 2,0769; H₂O: 0,4615. {{neden:  ¦ Evrensel gaz sabitini havanın mol kütlesine böl}}
- Birimler: P (kPa)·V (m³) = kJ; m (kg)·R (kJ/kg·K)·T (K) = kJ. Tutarlı! {{neden: -}}
- **Aynı gaz, iki hal (kapalı sistem)**: **P₁V₁/T₁ = P₂V₂/T₂**. {{neden: İki hal için ideal gaz denkleminde sabit mR terimini eşitle}}

Örnek: 4 × 5 × 3 m'lik odada 100 kPa, 25 °C hava ⇒ m = PV/RT = 100·60/(0,287·298,15) ≈ **70,1 kg**. {{neden:  ¦ Oda hacmini ve Kelvin sıcaklığını ideal gaz denkleminde yerine koy}}

Örnek (lastik): V = 0,025 m³, gösterge 210 kPa (P_atm = 100 ⇒ P₁ = 310 kPa), 25 °C. Güneşte 50 °C ⇒ rijit kabul:
P₂ = 310·323,15/298,15 ≈ **336 kPa** (gösterge ≈ 236 kPa). Basıncı eski değere indirmek için atılacak hava:
m₁ − m₂ = PV/R·(1/T₁ − 1/T₂) ≈ **0,0070 kg**. {{neden: Gösterge basıncına atmosfer basıncını ekleyerek mutlak basıncı bul ¦  ¦ Sabit hacimde basıncı Kelvin sıcaklık oranıyla çarp}}

## 2. İdeal gaz ne zaman geçerlidir?

- **Düşük basınç, yüksek sıcaklık** (kritik noktaya göre): moleküller arası uzaklık büyük, etkileşim zayıf.
- Hava, N₂, O₂, H₂, He, Ar, CO₂ gibi gazlar olağan koşullarda ideal gaz kabul edilir (hata < %1).
- **Su buharı**: düşük basınçta (< 10 kPa) ideal gaz gibi davranır (atmosferdeki nem); **buhar santrallerinde ideal gaz
  kabul edilmez**, tablo kullanılır. Örnek: 1 MPa, 300 °C ⇒ ideal gaz hatası ≈ %2,5; 10 MPa, 400 °C ⇒ ≈ %17,5. {{neden: -}}
- Soğutucu akışkanlar için de tablo kullanılır.

## 3. Sıkıştırılabilirlik faktörü Z

**Z = Pv/(RT) = v_gerçek/v_ideal**. İdeal gazda Z = 1; Z'nin 1'den uzaklığı sapmanın ölçüsüdür. {{neden: -}}

**İndirgenmiş özellikler**: **P_R = P/P_kr**, **T_R = T/T_kr**. **Hallerin uyumu ilkesi**: aynı P_R ve T_R'de tüm gazların Z
değerleri yaklaşık aynıdır ⇒ **genelleştirilmiş sıkıştırılabilirlik diyagramı** (Nelson–Obert). {{neden: -}}
- P_R ≪ 1 ⇒ Z ≈ 1 (ideal gaz). {{neden:  ¦ Çok düşük indirgenmiş basınçta gaz ideal davranış gösterir}}
- T_R > 2 ⇒ ideal gaz iyi yaklaşım (P_R ≫ 1 değilse).
- Kritik noktaya yakın bölgede sapma en büyüktür.
- Bilinmeyen P veya T varsa **sözde indirgenmiş özgül hacim** v_R = v/(RT_kr/P_kr) kullanılır.

Örnek: N₂, 10 MPa, 150 K (T_kr = 126,2 K, P_kr = 3,39 MPa) ⇒ T_R ≈ 1,19, P_R ≈ 2,95 ⇒ diyagramdan Z ≈ 0,54.
İdeal gaz özgül hacmi 0,00445 m³/kg; gerçek ≈ 0,54·0,00445 ≈ 0,0024 m³/kg. İdeal gaz burada **%85'e yakın** hata yapar. {{neden:  ¦ Sıcaklık ve basıncı kritik değerlere bölerek indirgenmiş özellikleri bul ¦  ¦ İdeal özgül hacmi sıkıştırılabilirlik faktörü Z ile çarp}}

## 4. Diğer hal denklemleri

- **Van der Waals**: **(P + a/v²)(v − b) = RT**. a: moleküller arası çekim, b: moleküllerin hacmi.
  a = 27R²T_kr²/(64P_kr), b = RT_kr/(8P_kr). N₂: a ≈ 0,1746 kPa·m⁶/kg², b ≈ 0,001381 m³/kg.
  Örnek: N₂, v = 0,01 m³/kg, T = 150 K: ideal gaz P ≈ 4452 kPa, van der Waals P ≈ 3419 kPa, gerçek ≈ 3463 kPa. {{neden:  ¦ Kritik nokta verilerinden van der Waals sabitlerini yaz ¦ Azotun kritik değerlerini sabit formüllerinde yerine koy}}
- **Beattie–Bridgeman**, **Benedict–Webb–Rubin**: daha çok sabitle daha doğru.
- **Viryal denklemi**: Pv/RT = 1 + a(T)/v + b(T)/v² + … {{neden: -}}

## Sınavda nasıl çıkar?

- İdeal gaz denkleminde kütle, basınç, hacim, sıcaklık hesabı; iki hal karşılaştırması (lastik, tank, balon).
- Birbirine bağlanan tanklar (toplam kütle korunur).
- İdeal gaz varsayımının geçerliliği; su buharında hata yüzdesi.
- Z, P_R, T_R ile gerçek gaz hesabı; van der Waals sabitleri.
