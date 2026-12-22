# Entropi I

İkinci yasa sözel ifadelerle başladı; şimdi onu **sayısal** bir araca dönüştürüyoruz: **entropi**. Entropi, tersinmezliklerin
ölçüsüdür. Bir sürecin mümkün olup olmadığını, ne kadar "kayıplı" olduğunu entropi dengesiyle bulabiliriz.

## 1. Clausius eşitsizliği

Herhangi bir çevrim için: **∮ δQ/T ≤ 0** (T: ısının geçtiği sınırın mutlak sıcaklığı).
- = 0: içten tersinir çevrim; < 0: tersinmez çevrim; > 0: **imkânsız**.
- Örnek: 600 K'den 1000 kJ alıp 300 K'ye 600 kJ atan makine: 1000/600 − 600/300 = −0,333 < 0 ⇒ mümkün (tersinmez). {{neden: Çevrim boyunca ısı bölü sıcaklık toplamını al ¦ Clausius toplamı negatif olduğundan süreç tersinmez biçimde gerçekleşebilir}}
  Aynı makine 400 kJ atsaydı: 1,667 − 1,333 = +0,333 > 0 ⇒ **imkânsız** (η = %60 > η_Carnot = %50). {{neden: Çevrim boyunca ısı bölü sıcaklık toplamını al ¦ Clausius toplamı pozitif olduğundan ikinci yasaya aykırıdır}}

## 2. Entropinin tanımı

İçten tersinir süreçte ∮(δQ/T)_iç,tr = 0 olduğundan δQ/T bir **özelliğin** diferansiyelidir:
**dS = (δQ/T)_iç,tr** ⇒ ΔS = S₂ − S₁ = ∫(δQ/T)_iç,tr. Birim: kJ/K (özgül: s, kJ/kg·K). {{neden:  ¦ İki hal arasında dS ifadesinin integralini al}}
- Entropi bir **özelliktir**: değişimi yalnızca uç hallere bağlıdır, süreç tersinmez olsa da aynıdır.
- **İçten tersinir izotermal ısı geçişi**: **ΔS = Q/T₀**. Örnek: 500 K'deki depo 500 kJ ısı alırsa ΔS = +1 kJ/K. {{neden: Sıcaklık sabit olduğundan T₀ integral dışına çıkar ¦ Alınan ısıyı sabit depo sıcaklığına böl}}
- Faz değişimi (sabit T, P): Δs = h_fg/T = s_fg. 150 °C'de: 2113,7/423,15 ≈ 4,995 kJ/kg·K (tablo s_fg ile aynı). {{neden: Sabit sıcaklıkta gizli ısıyı mutlak sıcaklığa böl ¦ Tablodan h_fg değerini alıp Kelvin sıcaklığına böl}}

## 3. Entropi artışı ilkesi

Kapalı bir sistem için: **S₂ − S₁ = ∫δQ/T + S_üretim**, **S_üretim ≥ 0**.
Yalıtılmış sistem (veya sistem + çevre): **ΔS_yalıtılmış = S_üretim ≥ 0**. {{neden:  ¦ Isı geçişi olmadığından integral terimi sıfırlanır}}
- **S_üretim > 0**: tersinmez; **= 0**: tersinir; **< 0**: imkânsız.
- Bir sistemin entropisi **azalabilir** (ısı atarsa); ama sistem + çevrenin toplam entropisi azalamaz.
- Entropi korunmaz; **üretilir**.

Örnek (ısı geçişi): 1000 kJ ısı 800 K'deki depodan 500 K'deki depoya geçiyor:
ΔS₁ = −1000/800 = −1,25; ΔS₂ = +1000/500 = +2 ⇒ **S_üretim = 0,75 kJ/K**. Sıcaklık farkı ne kadar büyükse üretim o kadar büyük. {{neden: Verilen ısıyı negatif alarak sıcak depo sıcaklığına böl ¦ Alınan ısıyı pozitif alarak soğuk depo sıcaklığına böl ¦ İki deponun entropi değişimlerini topla}}

Örnek (buz): 1 kg buz 0 °C'de 25 °C'lik odada eriyor (h_if = 333,7 kJ/kg): ΔS_buz = 333,7/273,15 = 1,2217;
ΔS_oda = −333,7/298,15 = −1,1192 ⇒ **S_üretim ≈ 0,102 kJ/K**. {{neden: Erime ısısını buzun Kelvin sıcaklığına böl ¦ Odanın verdiği ısıyı negatif alıp oda sıcaklığına böl ¦ Buz ve odanın entropi değişimlerini topla}}

## 4. Saf maddelerin entropi değişimi

Tablolardan: doymuş karışım için **s = s_f + x·s_fg**; kızgın buhar tablosunda s; sıkıştırılmış sıvı s ≈ s_f@T.
ΔS = m(s₂ − s₁). {{neden: Basınç etkisi küçük olduğundan aynı sıcaklıktaki doymuş sıvı değerini al ¦ Özgül entropi değişimini kütleyle çarp}}

Örnek (rijit tank, 5. haftadaki): 0,417 kg buhar 200 kPa, 250 °C (s₁ = 7,7100) → 100 °C, x = 0,717
(s₂ = 1,3072 + 0,717·6,0469 ≈ 5,643). ΔS_sis = 0,417·(5,643 − 7,710) ≈ **−0,862 kJ/K**. 340 kJ ısı 25 °C'lik çevreye
atılırsa ΔS_çevre = 340/298,15 ≈ 1,141 ⇒ **S_üretim ≈ 0,279 kJ/K** > 0. {{neden: Tablodan s₁ değerini oku, kuruluk derecesiyle s₂ değerini yaz ¦ Özgül entropi farkını buhar kütlesiyle çarp ¦ Çevreye atılan ısıyı çevrenin Kelvin sıcaklığına böl ¦ Sistem ve çevrenin entropi değişimlerini topla}}

## 5. İzantropik süreçler

**s₁ = s₂**: entropisi sabit süreç. **Tersinir + adyabatik ⇒ izantropik**. (İzantropik bir süreç tersinir-adyabatik olmak
zorunda değildir ama mühendislikte genellikle öyle kabul edilir.)
Türbin, kompresör, pompa, lüle gibi adyabatik cihazların **ideal modeli** izantropik süreçtir. {{neden:  ¦  ¦ Isı geçişi ve entropi üretimi sıfır olduğundan entropi değişmez}}

Örnek (türbin): 2 MPa, 400 °C (h₁ = 3248,4, s₁ = 7,1292) buhar izantropik olarak 15 kPa'ya genleşiyor (s_f = 0,7549,
s_fg = 7,2522; h_f = 225,94, h_fg = 2372,3): x₂ = (7,1292 − 0,7549)/7,2522 ≈ 0,879; h₂ ≈ 2311,1 ⇒ w_s ≈ **937,2 kJ/kg**. {{neden: İzantropik koşulda s₂ yerine s₁ koyup kuruluk derecesini çöz ¦ Doymuş karışım entalpisi formülünde x₂ değerini yerine koy ¦ Adyabatik türbin enerji dengesinden h₁ ve h₂ farkını al}}

## 6. T-s ve h-s diyagramları

- İçten tersinir süreçte **δQ = T dS** ⇒ **T-s diyagramında eğrinin altındaki alan ısı geçişidir**. {{neden: Entropi tanımında iki tarafı T ile çarp ¦ δQ ifadesinin integrali T-s eğrisi altındaki alana karşılık gelir}}
- Çevrimde T-s diyagramında çevrelenen alan net ısı = net iş. Carnot çevrimi T-s diyagramında **dikdörtgendir**.
- İzantropik süreç: düşey çizgi; izotermal: yatay çizgi.
- **h-s (Mollier) diyagramı**: türbin, kompresör, lüle analizinde kullanılır; düşey mesafe Δh (iş), yatay mesafe Δs
  (tersinmezlik).

## 7. Entropinin anlamı

Mikroskobik olarak entropi **moleküler düzensizliğin** ölçüsüdür (Boltzmann: S = k ln W). Gaz > sıvı > katı. Isı geçişi entropi
taşır; iş taşımaz. **Üçüncü yasa**: mutlak sıfırda saf kristal maddenin entropisi sıfırdır.

## Sınavda nasıl çıkar?

- Clausius eşitsizliği ile çevrim değerlendirme.
- Depolar arası ısı geçişinde entropi üretimi; erime, karışma gibi süreçler.
- Tablolarla ΔS; sistem + çevre için S_üretim.
- İzantropik genleşme/sıkıştırma: son hal ve iş; T-s diyagramı yorumları.
