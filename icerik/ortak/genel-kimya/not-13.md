# Çözeltiler ve Fiziksel Özellikleri

Kışın yollara tuz serpilir, motor soğutma suyuna antifriz eklenir, serum %0,9'luk tuzlu sudur, deniz suyundan ters ozmozla
içme suyu elde edilir. Bütün bu uygulamalar çözeltilerin **derişime bağlı** (koligatif) özelliklerine dayanır. Bu hafta
**derişim birimlerini**, **çözünürlüğü** ve **Henry yasasını**, **Raoult yasasını** ve dört koligatif özelliği
(**buhar basıncı düşmesi**, **kaynama noktası yükselmesi**, **donma noktası düşmesi**, **ozmotik basınç**) öğreniyoruz.

## 1. Derişim birimleri

| Birim | Tanım | Sıcaklığa bağlı mı? |
|---|---|---|
| Kütle yüzdesi | m(çözünen)/m(çözelti) × 100 | hayır |
| Mol kesri x_A | n_A/n_toplam | hayır |
| **Molarite M** | n(çözünen)/V(çözelti, L) | evet (hacim değişir) |
| **Molalite m** | n(çözünen)/kg(çözücü) | hayır |
| ppm | kütle oranı × 10⁶ | hayır |

**Örnek:** 10,0 g glikoz (0,0555 mol) 250 g suda çözülürse molalite m = **0,222 mol/kg** olur.

**Dönüşüm örneği:** %37,0'lık HCl (d = 1,19 g/mL) için 1000 g çözelti temel alınır.
- HCl: 370 g = 10,15 mol. Su: 630 g = 34,97 mol. {{neden: HCl kütlesini mol kütlesine böl ¦ Su kütlesini mol kütlesine böl}}
- Molalite: 10,15/0,630 = **16,1 m**.
- Mol kesri: x(HCl) = **0,225**.
- Molarite: 12,1 M (önceki haftadan).

## 2. Çözünme süreci ve çözünürlük

- **"Benzer benzeri çözer"**: polar maddeler polar çözücüde, apolar maddeler apolar çözücüde çözünür.
- **Çözünme entalpisi** üç terimden oluşur: çözünen–çözünen ve çözücü–çözücü etkileşimlerini kırmak enerji ister, çözünen–çözücü
  etkileşimi kurmak enerji verir. Toplam endotermik (NH₄NO₃) ya da ekzotermik (NaOH) olabilir.
- **Katıların çözünürlüğü** çoğunlukla sıcaklıkla artar. **Gazların çözünürlüğü** ise sıcaklıkla **azalır** (ılık gazozun gazı
  kaçar; sıcak suda balıklar için daha az O₂ bulunur).
- **Henry yasası: C = k_H·P_gaz.** Gazın çözünürlüğü kısmi basıncıyla orantılıdır.
  Örnek: O₂ için k_H = 1,3 × 10⁻³ M/atm. Havada (P = 0,21 atm) C = 2,7 × 10⁻⁴ M ≈ **8,7 mg/L**.
  Gazoz kapağı açılınca CO₂ basıncı düşer ve gaz çıkar. Dalgıçlarda vurgun da aynı ilkeyle oluşur. {{neden:  ¦ Henry yasasıyla derişimi bulup O₂ mol kütlesiyle mg/L birimine çevir}}

## 3. Raoult yasası

**P_A = x_A·P°_A**: çözücünün buhar basıncı, mol kesriyle orantılı olarak düşer.
- **Uçucu olmayan çözünen** için ΔP = x_çözünen·P°_çözücü.
  Örnek: 25 °C'de 1,00 mol glikoz 9,00 mol suda çözülürse P = 0,900 × 23,8 = **21,4 mmHg** olur.
- **İki uçucu bileşen (ideal çözelti):** P_toplam = x_A·P°_A + x_B·P°_B. Buharda daha uçucu bileşen zenginleşir; ayrımsal
  damıtma bu ilkeye dayanır.
  Örnek: benzen (95,1 mmHg) ve toluen (28,4 mmHg) için x_bz = 0,40 alınırsa P = 38,0 + 17,0 = **55,1 mmHg**. Buharda
  y_bz = 38,0/55,1 = **0,69** olur.

## 4. Koligatif özellikler

Koligatif özellikler çözünenin **türüne değil, tanecik sayısına** bağlıdır.

- **Kaynama noktası yükselmesi:** **ΔT_k = i·K_k·m**. Su için K_k = 0,512 °C/m. {{neden: -}}
- **Donma noktası düşmesi:** **ΔT_d = i·K_d·m**. Su için K_d = 1,86 °C/m, benzen için 5,12 °C/m. {{neden: -}}
- **Ozmotik basınç:** **Π = i·M·R·T**. Çözücü yarı geçirgen zardan derişik tarafa geçer. Ozmotik basınçtan büyük bir basınç {{neden: -}}
  uygulanırsa akış tersine döner: **ters ozmoz** (deniz suyu arıtma).

**van 't Hoff faktörü i:** çözünen başına oluşan tanecik sayısıdır.
- Elektrolit olmayanlar için i = 1.
- NaCl için ideal değer 2, CaCl₂ için 3'tür.
- Gerçek değerler iyon eşleşmesi nedeniyle biraz düşüktür. Örnek: 0,100 m NaCl'de ölçülen ΔT_d = 0,348 °C ⇒ i = **1,87**. {{neden:  ¦ Donma noktası düşmesi bağıntısından van't Hoff faktörünü çek}}

**Mol kütlesi tayini:**
- **Donma noktasıyla:** 2,00 g bilinmeyen madde 25,0 g benzende çözülünce donma noktası 2,40 °C düşüyor.
  - m = 2,40/5,12 = 0,469 mol/kg. {{neden: Donma noktası düşmesini çözücünün K_d sabitine bölerek molaliteyi bul}}
  - n = 0,469 × 0,0250 = 0,01172 mol. {{neden: Molaliteyi kilogram cinsinden çözücü kütlesiyle çarp}}
  - M = **171 g/mol**. {{neden: Çözünen kütlesini bulunan mol sayısına böl}}
- **Ozmotik basınçla (büyük moleküller için en hassas yöntem):** 100 mL'de 1,00 g protein çözülünce 25 °C'de Π = 2,75 mmHg
  ölçülüyor ⇒ M ≈ **6,8 × 10⁴ g/mol**. {{neden:  ¦ Ozmotik basınç bağıntısından çözünenin mol kütlesini çek}}

**Uygulamalar:**
- **Antifriz:** 5,00 kg suyun donma noktasını −20 °C'ye indirmek için m = 20/1,86 = 10,75 mol/kg gerekir.
  Bu, 53,8 mol, yani yaklaşık **3,34 kg etilen glikol** eder.
- **Serum:** %0,9 NaCl (0,154 M, i = 2) ⇒ 37 °C'de Π ≈ **7,8 atm**. Bu değer kanla **izotoniktir**. {{neden:  ¦ Sıcaklığı kelvine çevirip ozmotik basınç formülünde yerine koy}}

## Sınavda nasıl çıkar?

- Derişim birimleri arasında dönüşüm (yoğunluk gerektirenler dahil).
- Henry yasası; Raoult yasası (uçucu olmayan çözünen ve iki uçucu bileşen).
- ΔT_k, ΔT_d, Π hesapları; van 't Hoff faktörü.
- Koligatif özelliklerden mol kütlesi; antifriz ve serum gibi uygulamalar.
