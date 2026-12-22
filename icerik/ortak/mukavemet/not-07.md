# Eğilme Gerilmeleri

Geçen hafta kirişlerdeki eğilme momentini bulduk. Bu hafta momentin kesitte nasıl bir **normal gerilme** dağılımı
oluşturduğunu (**eğilme formülü**), bunun için gerekli **atalet momenti** hesabını ve kirişlerin **boyutlandırılmasını**
öğreniyoruz.

## 1. Saf eğilme ve varsayımlar

Bir kiriş bölgesinde yalnız sabit M varsa (V = 0) **saf eğilme** vardır. Varsayımlar:
- Kesitler eğilmeden sonra **düzlem kalır** ve eğilmiş eksene dik kalır.
- Malzeme homojen, doğrusal elastik; çekme ve basmada E aynı.
- Kiriş bir simetri düzlemine sahip ve moment bu düzlemde etkiyor.

Sonuç: kiriş bir daire yayı biçiminde eğilir. Kesitte **uzunluğu değişmeyen** bir yüzey vardır: **tarafsız yüzey**;
kesitle kesişimi **tarafsız eksen**. Pozitif momentte tarafsız eksenin üstü kısalır (basma), altı uzar (çekme).

## 2. Şekil değiştirme ve gerilme dağılımı

Tarafsız eksenden y uzaklıktaki lifte (ρ: eğrilik yarıçapı):
- **ε = −y/ρ** — şekil değiştirme tarafsız eksenden uzaklıkla **doğrusal**.
- Hooke ile σ = −Ey/ρ, yani gerilme de doğrusal.
- Kesitte net eksenel kuvvet sıfır olmalı (∫σ dA = 0) ⇒ **tarafsız eksen, kesitin ağırlık merkezinden geçer**. {{neden:  ¦ Doğrusal gerilme dağılımının integrali birinci alan momentini sıfırlar}}

## 3. Eğilme formülü

Gerilmelerin momenti M'ye eşitlenirse:

**σ = −My/I**,   **σ_max = Mc/I = M/S** {{neden: Eğilme normal gerilmesi ile mukavemet momentine bağlı tepe değeri yaz}}

- I: kesitin tarafsız eksene göre **alan atalet momenti** (mm⁴); c: tarafsız eksenden en uzak life uzaklık;
  **S = I/c: kesit (mukavemet) modülü** (mm³).
- **Eğrilik**: 1/ρ = M/(EI). EI: eğilme rijitliği.
- Örnek: 100 × 200 mm dikdörtgen (b × h), M = 40 kN·m ⇒ I = bh³/12 = 6,67×10⁷ mm⁴, S = bh²/6 = 6,67×10⁵ mm³ ⇒ {{neden:  ¦ Dikdörtgen kesitin atalet ve mukavemet momentlerini boyutlardan çıkar}}
  σ_max = **60 MPa**; çelikse (E = 200 GPa) ρ = EI/M ≈ 333 m. {{neden: Eğilme momentini mukavemet momentine böl ¦ Eğrilik yarıçapı bağıntısına E, I ve M değerlerini yerleştir}}

## 4. Alan atalet momenti

Temel kesitler (ağırlık merkezinden geçen eksene göre):
| Kesit | I | S |
|---|---|---|
| Dikdörtgen b × h | bh³/12 | bh²/6 |
| Dolu daire d | πd⁴/64 | πd³/32 |
| Boru d_o, d_i | π(d_o⁴ − d_i⁴)/64 | I/(d_o/2) |
| Üçgen (taban b, yükseklik h) | bh³/36 | — |

**Paralel eksen teoremi**: I = I_c + A·d² (I_c: kendi ağırlık merkezinden geçen eksene göre, d: eksenler arası uzaklık).

Bileşik kesit adımları: (1) parçalara ayır, (2) ağırlık merkezini bul: ȳ = ΣA_iy_i/ΣA_i, (3) her parça için
I_i + A_id_i² topla.

Örnek (T kesit): başlık 120 × 20, gövde 20 × 100 (toplam yükseklik 120 mm). ȳ (alttan) = (2400·110 + 2000·50)/4400 ≈
82,7 mm. I ≈ 80 000 + 2400·27,3² + 1 666 667 + 2000·32,7² ≈ **5,67×10⁶ mm⁴**. M = 10 kN·m (pozitif) için üst lif
(c = 37,3 mm) **−65,7 MPa**, alt lif (c = 82,7 mm) **+145,8 MPa**. Simetrik olmayan kesitte iki uç farklı gerilme taşır;
gevrek malzemede (dökme demir) kesit, çekme tarafı tarafsız eksene yakın olacak şekilde yerleştirilir. {{neden: İki dikdörtgen parçanın alan ağırlıklı ortalamasıyla ağırlık merkezini bul ¦ Her parçaya paralel eksen teoremini uygulayıp atalet momentlerini topla}}

## 5. Kiriş boyutlandırma

Gerekli kesit modülü:

**S_gerekli = M_max/σ_em** {{neden: En büyük momenti emniyetli gerilmeye bölerek gereken kesit modülünü yaz}}

- Örnek: M = 80 kN·m, σ_em = 150 MPa ⇒ S ≥ 533 333 mm³. h = 2b dikdörtgen için bh²/6 = 2b³/3 ⇒ b ≥ 92,8 mm (h ≈ 186 mm). {{neden:  ¦ Momenti emniyetli gerilmeye bölerek en küçük mukavemet momentini bul ¦ Yükseklik oranını dikdörtgen kesit modülü formülüne yerleştir ¦ Gereken S değerine eşitleyip en küçük genişlik b değerini çek}}
- Ahşap kiriş örneği: 4 m açıklık, w = 5 kN/m ⇒ M = 10 kN·m; 100 × 250 mm ⇒ σ = 10×10⁶/1,042×10⁶ ≈ 9,6 MPa. {{neden:  ¦ Basit kirişin yayılı yük altındaki en büyük momentini bul ¦ Momenti dikdörtgen kesitin mukavemet momentine böl}}
- **Verimli kesitler**: eğilme gerilmesi tarafsız eksende sıfır, uç liflerde en büyük olduğundan malzemeyi uçlara
  yerleştirmek (I profil, kutu profil) aynı alanla çok daha büyük S sağlar. Örnek: 200 × 300 mm I profil (başlık
  200 × 20, gövde 10 × 260) I ≈ 1,72×10⁸ mm⁴, S ≈ 1,14×10⁶ mm³ (alanı 6600 mm²); aynı alanlı kare kesitin S'si yalnızca
  ≈ 8,9×10⁴ mm³'tür.
- Dikdörtgen kesit **dik** konduğunda (h > b) çok daha dayanıklıdır: S = bh²/6, yükseklik karesiyle artar.
- Standart çelik profiller (IPE, HEA, NPU) tablolardaki S değerine göre seçilir; kirişin öz ağırlığı da M'ye eklenir.

## Özet

- Tarafsız eksen ağırlık merkezinden geçer; ε ve σ y ile doğrusal.
- σ = −My/I, σ_max = M/S; 1/ρ = M/(EI). {{neden: -}}
- I: dikdörtgen bh³/12, daire πd⁴/64; paralel eksen I = I_c + Ad².
- Boyutlandırma S ≥ M_max/σ_em; malzemeyi tarafsız eksenden uzağa koy.
