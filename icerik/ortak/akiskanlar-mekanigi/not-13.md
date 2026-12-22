# 13. Hafta: Borularda Akış

Su şebekeleri, petrol boru hatları, ısıtma tesisatı, havalandırma kanalları ve damarlarımızdaki kan akışı, kapalı kanallardaki iç akışın örnekleridir. Mühendisin bu akışlarda yanıtlaması gereken temel sorular şunlardır: Belirli bir debiyi taşımak için ne kadar basınç farkı gerekir, hangi çapta boru seçilmeli ve pompa ne kadar güç harcamalıdır? Bu hafta, 9. haftadaki enerji denklemindeki kayıp yükü h_L'yi nasıl hesaplayacağımızı öğreneceğiz.

Bu notta sabitler: g = 9,81 m/s², ρ_su = 1000 kg/m³, suyun kinematik viskozitesi ν = 1×10⁻⁶ m²/s (yaklaşık 20 °C).

## 1. Laminer ve türbülanslı akış

Osborne Reynolds'un boya deneyinde, cam borudan akan suya ince bir boya çizgisi verildiğinde düşük hızlarda çizgi düzgün kalır (laminer akış); hız arttıkça çizgi önce dalgalanır, sonra hızla karışarak tüm kesite yayılır (türbülanslı akış). Ayrımı yapan boyutsuz sayı Reynolds sayısıdır:

Re = ρVD/μ = VD/ν {{neden: Boru akışı için Reynolds sayısını dinamik ve kinematik viskoziteyle tanımla}}

Burada V kesit ortalama hızıdır (V = V̇/A).

| Rejim | Re aralığı (dairesel boru, pratik) |
|---|---|
| Laminer | Re ≲ 2300 |
| Geçiş | 2300 ≲ Re ≲ 4000 |
| Türbülanslı | Re ≳ 4000 |

> ⚠️ Kritik Reynolds sayısı kesin bir sabit değildir. Çok düzgün girişli, titreşimsiz deneylerde laminer akış çok daha yüksek Re değerlerine kadar korunabilir. Mühendislik hesaplarında Re_kr ≈ 2300 kabul edilir.

Laminer akışta akışkan katmanlar hâlinde düzenli hareket eder; momentum yalnızca moleküler viskoziteyle taşınır. Türbülanslı akışta düzensiz çalkantılar (girdaplar) momentumu çok daha etkin taşır; bu nedenle hız profili daha basık, duvar kayma gerilmesi ve kayıplar daha büyüktür.

### Dairesel olmayan kesitler: hidrolik çap

Kare kanal, dikdörtgen hava kanalı veya halka (iç içe iki boru) gibi kesitlerde D yerine hidrolik çap kullanılır:

D_h = 4A/P {{neden: Dairesel olmayan kesitler için hidrolik çapı tanımla}}

Burada A akış kesit alanı, P ıslak çevredir. Dairesel boruda D_h = 4(πD²/4)/(πD) = D olur. Kenarı a olan kare kanalda D_h = 4a²/(4a) = a'dır. İç çapı D_i, dış çapı D_d olan halkada D_h = D_d − D_i'dir. {{neden: -}}

**Örnek 1.** 0,2 m × 0,1 m kesitli dikdörtgen hava kanalının hidrolik çapı:

D_h = 4(0,2·0,1)/[2(0,2 + 0,1)] = 0,08/0,6 = **0,133 m** {{neden: Dikdörtgen kesitin alan ve ıslak çevresini hidrolik çap tanımına koy}}

## 2. Giriş bölgesi ve tam gelişmiş akış

Akışkan bir depodan boruya girdiğinde hız profili başlangıçta hemen hemen düzgündür. Duvarda kaymama koşulu nedeniyle bir sınır tabakası oluşur ve aşağı akış yönünde kalınlaşır. Sınır tabakaları boru merkezinde birleştiğinde hız profili artık x ile değişmez; bu noktadan sonrası **tam gelişmiş akış** bölgesidir. Girişten bu noktaya kadar olan uzunluğa **hidrodinamik giriş uzunluğu** L_h denir.

Yaklaşık bağıntılar:

- Laminer: L_h ≈ 0,05 Re D
- Türbülanslı: L_h ≈ 1,359 Re^(1/4) D; pratikte çoğu zaman L_h ≈ 10D alınır. {{neden: -}}

Giriş bölgesinde duvar kayma gerilmesi tam gelişmiş bölgedekinden büyüktür (sınır tabakası ince, hız gradyanı büyüktür). Uzun borularda bu bölgenin katkısı küçük olduğundan genellikle tüm boru tam gelişmiş kabul edilir.

> 💡 Laminer akışta giriş uzunluğu oldukça büyük olabilir: Re = 2000 ve D = 0,05 m için L_h ≈ 0,05·2000·0,05 = 5 m, yani 100 çap.

## 3. Laminer tam gelişmiş akış: Hagen–Poiseuille

Yatay, dairesel bir boruda tam gelişmiş laminer akışta, yarıçapı r ve uzunluğu dx olan silindirik bir akışkan elemanına kuvvet dengesi uygulanır. İvme sıfırdır (profil değişmez), bu nedenle basınç kuvveti kayma kuvvetini dengeler. Sonuç olarak hız profili paraboliktir:

u(r) = u_maks (1 − r²/R²), u_maks = 2V {{neden: Laminer boru akışı parabolik hız profilini maksimum hızla yaz}}

Ortalama hız V, debi ve basınç düşüşü arasındaki ilişki Hagen–Poiseuille bağıntısıdır:

ΔP = 32μLV/D² ve V̇ = πD⁴ΔP/(128μL)

Duvar kayma gerilmesi τ_w = 8μV/D'dir.

> 💡 Hagen–Poiseuille bağıntısında debi çapın dördüncü kuvvetiyle orantılıdır. Aynı basınç farkında çapı iki katına çıkarmak debiyi 16 kat artırır. Kan damarlarında küçük daralmaların akışı neden bu kadar etkilediği buradan anlaşılır.

## 4. Darcy–Weisbach denklemi ve sürtünme katsayısı

Hem laminer hem türbülanslı tam gelişmiş akış için basınç kaybı Darcy–Weisbach denklemiyle yazılır:

ΔP_L = f (L/D)(ρV²/2), h_L = ΔP_L/(ρg) = f (L/D)(V²/2g) {{neden: Darcy-Weisbach basınç kaybını ve yük kaybı biçimini yaz}}

Burada f Darcy sürtünme katsayısıdır. Boyut analizinden (12. hafta) f = f(Re, ε/D) olduğunu biliyoruz; ε yüzey pürüzlülüğünün ortalama yüksekliğidir.

**Laminer akış:** Hagen–Poiseuille bağıntısı Darcy–Weisbach biçimine sokulursa

f = 64/Re {{neden: Dairesel boruda tam gelişmiş laminer sürtünme katsayısını yaz}}

bulunur. Laminer akışta f pürüzlülükten bağımsızdır.

**Türbülanslı akış:** Analitik çözüm yoktur; deneylere dayanan Colebrook denklemi kullanılır:

1/√f = −2,0 log₁₀[(ε/D)/3,7 + 2,51/(Re√f)] {{neden: Türbülanslı akış için kapalı Colebrook sürtünme bağıntısını yaz}}

Bu denklem f için örtüktür; birkaç yineleme ile çözülür. Açık bir yaklaşım olarak Haaland bağıntısı kullanılabilir:

1/√f ≈ −1,8 log₁₀[((ε/D)/3,7)^1,11 + 6,9/Re] {{neden: Yinelemesiz çözüm için açık Haaland yaklaşık bağıntısını yaz}}

Haaland bağıntısı Colebrook'tan genellikle yüzde 2 civarında farklıdır.

**Moody diyagramı** Colebrook denkleminin grafiğidir: yatay eksende Re, düşey eksende f, eğri parametresi ε/D. Diyagramın önemli özellikleri:

- Laminer bölgede tek bir doğru vardır (f = 64/Re).
- Türbülanslı bölgede, verilen ε/D için f, Re arttıkça azalır ve sonunda yataylaşır. Bu **tam pürüzlü** bölgede f yalnızca ε/D'ye bağlıdır ve h_L, V² ile orantılıdır.
- Pürüzsüz boru eğrisi (ε = 0) en alttaki türbülanslı eğridir.

| Boru malzemesi | ε (mm, yaklaşık) |
|---|---|
| Cam, plastik | ≈ 0 (pürüzsüz) |
| Bakır, çekme boru | 0,0015 |
| Ticari çelik | 0,045 |
| Galvanizli demir | 0,15 |
| Dökme demir | 0,26 |
| Beton | 0,3–3 |

> ⚠️ Tablodaki pürüzlülük değerleri yeni borular içindir. Korozyon ve kireçlenme ile ε zamanla artar; tasarımda bu belirsizlik göz önüne alınmalıdır.

**Örnek 2 (laminer akış).** Yoğunluğu 900 kg/m³, viskozitesi 0,1 Pa·s olan yağ, çapı 2 cm, uzunluğu 10 m olan yatay borudan 0,5 m/s ortalama hızla akıyor.

Re = ρVD/μ = 900·0,5·0,02/0,1 = 90 ⇒ laminer. {{neden: Verilen değerlerle boru Reynolds sayısını bul ¦ Reynolds sayısı kritik değerin altında olduğundan akışı laminer sınıflandır}}

f = 64/90 = 0,711 {{neden: Laminer sürtünme katsayısı bağıntısında Reynolds sayısını yerine koy}}

ΔP = f(L/D)(ρV²/2) = 0,711·500·(900·0,25/2) = **40 000 Pa = 40 kPa** {{neden: Darcy-Weisbach denkleminde sürtünme katsayısı ve akış verilerini yerine koy}}

Hagen–Poiseuille ile denetim: ΔP = 32μLV/D² = 32·0,1·10·0,5/0,0004 = 40 000 Pa. Debi V̇ = (π·0,02²/4)·0,5 = 1,571×10⁻⁴ m³/s; kaybı yenmek için gereken güç V̇ΔP ≈ **6,28 W**. Giriş uzunluğu L_h ≈ 0,05·90·0,02 = 0,09 m, boru boyunun yanında küçüktür. {{neden:  ¦ Kesit alanını ortalama hızla çarparak hacimsel debiyi bul ¦  ¦ Laminer giriş uzunluğu bağıntısıyla tam gelişmişlik kabulünü denetle}}

**Örnek 3 (türbülanslı akış).** Su, çapı 0,1 m, uzunluğu 100 m olan ticari çelik borudan (ε = 0,045 mm) 2 m/s hızla akıyor.

Re = VD/ν = 2·0,1/10⁻⁶ = 200 000 ⇒ türbülanslı; ε/D = 0,00045. {{neden: Verilenlerle boru Reynolds sayısını bul ¦ Akışı türbülanslı sınıflandır ve pürüzlülüğü çapa bölerek bağıl pürüzlülüğü bul}}

Colebrook denklemi yinelenerek f ≈ **0,0186** bulunur (Haaland: 0,0184).

h_L = f(L/D)(V²/2g) = 0,0186·1000·(4/19,62) ≈ **3,78 m**, ΔP ≈ 37,1 kPa. {{neden: Darcy-Weisbach yük kaybını bul ve özgül ağırlıkla çarpıp basınca çevir}}

Aynı koşullarda pürüzsüz boru için f ≈ 0,0156 olurdu; pürüzlülük kaybı yaklaşık yüzde 19 artırmıştır.

## 5. Yerel (küçük) kayıplar

Vana, dirsek, T bağlantı, ani genişleme ve daralma, giriş ve çıkış gibi elemanlar akışta ayrılma ve girdaplar oluşturarak ek kayıplara yol açar. Bunlar kayıp katsayısı K ile ifade edilir:

h_L,yerel = K V²/(2g)

Burada V genellikle elemanın bağlı olduğu (küçük kesitli) borudaki ortalama hızdır.

| Eleman | K (tipik) |
|---|---|
| Keskin kenarlı giriş (depodan boruya) | 0,5 |
| İyi yuvarlatılmış giriş | 0,03 civarı |
| Boru çıkışı (depoya boşalma) | 1,0 |
| 90° dirsek (flanşlı, uzun yarıçaplı) | 0,2–0,3 |
| Tam açık sürgülü vana | 0,15–0,2 |
| Tam açık küresel vana | yaklaşık 10 |

Ani genişlemede kayıp katsayısı, küçük kesitteki hıza göre K = (1 − A₁/A₂)² olarak teorik biçimde bulunabilir. A₂ → ∞ (depoya boşalma) için K = 1 olur: borudaki kinetik enerjinin tamamı depoda girdaplarla harcanır.

Toplam kayıp:

h_L = [f(L/D) + ΣK] V²/(2g) {{neden: Sürtünme kaybı ile yerel kayıp katsayılarını hız yükü parantezinde topla}}

> 💡 "Küçük kayıp" adı yanıltıcı olabilir. Kısa ve çok bağlantılı tesisatlarda (bina tesisatı, pompa bağlantıları) yerel kayıplar sürtünme kaybından büyük olabilir.

## 6. Seri ve paralel borular

**Seri bağlı borularda** her borudan aynı debi geçer; toplam kayıp kayıpların toplamıdır:

V̇ = V̇₁ = V̇₂, h_L = h_L1 + h_L2 {{neden: Seri borularda debi eşitliğini ve yük kayıplarının toplamını yaz}}

**Paralel bağlı borularda** debiler toplanır; her koldaki kayıp aynıdır (iki kol aynı iki düğüm noktasını birbirine bağlar):

V̇ = V̇₁ + V̇₂, h_L1 = h_L2 {{neden: Paralel borularda debilerin toplamını ve yük kayıplarının eşitliğini yaz}}

Paralel kollarda f ve L eşitse h_L ∝ V̇²/D⁵ olduğundan V̇ ∝ D^2,5 bulunur.

**Örnek 4.** Uzunlukları 100 m olan, çapları 0,08 m ve 0,04 m iki boru paralel bağlıdır; toplam su debisi 0,03 m³/s'dir. İki boruda da f = 0,02 kabul edilsin.

V̇₁/V̇₂ = (0,08/0,04)^2,5 = 5,66 ⇒ V̇₁ = 0,03·5,66/6,66 ≈ **0,0255 m³/s**, V̇₂ ≈ **0,0045 m³/s**. {{neden: Eşit yük kaybı koşulundan debilerin oranını çapların oranıyla bağla ¦ Toplam debiyi bulunan oranla iki paralel kola paylaştır}}

Kontrol: V₁ = 0,0255/(π·0,08²/4) ≈ 5,07 m/s; h_L1 = 0,02·(100/0,08)·(5,07²/19,62) ≈ 32,8 m. V₂ ≈ 3,59 m/s; h_L2 = 0,02·2500·(3,59²/19,62) ≈ 32,8 m. Kayıplar eşittir. {{neden: İlk kolun debisini kesit alanına bölerek hızı bul ¦ İlk kolun kaybını Darcy-Weisbach ile, ikinci kolun hızını debiden bul ¦ İkinci kolun yük kaybını bularak eşitliği doğrula}}

## 7. Pompalı sistemler ve pompa seçimi

Enerji denklemi (9. hafta), 1 noktasından 2 noktasına:

P₁/(ρg) + V₁²/(2g) + z₁ + h_pompa = P₂/(ρg) + V₂²/(2g) + z₂ + h_türbin + h_L {{neden: Pompa, türbin ve kayıpları içeren genel enerji denklemini yaz}}

İki açık depo arasında (P₁ = P₂ = P_atm, depo yüzeylerinde V ≈ 0):

h_pompa = (z₂ − z₁) + h_L {{neden: İki açık depo arasında basınç ve hız terimlerini sıfırlayıp pompa yükünü çek}}

Akışkana verilen güç Ẇ = ρgV̇h_pompa, mil gücü Ẇ_mil = Ẇ/η_pompa'dır.

**Sistem eğrisi** gerekli yükün debiyle değişimidir: h_sistem = Δz + cV̇² (c, sürtünme ve yerel kayıpları toplar). **Pompa eğrisi** üreticinin verdiği, debi arttıkça azalan yük eğrisidir. İki eğrinin kesiştiği nokta **çalışma noktasıdır**. Vananın kısılması c'yi artırır, sistem eğrisini dikleştirir ve çalışma noktasını daha düşük debiye kaydırır.

**Örnek 5.** Su, alt depodan 20 m daha yüksekteki üst depoya, çapı 0,05 m, uzunluğu 50 m ticari çelik boruyla (ε = 0,045 mm) 0,006 m³/s debiyle basılıyor. Yerel kayıplar: keskin giriş 0,5, iki dirsek 0,3'er, açık vana 0,2, çıkış 1,0. Pompa verimi yüzde 75'tir.

V = 0,006/(π·0,05²/4) = 3,06 m/s, Re = 3,06·0,05/10⁻⁶ ≈ 152 800, ε/D = 0,0009. {{neden: Debiden ortalama hızı, ardından Reynolds sayısı ve bağıl pürüzlülüğü bul}}

Colebrook ile f ≈ 0,0210. ΣK = 0,5 + 0,6 + 0,2 + 1,0 = 2,3. {{neden:  ¦ Sistemdeki tüm yerel kayıp katsayılarını topla}}

h_L = [0,0210·(50/0,05) + 2,3]·(3,06²/19,62) ≈ (21,0 + 2,3)·0,476 ≈ **11,1 m** {{neden: Sürtünme ve yerel kayıpları birlikte toplam yük kaybı formülüne koy}}

h_pompa = 20 + 11,1 = **31,1 m** {{neden: Kot farkıyla toplam yük kaybını toplayarak pompa yükünü bul}}

Ẇ = 1000·9,81·0,006·31,1 ≈ **1,83 kW**, mil gücü ≈ 1,83/0,75 ≈ **2,44 kW**. {{neden: Hidrolik gücü bul ve pompa verimine bölerek mil gücünü elde et}}

## 8. Boru akışı problem türleri

1. **Kayıp/basınç bulma:** V̇, D, L, ε bilinir; Re ve f doğrudan hesaplanır. Yineleme yalnızca Colebrook içindir.
2. **Debi bulma:** h_L, D, L, ε bilinir; V bilinmediği için Re de bilinmez. Bir f tahminiyle başlanır (örneğin tam pürüzlü değer), V bulunur, Re ve yeni f hesaplanır; yakınsayana kadar tekrarlanır.
3. **Çap bulma:** V̇, h_L, L bilinir; D hem Re'de hem ε/D'de geçtiğinden yine yinelemeli çözülür. f sabit kabul edilirse D = [8fLV̇²/(π²g h_L)]^(1/5) ilk tahmini verir.

**Örnek 6 (debi bulma).** Ticari çelik boru (ε = 0,045 mm), D = 0,1 m, L = 100 m; izin verilen kayıp 5 m'dir.

V = √(2g h_L D/(fL)). İlk tahmin f = 0,02: V = √(2·9,81·5·0,1/(0,02·100)) ≈ 2,21 m/s, Re ≈ 221 000, Colebrook f ≈ 0,0184. Yeniden: V ≈ 2,31 m/s, Re ≈ 231 000, f ≈ 0,0183. Yakınsamış sonuç V ≈ 2,31 m/s, V̇ ≈ **0,0182 m³/s**. {{neden: Darcy-Weisbach yük kaybı denkleminden ortalama hız V'yi çek ¦ Başlangıç sürtünme katsayısıyla hızı, Reynolds sayısını ve yeni katsayıyı bul ¦ Güncellenen sürtünme katsayısıyla yinelemeyi tekrarla ¦ Yakınsayan hızı kesit alanıyla çarparak debiyi bul}}

## 9. Ek çözümlü örnekler

### Örnek 7: Ani genişleme kaybı

Su, çapı 5 cm olan bir borudan çapı 10 cm olan boruya ani genişlemeyle geçiyor; küçük borudaki hız 4 m/s'dir.

A₁/A₂ = (5/10)² = 0,25 ⇒ K = (1 − 0,25)² = 0,5625 {{neden: Dairesel kesit alanları oranını çaplar oranının karesiyle bul ¦ Ani genişleme kayıp katsayısı bağıntısında alan oranını yerine koy}}

h_L = K V₁²/(2g) = 0,5625·16/19,62 ≈ **0,459 m** {{neden: Yerel kayıp formülünde katsayıyı ve giriş hızını yerine koy}}

Aynı sonuç h_L = (V₁ − V₂)²/(2g) bağıntısıyla da bulunur: V₂ = 1 m/s, (4 − 1)²/19,62 ≈ 0,459 m. Genişleme konik ve kademeli yapılırsa (difüzör) ayrılma azalır ve kayıp belirgin biçimde düşer.

### Örnek 8: Dikdörtgen hava kanalında basınç kaybı

0,3 m × 0,2 m kesitli, 20 m uzunluğundaki pürüzsüz bir hava kanalında hava (ρ = 1,2 kg/m³, ν = 1,5×10⁻⁵ m²/s) 8 m/s ortalama hızla akıyor.

D_h = 4·0,06/1,0 = 0,24 m, Re = 8·0,24/1,5×10⁻⁵ = 128 000 ⇒ türbülanslı. Colebrook (ε = 0) ile f ≈ 0,0171. {{neden: Hidrolik çapı ve buna göre Reynolds sayısını bul ¦ Reynolds sayısı kritik değerin üzerinde olduğundan akışı türbülanslı sınıflandır ¦ Pürüzsüz kanal için Colebrook denkleminden sürtünme katsayısını bul}}

ΔP = f(L/D_h)(ρV²/2) = 0,0171·(20/0,24)·(1,2·64/2) ≈ **54,7 Pa** {{neden: Hidrolik çapı kullanarak Darcy-Weisbach basınç kaybını bul}}

Fan için gereken akışkan gücü V̇ΔP = (8·0,06)·54,7 ≈ 26 W'tır. Havalandırma kanallarında basınç kayıpları küçük görünse de dirsek, menfez ve filtre kayıplarıyla toplam birkaç yüz paskala ulaşabilir. {{neden: -}}

## 10. Sık yapılan hatalar

- Re hesabında dinamik viskozite ile kinematik viskoziteyi karıştırmak.
- Laminer akışta f'yi Moody diyagramından pürüzlülükle okumak; laminer akışta f = 64/Re'dir.
- Fanning sürtünme katsayısını (Darcy değerinin dörtte biri) Darcy–Weisbach denkleminde kullanmak.
- ε/D oranında birimleri karıştırmak (ε milimetre, D metre).
- Yerel kayıplarda yanlış hızı kullanmak; K değeri hangi kesitteki hıza göre verilmişse o hız kullanılır.
- Paralel borularda kayıpları toplamak; paralel kollarda kayıplar eşittir.
- Pompa gücünde verimi ters uygulamak (mil gücü, akışkan gücünden büyüktür).

## Özet

- Re = VD/ν; dairesel boruda Re ≲ 2300 laminer, Re ≳ 4000 türbülanslı. Dairesel olmayan kesitlerde D_h = 4A/P. {{neden: -}}
- Laminer giriş uzunluğu ≈ 0,05 Re D, türbülanslı ≈ 10D.
- Laminer tam gelişmiş akış: parabolik profil, u_maks = 2V, ΔP = 32μLV/D², f = 64/Re.
- Darcy–Weisbach: h_L = f(L/D)V²/(2g); türbülanslı f, Colebrook/Haaland veya Moody diyagramından bulunur.
- Yerel kayıplar h_L = KV²/(2g); keskin giriş K ≈ 0,5, çıkış K = 1. {{neden: -}}
- Seride debi aynı, kayıplar toplanır; paralelde kayıplar eşit, debiler toplanır.
- Pompa yükü h_pompa = Δz + h_L; çalışma noktası pompa ve sistem eğrilerinin kesişimidir.

## Sınavda nasıl çıkar?

- Re hesabı ve rejim belirleme; dairesel olmayan kesitte hidrolik çap.
- Laminer akışta Hagen–Poiseuille ile basınç düşüşü, debi ve hız profili soruları.
- Darcy–Weisbach ile kayıp yükü; Colebrook/Haaland veya Moody diyagramından f.
- Yerel kayıplı iki depo arası pompa yükü ve güç hesabı.
- Seri ve paralel boru sistemlerinde debi dağılımı.
- Pompa ve sistem eğrilerinden çalışma noktası.
