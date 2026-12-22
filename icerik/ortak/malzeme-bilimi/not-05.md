# Difüzyon

Difüzyon, atomların malzeme içinde ısıl titreşimle yer değiştirerek taşınmasıdır. Çeliğin yüzeyini sertleştirmek
(sementasyon), yarı iletkene katkı atomu yerleştirmek, kaynak ve sinterleme, hatta korozyon ve yüksek sıcaklıkta sürünme
difüzyonla ilgilidir. Bu hafta difüzyonun **mekanizmalarını**, **Fick yasalarını** ve **sıcaklık etkisini** öğreniyor;
akı, derişim ve süre hesaplıyoruz.

## 1. Difüzyon nedir

- **Kendi kendine difüzyon (self-diffusion)**: saf metalde aynı tür atomların yer değiştirmesi; derişim değişmediği için
  ancak izotop izleyiciyle gözlenir.
- **Ara difüzyon (interdiffusion)**: iki farklı metal temas edince atomlar yüksek derişimden düşük derişime doğru net
  olarak taşınır (ör. Cu–Ni difüzyon çifti).

Bir atomun yer değiştirebilmesi için iki şart gerekir: (1) yanında **boş bir yer** olmalı, (2) atom komşularını itip
geçebilecek **enerjiye (aktivasyon enerjisi)** sahip olmalıdır. Enerji ısıl titreşimden gelir; bu yüzden difüzyon
sıcaklıkla hızla artar.

## 2. Mekanizmalar

- **Boşluk difüzyonu**: atom komşu bir boşluğa atlar; boşluk ters yöne gitmiş olur. Kendi kendine difüzyon ve yer alan
  (substitutional) çözünen atomlar (Zn'nin Cu içinde difüzyonu gibi) bu yolla hareket eder. Hızı boşluk derişimine bağlıdır.
- **Arayer difüzyonu**: küçük atomlar (H, C, N, O) bir arayer boşluğundan diğerine atlar. Arayer boşlukları çok sayıda ve
  çoğu boştur, atomlar küçüktür ⇒ **arayer difüzyonu, boşluk difüzyonundan çok daha hızlıdır.**

## 3. Fick'in birinci yasası (kararlı hal)

**Difüzyon akısı** J: birim zamanda birim alandan geçen kütle (ya da atom sayısı), birimi kg/(m²·s) veya atom/(m²·s).

**J = −D · (dC/dx)** {{neden: -}}

- D: **difüzyon katsayısı** (m²/s), C: derişim (kg/m³), x: konum (m).
- Eksi işareti: atomlar **derişimin azaldığı yöne** akar.
- **Kararlı hal**: akı ve derişim profili zamanla değişmez; profil doğrusal olur ve dC/dx ≈ ΔC/Δx kullanılır.

**Örnek (çelik levhadan karbon geçişi)**: 5 mm kalınlıktaki demir levhanın bir yüzünde karbon derişimi 1,2 kg/m³, diğer
yüzünde 0,8 kg/m³ tutuluyor; D = 3×10⁻¹¹ m²/s.
J = D·ΔC/Δx = 3×10⁻¹¹ · (1,2 − 0,8)/(5×10⁻³) = **2,4×10⁻⁹ kg/(m²·s)**. {{neden: Kalınlığı metreye çevirip D ve derişim farkıyla Fick'in birinci yasasında yerine koy}}

Uygulama: gaz saflaştırma (paladyum zardan hidrojen geçişi) kararlı hal difüzyonudur.

## 4. Fick'in ikinci yasası (kararsız hal)

Çoğu uygulamada derişim zamanla değişir: **∂C/∂t = D · ∂²C/∂x²** (D sabit kabul edilir).

**Yarı sonsuz katı** (difüzyon mesafesi parçanın kalınlığından çok küçük), yüzey derişimi C_s sabit, başlangıç derişimi
C₀ düzgün ise çözüm:

**(C_x − C₀)/(C_s − C₀) = 1 − erf( x / (2√(Dt)) )**

- C_x: t süre sonra x derinliğindeki derişim; erf: **hata fonksiyonu** (tablodan okunur).
- Bazı erf değerleri: erf(0,2) = 0,2227; erf(0,4) = 0,4284; erf(0,5) = 0,5205; erf(0,6) = 0,6039; erf(0,8) = 0,7421;
  erf(1,0) = 0,8427. Ara değerler doğrusal enterpolasyonla bulunur.

**Pratik sonuç**: belirli bir derişime ulaşılan derinlik için x/(2√(Dt)) sabit kalır ⇒ **x²/(Dt) = sabit**. {{neden:  ¦ İki tarafın karesini alıp sabit katsayıyı birleştir}}
- Aynı sıcaklıkta derinliği **iki katına** çıkarmak **dört kat** süre ister.
- Aynı profil farklı sıcaklıkta: **D₁t₁ = D₂t₂**.
- Kaba difüzyon mesafesi: **x ≈ √(Dt)**.

**Örnek (sementasyon süresi)**: C₀ = %0,25 C olan çelik, yüzey derişimi %1,20 C tutulan ortamda karbürleniyor.
0,5 mm derinlikte %0,80 C isteniyor; D = 1,6×10⁻¹¹ m²/s.
(0,80 − 0,25)/(1,20 − 0,25) = 0,5789 = 1 − erf(z) ⇒ erf(z) = 0,4211 ⇒ z ≈ 0,392.
z = x/(2√(Dt)) ⇒ t = x²/(4Dz²) = (5×10⁻⁴)²/(4·1,6×10⁻¹¹·0,392²) ≈ 2,54×10⁴ s ≈ **7,0 saat**. {{neden:  ¦ Fick'in ikinci yasası çözümünde başlangıç, yüzey ve hedef derişimleri yerine koy ¦ Hata fonksiyonu erf(z) terimini yalnız bırak ¦ Hata fonksiyonu tablosundan z değerini oku ¦  ¦ İki tarafın karesini alıp t değerini çek, x değerini metreye çevir}}

**Karbon kaybı (dekarbürizasyon)**: yüzey derişimi sıfıra düşerse çözüm C_x = C₀·erf(x/(2√(Dt))) olur.

## 5. Sıcaklığın etkisi (Arrhenius)

**D = D₀ · exp(−Q_d/(RT))** {{neden: -}}

- D₀: sıcaklıktan bağımsız ön çarpan (m²/s), Q_d: **difüzyon aktivasyon enerjisi** (J/mol), R = 8,314 J/(mol·K), T kelvin.
- Logaritma alınırsa: **ln D = ln D₀ − (Q_d/R)·(1/T)** ⇒ ln D'nin 1/T'ye karşı grafiği **doğrudur**, eğimi −Q_d/R. {{neden: Arrhenius bağıntısının iki tarafının doğal logaritmasını al ¦ Doğrusal denklem biçiminden eğimi oku}}
- İki sıcaklıktaki D biliniyorsa: **Q_d = R · ln(D₂/D₁) / (1/T₁ − 1/T₂)**.

**Örnek (γ-demirde karbon)**: D₀ = 2,3×10⁻⁵ m²/s, Q_d = 148 kJ/mol alınırsa
- 900 °C (1173 K): D ≈ 5,9×10⁻¹² m²/s {{neden: Sıcaklığı Kelvin'e çevirip Arrhenius bağıntısında yerine koy}}
- 1000 °C (1273 K): D ≈ 1,94×10⁻¹¹ m²/s {{neden: Sıcaklığı Kelvin'e çevirip Arrhenius bağıntısında yerine koy}}
100 °C'lik artış D'yi yaklaşık 3,3 kat artırır. Bu yüzden aynı derinliği 1000 °C'de 900 °C'ye göre yaklaşık 3,3 kat
kısa sürede elde ederiz.

**D'yi etkileyen etkenler**
- **Sıcaklık**: en güçlü etken (üstel).
- **Difüzlenen atom ve ana kafes**: küçük arayer atomları hızlı; Q_d küçük olan sistemde D büyük. Açık (BCC) kafeste
  arayer difüzyonu sık paketli (FCC) kafese göre daha kolaydır.
- **Kısa devre yolları**: tane sınırları, dislokasyonlar ve yüzeyler boyunca difüzyon, kafes içinden daha hızlıdır
  (daha düşük aktivasyon enerjisi). İnce taneli malzemede düşük sıcaklıkta difüzyon görece artar.

## 6. Uygulamalar

- **Sementasyon (karbürleme)**: düşük karbonlu çeliğin yüzeyine yüksek sıcaklıkta (γ bölgesi, ~900–950 °C) karbon
  difüzlenir; su verme ile sert, aşınmaya dayanıklı yüzey ve tok bir çekirdek elde edilir (dişliler, miller).
- **Nitrürleme**: azot difüzyonuyla yüzey sertleştirme (daha düşük sıcaklıkta).
- **Yarı iletken katkılama**: silisyuma B veya P difüzlenir; önce yüzeye sabit derişimle **ön çökeltme**, sonra
  **sürme (drive-in)** ısıl işlemiyle atomlar daha derine yayılır.

## Özet

- Mekanizmalar: boşluk (yer alan atomlar) ve arayer (küçük atomlar, çok daha hızlı).
- Fick I: J = −D dC/dx (kararlı hal, doğrusal profil).
- Fick II (yarı sonsuz, C_s sabit): (C_x − C₀)/(C_s − C₀) = 1 − erf(x/2√(Dt)); x²/Dt sabit, D₁t₁ = D₂t₂.
- Arrhenius: D = D₀ exp(−Q_d/RT); ln D – 1/T grafiğinin eğimi −Q_d/R.
- Uygulamalar: sementasyon, nitrürleme, yarı iletken katkılama.
