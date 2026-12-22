# Kuvvetin Momenti ve Kuvvet Çifti

Bir kapıyı menteşeye yakın bir yerden itmeye çalıştığınızda zorlandığınızı fark etmişsinizdir; kolu menteşeden uzakta olduğu için kapı kolayca döner. Bir anahtarla somun sıkarken de anahtarın ucundan tutarsınız. Bu günlük gözlemlerin arkasındaki büyüklük **moment**tir: bir kuvvetin bir nokta veya eksen etrafında **döndürme etkisi**. Parçacıkta bütün kuvvetler tek noktadan geçtiği için moment gerekmiyordu. Rijit cisimlerde ise kuvvetler farklı noktalara etkir ve cismi döndürmeye çalışır; dengenin ikinci koşulu bu nedenle moment üzerine kuruludur. Bu hafta momenti skaler ve vektörel olarak hesaplamayı, Varignon teoremini, eksene göre momenti ve kuvvet çiftini öğreniyoruz.

## 1. Bir noktaya göre moment: skaler yaklaşım

Düzlemde bir F kuvvetinin O noktasına göre momenti:

**M_O = F·d** {{neden: Moment büyüklüğünü kuvvet çarpı dik uzaklık olarak tanımla}}

Burada d, O noktasından kuvvetin **etki doğrusuna** olan **dik uzaklıktır** (moment kolu). Birim N·m'dir.

- **Yön**: Moment, kuvvetin cismi O etrafında döndürme eğilimine göre **saat yönünün tersine (+)** veya **saat yönünde (−)** kabul edilir (sağ el kuralı: başparmak düzlemden dışarıyı, yani +z'yi gösterirse moment pozitiftir).
- Kuvvetin etki doğrusu O'dan geçiyorsa d = 0 ve moment sıfırdır.
- Kuvvet etki doğrusu boyunca kaydırılırsa d değişmez; dolayısıyla moment de değişmez.

### Çözümlü örnek 1

2 m uzunluğundaki bir anahtarın ucuna 200 N'luk bir kuvvet, anahtar koluyla 60° açı yapacak biçimde uygulanıyor. Somunun merkezine göre momenti bulunuz.

**Çözüm**: Kuvvet bileşenlere ayrılırsa kola paralel bileşen (200 cos 60°) somunun merkezinden geçer ve moment oluşturmaz. Kola dik bileşen 200 sin 60° = 173,2 N'dur. M = 173,2·2 = **346,4 N·m**. Eşdeğer olarak d = 2 sin 60° = 1,732 m alınarak M = 200·1,732 bulunur. {{neden: Kuvvetin kola dik bileşenini sinüsle ayır ¦ Dik bileşeni kol uzunluğuyla çarparak momenti bul ¦ }}

### Bileşke moment

Düzlemde birden çok kuvvetin aynı noktaya göre bileşke momenti, işaretleriyle birlikte cebirsel toplamdır: **M_R = ΣF·d**. Örneğin 75 N'luk kuvvetlerden oluşan ve kolları 0,6 m olan saat yönünün tersine bir etki ile 50 N'luk ve 0,4 m kollu saat yönünde bir etki birlikteyse net moment 45 − 20 = 25 N·m (saat yönünün tersine) olur.

## 2. Vektörel çarpım

Uzayda momenti hesaplamak için **vektörel (çapraz) çarpım** gerekir. İki vektörün vektörel çarpımı C = A × B:

- **Büyüklük**: C = AB sin θ (θ, A ile B arasındaki açı).
- **Yön**: A ve B'nin oluşturduğu düzleme dik, sağ el kuralına göre (parmaklar A'dan B'ye kıvrılınca başparmak C'yi gösterir).

Özellikler:

- **Değişme özelliği yoktur**: A × B = −(B × A). {{neden: Vektörel çarpımda sıra değişince işaret tersine döner}}
- Skalerle çarpma ve dağılma geçerlidir: A × (B + D) = A × B + A × D.
- Birim vektörler: i × j = k, j × k = i, k × i = j; ters sırada eksi işaret (j × i = −k); i × i = 0. {{neden: Sağ el kuralıyla döngüsel sıradaki birim vektör çarpımları ¦  ¦ Paralel iki vektörün vektörel çarpımı sıfırdır}}

Kartezyen biçimde **determinant** kullanılır:

```
        | i    j    k  |
A × B = | Ax   Ay   Az |
        | Bx   By   Bz |
```

**A × B = (A_yB_z − A_zB_y) i − (A_xB_z − A_zB_x) j + (A_xB_y − A_yB_x) k** {{neden: Determinant açılımıyla vektörel çarpımın Kartezyen bileşenleri}}

Örnek: (1, 2, 3) × (4, 5, 6) = (2·6 − 3·5) i − (1·6 − 3·4) j + (1·5 − 2·4) k = (−3 i + 6 j − 3 k). {{neden: Determinant açılımı formülünde iki vektörün bileşenlerini yerine koy}}

## 3. Moment vektörü: M_O = r × F

Bir F kuvvetinin O noktasına göre momenti:

**M_O = r × F** {{neden: Konum ve kuvvetin vektörel çarpımıyla moment vektörünü tanımla}}

Burada r, O noktasından F'nin **etki doğrusu üzerindeki herhangi bir noktaya** çizilen konum vektörüdür. Büyüklüğü M_O = rF sin θ = F·d, yönü ise dönme eksenini gösterir.

Etki doğrusu üzerindeki hangi noktanın seçildiği sonucu değiştirmez (iletilebilirlik). Bu, hesaplamada büyük kolaylık sağlar: sıfırı çok olan bir noktayı seçmek işlemi kısaltır.

Düzlem problemleri için vektörel çarpım şu basit biçime iner (r = x i + y j, F = F_x i + F_y j):

**M_O = x·F_y − y·F_x** (pozitif ise saat yönünün tersine)

### Çözümlü örnek 2

500 N'luk bir kuvvet A(3, 4) m noktasına, +x ekseniyle 30° açı yaparak etkimektedir. O orijinine göre momenti bulunuz.

**Çözüm**: F_x = 500 cos 30° = 433,0 N, F_y = 500 sin 30° = 250 N.
M_O = x F_y − y F_x = 3·250 − 4·433,0 = 750 − 1732,1 = **−982,1 N·m**, yani 982,1 N·m **saat yönünde**. {{neden: Kuvveti kosinüs ve sinüsle x ve y bileşenlerine ayır ¦ Varignon teoremiyle düzlem momentini bileşen momentlerinin toplamından bul}}

### Çözümlü örnek 3: uzayda moment

Bir direğin tepesi A(0, 0, 12) m'dir. Tepeden B(3, −4, 0) m'ye giden kablodaki kuvvet F = (300 i − 400 j − 1200 k) N'dur (2. haftadaki kablo). Bu kuvvetin direğin dibi O'ya göre momentini iki farklı konum vektörüyle hesaplayınız.

**Çözüm (r = r_OA = 12 k)**:
M_O = (0, 0, 12) × (300, −400, −1200) = (0·(−1200) − 12·(−400)) i − (0·(−1200) − 12·300) j + (0·(−400) − 0·300) k = **(4800 i + 3600 j) N·m**. {{neden: r_OA konum vektörü ile kuvvetin vektörel çarpımını determinantla aç}}

**Çözüm (r = r_OB = 3 i − 4 j)**:
M_O = (3, −4, 0) × (300, −400, −1200) = ((−4)(−1200) − 0) i − (3·(−1200) − 0) j + (3·(−400) − (−4)·300) k = (4800 i + 3600 j + 0 k) N·m. {{neden: Aynı momenti doğrulamak için r_OB konum vektörüyle vektörel çarpımı aç}}

İki sonuç aynıdır. Momentin büyüklüğü √(4800² + 3600²) = **6000 N·m**'dir. Moment vektörünün z bileşeni sıfırdır: kablo direği kendi ekseni etrafında döndürmeye çalışmaz, yalnızca devirmeye çalışır.

## 4. Varignon teoremi

**Bir kuvvetin bir noktaya göre momenti, bu kuvvetin bileşenlerinin aynı noktaya göre momentlerinin toplamına eşittir.**

r × (F₁ + F₂) = r × F₁ + r × F₂ {{neden: Vektörel çarpımın toplama üzerine dağılma özelliğiyle Varignon teoremi}}

Bu teorem, vektörel çarpımın dağılma özelliğinin sonucudur. Pratikte, moment kolunu bulmanın zor olduğu durumlarda kuvveti uygun bileşenlere ayırıp her bileşenin momentini ayrı ayrı almak çok daha kolaydır. Örnek 2'de uygulanan M = x F_y − y F_x formülü aslında Varignon teoreminin kendisidir: F_y bileşeninin kolu x, F_x bileşeninin kolu y'dir.

> 💡 Bileşenlere ayırırken, kuvveti etki doğrusu üzerinde uygun bir noktaya kaydırmak çoğu zaman bileşenlerden birinin momentini sıfır yapar.

## 5. Bir eksene göre moment

Pratikte çoğu zaman bir cismin belirli bir eksen etrafında dönme eğilimi önemlidir: bir kapının menteşe ekseni, bir milin ekseni, bir somunun cıvata ekseni. Bir F kuvvetinin, birim vektörü u_a olan bir a eksenine göre momenti, eksen üzerindeki herhangi bir O noktasına göre momentin bu eksen üzerindeki izdüşümüdür:

**M_a = u_a · (r × F)** (karma üçlü çarpım)

Determinant biçiminde:

```
      | u_ax  u_ay  u_az |
M_a = | r_x   r_y   r_z  |
      | F_x   F_y   F_z  |
```

Burada r, eksen üzerindeki herhangi bir noktadan F'nin etki doğrusu üzerindeki herhangi bir noktaya giden vektördür. M_a skalerdir; pozitifse moment u_a yönünde (sağ el kuralı), negatifse ters yöndedir. Vektör olarak **M_a = M_a·u_a**.

Önemli özel durumlar:

- Kuvvet eksene **paralelse** eksene göre moment sıfırdır.
- Kuvvetin etki doğrusu ekseni **kesiyorsa** eksene göre moment sıfırdır.
- Koordinat eksenlerine göre momentler, M_O vektörünün bileşenleridir: M_x = M_O·i vb.

### Çözümlü örnek 4

Örnek 3'teki kablo kuvvetinin (a) x eksenine göre ve (b) orijinden C(4, 3, 0) m noktasına giden OC eksenine göre momentini bulunuz.

**Çözüm**: M_O = (4800, 3600, 0) N·m.
(a) M_x = M_O·i = **4800 N·m**.
(b) u_OC = (4, 3, 0)/5 = (0,8; 0,6; 0). M_OC = 4800·0,8 + 3600·0,6 = **6000 N·m**. {{neden:  ¦ Moment vektörünü x ekseni birim vektörüyle skaler çarp ¦ OC konum vektörünü kendi uzunluğuna bölerek eksen birim vektörünü bul ¦ Moment vektörünü u_OC birim vektörüyle skaler çarp}}

Yorum: OC ekseni M_O vektörüyle aynı doğrultudadır (M_O = 6000·(0,8; 0,6; 0)); bu nedenle OC'ye göre moment, M_O'nun büyüklüğüne eşit çıkar. Kablo, direği en çok bu eksen etrafında devirmeye çalışır.

## 6. Kuvvet çifti (kupl)

Eşit büyüklükte, zıt yönlü ve paralel (aynı doğru üzerinde olmayan) iki kuvvete **kuvvet çifti** denir. Bileşke kuvveti sıfırdır; ancak cismi döndürme etkisi vardır.

Çiftin momenti: **M = F·d** (d, iki kuvvetin etki doğruları arasındaki dik uzaklık). Vektörel olarak: **M = r × F**; burada r, −F'nin etki doğrusundaki herhangi bir noktadan F'nin etki doğrusundaki herhangi bir noktaya giden vektördür.

Kuvvet çiftinin en önemli özelliği: **çift momenti hangi noktaya göre alınırsa alınsın aynıdır.** Bu nedenle çift momenti bir **serbest vektördür**; cisim üzerinde herhangi bir yere taşınabilir. (Bir kuvvetin momenti ise noktaya bağlıdır.)

**Eşdeğer çiftler**: Aynı büyüklük ve yönde moment oluşturan iki çift eşdeğerdir. Örneğin 0,3 m aralıklı 300 N'luk çift ile 0,9 m aralıklı 100 N'luk çift (aynı düzlemde veya paralel düzlemlerde, aynı yönde) aynı 90 N·m'lik etkiyi yaratır.

**Bileşke çift momenti**: Çift momentleri serbest vektör olduğundan doğrudan vektörel olarak toplanır: **M_R = ΣM**.

### Çözümlü örnek 5: uzayda kuvvet çifti

A(0,3; 0; 0) m noktasına F = 250 k N, B(0; 0,4; 0) m noktasına −F = −250 k N kuvvetleri etkiyor. Çift momentini bulunuz.

**Çözüm**: r_BA = (0,3; −0,4; 0) m. M = r_BA × F = (0,3; −0,4; 0) × (0; 0; 250) = ((−0,4)(250) − 0) i − (0,3·250 − 0) j + 0 k = **(−100 i − 75 j) N·m**, büyüklük **125 N·m**. Sağlama: AB uzaklığı 0,5 m, M = 250·0,5 = 125 N·m. {{neden: B'den A'ya konum vektörüyle kuvveti vektörel çarp, sonra büyüklüğünü bul ¦ Kuvvet büyüklüğünü dik mesafeyle çarparak skaler sağlamayı yap}}

### Çözümlü örnek 6: çiftlerin toplanması

Bir cisme üç çift etkiyor: M₁ = 60 N·m (+z yönünde), M₂ = 80 N·m büyüklüğünde ve (0, 3, 4) doğrultusunda, M₃ = 40 N·m büyüklüğünde ve −x yönünde. Bileşke çift momentini bulunuz.

**Çözüm**: M₂ = 80·(0; 0,6; 0,8) = (0, 48, 64) N·m. M_R = (0, 0, 60) + (0, 48, 64) + (−40, 0, 0) = **(−40 i + 48 j + 124 k) N·m**; M_R = √(1600 + 2304 + 15 376) = **138,9 N·m**. {{neden: M₂ büyüklüğünü kendi doğrultu birim vektörüyle çarp ¦ Serbest çift moment vektörlerinin karşılıklı bileşenlerini topla ¦ Bileşke moment bileşenlerinin kareleri toplamından büyüklüğü bul}}

## 7. Ek çözümlü örnekler

### Çözümlü örnek 7: en büyük moment

300 N'luk bir kuvvet, O noktasına göre konumu A(1,2; 0,5) m olan bir noktaya uygulanacaktır; kuvvetin yönü serbestçe seçilebilir. O'ya göre oluşabilecek en büyük momenti ve bunun için kuvvetin yönünü bulunuz.

**Çözüm**: M = F·d ve d, OA uzaklığından büyük olamaz. En büyük moment, kuvvet OA doğrusuna **dik** uygulandığında elde edilir: OA = √(1,2² + 0,5²) = 1,3 m, M_max = 300·1,3 = **390 N·m**. OA doğrusu +x ekseniyle arctan(0,5/1,2) = 22,6° açı yapar; dolayısıyla kuvvet +x ekseniyle 112,6° (saat yönünün tersine moment) ya da 292,6° (saat yönünde moment) açı yapmalıdır. Tersine, kuvvet OA doğrultusunda uygulanırsa moment sıfır olur.

### Çözümlü örnek 8: menteşeli kapak

2 m × 1,5 m boyutlarındaki dikdörtgen bir kapak xy düzleminde durmaktadır ve x ekseni boyunca menteşelidir: köşeleri O(0, 0, 0), A(2, 0, 0), B(2; 1,5; 0) ve C(0; 1,5; 0) m'dir. B köşesine bağlı bir kablo D(1, 0, 2) m noktasına gerilmiştir ve 500 N kuvvet taşır. Kablo kuvvetinin menteşe eksenine (x eksenine) göre momentini bulunuz.

**Çözüm**: r_BD = (−1; −1,5; 2), uzunluk 2,693 m. F = 500·r_BD/2,693 = (−185,7 i − 278,5 j + 371,4 k) N. Eksen üzerindeki O noktasından B'ye r = (2; 1,5; 0). {{neden: r_BD birim vektörüyle F kuvvetini kur ve eksenden B'ye r vektörünü yaz}}

M_x = i·(r × F) = r_y F_z − r_z F_y = 1,5·371,4 − 0 = **557,1 N·m**. {{neden: Üçlü skaler çarpımla x eksenine göre momenti bul}}

Pozitif işaret, momentin +x yönünde olduğunu, yani kablonun kapağı sağ el kuralına göre +x ekseni etrafında (kaldırma yönünde) döndürmeye çalıştığını gösterir. Dikkat edilirse F_x bileşeni eksene paralel olduğu için momente katkı vermez; F_y bileşeni ise ekseni kesen bir doğru üzerinde (z = 0 düzleminde, x eksenine dik) olduğundan o da katkı vermez. Yalnızca F_z bileşeni, 1,5 m'lik kolla eksene göre moment oluşturur. Bu gözlem, eksene göre momenti çoğu zaman determinant açmadan, **"eksene dik ve ekseni kesmeyen bileşen × dik uzaklık"** biçiminde hızlıca bulmayı sağlar.

## 8. Moment hesabında yol haritası

1. Düzlem problemi mi, uzay problemi mi? Düzlemde skaler formül (Fd veya xF_y − yF_x) çoğunlukla yeterlidir.
2. Uzayda: kuvveti kartezyen biçimde yazın, moment noktasından etki doğrusuna giden **en basit** r vektörünü seçin, determinantı hesaplayın.
3. Eksene göre moment isteniyorsa: eksen birim vektörünü bulun, karma üçlü çarpımı hesaplayın. Kuvvet eksene paralel ya da eksenle kesişiyorsa doğrudan sıfır yazın.
4. Çift varsa: büyüklük F·d, yön sağ el kuralı; serbest vektör olarak toplayın.
5. İşaret kontrolü: kuvvetin cismi hangi yöne döndüreceğini gözünüzde canlandırın ve sonucunuzla karşılaştırın.

## 9. Sık yapılan hatalar

- Moment kolu olarak kuvvetin uygulama noktasına olan uzaklığı almak (doğrusu etki doğrusuna **dik** uzaklık).
- Vektörel çarpımda sırayı ters yazmak (F × r = −M).
- Determinantta j bileşeninin önündeki eksi işaretini unutmak.
- Eksene göre momentte birim vektör yerine konum vektörü kullanmak.
- Kuvvet çiftinin momentinin noktaya bağlı olduğunu sanmak.

## Özet

- Düzlemde moment M_O = F·d; saat yönünün tersi pozitif.
- Uzayda M_O = r × F; r, O'dan etki doğrusundaki herhangi bir noktaya gider.
- Varignon teoremi: bileşke kuvvetin momenti = bileşenlerin momentleri toplamı.
- Eksene göre moment M_a = u_a·(r × F); kuvvet eksene paralel veya ekseni kesiyorsa sıfırdır.
- Kuvvet çifti: eşit, zıt, paralel iki kuvvet; bileşke kuvvet sıfır, moment M = Fd ve serbest vektördür.
- Çift momentleri vektörel olarak toplanır.

Gelecek hafta bu kavramları birleştirerek bir kuvvet sistemini daha basit bir **eşdeğer sisteme** indirgeyeceğiz.
