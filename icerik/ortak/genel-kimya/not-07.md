# Termokimya

Yakıtların ne kadar ısı verdiği, bir reaktörün soğutulması gerekip gerekmediği, bir besinin kaç kalori olduğu gibi soruların
hepsi **termokimyanın** konusudur. Bu hafta **ısı** ve **iş** kavramlarını, **kalorimetriyi**, **termodinamiğin birinci
yasasını**, **entalpiyi**, **Hess yasasını** ve **standart oluşum entalpilerini** öğreniyoruz.

## 1. Sistem, çevre, ısı ve iş

**Sistem ve çevre:**
- **Sistem**: incelediğimiz bölge.
- **Çevre**: sistemin dışında kalan her şey.

**Sistem türleri:**
- **Açık sistem**: madde ve enerji alışverişi yapar.
- **Kapalı sistem**: yalnızca enerji alışverişi yapar.
- **Yalıtılmış sistem**: hiçbir alışveriş yapmaz.

**Isı (q)**: sıcaklık farkıyla aktarılan enerji.
- q > 0: sistem ısı alır (**endotermik**).
- q < 0: sistem ısı verir (**ekzotermik**).

**İş (w)**: genleşme işi **w = −P_dış·ΔV**.
- Sistem genleşirse iş yapar ve w < 0 olur.
- 1 L·atm = 101,3 J. {{neden: -}}

## 2. Isı kapasitesi ve kalorimetri

**q = m·c·ΔT** (c: özgül ısı, J/(g·°C)) veya **q = C·ΔT** (C: ısı kapasitesi). Suyun özgül ısısı **c = 4,184 J/(g·°C)**. {{neden: -}}

**Örnek:** 250 g su 20 °C'den 80 °C'ye ısıtılırsa q = 250 × 4,184 × 60 = **62,8 kJ**.

**Isı alışverişi:** yalıtılmış sistemde **q_verilen + q_alınan = 0**.
Örnek: 100 °C'deki 50,0 g metal, 22,0 °C'deki 100,0 g suya atılıyor ve son sıcaklık 26,0 °C oluyor.
- Suyun aldığı ısı: 100,0 × 4,184 × 4,0 = 1674 J.
- Metalin özgül ısısı: c = 1674/(50,0 × 74,0) = **0,452 J/(g·°C)**. Bu değer demire yakındır (0,449).

**Sabit basınç kalorimetresi (kahve fincanı)** q_p = ΔH ölçer.
Örnek: 50,0 mL 1,00 M HCl ile 50,0 mL 1,00 M NaOH karıştırılıyor ve T, 22,0 °C'den 28,8 °C'ye çıkıyor.
- q = 100 g × 4,184 × 6,8 = 2845 J (yoğunluk 1 g/mL ve c su gibi varsayılır). {{neden: Çözeltinin kütlesini, özgül ısısını ve sıcaklık değişimini çarp}}
- Bu ısı 0,0500 mol tepkimeden gelir ⇒ ΔH_nöt = **−56,9 kJ/mol**. {{neden:  ¦ Isıyı mol sayısına böl, ekzotermik olduğu için eksi işareti koy}}

**Bomba kalorimetresi (sabit hacim)** q_v = ΔU ölçer.
- Kalibrasyon: 1,000 g benzoik asit (ΔU = −26,43 kJ/g) yakılınca ΔT = 2,65 °C ⇒ C_kal = **9,97 kJ/°C**. {{neden:  ¦ Açığa çıkan ısıyı sıcaklık artışına bölerek kalorimetre ısı kapasitesini bul}}

## 3. Birinci yasa, iç enerji ve entalpi

**ΔU = q + w**: enerji korunur.

**Örnek:** gaz 1,00 atm'ye karşı 2,00 L'den 5,00 L'ye genleşiyor ve 500 J ısı alıyor.
- w = −3,00 L·atm = −304 J. {{neden: L·atm birimini joule dönüşüm katsayısıyla çarp}}
- ΔU = 500 − 304 = **196 J**. {{neden: Termodinamiğin birinci yasasıyla ısı ve işi topla}}

**Entalpi** H = U + PV. Sabit basınçta **ΔH = q_p**. {{neden: -}}
- Gaz içeren tepkimelerde **ΔH = ΔU + Δn_gaz·RT**.
- Örnek: CH₄ + 2O₂ → CO₂ + 2H₂O(s) için Δn = 1 − 3 = −2, dolayısıyla ΔH < ΔU olur.

**Termokimyasal denklemler:**
- ΔH, yazılan mol miktarları için geçerlidir.
- Denklem ters çevrilirse ΔH'nin işareti değişir.
- Denklem n ile çarpılırsa ΔH de n ile çarpılır.
- Maddelerin fiziksel hâli önemlidir: H₂O(s) ile H₂O(g) farklı ΔH verir.

## 4. Hess yasası

ΔH bir **hâl fonksiyonudur**: yoldan bağımsızdır. Bu yüzden denklemler toplanırsa ΔH'ler de toplanır.

**Örnek:** C(grafit) + ½O₂ → CO tepkimesinin ΔH'si doğrudan ölçülemez.
- C + O₂ → CO₂, ΔH = −393,5 kJ
- CO + ½O₂ → CO₂, ΔH = −283,0 kJ
- İkinciyi ters çevirip birinciyle toplayınca ΔH = −393,5 + 283,0 = **−110,5 kJ**.

## 5. Standart oluşum entalpileri

**ΔH°_f**: 1 mol bileşiğin, standart hâldeki (1 bar, genellikle 25 °C) elementlerinden oluşma entalpisi. Elementlerin kararlı
hâlleri için ΔH°_f = 0'dır (O₂(g), C(grafit) gibi).

**ΔH°_tep = Σ n·ΔH°_f(ürünler) − Σ n·ΔH°_f(girenler)**

**Örnek (metanın yanması):** ΔH°_f değerleri CH₄ −74,8; CO₂ −393,5; H₂O(s) −285,8 kJ/mol.
ΔH° = [−393,5 + 2(−285,8)] − [−74,8] = **−890,3 kJ/mol**. {{neden: Ürünlerin oluşum entalpileri toplamından girenlerin toplamını çıkar}}

**Örnek (propan):** ΔH°_f(C₃H₈) = −103,8 kJ/mol ⇒ ΔH°_yanma = **−2220 kJ/mol**. Bu, 1 kg propan için yaklaşık
**50 MJ** demektir. {{neden:  ¦ Ürünlerin oluşum entalpilerinden girenlerin oluşum entalpilerini çıkar}}

## Sınavda nasıl çıkar?

- q = mcΔT; ısı alışverişiyle özgül ısı veya son sıcaklık.
- Kahve fincanı ve bomba kalorimetresi hesapları.
- ΔU = q + w; işaret kuralları; ΔH ile ΔU ilişkisi.
- Hess yasasıyla bilinmeyen ΔH; oluşum entalpilerinden ΔH°_tep; yakıt hesabı.
