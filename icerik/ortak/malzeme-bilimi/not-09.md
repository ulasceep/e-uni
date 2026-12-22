# Faz Diyagramları

Bir alaşımın mikroyapısı, yani hangi fazların hangi oranda ve hangi biçimde bulunduğu, özelliklerini belirler. **Faz
diyagramları**, denge koşullarında sıcaklık ve bileşime göre hangi fazların kararlı olduğunu gösteren haritalardır. Bu hafta
ikili diyagramları okumayı, faz bileşimlerini ve oranlarını bulmayı öğreniyoruz.

## 1. Temel kavramlar

- **Bileşen**: alaşımı oluşturan saf metal ya da bileşik (ör. Cu ve Ni).
- **Faz**: fiziksel ve kimyasal özellikleri her yerinde aynı olan homojen bölge (sıvı, α katı çözeltisi, Fe₃C …).
- **Çözünürlük sınırı**: belirli sıcaklıkta bir bileşenin diğerinde çözünebileceği en yüksek miktar; aşılırsa ikinci faz
  oluşur (şekerin suda çözünmesi gibi).
- **Mikroyapı**: fazların mikroskopta görülen şekli, boyutu ve dağılımı.
- **Denge**: sistemin serbest enerjisi en düşük; zamanla değişmez. Gerçek işlemlerde soğuma hızlıysa denge dışı yapılar oluşur.

## 2. İkili izomorf sistemler

İki bileşen hem sıvıda hem katıda **tamamen çözünür** (ör. **Cu–Ni**: aynı kristal yapısı FCC, benzer atom yarıçapı ve
elektronegatiflik — Hume-Rothery kuralları).

- **Likidüs** eğrisinin üstü tamamen sıvı (L), **solidüs** eğrisinin altı tamamen katı (α); arada **L + α** iki faz bölgesi.
- Saf bileşenler tek bir sıcaklıkta erir; alaşımlar bir **sıcaklık aralığında** katılaşır.

## 3. Faz bileşimleri ve kaldıraç kuralı

Bir noktada (bileşim C₀, sıcaklık T) hangi fazlar var, bileşimleri ve oranları ne?

1. **Tek faz bölgesinde**: faz bileşimi alaşımın bileşimidir (C₀), oranı %100.
2. **İki faz bölgesinde**: noktadan yatay bir **bağ çizgisi (tie line)** çizilir. Çizginin faz sınırlarını kestiği noktalar
   faz bileşimlerini verir: C_L (sıvı) ve C_α (katı).
3. **Kaldıraç kuralı** (ağırlık oranları):
   - **W_L = (C_α − C₀)/(C_α − C_L)** {{neden: -}}
   - **W_α = (C₀ − C_L)/(C_α − C_L)** {{neden: -}}
   - W_L + W_α = 1. Bir fazın oranı, bağ çizgisinin **karşı** kolunun uzunluğuyla orantılıdır.

Örnek (Cu–Ni): C₀ = %35 Ni, 1250 °C'de C_L = %31,5 Ni, C_α = %42,5 Ni ⇒
W_L = (42,5 − 35)/(42,5 − 31,5) = **0,68**, W_α = **0,32**. {{neden:  ¦ Kaldıraç kuralıyla W_L değerini yaz, birden çıkararak W_α değerini elde et}}

Denge dışı (hızlı) soğumada katının merkezi ile kenarı arasında bileşim farkı oluşur: **çekirdekli (cored) yapı**. Isıtınca
tane sınırları erken erir; homojenleştirme tavı ile giderilir.

## 4. İkili ötektik sistemler

Bileşenler katıda **sınırlı** çözünür; iki katı çözelti (α ve β) vardır (ör. **Cu–Ag**, **Pb–Sn**).

- **Ötektik tepkime** (soğurken): **L ⇌ α + β**, tek bir sıcaklıkta (ötektik sıcaklık) ve bileşimde. Ötektik bileşimdeki
  alaşım en düşük sıcaklıkta erir (lehimler bu yüzden ötektiğe yakındır; Pb–Sn için 183 °C, %61,9 Sn).
- **Solvüs** eğrisi, katı fazdaki çözünürlüğün sıcaklıkla değişimini gösterir.
- Mikroyapı türleri:
  - Ötektik bileşimde: α ve β'nın ince **lamelli** dizilimi (ötektik yapı).
  - **Ötektik altı/üstü** bileşimlerde: önce **birincil (proötektik)** α (ya da β) katılaşır; ötektik sıcaklıkta kalan sıvı
    ötektik yapıya dönüşür.
- Pb–Sn örneği (ötektik 183 °C, α sınırı %18,3 Sn, ötektik %61,9 Sn, β sınırı %97,8 Sn), C₀ = %40 Sn:
  - Ötektiğin hemen üstünde: W_α' (birincil) = (61,9 − 40)/(61,9 − 18,3) = **0,50**; W_L = 0,50. Bu sıvı ötektiğe dönüşür. {{neden: Ötektik bileşimi ile maksimum çözünürlük arasında kaldıraç kuralını uygula ¦ Toplam kütle kesri bir olduğundan W_α' değerini birden çıkar}}
  - Ötektiğin hemen altında toplam α: (97,8 − 40)/(97,8 − 18,3) = **0,73**; ötektik içindeki α = 0,73 − 0,50 = **0,22**. {{neden: İki katı fazın sınır bileşimleri arasında kaldıraç kuralını uygula ¦ Toplam α kesrinden birincil α' kesrini çıkar}}

## 5. Gibbs faz kuralı ve diğer değişmez tepkimeler

**Gibbs faz kuralı**: **P + F = C + N**. P: faz sayısı, F: serbestlik derecesi, C: bileşen sayısı, N: bileşim dışı
değişken sayısı (sıcaklık ve basınç ⇒ 2; basınç sabitse 1). {{neden: -}}

İkili sistemde basınç sabit: F = C − P + 1 = 3 − P.
- Tek faz bölgesi: F = 2 (sıcaklık ve bileşim bağımsız değiştirilebilir).
- İki faz bölgesi: F = 1 (sıcaklık seçilince faz bileşimleri belirlenir).
- Üç faz bir arada (ötektik nokta): F = 0, **değişmez nokta**.

Değişmez tepkimeler (soğurken):

| Tepkime | Yazılışı | Örnek |
|---|---|---|
| Ötektik | L → α + β | Pb–Sn, Fe–C (1147 °C) |
| Ötektoid | γ → α + β (katı → iki katı) | Fe–C (727 °C): γ → α + Fe₃C |
| Peritektik | L + δ → γ (sıvı + katı → katı) | Fe–C (1493 °C), Cu–Zn |
| Peritektoid | α + β → γ | — |

**Ara fazlar ve bileşikler**: diyagramın ortasında yer alan, kendine özgü kristal yapılı fazlar (ör. Mg₂Pb gibi
**metallerarası bileşikler**); bazı diyagramlar bu bileşiklerle iki basit ötektik diyagrama bölünür. Ayrıca katı halde
tek fazdan iki faza geçmeden yapı değişimi olan **uyumlu (kongruent) dönüşümler** vardır.

## Özet

- Faz diyagramı: sıcaklık–bileşim haritası; bölgelerde hangi fazların kararlı olduğunu gösterir.
- İki faz bölgesinde bağ çizgisi bileşimleri, kaldıraç kuralı oranları verir: W_α = (C₀ − C_L)/(C_α − C_L).
- Ötektik L → α + β; ötektoid γ → α + β; peritektik L + δ → γ.
- Gibbs (sabit basınç): F = C − P + 1; ikili sistemde üç faz yalnız değişmez noktada bir arada bulunur.
