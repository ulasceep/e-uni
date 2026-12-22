# Şekil Değiştirme ve Malzeme Davranışı

Gerilme tek başına yetmez: bir köprü kirişi kırılmasa bile fazla sehim yaparsa, bir mil akmasa bile çok burulursa işlevini
yitirir. Bu hafta **şekil değiştirmeyi**, gerilme ile şekil değiştirme arasındaki ilişkiyi (**Hooke yasası**) ve malzeme
sabitlerini (E, ν, G) inceliyoruz.

## 1. Normal şekil değiştirme

Bir çubuğun ilk boyu L, uzaması δ ise **ortalama normal şekil değiştirme (birim uzama)**:

**ε = δ/L**   (boyutsuz; çoğunlukla mm/mm, µε = 10⁻⁶ ya da % olarak verilir)

- Uzama (+), kısalma (−).
- Örnek: 2 m'lik çubuk 1,2 mm uzarsa ε = 1,2/2000 = **600×10⁻⁶ = 600 µε**.
- Bir noktadaki şekil değiştirme: ε = lim Δδ/ΔL = dδ/dx (yük boyunca değişiyorsa).

## 2. Kayma şekil değiştirmesi

Başlangıçta birbirine dik iki doğru arasındaki açının değişimi (radyan): **γ**.
- Örnek: 200 mm yüksekliğindeki bir blokun üst yüzü yatayda 0,5 mm kayarsa γ ≈ tanγ = 0,5/200 = **0,0025 rad**.

## 3. Gerilme–şekil değiştirme diyagramı

Çekme deneyinden elde edilir (Malzeme Bilimi dersinde ayrıntılı işlendi):
- **Orantı sınırı**: σ–ε doğrusal; **elastik sınır**: yük kalkınca eski hâline döner.
- **Akma noktası** σ_y: belirgin akma yoksa **%0,2 öteleme** yöntemi.
- **Pekleşme** ve **çekme dayanımı** σ_u; ardından **boyun verme** ve kopma.
- **Sünek** malzemeler (yumuşak çelik, Al) kopmadan önce büyük plastik şekil değiştirir; **gevrek** malzemeler (dökme
  demir, beton, cam) neredeyse doğrusal bölgeden kopar ve basmaya çekmeden çok dayanıklıdır.
- **Rezilyans modülü** (elastik enerji yoğunluğu): u_r = σ_y²/(2E). Örnek: σ_y = 250 MPa, E = 200 GPa ⇒ u_r ≈ 0,156 MJ/m³. {{neden:  ¦  ¦ Akma gerilmesi ve elastisite modülünü rezilyans formülüne yerleştir}}
- **Tokluk modülü**: kopmaya kadar eğri altındaki alan.

## 4. Hooke yasası

Doğrusal elastik bölgede:

**σ = E·ε**   ve   **τ = G·γ** {{neden: Elastik bölgede gerilme ile şekil değiştirme doğrusal orantılıdır}}

- E: elastisite (Young) modülü, G: kayma modülü. Tipik değerler: çelik E ≈ 200 GPa, G ≈ 77 GPa; Al E ≈ 70 GPa; {{neden: -}}
  bakır ≈ 110–120 GPa; beton ≈ 25–30 GPa; ahşap (lif yönü) ≈ 10–12 GPa.
- E'nin deneyle bulunması: d = 10 mm, ölçüm boyu 50 mm, P = 10 kN'da uzama 0,03 mm ⇒ σ = 127,3 MPa, ε = 6×10⁻⁴ ⇒
  E ≈ **212 GPa**. {{neden: -}}
- E, malzemenin **rijitliğini** gösterir; dayanımla karıştırılmamalı (ısıl işlem çeliğin σ_y'sini değiştirir, E'sini
  neredeyse değiştirmez).

## 5. Poisson oranı

Çekilen bir çubuk uzarken enine daralır. Enine ve boyuna şekil değiştirme oranı:

**ν = −ε_enine/ε_boyuna** {{neden: Enine ve boyuna şekil değiştirmelerin ters işaretli oranı tanımlanır}}

- Metallerde ν ≈ 0,25–0,35; kauçukta ≈ 0,5 (hacim sabit); mantarda ≈ 0.
- Örnek: d = 20 mm çelik çubuk (E = 200 GPa, ν = 0,3), P = 40 kN ⇒ σ = 127,3 MPa, ε_x = 6,37×10⁻⁴, {{neden:  ¦ Normal gerilmeyi bulup Hooke yasasıyla boyuna şekil değiştirmeyi çıkar}}
  ε_enine = −1,91×10⁻⁴ ⇒ çap **0,0038 mm** azalır. {{neden: Poisson oranı tanımıyla boyuna şekil değiştirmeden enine değere geç ¦ Enine şekil değiştirmeyi başlangıç çapıyla çarp}}

## 6. Genelleştirilmiş Hooke yasası (üç eksenli)

İzotrop, doğrusal elastik malzemede süperpozisyonla:

- ε_x = [σ_x − ν(σ_y + σ_z)]/E {{neden: Üç eksendeki normal gerilmelerin x yönündeki etkilerini süperpoze et}}
- ε_y = [σ_y − ν(σ_z + σ_x)]/E {{neden: Üç eksendeki normal gerilmelerin y yönündeki etkilerini süperpoze et}}
- ε_z = [σ_z − ν(σ_x + σ_y)]/E {{neden: Üç eksendeki normal gerilmelerin z yönündeki etkilerini süperpoze et}}
- γ_xy = τ_xy/G, γ_yz = τ_yz/G, γ_zx = τ_zx/G {{neden: Her kayma gerilmesini kayma modülüne bölerek kayma açısını yaz}}

Örnek: E = 200 GPa, ν = 0,3, σ_x = 100 MPa, σ_y = −50 MPa, σ_z = 0 ⇒ ε_x = 5,75×10⁻⁴, ε_y = −4,0×10⁻⁴, ε_z = −7,5×10⁻⁵. {{neden:  ¦ Verilen gerilmeleri üç eksenli Hooke yasası denklemlerine yerleştir}}

**Hacimsel şekil değiştirme (dilatasyon)**: e = ΔV/V ≈ ε_x + ε_y + ε_z = (1 − 2ν)(σ_x + σ_y + σ_z)/E. Yukarıdaki örnekte
e = 1,0×10⁻⁴; 50 mm'lik küpte ΔV = 12,5 mm³. {{neden: Üç eksendeki uzamaları toplayıp Hooke yasasıyla gerilmelere bağla ¦ Önceki örnekteki üç normal şekil değiştirmeyi topla ¦ Hacimsel şekil değiştirmeyi küpün başlangıç hacmiyle çarp}}
- **Hacim modülü**: hidrostatik basınç p altında e = −p/K, **K = E/[3(1 − 2ν)]** (çelik ≈ 167 GPa). ν < 0,5 olmalıdır. {{neden: Eşit üç eksenli basıncı dilatasyon denklemine koyarak K tanımını çıkar ¦ Hacim modülünün pozitif kalması için payda sıfırdan büyük olmalı}}

## 7. E, G ve ν arasındaki ilişki

İzotrop malzemelerde yalnız iki sabit bağımsızdır:

**G = E/[2(1 + ν)]** {{neden: İzotropik malzemede elastik sabitler arasındaki bağıntıyı yaz}}

Örnek: çelik E = 200 GPa, ν = 0,3 ⇒ G ≈ **76,9 GPa**. {{neden:  ¦ Elastisite modülü ve Poisson oranını G bağıntısına yerleştir}}

## 8. Kayma örneği: elastomer mesnet

Köprü mesnetlerinde kullanılan kauçuk yastık (G ≈ 0,9 MPa), 150 mm × 100 mm, kalınlık 40 mm; üst yüze 3 kN yatay kuvvet ⇒
τ = 3000/15 000 = 0,2 MPa, γ = τ/G ≈ 0,222 rad, yatay yerdeğiştirme δ ≈ hγ ≈ **8,9 mm**. {{neden: Sırasıyla kayma gerilmesi, Hooke yasasıyla kayma açısı ve yerdeğiştirme bulunur}}

## Özet

- ε = δ/L, γ = açı değişimi (rad).
- Hooke: σ = Eε, τ = Gγ; ν = −ε_enine/ε_boyuna; G = E/[2(1 + ν)]. {{neden: -}}
- Üç eksenli Hooke: ε_x = [σ_x − ν(σ_y + σ_z)]/E; dilatasyon e = (1 − 2ν)Σσ/E; K = E/[3(1 − 2ν)]. {{neden: -}}
- Sünek/gevrek davranış, akma, çekme dayanımı; rezilyans u_r = σ_y²/(2E).
