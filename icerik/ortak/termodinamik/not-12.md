# Entropi II: Katı, Sıvı ve İdeal Gazlar; İzantropik Verimler

Geçen hafta entropiyi tablolardan okuduk. Bu hafta **Tds bağıntılarıyla** katı, sıvı ve ideal gazların entropi değişimini
formülle hesaplıyor, ardından gerçek türbin, kompresör ve lülelerin ideal (izantropik) cihazlara göre ne kadar iyi olduğunu
ölçen **izantropik verimleri** öğreniyoruz.

## 1. Tds bağıntıları

Basit sıkıştırılabilir sistem için (tüm süreçlerde geçerli, çünkü özellikler arası bağıntıdır):
- **T ds = du + P dv** (Gibbs denklemi)
- **T ds = dh − v dP** {{neden: Birinci Tds bağıntısında entalpi tanımının diferansiyelini yerine koy}}

## 2. Katı ve sıvılar (sıkıştırılamaz)

dv ≈ 0 ⇒ ds = c dT/T ⇒ **s₂ − s₁ = c·ln(T₂/T₁)**. İzantropik süreç ⇒ T sabit. {{neden: Sıkıştırılamaz maddede özgül hacim değişimi ihmal edilir ¦ Birinci Tds bağıntısında dv sıfırlanır, özgül ısı yazılıp T'ye bölünür ¦ Sabit özgül ısı için iki tarafın integralini al ¦  ¦ Entropi değişimi sıfır olduğundan logaritma argümanı bire eşitlenir}}

Örnek (6. haftadaki demir-su): 5 kg demir 300 °C → 27,34 °C; 20 kg su 20 → 27,34 °C.
ΔS_demir = 5·0,45·ln(300,49/573,15) ≈ −1,453; ΔS_su = 20·4,18·ln(300,49/293,15) ≈ +2,067 ⇒ **S_üretim ≈ 0,614 kJ/K**. {{neden: Katı entropi formülünde Kelvin sıcaklıklarıyla demir için değerleri koy ¦ Sıvı entropi formülünde Kelvin sıcaklıklarıyla su için değerleri koy ¦ Yalıtılmış sistemde demir ve suyun entropi değişimlerini topla}}

Örnek (karışma): 1 kg 80 °C su + 1 kg 20 °C su ⇒ 50 °C. ΔS = 4,18·[ln(323,15/353,15) + ln(323,15/293,15)] ≈ **0,036 kJ/K** > 0. {{neden:  ¦ Eşit kütleli suların enerji dengesinden ortalama denge sıcaklığını al ¦ İki su kütlesinin entropi değişimlerini Kelvin sıcaklıklarıyla topla}}

## 3. İdeal gazlar

**s₂ − s₁ = c_v ln(T₂/T₁) + R ln(v₂/v₁)**
**s₂ − s₁ = c_p ln(T₂/T₁) − R ln(P₂/P₁)** (sabit özgül ısı)
Değişken özgül ısı: s₂ − s₁ = s°₂ − s°₁ − R ln(P₂/P₁) (s° tablodan). {{neden: İlk Tds bağıntısında ideal gaz yasasını koyup integralini al ¦ İkinci Tds bağıntısında ideal gaz yasasını koyup integralini al ¦ Sıcaklığa bağlı integral yerine tablodaki s° farkını kullan}}

Örnekler (hava, c_p = 1,005, c_v = 0,718, R = 0,287):
- 100 kPa, 300 K → 600 kPa, 550 K: Δs = 1,005 ln(550/300) − 0,287 ln 6 ≈ **+0,095 kJ/kg·K**. {{neden: Sabit özgül ısılı ideal gaz entropi formülüne değerleri koy}}
- Rijit tankta 300 → 600 K: Δs = 0,718 ln 2 ≈ **0,498 kJ/kg·K**.
- İzotermal 100 → 500 kPa: Δs = −0,287 ln 5 ≈ **−0,462 kJ/kg·K** (ısı atılır).

## 4. İdeal gazlarda izantropik bağıntılar (sabit özgül ısı)

**T₂/T₁ = (P₂/P₁)^((k−1)/k)**, **T₂/T₁ = (v₁/v₂)^(k−1)**, **P₂/P₁ = (v₁/v₂)^k** ⇒ **Pvᵏ = sabit**.
Örnek: hava 100 kPa, 300 K → 800 kPa izantropik: T₂s = 300·8^0,2857 ≈ **543,4 K**; w_s = c_pΔT ≈ 244,7 kJ/kg. {{neden: İdeal gaz entropi değişimini sıfıra eşitleyip oranları düzenle ¦ Basınç ve özgül hacim oranından hal bağıntısını yaz ¦ İzantropik sıcaklık-basınç bağıntısında basınç oranını yerine koy ¦ İdeal gaz kompresör işini sabit c_p ve sıcaklık farkıyla yaz}}

**Tersinir sürekli akış işi**: w_tr = −∫v dP − Δke − Δpe. Sıvı pompası: **w_pompa ≈ v(P₂ − P₁)**.
Gazlar için v büyük olduğundan sıkıştırma işi çok büyüktür; bu yüzden pompalama sıvı fazda yapılır (Rankine çevrimi). {{neden: Sürekli akış enerji dengesinde δq yerine Tds bağıntısını koy ¦ Sıvı sıkıştırılamaz olduğundan v integral dışına çıkar}}

## 5. İzantropik verimler

Gerçek cihaz ile aynı giriş hali ve aynı çıkış basıncındaki izantropik cihaz karşılaştırılır.
- **Türbin**: **η_T = w_gerçek/w_s = (h₁ − h₂a)/(h₁ − h₂s)** (tipik %70–90). {{neden: Gerçek türbin işini ideal izantropik işe oranla}}
- **Kompresör**: **η_K = w_s/w_gerçek = (h₂s − h₁)/(h₂a − h₁)**. **Pompa**: η_P = v(P₂ − P₁)/(h₂a − h₁). {{neden: İdeal izantropik kompresör işini gerçek işe oranla ¦ İdeal pompa işi yerine v ile basınç farkı çarpımını yaz}}
- **Lüle**: **η_N = V₂a²/V₂s² = (h₁ − h₂a)/(h₁ − h₂s)** (genellikle > %90). {{neden: Gerçek çıkış kinetik enerjisini izantropik kinetik enerjiye oranla}}

Örnekler:
- Kompresör (η = 0,80): yukarıdaki hava için w_a = 244,7/0,8 ≈ **305,8 kJ/kg**, T₂a ≈ **604 K** (izantropikten 61 K fazla).
- Buhar türbini (η = 0,85): 11. haftadaki w_s = 937,2 ⇒ w_a ≈ **796,6 kJ/kg**, h₂a ≈ 2451,8, x₂a ≈ 0,938 (izantropikte 0,879). {{neden:  ¦ İzantropik işi verimle çarp, h₁'den çıkararak h₂a ve x₂a değerlerini yaz}}
- Gaz türbini: hava 1200 K, 800 kPa → 100 kPa: T₂s ≈ 662,5 K; η_T = 0,88 ⇒ T₂a ≈ **727 K**, w_a ≈ 475,4 kJ/kg. {{neden: İzantropik sıcaklık-basınç bağıntısından T₂s değerini elde et ¦  ¦ Türbin veriminden T₂a'yı çek ve c_pΔT ile işi yaz}}
- Lüle: hava 400 K, 300 kPa → 100 kPa: T₂s ≈ 292,2 K, V₂s ≈ 465 m/s; η_N = 0,92 ⇒ V₂a ≈ **446 m/s**. {{neden: İzantropik bağıntıdan T₂s'yi, enerji dengesinden V₂s hızını elde et ¦  ¦ Lüle veriminin kareköküyle izantropik çıkış hızını çarp}}
- Pompa: 15 kPa doymuş sıvı (v = 0,001014) → 3 MPa: w_s ≈ 3,03 kJ/kg; η = 0,85 ⇒ ≈ 3,56 kJ/kg. {{neden: Özgül hacmi basınç farkıyla çarparak ideal pompa işini yaz ¦  ¦ İdeal pompa işini pompa verimine bölerek gerçek işi yaz}}

Tersinmezlikler türbinde **çıkış entalpisini (ve entropiyi) artırır**, kompresörde **çıkış sıcaklığını yükseltir**; h-s
diyagramında gerçek çıkış hali izantropik halin sağında yer alır.

## Sınavda nasıl çıkar?

- Katı/sıvı ısıl dengede entropi üretimi; karışma.
- İdeal gazda Δs; izantropik sıcaklık/basınç oranları.
- Türbin, kompresör, lüle, pompa izantropik verimi ile gerçek çıkış hali ve iş.
- h-s ve T-s diyagramında gerçek/izantropik süreçlerin gösterimi.
