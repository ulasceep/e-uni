# 9. Hafta: Kirişlerde Kayma Gerilmeleri

## kolay

? coktan
Kirişlerde kayma gerilmesi formülü hangisidir?
- τ = Tρ/J
* τ = VQ/(It)
- τ = V/A
- τ = My/I
- τ = VI/(Qt)
> Q: kesilen alanın statik momenti.

? coktan
Dikdörtgen kesitte en büyük kayma gerilmesi nedir?
- V/A
* 1,5V/A
- 2V/A
- 4V/(3A)
- 0,5V/A
> Tarafsız eksende oluşur.

? coktan
Dikdörtgen kesitte kayma gerilmesi dağılımının biçimi nedir?
- Doğrusal
- Düzgün
* Paraboliktir; uçlarda sıfır, tarafsız eksende en büyük
- Hiperbolik
- Basamaklı
> τ = (V/2I)(h²/4 − y²). {{neden: Dikdörtgen kesitte kayma gerilmesinin parabolik dağılım formülünü yaz}}

? coktan
Q statik momenti hangi noktada en büyüktür?
- Üst yüzde
- Alt yüzde
* Tarafsız eksende
- Kesitin köşesinde
- Her yerde eşit
> Tarafsız eksenin üstündeki tüm alan hesaba katılır.

? coktan
I profilde kesme kuvvetinin büyük kısmını hangi bölüm taşır?
* Gövde
- Başlıklar
- Kaynaklar
- Eşit paylaşılır
- Hiçbiri
> Başlıklar eğilme momentini taşır.

? dy
Kayma gerilmesi kirişin üst ve alt serbest yüzlerinde sıfırdır.
= doğru
> Serbest yüzeyde kayma gerilmesi yoktur, Q = 0.

? dy
Kayma akışı q = VQ/I birim alan başına kuvvettir.
= yanlış
> Birim boy başına kuvvettir (N/mm).

? dy
Dolu dairesel kesitte en büyük kayma gerilmesi 4V/(3A)'dır.
= doğru
> Dikdörtgendeki 1,5'ten biraz küçüktür.

? klasik
Kirişlerde kayma gerilmesinin neden oluştuğunu açıklayınız ve τ = VQ/(It) formülündeki terimleri tanımlayınız.
= Momentin değiştiği bölgede (V = dM/dx ≠ 0), kirişten kesilen dx boyundaki parçanın iki yüzündeki eğilme gerilmeleri farklıdır. Tarafsız eksenden y uzakta yatay bir kesimle ayrılan üst parçanın dengesi için alt yüzünde **yatay kayma kuvveti** gerekir; kayma gerilmeleri çiftler hâlinde oluştuğundan kesitte de eşit **düşey kayma gerilmesi** vardır. Terimler: **V** kesme kuvveti, **Q = A′ȳ′** kesim çizgisinin dışında kalan alanın tarafsız eksene göre statik momenti, **I** tüm kesitin atalet momenti, **t** kesim çizgisindeki kesit genişliği. Puanlama: oluşum açıklaması 3, terimler 4.
> Yapıştırılmamış kalasların kayması bunun gözle görülen kanıtıdır.

? klasik
100 mm × 200 mm dikdörtgen kesitli kiriş 40 kN kesme kuvveti taşıyor. Tarafsız eksende ve tarafsız eksenden 50 mm yukarıdaki kayma gerilmelerini bulunuz.
= I = 100·200³/12 = 6,667×10⁷ mm⁴. Tarafsız eksen: τ_max = 1,5V/A = 1,5·40 000/20 000 = **3 MPa** (kontrol: Q = 100·100·50 = 500 000 ⇒ 40 000·500 000/(6,667×10⁷·100) = 3). y = 50 mm: A′ = 100·50 = 5000 mm², ȳ′ = 75 mm ⇒ Q = 375 000 mm³ ⇒ τ = 40 000·375 000/(6,667×10⁷·100) ≈ **2,25 MPa**. Puanlama: I 1, τ_max 3, Q(50) 2, τ(50) 1. {{neden: Dikdörtgen kesitin atalet momentini bul ¦ Dikdörtgende en büyük kayma gerilmesi formülünü uygula ve Q ile doğrula ¦ İstenen düzeyin üstündeki alan ve ağırlık merkezi uzaklığını bul ¦ Alan ile ağırlık merkezi uzaklığını çarpıp statik momenti bul ¦ Kayma gerilmesi formülüne V, Q, I ve genişliği yerleştir}}
> τ(y)/τ_max = 1 − (2y/h)² = 0,75. {{neden: Parabolik dağılım oranından istenen yükseklikteki kayma oranını bul}}

? klasik
Dikdörtgen kesitte τ_max = 1,5V/A bağıntısını türetiniz.
= y düzeyindeki kesim çizgisinin üstündeki alan: A′ = b(h/2 − y), ağırlık merkezi ȳ′ = (h/2 + y)/2 ⇒ Q = (b/2)(h²/4 − y²). I = bh³/12, t = b ⇒ τ = VQ/(It) = (6V/(bh³))(h²/4 − y²). Tarafsız eksende (y = 0): τ_max = (6V/(bh³))(h²/4) = **3V/(2bh) = 1,5V/A**. Dağılım **paraboliktir**, y = ±h/2'de sıfırdır. Puanlama: A′ ve ȳ′ 2, Q 2, τ(y) 2, τ_max 1. {{neden: Kesim çizgisinin üstündeki alan ve ağırlık merkezini y cinsinden yaz ¦ Alan ve merkez uzaklığını çarparak statik moment Q'yu bul ¦ Dikdörtgenin atalet momentini ve kesit genişliğini yaz ¦ Kayma gerilmesi formülüne Q, I ve t ifadelerini yerleştir ¦ Tarafsız eksende y yerine sıfır koyarak en büyük kayma gerilmesini bul ¦ }}
> Ortalama gerilme V/A'dan %50 fazlası.

? klasik
Kayma akışı nedir? Yapma kirişlerde bağlantı aralığının nasıl bulunduğunu açıklayınız.
= **Kayma akışı** q, iki parçanın ara yüzünde **birim boy başına** iletilmesi gereken yatay kayma kuvvetidir: **q = VQ/I** (N/mm); Q, bağlanan parçanın tarafsız eksene göre statik momentidir. Bağlantı elemanları (çivi, bulon, perçin, kaynak) bu kuvveti taşır. Bir bağlantı elemanının kapasitesi F ve bir kesitte n eleman varsa aralık **s ≤ nF/q** olmalıdır. q, V ile orantılı olduğundan **mesnetlere yakın (V büyük) bağlantılar sık**, V'nin küçük olduğu bölgelerde seyrek yerleştirilebilir. Puanlama: tanım ve formül 3, aralık 2, V'ye bağlılık 2.
> Sürekli bağlantılarda (kaynak, tutkal) gerilme q/(bağlantı genişliği) ile kontrol edilir.

## orta

? coktan
60 mm çaplı dolu milde V = 10 kN için en büyük kayma gerilmesi yaklaşık kaçtır?
- 3,5 MPa
* 4,7 MPa
- 5,3 MPa
- 7,1 MPa
- 2,4 MPa
> 4V/(3A), A ≈ 2827 mm². {{neden: Dolu dairesel kesitte en büyük kayma gerilmesi formülünü uygula}}

? coktan
I profilde (gövde 10 × 260 mm) V = 100 kN için yaklaşık ortalama gövde kayma gerilmesi kaçtır?
- 10 MPa
- 25 MPa
* 38,5 MPa
- 50 MPa
- 100 MPa
> V/(t_w·h_w).

? coktan
Kesme kuvveti iki katına çıkarsa çivi aralığı nasıl değişmelidir?
- İki katına çıkmalı
* Yarıya inmeli
- Değişmemeli
- Dörtte birine inmeli
- Dört katına çıkmalı
> q ∝ V, s = F/q. {{neden: Kayma akışının V ile doğru, çivi aralığının q ile ters orantılı olduğunu yaz}}

? coktan
Ahşap kirişlerde kayma kontrolünün özellikle önemli olmasının nedeni nedir?
- Ahşabın E'si yüksektir
* Ahşabın lif doğrultusundaki kayma dayanımı düşüktür
- Ahşap sünektir
- Ahşapta eğilme gerilmesi oluşmaz
- Ahşap izotroptur
> Kirişler liflere paralel yatay düzlemde kayarak yarılabilir.

? dy
I profilin gövde–başlık birleşiminde kayma gerilmesi, genişliğin aniden değişmesi nedeniyle sıçrama yapar.
= doğru
> t, gövde kalınlığından başlık genişliğine aniden artar.

? dy
Kısa ve derin kirişlerde kayma gerilmesi tasarımı belirleyebilir.
= doğru
> σ/τ ≈ 2L/h küçüktür.

? klasik
200 mm × 300 mm I profil (başlıklar 200 × 20, gövde 10 × 260 mm, I = 1,717×10⁸ mm⁴) 100 kN kesme kuvveti taşıyor. Tarafsız eksende, gövde–başlık birleşiminde (gövde tarafında ve başlık tarafında) kayma gerilmelerini bulunuz.
= Başlığın Q'su: 200·20·140 = 560 000 mm³. Tarafsız eksen: Q = 560 000 + 10·130·65 = **644 500 mm³** ⇒ τ = 100 000·644 500/(1,717×10⁸·10) ≈ **37,5 MPa**. Birleşim, gövde (t = 10): τ = 100 000·560 000/(1,717×10⁸·10) ≈ **32,6 MPa**. Birleşim, başlık (t = 200): τ ≈ **1,6 MPa**. Yaklaşık yöntem V/(t_wh_w) = 38,5 MPa ile uyumlu. Puanlama: Q'lar 2, üç gerilme 3×1,5, yaklaşık kontrol 0,5. {{neden: Üst başlığın alanı ile merkez uzaklığını çarpıp statik momenti bul ¦ Başlığın statik momentine üst gövde yarısınınkini ekle ¦ Tarafsız eksende gövde kalınlığıyla kayma gerilmesi formülünü uygula ¦ Birleşim düzeyinde gövde kalınlığını kullanarak kayma gerilmesini bul ¦ Aynı düzeyde başlık genişliğini kullanarak kayma gerilmesini bul ¦ Sonucu yalnızca gövde alanına dayalı yaklaşık formülle karşılaştır}}
> Gövdedeki dağılım neredeyse düzgündür (32,6–37,5).

? klasik
İki adet 50 × 150 mm kalas çivilenerek T kesit oluşturulmuştur: başlık 150 × 50 (yatay, üstte), gövde 50 × 150 (düşey). V = 3 kN ve bir çivinin kayma kapasitesi 1 kN ise en büyük çivi aralığını bulunuz.
= Alttan: A₁ = 7500, y₁ = 175; A₂ = 7500, y₂ = 75 ⇒ **ȳ = 125 mm**. I = 150·50³/12 + 7500·50² + 50·150³/12 + 7500·50² ≈ **5,31×10⁷ mm⁴**. Başlığın Q'su = 7500·(175 − 125) = **375 000 mm³**. q = VQ/I = 3000·375 000/5,31×10⁷ ≈ **21,2 N/mm**. s ≤ F/q = 1000/21,2 ≈ **47 mm** ⇒ pratikte **45 mm**. Puanlama: ȳ 1, I 2, Q 1, q 2, s 1. {{neden: Üst başlığın alanını ve alt kenardan ağırlık merkezi uzaklığını yaz ¦ Düşey gövdenin alanını ve alt kenardan uzaklığını yaz ¦ Alan ağırlıklı ortalama ile tarafsız eksen yüksekliğini bul ¦ Paralel eksen teoremiyle T kesitin atalet momentini bul ¦ Başlığın tarafsız eksene göre statik momentini bul ¦ Birleşim düzeyindeki kayma akışını VQ bölü I ile bul ¦ Çivi kapasitesini kayma akışına bölerek en büyük aralığı bul ¦ Hesaplanan sınırı güvenli tarafa aşağı yuvarla}}
> Kirişin V'nin küçük olduğu bölgelerinde aralık artırılabilir.

? klasik
Dış ölçüsü 200 × 300 mm olan kutu kiriş, iki 200 × 20 mm başlık ile iki 20 × 260 mm gövdenin yapıştırılmasıyla yapılmıştır (gövdeler başlıkların arasında). V = 50 kN için her yapıştırma hattındaki kayma akışını ve tarafsız eksendeki kayma gerilmesini bulunuz.
= I = (200·300³ − 160·260³)/12 ≈ **2,157×10⁸ mm⁴**. Başlığın Q'su = 200·20·140 = 560 000 mm³ ⇒ toplam q = 50 000·560 000/2,157×10⁸ ≈ 129,8 N/mm; iki yapıştırma hattı var ⇒ **her hat ≈ 64,9 N/mm**. Tarafsız eksen: Q = 560 000 + 2·20·130·65 = 898 000 ⇒ τ = 50 000·898 000/(2,157×10⁸·40) ≈ **5,2 MPa**. Puanlama: I 2, q 2, hat başına 1, τ 2. {{neden: Dış dikdörtgenin atalet momentinden iç boşluğun atalet momentini çıkar ¦ Üst başlığın tarafsız eksene göre statik momentini bul ¦ Başlık birleşimindeki toplam kayma akışını VQ bölü I ile bul ¦ Toplam kayma akışını iki yapıştırma hattına eşit böl ¦ Başlık statik momentine iki gövde üst yarısınınkini ekle ¦ Toplam gövde kalınlığıyla tarafsız eksendeki kayma gerilmesini bul}}
> Tutkalın kayma gerilmesi q/(yapışma genişliği) = 64,9/20 ≈ 3,2 MPa'dır.

? klasik
100 mm × 250 mm ahşap kiriş (τ_em = 1 MPa) 10 kN kesme kuvveti taşıyor. Kayma güvenliğini kontrol ediniz. Aynı kesit iki adet 100 × 125 mm kalasın üst üste yapıştırılmasıyla yapılsaydı tutkal hattındaki gerilme ne olurdu?
= τ_max = 1,5V/A = 1,5·10 000/25 000 = **0,6 MPa** < 1 ✓. Tutkal hattı tam tarafsız eksende olduğundan oradaki gerilme de **0,6 MPa**'dır (kontrol: Q = 100·125·62,5 = 781 250; I = 1,302×10⁸ ⇒ τ = 10 000·781 250/(1,302×10⁸·100) = 0,6). Tutkalın kayma dayanımı en az bu kadar olmalıdır. Puanlama: τ_max 3, tutkal konumu 2, kontrol 2. {{neden: Dikdörtgen kesitte en büyük kayma gerilmesini bulup sınırla karşılaştır}}
> Tutkal hattını tarafsız eksenden uzağa koymak gerilmesini azaltır.

? klasik
Basit mesnetli, ortasından P yükü taşıyan dikdörtgen kesitli bir kirişte en büyük eğilme gerilmesinin en büyük kayma gerilmesine oranını bulunuz. L = 1 m, h = 250 mm için yorumlayınız.
= M_max = PL/4 ⇒ σ = 6M/(bh²) = 1,5PL/(bh²). V = P/2 ⇒ τ = 1,5V/(bh) = 0,75P/(bh). Oran: **σ/τ = 2L/h**. L = 1000, h = 250 ⇒ σ/τ = **8**. Ahşapta σ_em ≈ 10, τ_em ≈ 1 MPa (oran 10) olduğundan bu kısa kirişte **kayma** belirleyicidir. Uzun ve narin kirişlerde (L/h ≥ 10) eğilme belirleyicidir. Puanlama: σ 2, τ 2, oran 2, yorum 1. {{neden: Ortadan tekil yüklü basit kirişte en büyük momenti yaz ¦ Dikdörtgen kesitte en büyük eğilme gerilmesini P ve L cinsinden yaz ¦ Basit kirişte mesnet tepkisinden en büyük kesme kuvvetini yaz ¦ Dikdörtgen kesitte en büyük kayma gerilmesini P cinsinden yaz ¦ İki gerilme ifadesini oranlayarak boyutsuz narinlik ilişkisini bul ¦  ¦ Verilen açıklık ve yüksekliği oranda yerine koy ¦ }}
> Kısa konsollar ve bağlantı bölgeleri kayma açısından kontrol edilir.

? klasik
Dış çapı 100 mm, cidar kalınlığı 5 mm olan ince cidarlı boru 20 kN kesme kuvveti taşıyor. En büyük kayma gerilmesini bulunuz ve aynı alanlı dolu milinkiyle karşılaştırınız.
= Ortalama yarıçap r = 47,5 mm; A = 2πrt ≈ 1492 mm². İnce boru: τ_max ≈ 2V/A = 40 000/1492 ≈ **26,8 MPa**. Aynı alanlı dolu mil: τ = 4V/(3A) ≈ **17,9 MPa**. Boru, kesmede dolu milden daha yüksek gerilme verir (eğilmenin tersi); ancak kayma gerilmeleri genellikle eğilme gerilmelerinden çok küçük olduğundan boru yine de verimlidir. Puanlama: alan 1, boru τ 3, dolu τ 2, yorum 1. {{neden: Dış yarıçaptan cidar kalınlığının yarısını çıkarıp ortalama yarıçapı bul ¦ İnce cidarlı boru yaklaşımıyla kesit alanını bul ¦ İnce cidarlı boruda en büyük kayma gerilmesi formülünü uygula ¦ Aynı alanlı dolu milde en büyük kayma gerilmesini bul}}
> İnce cidarlı kesitlerde Q/t oranı yüksektir.

## zor

? coktan
I profilde başlığın içindeki (gövdeden uzak noktalarda) kayma gerilmesi nasıl değişir?
- Sabittir
* Başlığın serbest ucundan gövdeye doğru doğrusal artar
- Parabolik olarak azalır
- Her yerde sıfırdır
- Başlık ucunda en büyüktür
> Başlıkta yatay kayma akışı uçtan itibaren doğrusal birikir.

? coktan
Dikdörtgen kesitte kayma gerilmesinin τ_max'ın yarısı olduğu nokta tarafsız eksenden ne kadar uzaktadır?
- h/8
- h/4
* h/(2√2) ≈ 0,354h
- h/3
- h/2
> 1 − (2y/h)² = 0,5. {{neden: Parabolik kayma gerilmesi oranını yarıya eşitle}}

? coktan
Bir C (U) profile yük ağırlık merkezinden uygulanırsa ne olur?
- Yalnız eğilir
* Eğilmenin yanında burulur, çünkü kayma merkezi gövdenin dışındadır
- Yalnız burulur
- Eksenel uzar
- Hiçbir şey olmaz
> Burulmasız eğilme için yük kayma merkezinden geçmelidir.

? klasik
Basit mesnetli 2 m'lik ahşap kiriş 10 kN/m düzgün yayılı yük taşıyor. Genişlik 100 mm'dir; σ_em = 10 MPa, τ_em = 1 MPa. Gerekli kesit yüksekliğini eğilme ve kayma için ayrı ayrı bulunuz; hangisi belirleyicidir?
= M = wL²/8 = 10·4/8 = **5 kN·m**; V = wL/2 = **10 kN**. Eğilme: bh²/6 ≥ 5×10⁶/10 ⇒ h² ≥ 30 000 ⇒ **h ≥ 173 mm**. Kayma: 1,5V/(bh) ≤ 1 ⇒ h ≥ 1,5·10 000/100 = **150 mm**. **Eğilme belirleyicidir**; h = 180 mm seçilir (kontrol: σ ≈ 9,3 MPa, τ ≈ 0,83 MPa ✓). Puanlama: M ve V 2, eğilme h 2, kayma h 2, seçim 1. {{neden: Düzgün yüklü basit kirişte en büyük moment formülünü uygula ¦ Düzgün yüklü basit kirişte en büyük kesme kuvvetini bul ¦ Eğilme emniyet gerilmesine göre kesit modülü koşulunu yaz ¦ Eşitsizlikte kesit yüksekliğinin karesini yalnız bırak ¦ Karekök alarak eğilme için en küçük yüksekliği bul ¦ Kayma emniyet gerilmesine göre dikdörtgen kayma koşulunu yaz ¦ Eşitsizlikten kayma için en küçük yüksekliği çöz ¦ Büyük yüksekliği belirleyici seçip standart ölçüyle gerilmeleri doğrula}}
> Açıklık kısalırsa kayma belirleyici hale gelir.

? klasik
Bir çelik yapma I kiriş, iki 200 × 20 mm başlığın 10 × 260 mm gövdeye köşe kaynağıyla birleştirilmesiyle yapılıyor (I = 1,717×10⁸ mm⁴). V = 100 kN'dur. Her başlık–gövde birleşiminde iki kaynak hattı vardır ve kaynağın kapasitesi 400 N/mm'dir (her hat). Kaynak yeterli mi? Aralıklı kaynak yapılırsa 50 mm'lik kaynak parçaları arasındaki en büyük aralık ne olabilir?
= q = VQ/I = 100 000·560 000/1,717×10⁸ ≈ **326 N/mm** (iki hat birlikte). İki hattın kapasitesi 800 N/mm ⇒ sürekli kaynak **yeterli** (fazlasıyla). Aralıklı kaynak: 50 mm'lik parça çifti 2·400·50 = 40 000 N taşır ⇒ adım s ≤ 40 000/326 ≈ **122 mm** ⇒ parçalar arası boşluk ≈ 122 − 50 ≈ **72 mm** (pratikte 70 mm). Puanlama: q 2, sürekli kontrol 2, adım 2, boşluk 1. {{neden: Başlık statik momentiyle birleşimdeki toplam kayma akışını bul ¦ Bir hattın kapasitesini iki kaynak hattı için ikiyle çarp ¦ Kapasiteyi kayma akışıyla karşılaştırıp yeterliliğe karar ver ¦ İki kaynak parçasının birlikte taşıyabileceği toplam kuvveti bul ¦ Parça çiftinin kapasitesini kayma akışına bölerek adımı bul ¦ Kaynak adımından parça boyunu çıkarıp aradaki boşluğu bul}}
> Aralıklı kaynak düşük kesme kuvvetli bölgelerde malzeme tasarrufu sağlar.

? klasik
Dikdörtgen kesitte kayma gerilmesinin kesit üzerindeki integralinin V'ye eşit olduğunu gösteriniz.
= τ(y) = (6V/(bh³))(h²/4 − y²). ∫τ dA = ∫ τ·b dy (−h/2'den h/2'ye) = (6V/h³)∫(h²/4 − y²)dy = (6V/h³)[h²y/4 − y³/3] sınırlar ⇒ (6V/h³)·2(h³/8 − h³/24) = (6V/h³)·2·(h³/12) = (6V/h³)(h³/6) = **V** ✓. Bu, formülün denge koşulunu sağladığını gösterir; ortalama V/A, en büyük 1,5V/A'dır. Puanlama: integral kurulumu 2, hesap 4, yorum 1. {{neden: Dikdörtgen kesitte kayma gerilmesinin konuma bağlı ifadesini yaz ¦ Kayma gerilmesini tüm kesit yüksekliği boyunca integre et ¦ Sınırları yerleştirip sadeleştirerek toplamın kesme kuvvetine eşitliğini göster}}
> Benzer kontrol her kesit için yapılabilir.

? klasik
U (C) profillerde kayma merkezinin anlamını açıklayınız. Yük ağırlık merkezinden uygulanırsa ne olur, çözüm nedir?
= Kesitte oluşan kayma akışlarının (başlıklarda yatay, gövdede düşey) bileşkesi, ağırlık merkezinden değil **kayma merkezi** denen noktadan geçer. U profilde başlıklardaki yatay kayma kuvvetleri bir **kuvvet çifti** oluşturur; bu yüzden kayma merkezi **gövdenin dışında**, başlıkların açık olduğu tarafın tersindedir. Yük ağırlık merkezinden (veya gövde düzleminden) uygulanırsa kesit **eğilmenin yanında burulur**; açık ince cidarlı kesitler burulmada çok zayıf olduğundan büyük gerilme ve dönme oluşur. Çözüm: yükü kayma merkezinden geçirmek (bağlantı levhasıyla), iki U'yu sırt sırta birleştirmek veya simetrik (I, kutu) kesit kullanmak. Puanlama: tanım 2, U'daki yeri 2, sonucu 2, çözüm 1.
> Çift simetrik kesitlerde kayma merkezi ağırlık merkeziyle çakışır.

? klasik
Bir T kiriş (başlık 150 × 50 üstte, gövde 50 × 150; ȳ = 125 mm alttan, I = 5,31×10⁷ mm⁴) V = 3 kN taşıyor. Tarafsız eksendeki ve gövde–başlık birleşimindeki (gövdede) kayma gerilmelerini bulunuz.
= Tarafsız eksen (gövdede, t = 50): altındaki alan 50·125, ȳ′ = 62,5 ⇒ Q = 50·125·62,5 = **390 625 mm³** ⇒ τ = 3000·390 625/(5,31×10⁷·50) ≈ **0,44 MPa**. Birleşim (gövdede, t = 50): Q = başlığın Q'su = 375 000 ⇒ τ = 3000·375 000/(5,31×10⁷·50) ≈ **0,42 MPa**. Başlık tarafında (t = 150) ≈ 0,14 MPa. Puanlama: Q(NA) 2, τ(NA) 2, birleşim Q ve τ 2, başlık 1. {{neden: Tarafsız eksenin altındaki gövde alanını ve merkez uzaklığını yaz ¦ Alan ve merkez uzaklığını çarpıp statik momenti bul ¦ Gövde kalınlığıyla tarafsız eksendeki kayma gerilmesini bul ¦ Birleşim düzeyinde başlığın statik momentini al ¦ Birleşimde gövde kalınlığıyla kayma gerilmesini bul ¦ Aynı düzeyde başlık genişliğiyle kayma gerilmesini bul}}
> Birleşim tarafsız eksene yakın olduğundan iki değer birbirine yakındır.

? klasik
Kayma gerilmesi formülünün (τ = VQ/(It)) geçerlilik sınırlarını ve hangi durumlarda hatalı sonuç verebileceğini tartışınız.
= Formül, τ'nun **kesit genişliği t boyunca düzgün** dağıldığını varsayar ve kiriş eğilme formülüne (doğrusal elastik, düzlem kesit, simetri düzleminde yükleme) dayanır. Hatalı olduğu durumlar: (1) **Geniş ve basık kesitler** (b ≫ h): kenarlarda gerçek τ ortalamadan belirgin büyüktür; (2) kesit **sınırının yüke paralel olmadığı** yerler (daire, üçgen kenarları): kayma gerilmesi yüzeye teğet olmalıdır; (3) **ani kesit değişimleri ve köşeler** (gerilme yığılması); (4) yük ve mesnet noktalarının hemen yakını (Saint-Venant bölgesi); (5) **plastik** davranış ve kompozit/anizotrop malzeme; (6) ince cidarlı açık kesitlerde yük kayma merkezinden geçmiyorsa ek burulma gerilmeleri. Dar dikdörtgen ve I gövdesi için sonuçlar çok iyidir. Puanlama: varsayımlar 2, hatalı durumlardan en az 4'ü 4, iyi olduğu durum 1.
> Bu sınırlar sonlu eleman analiziyle incelenir.

? klasik
Üç adet 100 × 50 mm kalas üst üste konup bulonlarla birleştirilerek 100 × 150 mm kesitli bir kiriş yapılıyor. V = 8 kN ve bir bulonun her kayma düzlemindeki kapasitesi 2 kN'dur. Bulon aralığını bulunuz.
= I = 100·150³/12 = **2,8125×10⁷ mm⁴**. Ara yüzler tarafsız eksenden 25 mm uzakta; üst (veya alt) kalasın Q'su = 100·50·50 = **250 000 mm³**. q = VQ/I = 8000·250 000/2,8125×10⁷ ≈ **71,1 N/mm**. Bulon her iki ara yüzden geçer ve her ara yüzde bir kayma düzlemi 2 kN taşır ⇒ s ≤ 2000/71,1 ≈ **28 mm** ⇒ pratikte **25 mm**. Puanlama: I 2, Q 2, q 2, s 1. {{neden: Üst kalasın statik momentiyle ara yüzdeki kayma akışını bul ¦ Bulon kayma kapasitesini kayma akışına bölerek en büyük aralığı bul ¦ Bulunan aralığı uygulama için aşağı yuvarla}}
> Bu kadar sık bulon pratik değildir; tutkal veya daha büyük kapasiteli bağlantı tercih edilir.

? klasik
200 × 300 mm I profilde (başlık 200 × 20, gövde 10 × 260, I = 1,717×10⁸ mm⁴) gövdedeki kayma gerilmelerinin bileşkesini hesaplayarak kesme kuvvetinin ne kadarının gövde tarafından taşındığını bulunuz.
= Gövdede (−130 ≤ y ≤ 130): τ(y) = V[200·20·140 + 10(130² − y²)/2]/(I·10). Gövde bileşkesi = ∫τ·10 dy = (V/I)[560 000·260 + 5·(2·130³ − 2·130³/3)] = (V/I)[1,456×10⁸ + 1,465×10⁷] ≈ (V/I)·1,602×10⁸ ≈ **0,933V**. Yani kesme kuvvetinin yaklaşık **%93'ünü gövde**, kalan %7'sini başlıklar taşır. Bu, I profillerde τ ≈ V/(t_wh_w) yaklaşımının dayanağıdır. Puanlama: τ(y) 2, integral 3, oran 1, yorum 1. {{neden: Gövde boyunca statik momenti yazıp kayma gerilmesi fonksiyonunu kur ¦ Kayma gerilmesini gövde alanı boyunca integre edip bileşkeyi bul ¦ }}
> Eğilme momentinin ise büyük kısmını başlıklar taşır.

? klasik
Bir levha kiriş (plate girder) 300 × 25 mm başlıklar ve 12 × 1000 mm gövdeden oluşur (toplam yükseklik 1050 mm). V = 600 kN için en büyük kayma gerilmesini, yaklaşık ortalama gövde gerilmesini ve başlık–gövde birleşimindeki kayma akışını bulunuz.
= I = (300·1050³ − 288·1000³)/12 ≈ **4,94×10⁹ mm⁴**. Başlığın Q'su = 300·25·512,5 ≈ 3,844×10⁶ mm³; tarafsız eksende Q = 3,844×10⁶ + 12·500·250 = 5,344×10⁶ mm³ ⇒ τ_max = 600 000·5,344×10⁶/(4,94×10⁹·12) ≈ **54,1 MPa**. Ortalama: V/(t_wh_w) = 600 000/12 000 = **50 MPa**. Birleşim kayma akışı: q = VQ_başlık/I ≈ 600 000·3,844×10⁶/4,94×10⁹ ≈ **467 N/mm** (iki kaynak hattına paylaşılır). Puanlama: I 2, τ_max 2, ortalama 1, q 2. {{neden: Dış dikdörtgenden gövde yanlarındaki boşlukları çıkarıp atalet momentini bul ¦ Üst başlığın tarafsız eksene göre statik momentini bul ¦ Başlık statik momentine üst gövde yarısınınkini ekle ¦ Gövde kalınlığıyla tarafsız eksendeki en büyük kayma gerilmesini bul ¦ Kesme kuvvetini gövde alanına bölerek ortalama gerilmeyi bul}}
> İnce, yüksek gövdelerde kayma burkulması için berkitme levhaları konur.

? klasik
Dikdörtgen kesitli bir kirişte en büyük kayma gerilmesi ile ortalama kayma gerilmesi (V/A) neden farklıdır? Ortalama gerilmeyle yapılan tasarımın sonucunu tartışınız.
= Kayma gerilmesi kesit yüksekliği boyunca **paraboliktir**: serbest yüzeylerde (üst ve alt) **sıfır** olmak zorundadır, tarafsız eksende en büyüktür. Toplamı V'ye eşit olduğundan tepe değer ortalamanın üstünde kalır: **τ_max = 1,5·V/A**, yani ortalamadan **%50 fazla**. Ortalama V/A ile yapılan tasarım kayma gerilmesini **%33 eksik** tahmin eder (güvensiz tarafta). Perçin ve pim gibi doğrudan kesmede ortalama gerilme kullanılabilir; kirişlerde ise eğilmeyle birlikte oluşan kaymada dağılım hesaba katılmalıdır. Puanlama: dağılım nedeni 3, oran 2, tasarım sonucu 2.
> Dairede bu oran 4/3, ince borularda 2'dir.
