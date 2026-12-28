# Burulma II

Geçen hafta tek bir mildeki torkun dengeden bulunabildiği durumları çözdük. Bu hafta **statikçe belirsiz** burulma
problemlerini, **gerilme yığılmasını**, **dairesel olmayan** ve **ince cidarlı kapalı** kesitleri ve burulmada
**plastik** davranışa girişi ele alıyoruz.

## 1. Statikçe belirsiz burulma

Mesnet ya da eleman sayısı denge denklemlerinden fazlaysa yine üç adım uygulanır: **denge**, **uygunluk**, **tork–açı
ilişkisi φ = TL/(GJ)**.

- **İki ucu ankastre mil, ara noktada T₀**: A'dan a, B'den b uzaklıkta. Denge: T_A + T_B = T₀. Uygunluk: C'nin dönmesi
  iki taraftan aynı ⇒ T_Aa/(GJ) = T_Bb/(GJ) (aynı kesit) ⇒ **T_A = T₀b/L, T_B = T₀a/L**.
  Örnek: T₀ = 3 kN·m, a = 0,4 m, b = 0,6 m ⇒ T_A = 1,8 kN·m, T_B = 1,2 kN·m. {{neden: Mildeki dış ve tepki momentlerini dengele ¦ Uygulama noktasındaki dönme açısını iki mesnetten eşit yaz ¦ Dönme açısını her iki parça için formülle ifade et ¦ Moment dengesi ve açı eşitliğini birlikte çözerek tepkileri çıkar ¦  ¦ Verilen değerleri bulunan mesnet tepkisi formüllerine yerleştir}}
- Kesitler farklıysa: T_A/T_B = (J_A/a)/(J_B/b), yani **burulma rijitliği k = GJ/L** ile orantılı paylaşım.
  Örnek: AC (d = 50 mm, 0,5 m), CB (d = 40 mm, 0,5 m), T₀ = 4 kN·m ⇒ T_A ≈ 2,84, T_B ≈ 1,16 kN·m; τ_AC ≈ 116 MPa,
  τ_CB ≈ 92 MPa. {{neden:  ¦ Moment dengesi ve dönme açısı eşitliğinden mesnet tepkilerini çöz ¦ Bulunan bölge momentlerini her kesitin burulma formülüne yerleştir}}
- **Kompozit mil** (iç çekirdek + dış boru, birbirine kaynaklı): iki eleman aynı açıyla döner ⇒ T_i = T·(G_iJ_i)/Σ(GJ).
  Örnek: çelik çekirdek d = 40 mm (G = 80 GPa) + Al boru 60/40 mm (G = 28 GPa), T = 3 kN·m ⇒ T_s ≈ 1,24 kN·m
  (τ ≈ 98,6 MPa), T_a ≈ 1,76 kN·m (τ ≈ 51,8 MPa). {{neden: Eşit dönme açısı koşuluyla toplam momenti GJ oranında paylaştır ¦  ¦ Her parçanın GJ değerini bulup paylaşım formülünde yerine koy}}

## 2. Burulmada gerilme yığılması

Kademeli millerde omuz (kesit değişimi), kama yuvası ve delikler yerel gerilmeyi artırır:

**τ_max = K·Tc/J**   (genellikle küçük çapa göre; K grafiklerden: D/d ve r/d'ye bağlı)

- Köşe yarıçapı (r) büyüdükçe K azalır. Örnek: d = 30 mm, T = 200 N·m, K = 1,5 ⇒ τ_max ≈ 56,6 MPa. {{neden:  ¦ Nominal burulma gerilmesini gerilme yığılma çarpanı K ile çarp}}
- Yorulmaya çalışan millerde (çoğu mil) bu yığılma çatlak başlangıcının ana nedenidir.

## 3. Dairesel olmayan dolu kesitler

Kesit **çarpılır** (düzlem kalmaz), dairesel mil formülleri geçersizdir. Dikdörtgen kesit (a ≥ b):

- **τ_max = T/(c₁ab²)** — uzun kenarın **ortasında** oluşur; köşelerde τ = 0. {{neden: -}}
- **φ = TL/(c₂ab³G)** {{neden: Dikdörtgen kesitli milin burulma açısı için c₂ katsayılı bağıntıyı yaz}}
- c₁, c₂ katsayıları a/b'ye bağlıdır (a/b = 1: c₁ = 0,208, c₂ = 0,1406; a/b = 2: 0,246 ve 0,229; a/b → ∞: 1/3).
- Örnek: 60 mm × 30 mm, T = 500 N·m ⇒ τ_max = 500 000/(0,246·60·30²) ≈ **37,6 MPa**. {{neden:  ¦ Kenar oranına uygun c₁ katsayısını seçip dikdörtgen kesit formülüne koy}}
- İnce **açık** kesitler (L, U, I profiller) burulmaya karşı **çok zayıftır** (≈ ab³/3 ile orantılı).

## 4. İnce cidarlı kapalı kesitler (Bredt formülleri)

Kapalı bir boru kesitinde (dairesel olması gerekmez) cidar boyunca **kayma akışı q = τ·t sabittir**:

- **q = T/(2A_m)**, **τ = T/(2tA_m)** (A_m: cidar **orta çizgisinin** çevrelediği alan)
- En büyük gerilme cidarın **en ince** olduğu yerdedir.
- Dönme açısı: **φ = (TL/(4A_m²G))·∮ds/t** (sabit t için ∮ds/t = s/t, s: orta çizgi çevresi).
- Örnek: orta çizgi boyutları 100 × 60 mm, t = 4 mm, T = 2 kN·m ⇒ A_m = 6000 mm², q ≈ 166,7 N/mm, τ ≈ **41,7 MPa**;
  L = 1 m, G = 80 GPa ⇒ φ ≈ 0,0139 rad. {{neden:  ¦ Orta çizgi alanından Bredt formülüyle kayma akışını ve gerilmeyi bul ¦  ¦ İnce cidarlı kapalı kesit dönme açısı bağıntısına değerleri yerleştir}}
- Dairesel ince boruya uygulanınca kesin çözüme yakın sonuç verir (cidar inceldikçe fark azalır).
- Kapalı kesit, aynı malzemeyle yapılmış **yarıklı (açık)** kesitten burulmada **çok daha rijit ve dayanımlıdır**.

## 5. Burulmada elastoplastik davranış (giriş)

Elastik–mükemmel plastik malzemede (τ_y'den sonra sabit gerilme) dolu dairesel mil:
- **Akma torku**: dış yüzey τ_y'ye ulaştığında T_y = τ_yJ/c = **πc³τ_y/2**.
- Tork arttıkça plastik bölge içeri ilerler; tüm kesit akınca **plastik tork T_p = (2/3)πc³τ_y = (4/3)T_y**.
- Örnek: d = 40 mm, τ_y = 150 MPa ⇒ T_y ≈ 1,88 kN·m, T_p ≈ 2,51 kN·m. {{neden:  ¦ Akma momentini elastik formülden, tam plastik momenti plastik katsayıyla bul}}
- Yük kaldırılınca elastik geri dönüş sonrası milde **artık gerilmeler** ve **kalıcı dönme** kalır.

## Özet

- Hiperstatik burulma: denge + uygunluk; ankastre–ankastre milde T_A = T₀b/L.
- Kompozit mil: tork GJ ile orantılı paylaşılır.
- Gerilme yığılması τ_max = KTc/J.
- Dikdörtgen kesit: τ_max = T/(c₁ab²), φ = TL/(c₂ab³G); ince açık kesitler zayıf.
- Bredt: q = T/(2A_m), τ = T/(2tA_m), φ = TL∮ds/t/(4A_m²G).
- Plastik tork T_p = (4/3)T_y.
