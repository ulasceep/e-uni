# Termodinamiğin İkinci Yasası

Birinci yasa enerjinin korunduğunu söyler ama **sürecin hangi yönde gerçekleşebileceğini** söylemez. Sıcak kahve kendiliğinden
soğur, ama çevreden ısı çekip kendiliğinden ısınmaz — enerji korunsa bile. **İkinci yasa** süreçlerin yönünü ve enerjinin
**niteliğini** belirler; ısının işe dönüşümüne kesin bir sınır koyar.

## 1. Isıl enerji depoları

**Isıl enerji deposu**: sıcaklığı değişmeden sonlu miktarda ısı verebilen/alabilen büyük kütle (okyanus, atmosfer, göl, fırın).
Isı veren: **kaynak** (T_H); ısı alan: **kuyu** (T_L).

## 2. Isı makineleri

Isıyı kısmen işe dönüştüren çevrimsel cihazlar. Özellikleri: (1) yüksek sıcaklıktaki kaynaktan ısı alır (Q_H), (2) bir kısmını
işe dönüştürür (W_net), (3) kalanını düşük sıcaklıktaki kuyuya atar (Q_L), (4) bir çevrimde çalışır.
- **W_net = Q_H − Q_L** (birinci yasa, çevrim).
- **Isıl verim η = W_net/Q_H = 1 − Q_L/Q_H**. {{neden: Çevrimde net iş yerine ısı farkını yaz}}
- Örnek: santral 600 MW net güç, η = %40 ⇒ Q̇_H = 1500 MW, Q̇_L = **900 MW** (nehre atılır; ΔT = 8 °C için ≈ 26 900 kg/s su). {{neden:  ¦ Net gücü verime bölerek Q̇_H'yi, enerji dengesinden Q̇_L'yi elde et}}
- Tipik verimler: otomobil motoru %25–30, dizel %35–40, büyük gaz-buhar kombine santrali %55–60.

## 3. Kelvin–Planck ifadesi

**Çevrimsel çalışan hiçbir cihaz tek bir ısıl depodan ısı alıp bunun tamamını net işe dönüştüremez.**
Yani **η < %100**; her ısı makinesi ısının bir kısmını kuyuya atmak zorundadır.

## 4. Soğutma makineleri ve ısı pompaları

Isıyı **düşük sıcaklıktan yüksek sıcaklığa** aktarırlar; bunun için **iş gerekir**.
- **Soğutma makinesi** (buzdolabı, klima): amaç soğuk ortamdan Q_L çekmek. **COP_R = Q_L/W_net = Q_L/(Q_H − Q_L)**. {{neden: Net iş yerine çevrimdeki ısı farkını yaz}}
- **Isı pompası**: amaç sıcak ortama Q_H vermek. **COP_HP = Q_H/W_net = Q_H/(Q_H − Q_L)**. {{neden: Net iş yerine çevrimdeki ısı farkını yaz}}
- Aynı Q_L ve Q_H için **COP_HP = COP_R + 1**.
- COP 1'den büyük olabilir (verim değil, "performans katsayısı"dır).
- Örnek: buzdolabı 2 kW elektrikle dakikada 360 kJ ısı çekiyor ⇒ Q̇_L = 6 kW, COP_R = **3**, Q̇_H = **8 kW** (mutfağa atılır). {{neden:  ¦ Dakikalık ısıyı kW'a çevir, elektrik gücüne bölüp COP_R'yi, toplamdan Q̇_H'yi yaz}}
- Örnek: ev 80 000 kJ/h (≈ 22,2 kW) ısı kaybediyor; COP = 2,5 ısı pompası ⇒ Ẇ ≈ **8,9 kW** (direnç ısıtıcı 22,2 kW çekerdi). {{neden:  ¦ Verilen ısı hızını COP değerine bölerek güç tüketimini elde et}}
- Klima ve ısı pompası verimliliği EER veya SCOP gibi etiketlerle de verilir.

## 5. Clausius ifadesi

**Başka hiçbir etki olmaksızın, ısıyı düşük sıcaklıktaki bir cisimden yüksek sıcaklıktaki bir cisme aktaran çevrimsel bir cihaz
yapılamaz.** Buzdolabı bu ifadeyi ihlal etmez; çünkü dışarıdan iş (elektrik) alır.

Kelvin–Planck ve Clausius ifadeleri **eşdeğerdir**: birini ihlal eden bir cihaz diğerini de ihlal eden bir cihaza dönüştürülebilir.

## 6. Sürekli devinim makineleri

- **Birinci tür (SDM1)**: enerjiyi yoktan var eder ⇒ birinci yasayı ihlal eder.
- **İkinci tür (SDM2)**: tek depodan aldığı ısının tamamını işe dönüştürür ⇒ ikinci yasayı (Kelvin–Planck) ihlal eder.
Her ikisi de imkânsızdır; bu tür iddialar enerji dengesi ve ikinci yasa ile çürütülür.

## Sınavda nasıl çıkar?

- Isıl verim, COP_R, COP_HP hesapları; atılan/çekilen ısı.
- Santral, otomobil motoru, buzdolabı, klima, ısı pompası uygulamaları; yakıt tüketimi.
- Kelvin–Planck ve Clausius ifadeleri, eşdeğerlikleri; sürekli devinim makinesi iddialarının değerlendirilmesi.
