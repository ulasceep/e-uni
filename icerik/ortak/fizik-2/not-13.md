# Alternatif Akım Devreleri

Prizdeki elektrik doğru akım değil, saniyede 50 tam salınım yapan (yönü saniyede 100 kez değişen) **alternatif akımdır (AC)**. AC'nin üstünlüğü, **transformatörlerle**
gerilimin kolayca yükseltilip düşürülebilmesidir. Bu hafta AC'nin **etkin (rms) değerlerini**, direnç, bobin ve kondansatörün AC'deki
davranışını (**reaktans**), **seri RLC devresini** ve **empedansı**, **rezonansı**, AC'de **gücü ve güç faktörünü** ve **transformatörleri**
öğreniyoruz.

## 1. AC kaynak ve etkin değerler

v(t) = V_m sin ωt, ω = 2πf. Türkiye'de f = 50 Hz, **V_rms = 220 V** ⇒ **V_m = 220√2 ≈ 311 V**. {{neden: Sinüzoidal alternatif gerilim ve açısal frekans tanımını yaz ¦  ¦ Tepe gerilimi etkin gerilimden sinüzoidal bağıntıyla elde et}}

**Etkin (rms) değer**: aynı dirençte aynı ortalama gücü veren DC değeri. Sinüs için **V_rms = V_m/√2**, I_rms = I_m/√2.
Ölçü aletleri rms değeri gösterir. Ortalama güç P = I_rms²R.

## 2. R, L, C'nin AC'deki davranışı

| Eleman | Direnç benzeri büyüklük | Faz |
|---|---|---|
| Direnç | R | Akım ve gerilim **aynı fazda** |
| Bobin | **X_L = ωL** | Gerilim akımın **90° önünde** |
| Kondansatör | **X_C = 1/(ωC)** | Gerilim akımın **90° gerisinde** |

- X_L frekansla **artar**, X_C frekansla **azalır**. L = 0,1 H: 50 Hz'de 31,4 Ω, 5 kHz'de 3142 Ω. C = 10 µF: 50 Hz'de 318 Ω, 5 kHz'de 3,18 Ω.
- Bobin yüksek frekansı engeller, kondansatör alçak frekansı (DC'yi tamamen) engeller ⇒ **filtreler**.
- İdeal bobin ve kondansatör ortalama güç **harcamaz** (enerjiyi alıp geri verir).

## 3. Seri RLC devresi

Gerilimler fazör (dönen vektör) olarak toplanır:

**Z = √(R² + (X_L − X_C)²)**, **I_rms = V_rms/Z**, **tan φ = (X_L − X_C)/R**. {{neden: Fazör diyagramından empedans, etkin akım ve faz açısını yaz}}

**Örnek**: R = 40 Ω, L = 0,3 H, C = 50 µF, 220 V, 50 Hz:
X_L = 94,2 Ω, X_C = 63,7 Ω ⇒ Z ≈ **50,4 Ω**, I ≈ **4,37 A**, φ ≈ **37,4°** (devre indüktif, akım geride).
Elemanlardaki rms gerilimler: V_R = 175 V, V_L = 412 V, V_C = 278 V — **toplamları 220 V'u aşar** (fazlar farklı); fazörlerin vektörel toplamı 220 V'tur. {{neden:  ¦ Açısal frekansla indüktif ve kapasitif reaktansları belirle ¦ Reaktansları seri RLC bağıntılarında kullanarak Z, I ve φ'yi bul}}

## 4. Rezonans

X_L = X_C ⇒ **ω₀ = 1/√(LC)**, f₀ = 1/(2π√(LC)). Rezonansta Z = R (en küçük), akım en büyük, φ = 0.
Yukarıdaki devrede f₀ ≈ **41,1 Hz**, rezonans akımı 220/40 = 5,5 A.
**Kalite faktörü** Q = ω₀L/R: Q büyükse rezonans eğrisi dar ve sivridir (radyo alıcısında istasyon seçimi). Örnekte Q ≈ 1,94. {{neden: Rezonans koşulu olarak indüktif ve kapasitif reaktansı eşitle ¦ Reaktans eşitliğinden rezonans açısal frekansı ω₀ ve f₀'ı çöz ¦  ¦ Önceki örneğin L, C, V ve R değerlerini rezonans bağıntılarına koy}}

## 5. AC'de güç

Ortalama güç: **P = V_rms I_rms cos φ = I_rms²R**. **Güç faktörü** = cos φ = R/Z. {{neden: -}}
- Örnek devre: cos φ ≈ 0,794, P ≈ **764 W**.
- Endüstride düşük güç faktörü aynı gücü taşımak için daha büyük akım ve hat kaybı demektir ⇒ **kompanzasyon**: indüktif yüke paralel kondansatör.
  2 kW, cos φ = 0,7 motor (220 V, 50 Hz): reaktif güç Q = P tan φ ≈ 2040 VAR ⇒ C = Q/(V²ω) ≈ **134 µF** ile cos φ = 1. {{neden:  ¦ Güç faktöründen faz açısını bulup reaktif gücü belirle ¦ Reaktif gücü sıfırlayacak paralel kondansatör sığasını C ifadesinden çöz}}

## 6. Transformatör

**V_s/V_p = N_s/N_p**; ideal transformatörde güç korunur: **I_pV_p = I_sV_s** (I_s/I_p = N_p/N_s). {{neden: Faraday yasasından gerilim oranını sarım sayıları oranına eşitle ¦ }}
- 220 V → 12 V, N_p = 1100 ⇒ N_s = 60; sekonderden 2 A çekilirse primer akımı ≈ 0,109 A. {{neden:  ¦ Gerilim oranından N_s'yi, güç korunumundan primer akımını belirle}}
- Santrallerden şehirlere elektrik yüksek gerilimle (154–380 kV) taşınır, transformatörlerle 220 V'a düşürülür (6. haftadaki iletim kaybı).
- Transformatör yalnızca **AC** ile çalışır (Faraday yasası: değişen akı gerekir).

## Sınavda nasıl çıkar?

- rms ve tepe değerleri; reaktansın frekansla değişimi.
- Seri RLC: empedans, akım, faz açısı, eleman gerilimleri (fazör diyagramı).
- Rezonans frekansı, Q faktörü; güç ve güç faktörü; kompanzasyon kondansatörü.
- Transformatör sarım, gerilim ve akım oranları.
