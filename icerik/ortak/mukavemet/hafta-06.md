# 6. Hafta: Kesme Kuvveti ve Eğilme Momenti Diyagramları

## kolay

? coktan
Basit mesnetli, ortasından P yükü taşıyan L açıklıklı kirişte en büyük eğilme momenti nedir?
- PL/2
* PL/4
- PL/8
- PL
- P/4
> Her mesnet P/2 taşır; ortada M = (P/2)(L/2).

? coktan
Düzgün yayılı w yükü taşıyan basit mesnetli kirişte en büyük moment nedir?
- wL²/2
- wL²/4
* wL²/8
- wL/8
- wL²/12
> Ortada oluşur.

? coktan
Ucunda P yükü taşıyan L boyundaki konsol kirişte en büyük moment nerede ve ne kadardır?
- Serbest uçta, PL
* Ankastre uçta, PL
- Ortada, PL/2
- Ankastre uçta, PL/2
- Serbest uçta, 0
> Serbest uçta M = 0'dır.

? coktan
Kesme kuvveti ile eğilme momenti arasındaki ilişki hangisidir?
* dM/dx = V
- dV/dx = M
- dM/dx = −w
- d²V/dx² = M
- M = V·L her zaman
> Moment diyagramının eğimi kesme kuvvetidir.

? coktan
Kirişin bir bölgesinde yük yoksa kesme kuvveti diyagramı nasıldır?
* Sabit (yatay doğru)
- Doğrusal
- Parabol
- Kübik
- Sıfır
> dV/dx = −w = 0. {{neden: Yük sıfırsa kesme kuvvetinin türevi sıfır, yani V sabittir}}

? dy
Pozitif eğilme momenti kirişi "gülen yüz" biçiminde eğer; alt lifler çekmeye çalışır.
= doğru
> Bu kabul yaygın işaret kuralıdır.

? dy
Tekil bir kuvvet çifti (moment) kesme kuvveti diyagramında sıçrama oluşturur.
= yanlış
> Kuvvet çifti moment diyagramında sıçrama yapar, V'yi etkilemez.

? dy
Eğilme momentinin yerel en büyük değeri kesme kuvvetinin sıfır olduğu ya da işaret değiştirdiği noktadadır.
= doğru
> dM/dx = V = 0. {{neden: Momentin türevi kesme kuvvetine eşit olduğundan uç değerde V sıfırdır}}

? klasik
6 m açıklıklı basit mesnetli kirişe sol mesnetten 2 m uzaklıkta 30 kN tekil yük etkiyor. Mesnet tepkilerini, kesme kuvveti ve moment diyagramlarını belirleyip en büyük momenti bulunuz.
= ΣM_A: R_B·6 = 30·2 ⇒ **R_B = 10 kN**; **R_A = 20 kN**. V: 0 < x < 2 m'de **+20 kN**, 2 < x < 6 m'de **−10 kN** (yük noktasında 30 kN sıçrama). M: doğrusal; A'da 0, x = 2 m'de **M_max = 20·2 = 40 kN·m**, B'de 0. Kontrol: Pab/L = 30·2·4/6 = 40 ✓. Puanlama: tepkiler 2, V diyagramı 2, M diyagramı 2, M_max 1. {{neden: A mesnedine göre moment dengesi yaz ¦ Moment denkleminden R_B tepkisini çek ¦ Düşey kuvvet dengesinden R_A tepkisini bul ¦ Kesme kuvveti diyagramının alanıyla en büyük momenti bul ¦ Tekil yüklü basit kiriş formülüyle sonucu doğrula}}
> En büyük moment tekil yükün altındadır.

? klasik
Yük, kesme kuvveti ve eğilme momenti arasındaki diferansiyel ilişkileri türetiniz ve diyagram çiziminde nasıl kullanıldıklarını açıklayınız.
= Kirişten dx boyunda bir eleman alınır; üzerinde w·dx yayılı yük (aşağı), sol yüzde V ve M, sağ yüzde V + dV ve M + dM vardır. Düşey denge: V − w dx − (V + dV) = 0 ⇒ **dV/dx = −w**. Sağ yüze göre moment: −M − V dx + w dx(dx/2) + (M + dM) = 0, ikinci mertebe terim ihmal ⇒ **dM/dx = V**. Kullanım: (1) iki nokta arasındaki V farkı, yük diyagramının alanının eksisidir; (2) M farkı, V diyagramının alanıdır; (3) V = 0 olan noktada M yerel uç değer alır; (4) yük yoksa V sabit, M doğrusal; düzgün yükte V doğrusal, M parabol. Puanlama: düşey denge 2, moment dengesi 2, kullanım 3. {{neden: dx elemanındaki düşey kuvvetlerin toplamını sıfıra eşitle ¦ V terimlerini sadeleştirip dx'e böl ¦ dx elemanının sağ yüzüne göre moment dengesi yaz ¦ M terimlerini sadeleştirip dx'e böl}}
> Tekil kuvvet ve momentlerde sıçramalar ayrıca eklenir.

? klasik
Basit mesnetli, L = 8 m açıklıklı kiriş tüm boyunca w = 10 kN/m düzgün yük taşıyor. V(x) ve M(x) denklemlerini yazıp en büyük momenti bulunuz.
= Tepkiler R_A = R_B = wL/2 = **40 kN**. Kesimden: **V(x) = 40 − 10x**, **M(x) = 40x − 5x²** (kN, kN·m). V = 0 ⇒ x = 4 m (ortada). **M_max = 40·4 − 5·16 = 80 kN·m** (= wL²/8). V uçlarda ±40 kN. Puanlama: tepkiler 1, V(x) 2, M(x) 2, M_max 2. {{neden: Simetriden toplam düzgün yükü iki mesnete eşit böl ¦ x noktasında kesim yapıp sol parçanın kuvvet ve moment dengesini yaz ¦ En büyük moment noktasını bulmak için kesme kuvvetini sıfıra eşitle ¦ V(x) denkleminden x konumunu çek ¦ Bulunan x değerini M(x) denkleminde yerine koy}}
> M(x) parabolüdür, ortaya göre simetriktir.

? klasik
3 m boyundaki konsol kirişin serbest ucunda 10 kN tekil yük ve tüm boyunca 4 kN/m düzgün yük vardır. Ankastre uçtaki tepkileri, V ve M diyagramlarının biçimini ve en büyük değerlerini bulunuz.
= Ankastrede düşey tepki R = 10 + 4·3 = **22 kN**, moment M_A = 10·3 + 4·3·1,5 = **48 kN·m** (negatif moment, üst lifler çekmede). Serbest uçtan x uzaklıkta: V(x) = 10 + 4x (doğrusal; uçta 10, ankastrede 22 kN), M(x) = −(10x + 2x²) (parabol; uçta 0, ankastrede −48 kN·m). Puanlama: tepkiler 3, V biçimi 2, M biçimi 2.
> Konsollarda en büyük moment her zaman ankastre uçtadır.

## orta

? coktan
Basit mesnetli kirişte a = 2 m, b = 4 m'de P = 30 kN varsa en büyük moment kaçtır?
- 20 kN·m
* 40 kN·m
- 45 kN·m
- 60 kN·m
- 90 kN·m
> M = Pab/L.

? coktan
Düzgün yayılı yük bulunan bir bölgede eğilme momenti diyagramı nasıldır?
- Sabit
- Doğrusal
* Parabol (ikinci derece)
- Kübik
- Basamaklı
> V doğrusal ⇒ M ikinci derece.

? coktan
Basit mesnetli 6 m kirişin ortasına saat yönünde 24 kN·m kuvvet çifti uygulanıyor. Sol mesnet tepkisinin büyüklüğü kaçtır?
* 4 kN
- 6 kN
- 8 kN
- 12 kN
- 24 kN
> R = M₀/L; tepkiler bir kuvvet çifti oluşturur.

? coktan
Basit mesnetli kirişte doğrusal artan üçgen yük (A'da 0, B'de w₀) varsa en büyük moment nerede oluşur?
- x = L/2
- x = L/3
* x = L/√3
- x = 2L/3
- x = L
> V(x) = w₀L/6 − w₀x²/(2L) = 0. {{neden: En büyük moment için kesme kuvveti ifadesini sıfıra eşitle}}

? dy
Kesme kuvveti diyagramının iki nokta arasındaki alanı, o noktalar arasındaki moment değişimine eşittir.
= doğru
> M₂ − M₁ = ∫V dx. {{neden: dM/dx ile V ilişkisinin iki nokta arasında integralini al}}

? dy
Çıkmalı bir kirişte mesnet üzerindeki moment her zaman pozitiftir.
= yanlış
> Çıkma kısmındaki yükler mesnet üzerinde negatif moment oluşturur.

? klasik
A (x = 0) ve B (x = 6 m) noktalarından mesnetli, C'ye (x = 8 m) uzanan çıkmalı kiriş tüm boyunca 10 kN/m düzgün yük taşıyor. Tepkileri, en büyük pozitif ve negatif momentleri bulunuz.
= ΣM_A: R_B·6 = 10·8·4 = 320 ⇒ **R_B ≈ 53,3 kN**; R_A = 80 − 53,3 ≈ **26,7 kN**. AB'de V(x) = 26,7 − 10x = 0 ⇒ x ≈ 2,67 m ⇒ **M⁺_max ≈ 26,7·2,67 − 5·2,67² ≈ 35,6 kN·m**. B mesnedinde (çıkmadan) **M⁻ = −10·2²/2 = −20 kN·m**. C serbest ucunda M = 0. Puanlama: tepkiler 2, V = 0 noktası 1, M⁺ 2, M⁻ 2. {{neden: A mesnedine göre moment dengesi yaz ¦ Moment denkleminden R_B tepkisini çek ¦ Toplam yükten R_B'yi çıkararak R_A'yı bul ¦ Pozitif en büyük moment için kesme kuvvetini sıfıra eşitle ¦ Kesme denkleminden sıfır noktasını çek ¦ Bu konumda sol parçanın moment dengesiyle en büyük pozitif momenti bul ¦ Çıkma parçasındaki düzgün yükün B'ye göre momentini al ¦ }}
> İki farklı işaretli moment, kesitin hem üst hem alt liflerinin kontrolünü gerektirir.

? klasik
L = 6 m basit mesnetli kirişte yük A'da sıfırdan B'de w₀ = 12 kN/m'ye doğrusal artmaktadır. Tepkileri, V(x), M(x) denklemlerini ve en büyük momenti bulunuz.
= Toplam yük w₀L/2 = 36 kN, etki noktası A'dan 2L/3 = 4 m ⇒ R_B = 36·4/6 = **24 kN**, R_A = **12 kN**. w(x) = 2x kN/m ⇒ V(x) = 12 − x², M(x) = 12x − x³/3. V = 0 ⇒ x = √12 ≈ **3,46 m** (= L/√3). M_max = 12·3,464 − 3,464³/3 ≈ 41,57 − 13,86 ≈ **27,7 kN·m** (= w₀L²/(9√3)). Puanlama: tepkiler 2, V(x) 2, M(x) 1, M_max 2. {{neden: Üçgen yükün alanını ve ağırlık merkezini belirle ¦ A'ya göre moment ve düşey dengeden mesnet tepkilerini bul ¦ Doğrusal artan üçgen yükün x'e bağlı denklemini yaz ¦ Yükü integre ederek V(x)'i, sonra V(x)'i integre ederek M(x)'i bul ¦ En büyük moment için kesme kuvvetini sıfıra eşitle ¦ V(x) denkleminden x konumunu çek ¦ Bulunan x değerini M(x) denkleminde yerine koy}}
> Üçgen yükte M kübik bir eğridir.

? klasik
L = 6 m basit mesnetli kirişin ortasına saat yönünde M₀ = 24 kN·m kuvvet çifti uygulanıyor. Tepkileri, V ve M diyagramlarını belirleyiniz.
= Saat yönündeki kuvvet çiftini dengelemek için tepkiler saat yönünün tersine bir çift oluşturmalıdır: **R_A = 4 kN aşağı**, **R_B = 4 kN yukarı** (R = M₀/L = 24/6). V tüm boyda sabit **−4 kN**. M(x) = −4x: x = 3 m'nin solunda 0'dan **−12 kN·m**'ye iner; saat yönündeki kuvvet çiftinde M, 24 kN·m **yukarı sıçrar**: −12 + 24 = **+12 kN·m**; sonra B'de doğrusal olarak 0'a döner. |M|_max = 12 kN·m (kuvvet çiftinin iki yanında). Puanlama: tepkiler ve yönleri 2, V 2, M sıçraması 2, sonuç 1. {{neden: -}}
> Kuvvet çifti V'yi değiştirmez, yalnız M'de sıçrama yapar.

? klasik
L = 10 m basit mesnetli kiriş tüm boyda 5 kN/m düzgün yük ve sol mesnetten 3 m uzaklıkta 40 kN tekil yük taşıyor. Tepkileri ve en büyük momenti bulunuz.
= ΣM_A: R_B·10 = 40·3 + 50·5 = 370 ⇒ **R_B = 37 kN**, **R_A = 53 kN**. V: x = 3 m'nin hemen solunda 53 − 15 = 38 kN, hemen sağında 38 − 40 = −2 kN ⇒ V, tekil yükte işaret değiştirir. **M_max = M(3) = 53·3 − 5·3²/2 = 159 − 22,5 = 136,5 kN·m**. Puanlama: tepkiler 2, V işaret değişimi 3, M_max 2. {{neden: A mesnedine göre moment dengesi yaz ¦ Moment ve düşey kuvvet dengesinden tepkileri bul ¦ Tekil yükün solunda ve sağında kesme kuvvetini kontrol et ¦ Kesme kuvveti işaret değiştirdiği için en büyük moment bu noktadadır ¦ Sol parçanın tekil yük noktasına göre momentini al}}
> V'nin sıfırdan geçmeden işaret değiştirdiği tekil yük noktası M_max yeridir.

? klasik
Bir kirişin V diyagramı veriliyor: 0–2 m arası +15 kN sabit, 2–5 m arası 15'ten −15 kN'a doğrusal azalıyor, 5–7 m arası −15 kN sabit. Kiriş basit mesnetlidir. Yükleme durumunu tanımlayıp M diyagramını çiziniz (değerleriyle).
= Yükleme: A'da R_A = 15 kN; 0–2 m yüksüz; 2–5 m arasında V 30 kN azaldığı için **w = 10 kN/m** düzgün yük; 5–7 m yüksüz; B'de R_B = 15 kN. M: x = 2'de M = 15·2 = **30 kN·m** (doğrusal artış); 2–5 m parabol, V = 0 noktası x = 3,5 m ⇒ M = 30 + (1/2)·15·1,5 = **41,25 kN·m** (en büyük); x = 5'te M = 41,25 − 11,25 = **30 kN·m**; 5–7 m doğrusal azalarak B'de 0. Puanlama: yükleme 3, M değerleri 3, biçim 1. {{neden: Sağ uçtaki kesme kuvveti değerinden B tepkisini oku ¦ İlk bölgedeki sabit kesme diyagramının alanını al ¦ Doğrusal azalan kesme kuvvetinin sıfır olduğu orta noktayı belirle ¦ Üçgen kesme alanını önceki momente ekle ¦ Negatif kesme alanlarını sırayla çıkararak kalan moment değerlerini bul}}
> Simetrik yükleme simetrik M diyagramı verir.

? klasik
Gerber (mafsallı) kirişlerde iç mafsalın moment diyagramı üzerindeki etkisini açıklayınız. Mafsal noktasında moment neden sıfırdır?
= Gerber kirişi, iç mafsallarla birbirine bağlanmış kiriş parçalarından oluşur. **İç mafsal moment aktaramaz** (serbestçe döner); bu nedenle mafsal noktasında **M = 0**'dır. Bu koşul ek bir denklem sağlar: her mafsal için mafsalın bir tarafındaki parçanın mafsala göre moment toplamı sıfırdır ⇒ normalde hiperstatik görünen sürekli kiriş **izostatik** hâle gelir. Çözümde önce mafsalla asılı (taşınan) parça çözülür, mafsal kuvveti taşıyan parçaya yük olarak aktarılır. V mafsalda süreklidir (sıçrama yoksa). Puanlama: tanım 2, M = 0 nedeni 2, ek denklem ve çözüm yolu 3.
> Uzun köprülerde mafsallar mesnet oturmalarından doğan gerilmeleri azaltır.

## zor

? coktan
Çıkmalı kirişte (A: x = 0, B: x = 6 m, serbest uç C: x = 8 m, tüm boyda 10 kN/m) B'deki moment kaçtır?
- 0
- −10 kN·m
* −20 kN·m
- −40 kN·m
- +35,6 kN·m
> B'den sağdaki 2 m'lik yük: −10·2·1.

? coktan
L = 10 m kirişte 5 kN/m yayılı yük ve x = 3 m'de 40 kN tekil yük var (R_A = 53 kN). En büyük moment kaçtır?
- 125 kN·m
- 130,5 kN·m
* 136,5 kN·m
- 140,5 kN·m
- 159 kN·m
> M(3) = 53·3 − 5·9/2. {{neden: Sol tepki ve yayılı yükün tekil yük noktasına göre momentini al}}

? coktan
Basit mesnetli üçgen yüklü kirişte (w₀ = 12 kN/m, L = 6 m) en büyük moment yaklaşık kaçtır?
- 18 kN·m
* 27,7 kN·m
- 36 kN·m
- 54 kN·m
- 72 kN·m
> w₀L²/(9√3).

? klasik
Uzunluğu L olan basit mesnetli kiriş üzerinde, aralarında d mesafesi olan iki eşit P yükü (ör. bir araç aksı) hareket ediyor. En büyük momentin oluştuğu konumu ve değerini bulunuz. L = 12 m, d = 2 m, P = 50 kN için hesaplayınız.
= Hareketli yük kuralı: en büyük moment, yüklerden birinin altında oluşur ve bu yük ile **bileşkenin** orta noktası kirişin ortasına simetrik yerleştirildiğinde elde edilir. Bileşke 2P, iki yükün ortasında; sol yük kiriş ortasından d/4 solda olur: x₁ = L/2 − d/4 = 6 − 0,5 = **5,5 m**, x₂ = 7,5 m. R_A = [50(12 − 5,5) + 50(12 − 7,5)]/12 = (325 + 225)/12 ≈ **45,83 kN**. M(x₁) = 45,83·5,5 ≈ **252,1 kN·m**. (Kontrol: iki yük ortaya simetrik konduğunda M = 50·5·... = 250 kN·m < 252,1.) Puanlama: kural 3, konum 1, tepki 1, M_max 2. {{neden: Sol tepkiyi ilk yükün A mesnedine uzaklığıyla çarp ¦ Simetrik yerleşimdeki momentle karşılaştırarak en büyük değeri doğrula}}
> Köprü tasarımında hareketli yükler için etki çizgileri kullanılır.

? klasik
L uzunluğunda basit mesnetli bir kirişe w(x) = w₀sin(πx/L) dağılı yük etkiyor. Tepkileri, V(x) ve M(x)'i bulunuz; en büyük momenti düzgün yayılı yüklü (aynı toplam yük) kirişle karşılaştırınız.
= Toplam yük ∫₀ᴸ w₀sin(πx/L)dx = 2w₀L/π ⇒ simetriden **R_A = R_B = w₀L/π**. V(x) = R_A − ∫₀ˣ w dx = w₀L/π − (w₀L/π)(1 − cos(πx/L)) = **(w₀L/π)cos(πx/L)**. M(x) = ∫V dx = **(w₀L²/π²)sin(πx/L)** (M(0) = 0). M_max = w₀L²/π² ≈ 0,1013w₀L² (ortada). Aynı toplam yükle düzgün yük w = 2w₀/π ⇒ M = wL²/8 = w₀L²/(4π) ≈ 0,0796w₀L² ⇒ sinüs yük **%27 daha büyük** moment verir (yük ortada yoğun). Puanlama: tepkiler 2, V 2, M 2, karşılaştırma 1. {{neden: Yayılı yük fonksiyonunu kiriş boyu boyunca integre et ¦ Simetrik yüklemeden toplam yükü iki mesnete eşit böl ¦ A tepkisinden x'e kadar olan yük integralini çıkar ¦ Kesme kuvvetini integre edip sınır koşuluyla sabiti sıfırla ¦ Sinüsün en büyük olduğu orta noktada momenti değerlendir ¦ Toplam yükü kiriş boyu L'ye bölerek eşdeğer düzgün yükü bul ¦ Düzgün yüklü basit kirişin en büyük moment formülünde yerine koy}}
> Yük ortaya yoğunlaştıkça moment artar.

? klasik
Bir konsol kirişin üzerindeki yük, ankastre uçta w₀'dan serbest uçta sıfıra doğrusal azalmaktadır (L uzunluk). Ankastre uçtaki tepkileri ve M(x)'i (serbest uçtan x) bulunuz. w₀ = 6 kN/m, L = 4 m için sayısal değerleri veriniz.
= Serbest uçtan x uzaklıkta yük şiddeti w = w₀x/L. Serbest uç ile x arasındaki yük: w₀x²/(2L), etki noktası kesitten x/3 ⇒ **V(x) = −w₀x²/(2L)** (işaret kabulüne göre), **M(x) = −w₀x³/(6L)**. Ankastrede (x = L): R = **w₀L/2 = 12 kN**, M_A = **w₀L²/6 = 16 kN·m** (negatif). Puanlama: w(x) 1, V(x) 2, M(x) 2, sayısal 2. {{neden: Benzer üçgenlerden x konumundaki yük şiddetini yaz ¦ Üçgen yük parçasının alanını ve ağırlık merkezini belirle ¦ Kesimdeki kuvvet ve moment dengesinden V(x) ve M(x)'i yaz ¦ x yerine L koyup verilen değerlerle ankastre tepkilerini bul}}
> Moment kübik olarak artar.

? klasik
Simetrik iki mesnet üzerinde, her iki ucu a uzunluğunda çıkma yapan toplam uzunluğu L + 2a olan bir kiriş tüm boyda düzgün w taşıyor (mesnetler arası L). Mesnet üzerindeki negatif moment ile açıklık ortasındaki pozitif momentin mutlak değerce eşit olması için a/L oranını bulunuz.
= Simetri ⇒ her tepki R = w(L + 2a)/2. Mesnet momenti: M_mesnet = −wa²/2. Açıklık ortası: M_orta = R·(L/2) − w(a + L/2)²/2 = w(L + 2a)L/4 − w(a + L/2)²/2 = wL²/8 − wa²/2. Koşul |M_mesnet| = M_orta: wa²/2 = wL²/8 − wa²/2 ⇒ wa² = wL²/8 ⇒ **a = L/(2√2) ≈ 0,354L**. Bu durumda her iki moment **wL²/16**'dır (basit kirişin yarısı). Puanlama: tepki 1, iki moment 3, koşul ve çözüm 3. {{neden:  ¦ Simetriden toplam düzgün yükü iki mesnete eşit böl ¦ Çıkma parçasındaki düzgün yükün mesnede göre momentini al ¦ Sol yarıdaki tepki ve yayılı yükün açıklık ortasına göre momentini al ¦ İki momentin mutlak değerlerini birbirine eşitle ¦ Benzer terimleri bir tarafta topla ¦ w'yi sadeleştirip karekök alarak a'yı L cinsinden çek}}
> Çıkma uzunluğunu ayarlamak en büyük momenti yarıya indirebilir.

? klasik
Basit mesnetli 8 m'lik kirişte sol yarıda (0–4 m) 6 kN/m düzgün yük, x = 6 m'de 20 kN tekil yük vardır. Tepkileri, V diyagramını ve en büyük momenti bulunuz.
= Yükler: yayılı 24 kN (x = 2 m'de), tekil 20 kN (x = 6 m). ΣM_A: R_B·8 = 24·2 + 20·6 = 168 ⇒ **R_B = 21 kN**, **R_A = 23 kN**. V: 0–4 m'de V = 23 − 6x (x = 4'te −1 kN) ⇒ V = 0, **x = 23/6 ≈ 3,83 m**; 4–6 m'de V = −1 kN; 6–8 m'de V = −21 kN. M(3,83) = 23·3,833 − 3·3,833² ≈ 88,17 − 44,08 ≈ **44,1 kN·m** (en büyük). Kontrol: M(4) = 92 − 48 = 44, M(6) = 44 − 2 = 42, M(8) = 42 − 42 = 0 ✓. Puanlama: tepkiler 2, V 2, M_max 2, kontrol 1. {{neden: Yayılı yükün bileşkesini ve etki noktasını belirle ¦ A mesnedine göre moment dengesi yaz ¦ Moment ve düşey kuvvet dengesinden tepkileri bul ¦ Yayılı yük bölgesinde kesim yaparak V(x)'i yaz ¦ En büyük moment için kesme kuvvetini sıfıra eşitleyip x'i çek ¦ Yüksüz aralıkta kesme kuvveti sabit kalır ¦ Tekil yük noktasında kesme kuvvetini aşağı sıçrat ¦ V'nin sıfır olduğu konumda sol parçanın momentini al ¦ Kesme alanlarıyla sağ uca kadar ilerleyip sıfıra kapanışı doğrula}}
> Kontrol olarak M'nin sağ mesnette sıfıra dönmesi denetlenir.

? klasik
Bir kirişin moment diyagramı M(x) = 30x − 5x² (0 ≤ x ≤ 6 m, kN·m) olarak verilmiştir. Bu moment diyagramını oluşturan yüklemeyi, mesnet tepkilerini ve kesme diyagramını bulunuz.
= V(x) = dM/dx = **30 − 10x** ⇒ V(0) = 30 kN, V(6) = −30 kN. w = −dV/dx = **10 kN/m** (düzgün, aşağı). M(0) = 0 ve M(6) = 180 − 180 = 0 ⇒ **basit mesnetli 6 m kiriş**; tepkiler **R_A = 30 kN** (V(0)), **R_B = 30 kN** (−V(6)). M_max x = 3 m'de 45 kN·m (= wL²/8 ✓). Puanlama: V(x) 2, w 2, mesnet koşulları ve tepkiler 2, kontrol 1. {{neden: Moment fonksiyonunun x'e göre türevini alarak kesme kuvvetini bul ¦ Kesme kuvvetini kirişin iki ucunda değerlendir ¦ Kesme kuvvetinin eksi türevini alarak yayılı yükü bul ¦ Uçlardaki moment değerlerini kontrol et ¦ Sıfır uç momentlerinden basit mesneti, uç kesmelerden tepkileri belirle ¦ Orta noktadaki momenti standart formülle doğrula}}
> Diferansiyel ilişkiler ters yönde de kullanılabilir.

? klasik
4 m boyundaki konsol kirişin serbest ucunda 8 kN, ankastre uçtan 2 m uzaklıkta 12 kN tekil yük vardır. Ankastre tepkilerini bulup V ve M diyagramlarını değerleriyle tanımlayınız.
= R = 8 + 12 = **20 kN**, M_A = 8·4 + 12·2 = **56 kN·m** (negatif moment). Ankastreden x uzaklıkta: 0–2 m'de V = 20 kN, 2–4 m'de V = 8 kN (12 kN sıçrama). M: x = 0'da −56, x = 2'de −56 + 20·2 = **−16 kN·m**, x = 4'te −16 + 8·2 = **0**. M diyagramı parça parça doğrusaldır. Puanlama: tepkiler 2, V 2, M değerleri 3. {{neden: Düşey kuvvet ve ankastreye göre moment dengesinden tepkileri bul ¦ Tekil yüklerde sıçrama yaparak iki aralıktaki sabit kesmeleri yaz ¦ Ankastre momentine kesme diyagramının alanlarını sırayla ekle}}
> Tekil yükler arasında M doğrusal değişir.

? klasik
A (x = 0) ve B (x = 4 m) mesnetli kiriş, C'ye (x = 5,5 m) uzanan bir çıkmaya sahiptir ve yalnız C ucunda 10 kN yük taşır. Tepkileri ve moment diyagramını bulunuz.
= ΣM_A: R_B·4 = 10·5,5 ⇒ **R_B = 13,75 kN** (yukarı); R_A = 10 − 13,75 = **−3,75 kN** (yani 3,75 kN **aşağı**; A mesnedi kirişi tutmalıdır). M: A'da 0, AB boyunca doğrusal M = −3,75x ⇒ B'de **−15 kN·m**; BC boyunca doğrusal olarak C'de 0'a döner (kontrol: −10·1,5 = −15 ✓). Kirişin tamamı negatif momentte (üst lifler çekme). Puanlama: tepkiler 3, M diyagramı 3, yorum 1. {{neden: A mesnedine göre moment dengesi yaz ¦ Moment denkleminden R_B tepkisini çek ¦ Düşey dengeden R_A'yı bul, eksi işaret yönün aşağı olduğunu gösterir ¦ AB aralığında sol tepkinin x uzaklığına göre momentini yaz}}
> Negatif tepki, mesnedin kirişi aşağı çekmesi gerektiğini gösterir.

? klasik
Kesme kuvveti ve moment diyagramlarında tekil kuvvet, tekil kuvvet çifti ve düzgün yayılı yükün yarattığı değişiklikleri karşılaştırmalı olarak açıklayınız.
= **Tekil kuvvet P**: V diyagramında kuvvet doğrultusunda **P kadar ani sıçrama**; M diyagramında süreklidir ama **eğim değişir** (kırılma noktası). **Tekil kuvvet çifti M₀**: V diyagramını **etkilemez**; M diyagramında **M₀ kadar ani sıçrama** (saat yönündeki çift M'yi artırır, kabul edilen işaret kuralına göre). **Düzgün yayılı yük w**: V diyagramında eğimi −w olan **doğru**; M diyagramında **parabol** (V = 0 noktasında tepe). Yük olmayan bölgelerde V sabit, M doğrusaldır. Puanlama: üç yük türü 3×2, yüksüz bölge 1.
> Bu kurallar alan yöntemiyle hızlı çizimin temelidir.

? klasik
L = 5 m basit mesnetli kiriş tüm boyunca 8 kN/m düzgün yük taşıyor; ayrıca B mesnedine saat yönünün tersine 10 kN·m kuvvet çifti uygulanmıştır. Tepkileri ve en büyük momenti bulunuz.
= ΣM_A (saat yönünün tersi +): R_B·5 − 40·2,5 + 10 = 0 ⇒ **R_B = 18 kN**; R_A = 40 − 18 = **22 kN**. V(x) = 22 − 8x = 0 ⇒ x = 2,75 m. M(2,75) = 22·2,75 − 4·2,75² = 60,5 − 30,25 = **30,25 kN·m**. B ucunda M = 22·5 − 4·25 = 10 kN·m — bu, uca uygulanan kuvvet çiftine eşittir ✓ (sağ uçta M, uygulanan momentle dengelenir). Puanlama: tepkiler 2, V = 0 noktası 2, M_max 2, uç kontrolü 1. {{neden: A mesnedine göre yayılı yük ve kuvvet çiftiyle moment dengesi yaz ¦ Moment denkleminden R_B tepkisini çek ¦ Düşey kuvvet dengesinden R_A tepkisini bul ¦ En büyük moment için kesme kuvvetini sıfıra eşitle ¦ Sıfır noktasını bulup sol parçanın moment dengesinde yerine koy}}
> Uçta uygulanan moment, o uçtaki M değerini belirler.
