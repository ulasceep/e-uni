# Tersinir Süreçler ve Carnot Çevrimi

İkinci yasa %100 verimin imkânsız olduğunu söyledi. Peki **en yüksek** verim ne kadardır? Bu hafta tersinir süreç kavramını,
tersinmezliklerin kaynaklarını ve teorik en iyi çevrim olan **Carnot çevrimini** öğreniyoruz. Sonuç çok güçlüdür: en yüksek
verim **yalnızca depoların sıcaklıklarına** bağlıdır.

## 1. Tersinir ve tersinmez süreçler

**Tersinir süreç**: geri döndürüldüğünde hem sistemin hem çevrenin **hiçbir iz kalmadan** ilk haline dönebildiği süreç.
Gerçekte yoktur; bir **idealleştirmedir**. Önemi:
- İş üreten cihazlarda **en fazla işi**, iş tüketen cihazlarda **en az işi** verir ⇒ gerçek cihazların karşılaştırma ölçütü.
- **İçten tersinir**: sistem içinde tersinmezlik yok. **Tümden tersinir**: sistem + çevre için tersinmezlik yok
  (ısı geçişi sonsuz küçük sıcaklık farkıyla).

**Tersinmezlik kaynakları**: sürtünme, sonlu sıcaklık farkıyla ısı geçişi, serbest (kontrolsüz) genleşme, iki akışkanın
karışması, elektrik direnci, kimyasal tepkimeler, inelastik deformasyon, hızlı (yarı-dengeli olmayan) sıkıştırma/genleşme.

## 2. Carnot çevrimi

Dört tersinir süreçten oluşur (pistonlu silindirdeki gaz için):
1. **Tersinir izotermal genleşme** (T_H): kaynaktan Q_H alınır.
2. **Tersinir adyabatik genleşme**: sıcaklık T_H'den T_L'ye düşer.
3. **Tersinir izotermal sıkıştırma** (T_L): kuyuya Q_L atılır.
4. **Tersinir adyabatik sıkıştırma**: sıcaklık T_L'den T_H'ye çıkar.

Ters çevrilirse **Carnot soğutma makinesi / ısı pompası** elde edilir.

## 3. Carnot ilkeleri

1. Aynı iki depo arasında çalışan **tersinmez** bir ısı makinesinin verimi, **tersinir** olanınkinden her zaman **düşüktür**.
2. Aynı iki depo arasında çalışan **tüm tersinir** ısı makinelerinin verimleri **eşittir** (çalışma akışkanından bağımsız).

## 4. Termodinamik sıcaklık ölçeği

Tersinir makinede verim yalnızca depo sıcaklıklarına bağlı olduğundan **(Q_H/Q_L)_tr = T_H/T_L** (Kelvin ölçeği).
Bu ölçek maddeden bağımsızdır ve ideal gaz ölçeğiyle aynıdır.

## 5. Carnot ısı makinesi, soğutucu ve ısı pompası

- **η_tr = η_Carnot = 1 − T_L/T_H** (sıcaklıklar **K**!). {{neden: Tersinir çevrimde ısı oranı yerine mutlak sıcaklık oranını yaz}}
- **COP_R,tr = 1/(T_H/T_L − 1) = T_L/(T_H − T_L)**. {{neden: Pay ve paydayı T_L ile çarparak sadeleştir}}
- **COP_HP,tr = 1/(1 − T_L/T_H) = T_H/(T_H − T_L)**. {{neden: Pay ve paydayı T_H ile çarparak sadeleştir}}

Bir çevrimin değerlendirilmesi (ısı makinesi):
- η < η_tr ⇒ **tersinmez** (gerçek, mümkün),
- η = η_tr ⇒ tersinir (ideal), {{neden:  ¦ Carnot sınırına ulaşan makine tersinmezlik içermez}}
- η > η_tr ⇒ **imkânsız**.
Soğutucu ve ısı pompası için COP ile aynı karşılaştırma yapılır.

Örnekler:
- 1000 K ile 300 K arasında: η_tr = **%70**. 500 kJ alırsa en fazla 350 kJ iş.
- Jeotermal kaynak 140 °C, çevre 20 °C ⇒ η_tr ≈ **%29**. Okyanus ısıl enerjisi 25 °C/5 °C ⇒ ≈ **%6,7**. {{neden:  ¦ Sıcaklıkları Kelvin'e çevirip Carnot verim formülüne koy ¦  ¦ Sıcaklıkları Kelvin'e çevirip Carnot verim formülüne koy}}
- Buzdolabı −5 °C iç, 25 °C mutfak ⇒ COP_R,tr ≈ **8,94**. {{neden:  ¦ Sıcaklıkları Kelvin'e çevirip tersinir soğutucu formülüne koy}}
- Isı pompası 21 °C ev, −5 °C dış hava ⇒ COP_HP,tr ≈ **11,3**; ev 30 kW kaybediyorsa en az ≈ **2,65 kW** iş. {{neden:  ¦ Sıcaklıkları Kelvin'e çevirip tersinir ısı pompası formülüne koy}}
- İddia: −20 °C'yi 25 °C'lik ortamda COP = 6 ile koruyan dondurucu ⇒ COP_tr = 253,15/45 ≈ 5,63 < 6 ⇒ **imkânsız**. {{neden:  ¦ Tersinir COP üst sınırını Kelvin sıcaklıklarla belirleyip iddia edilenle karşılaştır ¦ Carnot sınırını aşan çevrim ikinci yasaya aykırıdır}}

**Enerjinin niteliği**: aynı ısının yüksek sıcaklıkta olanı daha fazla işe dönüştürülebilir. T_H'yi artırmak verimi T_L'yi
aynı miktar düşürmekten daha az etkiler; ancak T_L çevre sıcaklığının altına indirilemez.

- **Seri iki Carnot makinesi** (T_H → T_ara → T_L): verimler eşitse T_ara = √(T_H·T_L); işler eşitse T_ara = (T_H + T_L)/2. 1000 K–300 K için ≈ 548 K ve 650 K. {{neden: Verim eşitliğinde sıcaklık oranlarını birbirine eşitle ¦ İş eşitliğinde sıcaklık farklarını birbirine eşitle}}

## Sınavda nasıl çıkar?

- Tersinmezlik kaynaklarını sayma; tersinir sürecin önemi.
- Carnot çevriminin dört süreci; P-v diyagramı; Carnot ilkeleri.
- η_tr, COP_R,tr, COP_HP,tr hesapları; bir iddianın (makine, buzdolabı) olabilirliğini değerlendirme.
- Seri bağlı Carnot makineleri, ara sıcaklık.
