# 7. Hafta: Uzayda Vektörler, Doğru ve Düzlem

## kolay

? coktan
u = ⟨1, 2, −2⟩ vektörünün uzunluğu nedir?
* 3
- 1
- √5
- 5
- 9
> √(1 + 4 + 4).

? coktan
u = ⟨1, 2, −2⟩ ve v = ⟨3, 0, 4⟩ için u · v nedir?
- 11
* −5
- 5
- 0
- −11
> 3 + 0 − 8.

? coktan
İki vektörün vektörel çarpımının büyüklüğü neyi verir?
- Aralarındaki açının kosinüsünü
- Paralelyüzün hacmini
* Oluşturdukları paralelkenarın alanını
- İzdüşüm uzunluğunu
- Toplamlarının uzunluğunu
> |u × v| = |u||v| sin θ.

? coktan
Normali ⟨2, −1, 3⟩ olan ve (1, 0, 2) noktasından geçen düzlemin denklemi nedir?
- 2x − y + 3z = 0
- x + 2z = 8
- 2x − y + 3z = 5
* 2x − y + 3z = 8
- x − 2y + 3z = 7
> 2 · 1 − 0 + 3 · 2 = 8. {{neden: Verilen noktayı düzlem denkleminde yerine koyup sabiti bul}}

? coktan
u · v = 0 ise u ve v vektörleri için hangisi doğrudur (sıfırdan farklı)?
- Paraleldir
- Eşittir
- Zıt yönlüdür
- Aynı uzunluktadır
* Diktir
> cos θ = 0. {{neden: Nokta çarpım tanımından aradaki açının kosinüsünü yorumla}}

? dy
u × v vektörü hem u'ya hem v'ye diktir.
= doğru
> (u × v) · u = 0 ve (u × v) · v = 0.

? klasik
u = ⟨1, 2, −2⟩ ve v = ⟨3, 0, 4⟩ vektörleri için (a) aralarındaki açının kosinüsünü, (b) u'nun v üzerindeki skaler ve vektörel izdüşümünü, (c) u × v'yi ve u ile v'nin oluşturduğu paralelkenarın alanını bulunuz.
= (a) |u| = 3, |v| = 5, u · v = −5 ⇒ cos θ = −1/3 (θ ≈ 109,5°). (b) comp_v u = −5/5 = −1; proj_v u = (−5/25)⟨3, 0, 4⟩ = ⟨−3/5, 0, −4/5⟩. (c) u × v = ⟨2 · 4 − (−2) · 0, (−2) · 3 − 1 · 4, 1 · 0 − 2 · 3⟩ = ⟨8, −10, −6⟩; alan = √(64 + 100 + 36) = √200 = 10√2. Puanlama: (a) 3, (b) 3, (c) 4. {{neden: Vektör büyüklüklerini ve nokta çarpımı bul ¦ Nokta çarpım açı formülünden kosinüsü çek ¦ Skaler izdüşüm formülünü uygula ¦ Vektörel izdüşüm formülünü uygula ¦ Determinant kuralıyla vektörel çarpımı bul ¦ Paralelkenar alanı için vektörel çarpımın büyüklüğünü al}}
> Kontrol: (u × v) · u = 8 − 20 + 12 = 0 ✓. {{neden: Vektörel çarpımın u'ya dikliğini nokta çarpımla doğrula}}

? klasik
A(1, 0, 1), B(2, 3, 0), C(0, 1, 4) noktalarından geçen düzlemin denklemini bulunuz ve ABC üçgeninin alanını hesaplayınız.
= AB = ⟨1, 3, −1⟩, AC = ⟨−1, 1, 3⟩. n = AB × AC = ⟨3 · 3 − (−1) · 1, (−1)(−1) − 1 · 3, 1 · 1 − 3 · (−1)⟩ = ⟨10, −2, 4⟩. Düzlem: 10(x − 1) − 2y + 4(z − 1) = 0 ⇒ 10x − 2y + 4z = 14 ⇒ 5x − y + 2z = 7. Alan = |n|/2 = √120/2 = √30 ≈ 5,48. Puanlama: vektörler 2, normal 3, denklem 3, alan 2. {{neden: Verilen noktalardan düzlem içi iki vektör oluştur ¦ Normal vektörü vektörel çarpımla bul ¦ Normal vektör ve A noktasıyla düzlem denklemini kur ¦ Parantezleri açıp sabitleri sağ tarafa topla ¦ Denklemi ortak bölenle sadeleştir ¦ Üçgen alanı için normal vektör büyüklüğünün yarısını al}}
> Kontrol: B: 10 − 3 + 0 = 7 ✓, C: 0 − 1 + 8 = 7 ✓.

? klasik
P(1, 2, 3) noktasından geçen ve v = ⟨2, −1, 4⟩ doğrultusundaki doğrunun parametrik ve simetrik denklemlerini yazınız. Bu doğrunun x + y + z = 10 düzlemini kestiği noktayı bulunuz.
= Parametrik: x = 1 + 2t, y = 2 − t, z = 3 + 4t. Simetrik: (x − 1)/2 = (y − 2)/(−1) = (z − 3)/4. Kesişim: (1 + 2t) + (2 − t) + (3 + 4t) = 10 ⇒ 6 + 5t = 10 ⇒ t = 4/5 ⇒ (13/5, 6/5, 31/5) = (2,6; 1,2; 6,2). Puanlama: iki denklem 2 + 2, kesişim 6. {{neden: Nokta ve doğrultu vektörüyle parametrik denklemi yaz ¦ Parametrik denklemlerden t'yi çekip eşitleyerek simetrik denklemi yaz ¦ Parametrik koordinatları düzlem denkleminde yerine koy ¦ Benzer terimleri topla ¦ Denklemden t parametresini çek ¦ Bulunan t değerini doğru denkleminde yerine koy}}
> Kontrol: 2,6 + 1,2 + 6,2 = 10 ✓.

? klasik
(1, 1, 1) noktasının 2x − y + 2z = 8 düzlemine uzaklığını bulunuz. Ayrıca 2x − y + 2z = 8 ile 2x − y + 2z = −1 paralel düzlemleri arasındaki uzaklığı hesaplayınız.
= D = |2 · 1 − 1 + 2 · 1 − 8|/√(4 + 1 + 4) = |−5|/3 = 5/3. Paralel düzlemler: |8 − (−1)|/3 = 9/3 = 3. Puanlama: formül 2, nokta–düzlem 4, düzlem–düzlem 4. {{neden: Noktanın düzleme uzaklık formülünü uygula ¦ Paralel düzlemler arası uzaklık formülünü uygula}}
> Paralel düzlemler arası uzaklık için birindeki herhangi bir noktanın diğerine uzaklığı da alınabilir.

? klasik
a = ⟨1, 0, 2⟩, b = ⟨0, 1, 1⟩, c = ⟨2, 1, 0⟩ vektörlerinin oluşturduğu paralelyüzün hacmini karma çarpımla bulunuz. Bu üç vektör eş düzlemli midir? Aynı vektörlerin oluşturduğu dört yüzlünün hacmi nedir?
= a · (b × c) = det[1 0 2; 0 1 1; 2 1 0] = 1(0 − 1) − 0(0 − 2) + 2(0 − 2) = −1 − 4 = −5 ⇒ V = 5. Sıfır olmadığı için eş düzlemli değildir. Dört yüzlü hacmi V/6 = 5/6. Puanlama: determinant 5, yorum 2, dört yüzlü 3. {{neden: Karma çarpımı determinant açılımıyla bul ¦ Paralelyüz hacmi için karma çarpımın mutlak değerini al ¦ Dört yüzlü hacmi için paralelyüz hacmini altıya böl}}
> İşaret, vektörlerin sağ el veya sol el sistemi oluşturduğunu gösterir.

? klasik
Bir kutu yatayla 30° açı yapan bir iple 50 N'luk kuvvetle yatay zemin üzerinde 8 m çekilmektedir. Yapılan işi hesaplayınız. Ayrıca F = ⟨3, 4, 0⟩ N kuvveti bir cismi (0, 0, 0)'dan (2, 1, 2) m noktasına götürdüğünde yapılan işi ve kuvvetin hareket doğrultusundaki bileşenini bulunuz.
= W = |F||d| cos θ = 50 · 8 · cos 30° = 400 · √3/2 ≈ 346,4 J. İkinci: d = ⟨2, 1, 2⟩, W = F · d = 6 + 4 + 0 = 10 J; |d| = 3 ⇒ hareket doğrultusundaki bileşen comp_d F = 10/3 ≈ 3,33 N. Puanlama: birinci iş 4, ikinci iş 3, bileşen 3.
> Yalnızca hareket doğrultusundaki kuvvet bileşeni iş yapar.

? klasik
x² + y² + z² − 4x + 6y − 2z = 2 denkleminin bir küre belirttiğini gösteriniz; merkezini ve yarıçapını bulunuz. Kürenin xy-düzlemiyle kesişiminin ne olduğunu belirleyiniz.
= Tam kare: (x − 2)² − 4 + (y + 3)² − 9 + (z − 1)² − 1 = 2 ⇒ (x − 2)² + (y + 3)² + (z − 1)² = 16 ⇒ merkez (2, −3, 1), yarıçap 4. xy-düzlemi z = 0: (x − 2)² + (y + 3)² = 16 − 1 = 15 ⇒ merkezi (2, −3, 0), yarıçapı √15 olan çember. Puanlama: tam kare 4, merkez ve yarıçap 3, kesişim 3. {{neden: x, y ve z terimlerini ayrı ayrı tam kareye tamamla ¦ Sabit terimleri sağ tarafa toplayıp standart küre biçimine getir ¦ Merkez ve yarıçapı oku, xy-düzlemi için z sıfır yaz ¦ Oluşan iki boyutlu denklemden çemberin merkez ve yarıçapını oku}}
> Merkezin düzleme uzaklığı (1) yarıçaptan küçük olduğu için kesişim bir çemberdir.

## orta

? coktan
x + y + z = 1 ve x − y + 2z = 3 düzlemlerinin kesişim doğrusunun doğrultusu hangisidir?
* ⟨3, −1, −2⟩
- ⟨1, 1, 1⟩
- ⟨1, −1, 2⟩
- ⟨2, 0, 3⟩
- ⟨−3, 1, −2⟩
> n₁ × n₂.

? coktan
P(3, 2, 1) noktasının r = ⟨1, 0, 0⟩ + t⟨1, 2, 2⟩ doğrusuna uzaklığı nedir?
- √17
* √17/3
- 3
- 5/3
- √5
> |AP × v|/|v| = √17/3. {{neden: Noktanın doğruya uzaklığı için vektörel çarpım formülünü uygula}}

? coktan
x + y + z = 1 ve x − y + 2z = 3 düzlemleri arasındaki açının kosinüsü nedir?
- 1/3
- 2/3
* √2/3
- 0
- 1/√6
> 2/(√3 · √6).

? coktan
Karma çarpım a · (b × c) = 0 ise hangisi doğrudur?
- Vektörler birbirine diktir
- Vektörlerin hepsi sıfırdır
- Paralelyüzün hacmi 1'dir
* Vektörler eş düzlemlidir
- a = b × c
> Paralelyüzün hacmi sıfırdır.

? coktan
x = 1 + t, y = 2t, z = 3 − t doğrusu ile 2x + y + 4z = 5 düzlemi için hangisi doğrudur?
- Dik keserler
- Doğru düzlemin içindedir
- Tek noktada keserler (t = 1)
- Açıları 45°'dir
* Doğru düzleme paraleldir
> v · n = 2 + 2 − 4 = 0 ve P(1, 0, 3): 2 + 0 + 12 = 14 ≠ 5.

? dy
Uzayda kesişmeyen iki doğru mutlaka paraleldir.
= yanlış
> Aykırı doğrular ne paraleldir ne kesişir.

? klasik
x + y + z = 1 ve x − y + 2z = 3 düzlemlerinin kesişim doğrusunun parametrik denklemini bulunuz ve düzlemler arasındaki açıyı hesaplayınız.
= Doğrultu n₁ × n₂ = ⟨1, 1, 1⟩ × ⟨1, −1, 2⟩ = ⟨1 · 2 − 1 · (−1), 1 · 1 − 1 · 2, 1 · (−1) − 1 · 1⟩ = ⟨3, −1, −2⟩. Ortak nokta: z = 0 ⇒ x + y = 1, x − y = 3 ⇒ x = 2, y = −1 ⇒ (2, −1, 0). Doğru: x = 2 + 3t, y = −1 − t, z = −2t. Açı: cos θ = |1 − 1 + 2|/(√3 √6) = 2/√18 = √2/3 ⇒ θ ≈ 61,9°. Puanlama: doğrultu 3, nokta 2, denklem 2, açı 3. {{neden: Kesişim doğrusu doğrultusunu iki normalin vektörel çarpımıyla bul ¦ Ortak nokta bulmak için z koordinatını sıfır seç ¦ Seçimi iki düzlem denkleminde yerine koy ¦ İki bilinmeyenli doğrusal sistemi çöz ¦ Bulunan koordinatlarla ortak noktayı yaz ¦ Ortak nokta ve doğrultu vektörüyle parametrik denklemi kur ¦ Düzlemler arası açı için normallerin nokta çarpım formülünü uygula ¦ Ters kosinüsle açıyı dereceye çevir}}
> Kontrol: t = 1 ⇒ (5, −2, −2): 5 − 2 − 2 = 1 ✓, 5 + 2 − 4 = 3 ✓. {{neden: Doğrulama için doğru denkleminde bir parametre değeri seç ¦ Elde edilen noktanın iki düzlemi de sağladığını kontrol et}}

? klasik
L₁: r = ⟨1, 0, 0⟩ + t⟨1, 1, 0⟩ ve L₂: r = ⟨0, 0, 2⟩ + s⟨0, 1, 1⟩ doğrularının paralel, kesişen veya aykırı olduğunu belirleyiniz. Aralarındaki en kısa uzaklığı bulunuz.
= Doğrultular ⟨1, 1, 0⟩ ve ⟨0, 1, 1⟩ paralel değil. Kesişim: 1 + t = 0, t = s, 0 = 2 + s ⇒ t = −1, s = −1 ⇒ üçüncü denklem 0 = 2 − 1 = 1 ✗ ⇒ kesişmez ⇒ aykırı. n = v₁ × v₂ = ⟨1, −1, 1⟩, PQ = ⟨0, 0, 2⟩ − ⟨1, 0, 0⟩ = ⟨−1, 0, 2⟩. D = |PQ · n|/|n| = |−1 + 0 + 2|/√3 = 1/√3 ≈ 0,577. Puanlama: konum analizi 4, normal 2, uzaklık 4. {{neden: Kesişim aramak için iki doğrunun koordinatlarını eşitle ¦ İlk iki denklemden parametre değerlerini çöz ¦ Bulunan değerleri üçüncü denklemde dene ve çelişkiyi gör ¦ Çelişki nedeniyle doğruların kesişmediğini belirt ¦ Paralel olmayıp kesişmeyen doğruları aykırı olarak sınıflandır ¦ Ortak dik vektörü ve doğrular arası bağlantı vektörünü oluştur ¦ Aykırı doğrular arası uzaklık formülünü uygula}}
> Aykırı doğrular arası uzaklık, her ikisine dik olan doğrultudaki izdüşümdür.

? klasik
P(3, 2, 1) noktasının A(1, 0, 0) noktasından geçen v = ⟨1, 2, 2⟩ doğrultulu doğruya uzaklığını iki yolla bulunuz: (a) vektörel çarpım formülüyle, (b) doğru üzerindeki en yakın noktayı izdüşümle bularak.
= (a) AP = ⟨2, 2, 1⟩, AP × v = ⟨2 · 2 − 1 · 2, 1 · 1 − 2 · 2, 2 · 2 − 2 · 1⟩ = ⟨2, −3, 2⟩, |AP × v| = √17, |v| = 3 ⇒ D = √17/3 ≈ 1,374. (b) t = (AP · v)/|v|² = (2 + 4 + 2)/9 = 8/9 ⇒ en yakın nokta Q = (17/9, 16/9, 16/9). PQ = ⟨17/9 − 3, 16/9 − 2, 16/9 − 1⟩ = ⟨−10/9, −2/9, 7/9⟩ ⇒ |PQ| = √(100 + 4 + 49)/9 = √153/9 = √17/3 ✓. Puanlama: (a) 5, (b) 5. {{neden: AP vektörünü, vektörel çarpımı ve büyüklükleri bul ¦ Noktanın doğruya uzaklık formülünü uygula ¦ Dik izdüşüm parametresi t'yi nokta çarpımla bul ¦ Bulunan t değerini doğru denkleminde yerine koy ¦ P ile Q arasındaki fark vektörünü oluştur ¦ Fark vektörünün büyüklüğünü alarak uzaklığı doğrula}}
> Kontrol: PQ · v = (−10 − 4 + 14)/9 = 0 (diklik) ✓. {{neden: Fark vektörünün doğruya dikliğini nokta çarpımla doğrula}}

? klasik
r = ⟨1, 2, 3⟩ + t⟨1, 0, 1⟩ doğrusunu ve Q(0, 1, 0) noktasını içeren düzlemin denklemini bulunuz.
= P₀ = (1, 2, 3), P₀Q = ⟨−1, −1, −3⟩. n = v × P₀Q = ⟨1, 0, 1⟩ × ⟨−1, −1, −3⟩ = ⟨0 · (−3) − 1 · (−1), 1 · (−1) − 1 · (−3), 1 · (−1) − 0 · (−1)⟩ = ⟨1, 2, −1⟩. Düzlem: x + 2y − z = d; Q ⇒ 0 + 2 − 0 = 2 ⇒ x + 2y − z = 2. Kontrol P₀: 1 + 4 − 3 = 2 ✓; doğrultu: n · v = 1 − 1 = 0 ✓. Puanlama: vektörler 2, normal 4, denklem 2, kontrol 2. {{neden: Doğru üzerindeki noktayı alıp Q'ya giden vektörü oluştur ¦ Normal vektörü doğrultu ve P₀Q vektörlerinin vektörel çarpımıyla bul ¦ Normal bileşenleriyle düzlem denklemini kurup Q noktasını seç ¦ Q koordinatlarını yerine koyarak sabit terimi bul ¦ Sabit terimi düzlem denkleminde yerine yaz ¦ Doğru üzerindeki P₀ noktasının düzlemi sağladığını doğrula ¦ Normalin doğrultuya dikliğini nokta çarpımla doğrula}}
> Düzlemin normali, düzlemde bulunan iki bağımsız vektörün vektörel çarpımıdır.

? klasik
x = 1 + t, y = 2t, z = 3 − t doğrusu ile 2x + y + 4z = 5 ve x + y + z = 6 düzlemlerinin her birinin konumunu (kesişme, paralellik, içinde bulunma) inceleyiniz. Kesişme varsa noktayı ve doğru ile düzlem arasındaki açıyı bulunuz.
= v = ⟨1, 2, −1⟩. (1) n = ⟨2, 1, 4⟩: v · n = 2 + 2 − 4 = 0 ⇒ paralel veya içinde; P(1, 0, 3): 2 + 0 + 12 = 14 ≠ 5 ⇒ paralel (kesişmez). (2) n = ⟨1, 1, 1⟩: v · n = 1 + 2 − 1 = 2 ≠ 0 ⇒ keser. (1 + t) + 2t + (3 − t) = 6 ⇒ 4 + 2t = 6 ⇒ t = 1 ⇒ (2, 2, 2). Açı: sin φ = |v · n|/(|v||n|) = 2/(√6 √3) = 2/√18 = √2/3 ⇒ φ ≈ 28,1°. Puanlama: (1) 4, (2) kesişim 3, açı 3.
> Doğru–düzlem açısında sinüs kullanılır çünkü n, düzleme diktir.

? klasik
Bir İngiliz anahtarı somuna, merkezden 0,3 m uzaklıkta, anahtara dik olarak 40 N kuvvetle uygulanmaktadır. Anahtar x ekseni boyunca, kuvvet y yönündedir. Tork vektörünü r × F ile hesaplayınız. Kuvvet anahtarla 60° açı yaparsa torkun büyüklüğü ne olur?
= r = ⟨0,3; 0; 0⟩, F = ⟨0; 40; 0⟩ ⇒ τ = r × F = ⟨0 · 0 − 0 · 40, 0 · 0 − 0,3 · 0, 0,3 · 40 − 0 · 0⟩ = ⟨0, 0, 12⟩ N·m (z yönünde, saat yönünün tersine dönme). 60°'de |τ| = |r||F| sin 60° = 0,3 · 40 · √3/2 ≈ 10,39 N·m. Puanlama: tork vektörü 6, açılı durum 4.
> Kuvvet anahtara dik uygulandığında tork en büyüktür.

## zor

? coktan
L₁: r = ⟨1, 0, 0⟩ + t⟨1, 1, 0⟩ ve L₂: r = ⟨0, 0, 2⟩ + s⟨0, 1, 1⟩ arasındaki en kısa uzaklık nedir?
* 1/√3
- 0
- 1
- √3
- 2
> |PQ · (v₁ × v₂)|/|v₁ × v₂| = 1/√3. {{neden: Aykırı doğrular arası en kısa uzaklık formülünü uygula}}

? coktan
A(1, 0, 1), B(2, 3, 0), C(0, 1, 4) üçgeninin alanı nedir?
- √120
* √30
- 2√30
- 15
- √15
> |AB × AC|/2 = √120/2. {{neden: Üçgen alanı için vektörel çarpım büyüklüğünün yarısını al}}

? coktan
x = 1 + 2t, y = −t, z = 3t doğrusunun xz-düzlemini kestiği nokta hangisidir?
- (3, −1, 3)
- (0, 0, 0)
* (1, 0, 0)
- (1, 0, 3)
- Kesmez
> y = 0 ⇒ t = 0. {{neden: xz-düzlemi koşulunu yaz ¦ y denkleminden t parametresini çek}}

? coktan
u × (u × v) için hangisi her zaman doğrudur?
- Sıfır vektörüdür
- v'ye paraleldir
- u × v'ye eşittir
* u'ya diktir
- Büyüklüğü |u|²|v|'dir
> Her vektörel çarpım ilk çarpana diktir.

? coktan
2x − y + 2z = 4 düzlemine göre P(1, 1, 5) noktasının simetriği (yansıması) hangisidir?
- (−3, 3, 1)
- (3, 0, 7)
- (1, 1, −5)
- (−1, 2, 3)
* (−19/9, 23/9, 17/9)
> t = (2 − 1 + 10 − 4)/9 = 7/9; P' = P − 2t n = (1 − 28/9, 1 + 14/9, 5 − 28/9). {{neden: Dik izdüşüm parametresini nokta-düzlem formülüyle bul ¦ Yansıma formülüyle simetrik noktanın koordinatlarını bul}}

? dy
|u × v|² + (u · v)² = |u|²|v|² eşitliği her u, v için doğrudur.
= doğru
> sin²θ + cos²θ = 1 (Lagrange özdeşliği).

? klasik
P(1, 1, 5) noktasının 2x − y + 2z = 4 düzlemine göre yansımasını (simetriğini) ve düzlem üzerindeki dik izdüşümünü bulunuz.
= Normal n = ⟨2, −1, 2⟩, |n|² = 9. P'den geçen dik doğru: (1 + 2t, 1 − t, 5 + 2t). Düzleme yazınca 2(1 + 2t) − (1 − t) + 2(5 + 2t) = 4 ⇒ 11 + 9t = 4 ⇒ t = −7/9. İzdüşüm H = (1 − 14/9, 1 + 7/9, 5 − 14/9) = (−5/9, 16/9, 31/9). Yansıma P' = 2H − P = (−10/9 − 1, 32/9 − 1, 62/9 − 5) = (−19/9, 23/9, 17/9). Kontrol: P'nin düzleme uzaklığı = |2 − 1 + 10 − 4|/3 = 7/3 ve |PH| = 7/9 · 3 = 7/3 ✓. Puanlama: dik doğru 2, t 3, izdüşüm 2, yansıma 3. {{neden: Dik doğru koordinatlarını düzlem denkleminde yerine koy ¦ Benzer terimleri topla ¦ Denklemden t parametresini çek ¦ Bulunan t değerini dik doğru denkleminde yerine koy ¦ Orta nokta bağıntısından yansıma noktasını bul ¦ Nokta-düzlem uzaklığı ile PH uzunluğunu karşılaştırarak doğrula}}
> Yansıma, izdüşümün P'ye göre simetriğidir: P' = 2H − P.

? klasik
Lagrange özdeşliği |u × v|² = |u|²|v|² − (u · v)²'yi trigonometrik olarak ispatlayınız. u = ⟨1, 2, −2⟩, v = ⟨3, 0, 4⟩ için doğrulayınız. Bu özdeşlikten |u · v| ≤ |u||v| (Cauchy–Schwarz) eşitsizliğini çıkarınız.
= |u × v|² = |u|²|v|² sin²θ = |u|²|v|²(1 − cos²θ) = |u|²|v|² − (|u||v| cos θ)² = |u|²|v|² − (u · v)². Doğrulama: |u × v|² = 200; |u|²|v|² − (u · v)² = 9 · 25 − 25 = 200 ✓. |u × v|² ≥ 0 ⇒ (u · v)² ≤ |u|²|v|² ⇒ |u · v| ≤ |u||v|; eşitlik u ∥ v iken. Puanlama: ispat 4, doğrulama 3, Cauchy–Schwarz 3.
> Cauchy–Schwarz eşitsizliği cos θ'nın −1 ile 1 arasında kalmasını garanti eder.

? klasik
A(1, 2, 0), B(3, 0, 1), C(0, 4, 2), D(2, 1, 5) noktaları veriliyor. (a) Bu dört noktanın eş düzlemli olup olmadığını inceleyiniz. (b) ABCD dört yüzlüsünün hacmini bulunuz. (c) D noktasının ABC düzlemine uzaklığını hesaplayınız ve hacimle tutarlılığını kontrol ediniz.
= AB = ⟨2, −2, 1⟩, AC = ⟨−1, 2, 2⟩, AD = ⟨1, −1, 5⟩. (a) AB · (AC × AD): AC × AD = ⟨2 · 5 − 2 · (−1), 2 · 1 − (−1) · 5, (−1)(−1) − 2 · 1⟩ = ⟨12, 7, −1⟩; AB · ⟨12, 7, −1⟩ = 24 − 14 − 1 = 9 ≠ 0 ⇒ eş düzlemli değil. (b) V = 9/6 = 3/2. (c) n = AB × AC = ⟨(−2)(2) − 1 · 2, 1 · (−1) − 2 · 2, 2 · 2 − (−2)(−1)⟩ = ⟨−6, −5, 2⟩, |n| = √65; uzaklık h = |AD · n|/|n| = |−6 + 5 + 10|/√65 = 9/√65. Taban alanı √65/2 ⇒ V = (1/3)(√65/2)(9/√65) = 3/2 ✓. Puanlama: (a) 4, (b) 2, (c) 4. {{neden: A noktasından diğer noktalara giden kenar vektörlerini oluştur ¦ Karma çarpım için önce vektörel çarpımı al ¦ Sonucu AB ile nokta çarpıp sıfırdan farklı olduğunu gör ¦ Karma çarpım sıfır olmadığından eş düzlemli olmadığını belirt ¦ Dört yüzlü hacmi için karma çarpımın altıda birini al ¦ ABC düzleminin normalini vektörel çarpımla bulup büyüklüğünü al ¦ Noktanın düzleme uzaklığını izdüşüm formülüyle bul ¦ Taban üçgeninin alanını normal büyüklüğünün yarısıyla bul ¦ Taban alanı ve yükseklikten hacmi doğrulayarak tutarlılığı göster}}
> Dört yüzlünün hacmi: (taban alanı × yükseklik)/3 = |karma çarpım|/6.

? klasik
x + 2y + 2z = 3 ve 2x − y + z = 1 düzlemleri arasındaki açıyı ortalayan (iki düzlemden eşit uzaklıktaki noktaların oluşturduğu) iki açıortay düzleminin denklemlerini bulunuz.
= Eşit uzaklık: |x + 2y + 2z − 3|/3 = |2x − y + z − 1|/√6. (1) (x + 2y + 2z − 3)/3 = (2x − y + z − 1)/√6; (2) (x + 2y + 2z − 3)/3 = −(2x − y + z − 1)/√6. √6 ile çarpınca: (1) (√6/3)(x + 2y + 2z − 3) − (2x − y + z − 1) = 0 ⇒ (√6/3 − 2)x + (2√6/3 + 1)y + (2√6/3 − 1)z + (1 − √6) = 0. (2) (√6/3 + 2)x + (2√6/3 − 1)y + (2√6/3 + 1)z − (1 + √6) = 0. Puanlama: eşit uzaklık koşulu 4, iki düzlem 3 + 3. {{neden: İki düzleme eşit uzaklık koşulunu mutlak değerle yaz ¦ Mutlak değerleri aynı işaretli açarak ilk düzlemi kur ¦ Mutlak değerleri zıt işaretli açarak ikinci düzlemi kur ¦ Paydadan kurtulmak için çarpıp terimleri bir tarafa topla ¦ x, y ve z katsayılarını gruplayarak ilk düzlemi düzenle ¦ Aynı adımlarla ikinci açıortay düzlemini düzenle}}
> İki açıortay düzlemi birbirine diktir.

? klasik
Bir dron (0, 0, 100) m noktasından v = ⟨4, 3, −2⟩ m/s sabit hızla uçmaktadır. (a) Konumunu t'ye bağlı yazınız. (b) Dron hangi anda ve nerede yere (z = 0) iner? (c) (300, 200, 0) noktasındaki bir gözlemciye en yakın olduğu anı ve bu en kısa uzaklığı bulunuz (yere inene kadar).
= (a) r(t) = ⟨4t, 3t, 100 − 2t⟩. (b) 100 − 2t = 0 ⇒ t = 50 s ⇒ (200, 150, 0). (c) Gözlemci G = (300, 200, 0); r(t) − G = ⟨4t − 300, 3t − 200, 100 − 2t⟩. En yakın an, (r − G) · v = 0: 4(4t − 300) + 3(3t − 200) − 2(100 − 2t) = 29t − 2000 = 0 ⇒ t ≈ 68,97 s > 50 ⇒ izin verilen aralıkta uzaklık azalmaya devam eder; en yakın an iniş anı t = 50: uzaklık = |⟨−100, −50, 0⟩| = √12500 ≈ 111,8 m. Puanlama: (a) 2, (b) 3, (c) 5. {{neden: Başlangıç konumu ve sabit hızla konum vektörünü yaz ¦ Yere inme koşulu için z bileşenini sıfıra eşitle ¦ Denklemden iniş süresini çek ¦ İniş süresini konum denkleminde yerine koy ¦  ¦ Dron ile gözlemci arasındaki fark vektörünü yaz ¦ En kısa uzaklık için fark vektörüyle hızın nokta çarpımını sıfıra eşitle ¦ Bulunan sürenin iniş süresini aştığını belirle}}
> Kısıtsız minimum aralık dışında kalınca en küçük değer aralığın ucunda gerçekleşir.

? klasik
u ve v birim vektörleri arasındaki açı θ'dır. (a) |u + v| ve |u − v|'yi θ cinsinden ifade ediniz. (b) u + v ile u − v'nin her zaman dik olduğunu gösteriniz. (c) θ = 60° için u + v ile u arasındaki açıyı bulunuz.
= (a) |u + v|² = 1 + 1 + 2 cos θ ⇒ |u + v| = √(2 + 2 cos θ) = 2|cos(θ/2)|; |u − v| = √(2 − 2 cos θ) = 2 sin(θ/2). (b) (u + v) · (u − v) = |u|² − |v|² = 1 − 1 = 0 ⇒ dik (eşkenar dörtgenin köşegenleri). (c) (u + v) · u = 1 + cos 60° = 3/2; |u + v| = 2 cos 30° = √3 ⇒ cos α = (3/2)/√3 = √3/2 ⇒ α = 30° (açıortay). Puanlama: (a) 4, (b) 3, (c) 3. {{neden: Toplam vektörünün karesini nokta çarpım açılımıyla yaz ¦ Karekök alıp yarım açı özdeşliğiyle sadeleştir ¦ Fark vektörü için aynı açılım ve yarım açı özdeşliğini uygula ¦ İki vektörün nokta çarpımını açıp birim uzunlukları kullan ¦ Nokta çarpım sıfır olduğundan dikliği belirt ¦ Verilen açıyla nokta çarpımı aç ¦ Yarım açı formülünden toplam vektörün büyüklüğünü bul ¦ Nokta çarpım formülünden ara açının kosinüsünü çek ¦ Kosinüs değerinden açıyı belirle}}
> İki birim vektörün toplamı aralarındaki açının açıortayı doğrultusundadır.

## orta

? klasik
(2, −1, 3) ve (4, 0, 1) noktalarından geçen doğrunun parametrik ve simetrik denklemlerini yazınız. Bu doğrunun (a) xy-düzlemini kestiği noktayı, (b) r = ⟨0, 1, 2⟩ + s⟨−2, −1, 2⟩ doğrusuyla konumunu belirleyiniz.
= Doğrultu v = ⟨2, 1, −2⟩. Parametrik: x = 2 + 2t, y = −1 + t, z = 3 − 2t. Simetrik: (x − 2)/2 = (y + 1)/1 = (z − 3)/(−2). (a) z = 0 ⇒ t = 3/2 ⇒ (5, 1/2, 0). (b) İkinci doğrunun doğrultusu ⟨−2, −1, 2⟩ = −v ⇒ paralel. Çakışık mı? (0, 1, 2) birinci doğruda mı: 2 + 2t = 0 ⇒ t = −1 ⇒ y = −2 ≠ 1 ⇒ değil ⇒ paralel ve farklı iki doğru. Puanlama: denklemler 3, (a) 3, (b) 4. {{neden: İki noktanın farkından doğrultu vektörünü oluştur ¦ Nokta ve doğrultu vektörüyle parametrik denklemi yaz ¦ Parametrik denklemlerden t'yi çekip simetrik denklemi yaz ¦ xy-düzlemi kesişimi için z sıfır koşulunu yaz ¦ z denkleminden t parametresini çek ¦ Bulunan t değerini konum denkleminde yerine koy ¦ İkinci doğrunun doğrultusunu ilk doğrultunun katı olarak yaz ¦ Doğrultular orantılı olduğundan paralelliği belirt ¦ Çakışıklık kontrolü için ikinci doğrunun noktasını x denklemine koy ¦ Denklemden t parametresini çek ¦ Bulunan t değerini y denkleminde deneyip uyuşmazlığı gör ¦ Nokta birinci doğruyu sağlamadığından çakışık olmadığını belirt ¦ Paralel ama çakışık olmayan doğruları sonuçlandır}}
> Doğrultular paralelse, bir doğrunun bir noktasının diğer doğruda olup olmadığına bakılarak çakışma kontrol edilir.
