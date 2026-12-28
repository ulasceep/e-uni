# Saf Maddenin Özellikleri

Buhar santrallerinde su, buzdolaplarında soğutucu akışkan, sürekli **faz değiştirir**. Bu maddelerin özellikleri basit bir
denklemle verilemez; **özellik tablolarından** okunur. Bu hafta faz değişimini, P-v-T diyagramlarını ve tablo kullanmayı
öğreniyoruz. (Bu haftadaki sayılar su için standart tablo değerleridir.)

## 1. Saf madde ve fazlar

**Saf madde**: her yerinde kimyasal bileşimi aynı olan madde (su, azot, hava gibi homojen karışımlar; su + buz karışımı da saf
maddedir). Fazlar: katı, sıvı, gaz.

## 2. Sabit basınçta faz değişimi (su, 1 atm)

Pistonlu silindirde suyu sabit basınçta ısıtalım:
1. **Sıkıştırılmış (soğutulmuş) sıvı**: 20 °C su; buharlaşmaya hazır değil.
2. **Doymuş sıvı**: 100 °C; bir miktar daha ısı verilirse buharlaşma başlar.
3. **Doymuş sıvı–buhar karışımı**: sıcaklık **sabit kalır**, sıvı buhara dönüşür.
4. **Doymuş buhar**: son damla buharlaşmıştır; biraz ısı kaybı yoğuşma başlatır.
5. **Kızgın buhar**: sıcaklık yeniden artar.

- **Doyma sıcaklığı T_doy**: verilen basınçta kaynama sıcaklığı. **Doyma basıncı P_doy**: verilen sıcaklıkta kaynama basıncı.
  Örnek: 100 kPa'da T_doy = 99,61 °C; 1 MPa'da 179,88 °C. Düdüklü tencerede (175 kPa mutlak) su ≈ 116 °C'de kaynar; yüksek
  rakımda (79,5 kPa) ≈ 93,3 °C'de.
- **Buharlaşma gizli ısısı h_fg**: 1 kg doymuş sıvıyı doymuş buhara dönüştürmek için gereken enerji (100 kPa'da 2257,4 kJ/kg).
  Basınç arttıkça h_fg azalır, **kritik noktada sıfır** olur.

## 3. Özellik diyagramları

- **T-v diyagramı**: doymuş sıvı ve doymuş buhar eğrileri **kritik noktada** birleşir (su: T_kr = 373,95 °C, P_kr = 22,06 MPa).
  Eğrilerin altı **doymuş karışım** bölgesi; solu **sıkıştırılmış sıvı**, sağı **kızgın buhar** bölgesidir. Sabit basınç
  çizgileri karışım bölgesinde yataydır.
- **P-v diyagramı**: benzer; sabit sıcaklık çizgileri sağa doğru azalır, karışım bölgesinde yataydır.
- Kritik basıncın üstünde belirgin bir faz değişimi yoktur.
- **Üçlü nokta**: üç fazın dengede olduğu tek hal (su: 0,01 °C, 0,6117 kPa). **Süblimleşme**: katıdan doğrudan buhara
  (üçlü nokta basıncının altında).

## 4. Özellik tabloları

Ek simgeler: **f** doymuş sıvı, **g** doymuş buhar, **fg** fark (örnek v_fg = v_g − v_f).
- **Doymuş su tablosu**: sıcaklığa göre (T tablosu) veya basınca göre (P tablosu).
- **Entalpi**: **h = u + Pv** (kJ/kg). Akış içeren sistemlerde çok kullanılır.
- **Kuruluk derecesi**: **x = m_buhar / m_toplam** (0 ≤ x ≤ 1; yalnızca karışım bölgesinde anlamlı).
  **y = y_f + x·y_fg** (y = v, u, h, s) ⇒ **x = (v − v_f)/v_fg**. {{neden:  ¦ Islak buhar karışımı özellik bağıntısını yaz ¦ Bağıntıdan kuruluk derecesi x terimini yalnız bırak}}

Örnek: 1,5 m³ rijit tankta 10 kg su, 200 kPa. v = 0,15 m³/kg; v_f = 0,001061, v_g = 0,88568 ⇒ v_f < v < v_g, karışım.
x = (0,15 − 0,001061)/0,88462 ≈ **0,168**; buhar kütlesi ≈ 1,68 kg. {{neden: Tank hacmini toplam kütleye bölerek özgül hacmi bul ¦ Verilen basınçta doymuş su tablosundan sınır değerlerini oku ¦ Özgül hacim sınırlar arasında olduğundan fazı ıslak buhar belirle ¦ Kuruluk derecesini bulup toplam kütleyle çarparak buhar kütlesini çıkar}}

- **Kızgın buhar tablosu**: P ve T ile girilir. Aynı P'de T_doy'dan yüksek T; v, u, h, T ile artar.
  Örnek: 1 MPa, 300 °C ⇒ v = 0,25799 m³/kg, u = 2793,7, h = 3051,6 kJ/kg. {{neden:  ¦ Kızgın buhar tablosundan ilgili basınç ve sıcaklık değerlerini oku}}
- **Sıkıştırılmış sıvı**: tablo yoksa **y ≈ y_f@T** (sıvının özellikleri basınçla çok az değişir).
  İyileştirme: h ≈ h_f@T + v_f(P − P_doy@T).

## 5. Hali belirleme

Verilen P için T_doy (veya verilen T için P_doy) ve v_f, v_g ile karşılaştır:
- T < T_doy (veya P > P_doy, v < v_f) ⇒ **sıkıştırılmış sıvı**.
- v_f < v < v_g (veya u_f < u < u_g, h_f < h < h_g) ⇒ **doymuş karışım**.
- T > T_doy (veya v > v_g, u > u_g) ⇒ **kızgın buhar**.

## 6. Ara değer bulma (doğrusal enterpolasyon)

y = y₁ + (x − x₁)·(y₂ − y₁)/(x₂ − x₁).
Örnek: 1 MPa, 320 °C: 300 °C'de v = 0,25799, 350 °C'de 0,28250 ⇒ v = 0,25799 + 0,4·0,02451 ≈ **0,26779 m³/kg**. {{neden: Doğrusal enterpolasyon formülünü yaz ¦  ¦ Sıcaklık oranını özgül hacim farkıyla çarpıp alt sınıra ekle}}

## Sınavda nasıl çıkar?

- Faz değişimi terimleri, T-v/P-v diyagramında hal ve süreç gösterimi.
- Verilen iki özellikten bölgeyi belirleme, tablodan özellik okuma.
- Kuruluk derecesi ve karışım özellikleri; rijit tankta soğutma/ısıtma.
- Enterpolasyon; sıkıştırılmış sıvı yaklaşımı.
