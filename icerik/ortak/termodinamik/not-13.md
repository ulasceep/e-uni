# Gaz Akışkanlı Güç Çevrimleri

Otomobil motorları, kamyon dizelleri, uçak jet motorları ve doğalgaz santralleri çalışma akışkanı **gaz** olan güç
çevrimleriyle çalışır. Gerçek çevrimler karmaşıktır; bu yüzden **hava standardı varsayımlarıyla** idealleştirip analiz ederiz.
Bu hafta **Otto**, **Diesel** ve **Brayton** çevrimlerini öğreniyoruz.

## 1. Hava standardı varsayımları

1. Çalışma akışkanı kapalı bir çevrimde dolaşan **havadır** (ideal gaz).
2. Tüm süreçler **içten tersinirdir**.
3. Yanma, dışarıdan **ısı girişi** ile; egzoz, dışarıya **ısı atılması** ile modellenir.
**Soğuk hava standardı**: ek olarak oda sıcaklığındaki sabit özgül ısılar (c_p = 1,005, c_v = 0,718, k = 1,4).

Pistonlu motor terimleri: **sıkıştırma oranı r = V_maks/V_min**; **ortalama efektif basınç** MEP = w_net/(v_maks − v_min)
(aynı net işi üretecek sabit basınç).

## 2. Otto çevrimi (benzinli, buji ateşlemeli)

1–2 izantropik sıkıştırma → 2–3 **sabit hacimde** ısı girişi → 3–4 izantropik genleşme → 4–1 sabit hacimde ısı atılması.
- q_giriş = c_v(T₃ − T₂), q_çıkış = c_v(T₄ − T₁). {{neden: Sabit hacimli ısı geçişlerinde c_v ile sıcaklık farkını çarp}}
- **η_Otto = 1 − 1/r^(k−1)**: yalnızca sıkıştırma oranına bağlı. r = 8 ⇒ **%56,5**. {{neden:  ¦  ¦ Hava için k ve verilen r değerini Otto verimine koy}}
- r artırılamaz çünkü **vuruntu** (erken tutuşma) oluşur; tipik r = 8–12.

Örnek: P₁ = 100 kPa, T₁ = 300 K, r = 8, q_giriş = 800 kJ/kg ⇒ T₂ ≈ 689,2 K, P₂ ≈ 1838 kPa; T₃ ≈ 1803 K, P₃ ≈ 4809 kPa;
T₄ ≈ 785 K; q_çıkış ≈ 348,2; w_net ≈ **451,8 kJ/kg**; η ≈ 0,565; MEP = 451,8/(0,861 − 0,1076) ≈ **600 kPa**. {{neden:  ¦ İzantropik sıkıştırma bağıntılarıyla T₂ ve P₂ değerlerini yaz ¦ Sabit hacimli ısı girişinden T₃'ü, ideal gazdan P₃'ü yaz ¦ İzantropik genleşme bağıntısında sıkıştırma oranıyla T₄'ü yaz ¦ Sabit hacimli ısı atımında c_v ile sıcaklık farkını çarp ¦ Giren ısıdan atılan ısıyı çıkararak net işi yaz ¦ Net işi giren ısıya oranlayarak ısıl verimi yaz ¦ Net işi v₁ ile v₂ farkına bölerek MEP değerini yaz}}

## 3. Diesel çevrimi (sıkıştırma ateşlemeli)

Otto'dan farkı: ısı **sabit basınçta** verilir (2–3). **Kesme (kesilme) oranı r_c = v₃/v₂**.
- q_giriş = c_p(T₃ − T₂), q_çıkış = c_v(T₄ − T₁). {{neden: Isı girişi sabit basınçta c_p ile, çıkışı sabit hacimde c_v ile yazılır}}
- **η_Diesel = 1 − (1/r^(k−1))·[(r_cᵏ − 1)/(k(r_c − 1))]**. Köşeli parantez > 1 ⇒ **aynı r için Otto daha verimli**. {{neden:  ¦ Kesme oranı birden büyük olduğundan parantez içi birden büyüktür ¦ Birden çıkarılan terim büyüdüğü için Diesel verimi düşer}}
- Ama dizel motorlar çok daha yüksek r (14–22) ile çalışabilir (yalnızca hava sıkıştırılır) ⇒ pratikte daha verimlidir.

Örnek: r = 18, r_c = 2, T₁ = 300 K ⇒ T₂ ≈ 953,3 K, T₃ ≈ 1906,6 K, T₄ ≈ 791,7 K; q_giriş ≈ 958,1; w_net ≈ 605,0 kJ/kg;
**η ≈ %63,2** (aynı r ile Otto: %68,5). {{neden:  ¦ İzantropik sıkıştırma, sabit basınçlı ve izantropik genleşmeyle sıcaklıkları yaz ¦ Sabit basınçlı ısı girişinde c_p ile sıcaklık farkını çarp ¦ Giren ısıdan sabit hacimde atılan ısıyı çıkar ¦ Net işi giren ısıya bölerek Diesel verimini yaz}}

## 4. Brayton çevrimi (gaz türbinleri)

1–2 izantropik sıkıştırma (kompresör) → 2–3 **sabit basınçta** ısı girişi (yanma odası) → 3–4 izantropik genleşme (türbin) →
4–1 sabit basınçta ısı atılması.
- **Basınç oranı r_p = P₂/P₁**. **η_Brayton = 1 − 1/r_p^((k−1)/k)**. {{neden:  ¦ İzantropik sıcaklık oranlarını ısıl verim ifadesinde yerine koy}}
- w_K = c_p(T₂ − T₁), w_T = c_p(T₃ − T₄), w_net = w_T − w_K. {{neden: Adyabatik kompresör ve türbin işlerini entalpi farkından c_pΔT ile yaz}}
- **Geri iş oranı** r_bw = w_K/w_T: gaz türbinlerinde büyüktür (%40–80); buhar santrallerinde çok küçük.
- T₁ ve T₃ sabitken net iş, **r_p,opt = (T₃/T₁)^(k/(2(k−1)))** oranında en büyüktür; bu durumda T₂ = T₄ = √(T₁T₃). Örnek: (1300/300)^1,75 ≈ 13,0 ⇒ w_net ≈ 352,8 kJ/kg. {{neden: Net işin basınç oranına göre türevini sıfırla ¦ Sıcaklık oranını verilen üsle yükselt ¦ Bulunan basınç oranıyla türbin işinden kompresör işini çıkar}}
- Türbin giriş sıcaklığı (T₃) malzeme dayanımıyla sınırlıdır.

Örnek: T₁ = 300 K, T₃ = 1300 K, r_p = 8 ⇒ T₂ ≈ 543,4 K, T₄ ≈ 717,7 K; w_K ≈ 244,7, w_T ≈ 585,3, w_net ≈ **340,6 kJ/kg**;
r_bw ≈ 0,418; **η ≈ %44,8**. 100 MW için ṁ ≈ 294 kg/s. {{neden:  ¦ İzantropik basınç-sıcaklık bağıntısıyla kompresör ve türbin çıkış sıcaklıklarını yaz ¦ Sıcaklık farklarını c_p ile çarpıp türbin işinden kompresör işini çıkar ¦ Kompresör işini türbin işine bölerek geri iş oranını yaz ¦ Net işi giren ısıya böl ya da r_p formülünü kullan ¦ İstenen net gücü birim kütlenin net işine böl}}

**Gerçek çevrim** (η_K = 0,80, η_T = 0,85): w_K ≈ 305,8, w_T ≈ 497,5 ⇒ w_net ≈ 191,7 kJ/kg; T₂a ≈ 604 K;
η ≈ **%27,4**. Tersinmezlikler gaz türbininde büyük etki yapar, çünkü geri iş oranı yüksektir. {{neden: İdeal w_K'yi η_K'ye böl, ideal w_T'yi η_T ile çarp ¦ Gerçek türbin işinden gerçek kompresör işini çıkar ¦ Gerçek kompresör işini c_p'ye bölüp T₁'e ekle ¦ Gerçek net işi yeni giren ısıya oranla}}

## 5. Rejeneratörlü Brayton çevrimi

T₄ > T₂ ise türbin çıkışındaki sıcak gaz, kompresör çıkışındaki havayı yanma odasından önce ısıtmak için kullanılır
(**rejeneratör/ısı değiştirici**). Gerekli yakıt azalır, net iş değişmez ⇒ verim artar.
- **Etkinlik ε = (T₅ − T₂)/(T₄ − T₂)** (T₅: rejeneratör çıkışındaki hava).
- İdeal rejeneratörlü (ε = 1, soğuk hava standardı): **η = 1 − (T₁/T₃)·r_p^((k−1)/k)**. Örnekte: 1 − (300/1300)·1,811 ≈ **%58,2**. {{neden:  ¦ Önceki örneğin sıcaklık ve basınç oranı değerlerini yerine koy}}
- Gerçek örnekte (ε = 0,8): T₅ ≈ 765 K, q_giriş ≈ 537,8 ⇒ η ≈ **%35,6** (rejeneratörsüz %27,4). {{neden: Rejeneratör etkinliğinden T₅'i, sıcaklık farkından q_giriş değerini yaz ¦ Değişmeyen net işi azalan giren ısıya böl}}
- Düşük basınç oranlarında daha etkilidir; yüksek r_p'de T₂ > T₄ olabilir ve rejenerasyon imkânsızlaşır.

## Sınavda nasıl çıkar?

- Hava standardı varsayımları; sıkıştırma oranı, kesme oranı, MEP.
- Otto/Diesel: hal sıcaklıkları/basınçları, ısılar, net iş, verim; karşılaştırma.
- Brayton: kompresör/türbin işi, geri iş oranı, verim, kütle debisi; izantropik verimlerle gerçek çevrim.
- Rejenerasyon: etkinlik ve verim artışı.
