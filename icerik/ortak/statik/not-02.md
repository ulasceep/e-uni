# Uzayda Kuvvet Vektörleri ve Skaler Çarpım

Gerçek yapıların çoğu üç boyutludur: bir direği üç farklı yöne gergi halatlarıyla sabitleyen bir anten, bir çatı makası, bir vinç bomu ya da bir uçak iniş takımı. Bu yapılarda kuvvetler tek bir düzlemde kalmaz. Bu hafta kuvvetleri **kartezyen vektörler** olarak yazmayı, bir doğru boyunca yönelen kuvveti ifade etmeyi ve **skaler (nokta) çarpım** yardımıyla açı ve izdüşüm hesaplamayı öğreniyoruz. Bu araçlar, uzayda parçacık dengesi (3. hafta), moment (4. hafta) ve uzayda rijit cisim dengesi (7. hafta) için zorunludur.

## 1. Sağ el koordinat sistemi

Uzayda x, y ve z eksenleri **sağ el kuralına** göre seçilir: sağ elin parmakları x ekseninden y eksenine doğru kıvrıldığında başparmak +z yönünü gösterir. Bütün vektörel çarpım ve moment hesapları bu kurala dayanır; eksenleri yanlış yönlendirmek momentlerin işaretini tersine çevirir.

Eksen yönündeki birim vektörler **i**, **j** ve **k** ile gösterilir. Bunlar boyutsuzdur ve büyüklükleri 1'dir.

## 2. Kartezyen vektör gösterimi

Bir A vektörü üç dik bileşenin toplamı olarak yazılır:

**A = A_x i + A_y j + A_z k** {{neden: Vektörü eksen birim vektörlerinin doğrusal bileşimi olarak yaz}}

Büyüklük, Pisagor bağıntısının iki kez uygulanmasıyla bulunur:

**A = √(A_x² + A_y² + A_z²)** {{neden: Üç boyutlu Pisagor bağıntısıyla vektörün büyüklüğünü tanımla}}

Örnek: F = (3 i + 4 j + 12 k) N ⇒ F = √(9 + 16 + 144) = 13 N. {{neden:  ¦ Bileşenlerin kareleri toplamının karekökünü alarak F büyüklüğünü bul}}

### Toplama ve çıkarma

Kartezyen vektörler bileşen bileşen toplanır: R = A + B = (A_x + B_x) i + (A_y + B_y) j + (A_z + B_z) k. Uzayda ortak noktalı bir kuvvet sisteminin bileşkesi:

**R = ΣF = (ΣF_x) i + (ΣF_y) j + (ΣF_z) k** {{neden: Aynı eksendeki bileşenleri kendi aralarında toplayarak bileşkeyi kur}}

Örnek: F₁ = (100 i + 200 j − 50 k) N ve F₂ = (−50 i + 100 j + 150 k) N ⇒ R = (50 i + 300 j + 100 k) N, R = √(50² + 300² + 100²) = 320,2 N. {{neden:  ¦ Karşılıklı bileşenleri topla, sonra kareler toplamının kareköküyle büyüklüğü bul}}

## 3. Doğrultman kosinüsleri

Bir vektörün yönü, pozitif x, y ve z eksenleriyle yaptığı **α, β, γ** açılarıyla tanımlanır (0° ≤ α, β, γ ≤ 180°). Bu açıların kosinüslerine **doğrultman kosinüsleri** denir:

**cos α = A_x/A, cos β = A_y/A, cos γ = A_z/A** {{neden: Her bileşeni vektör büyüklüğüne bölerek doğrultman kosinüslerini tanımla}}

A'nın yönündeki birim vektör u_A = A/|A| şu şekilde yazılır:

**u_A = cos α i + cos β j + cos γ k** {{neden: Doğrultman kosinüsleriyle birim vektörü ifade et}}

Birim vektörün büyüklüğü 1 olduğundan, temel özdeşlik ortaya çıkar:

**cos²α + cos²β + cos²γ = 1** {{neden: Birim vektörün büyüklüğünden doğrultman kosinüsleri özdeşliği}}

Bu bağıntı, üç açıdan ikisi biliniyorsa üçüncüsünün bulunmasını sağlar. Dikkat: kosinüsün karesi verildiği için iki çözüm çıkar (cos γ = ±…); hangisinin doğru olduğu problemin geometrisinden (kuvvet yukarı mı, aşağı mı?) anlaşılır.

Önemli bir sonuç: üç açı birden 60° olamaz, çünkü 3·(0,5)² = 0,75 ≠ 1. Üç eşit açı için cos α = 1/√3 ⇒ α = β = γ = **54,7°** olur; bu, (1, 1, 1) doğrultusudur (küpün köşegeni). {{neden: Eşit açıları doğrultman kosinüsleri özdeşliğinde yerine koyup kök al ¦ Ters kosinüs alarak ortak doğrultu açısını bul}}

### Çözümlü örnek 1

500 N'luk bir kuvvet x ekseniyle α = 60°, y ekseniyle β = 45° açı yapmaktadır ve z bileşeni pozitiftir. Kuvveti kartezyen biçimde yazınız.

**Çözüm**: cos²γ = 1 − cos²60° − cos²45° = 1 − 0,25 − 0,5 = 0,25 ⇒ cos γ = ±0,5. z bileşeni pozitif olduğundan γ = 60°. {{neden: Doğrultman kosinüsleri özdeşliğinden cos²γ terimini yalnız bırak ¦ Karekök al, pozitif z yönü için artı işareti seçip ters kosinüs al}}

F = 500(cos 60° i + cos 45° j + cos 60° k) = **(250 i + 353,6 j + 250 k) N**. {{neden: Kuvvet büyüklüğünü doğrultman kosinüsleriyle oluşturulan birim vektörle çarp}}

## 4. Yatay ve düşey açılarla verilen kuvvet

Mühendislik çizimlerinde yön çoğu zaman iki açıyla verilir: kuvvetin düşey (z) eksenle yaptığı açı φ ve yatay düzlemdeki izdüşümünün x ekseniyle yaptığı açı θ. Bu durumda kuvvet iki adımda ayrılır:

1. Düşey bileşen ve yatay izdüşüm: F_z = F cos φ, F_yatay = F sin φ.
2. Yatay izdüşümün ayrılması: F_x = F_yatay cos θ, F_y = F_yatay sin θ.

### Çözümlü örnek 2

800 N'luk bir kuvvet düşeyle 30° açı yapmaktadır; yatay düzlemdeki izdüşümü x ekseninden y eksenine doğru 40° açı yapmaktadır. Bileşenleri bulunuz.

**Çözüm**: F_z = 800 cos 30° = **692,8 N**; F_yatay = 800 sin 30° = 400 N. F_x = 400 cos 40° = **306,4 N**; F_y = 400 sin 40° = **257,1 N**. {{neden: Kuvveti z ekseniyle yaptığı açının kosinüsüyle z eksenine izdüşür ¦ Önce xy düzlemine izdüşür, sonra bunu x eksenine ayır ¦ Yatay bileşenin sinüs bileşeniyle F_y değerini bul}}

Sağlama: √(306,4² + 257,1² + 692,8²) = 800 N.

## 5. Konum vektörü ve bir doğru boyunca yönelen kuvvet

**Konum vektörü** r, bir noktanın başka bir noktaya göre yerini verir. A(x_A, y_A, z_A) noktasından B(x_B, y_B, z_B) noktasına çizilen konum vektörü:

**r_AB = (x_B − x_A) i + (y_B − y_A) j + (z_B − z_A) k** {{neden: Uç nokta koordinatlarından başlangıç noktasını çıkararak konum vektörünü kur}}

Kural: "**uç eksi kuyruk**". Örnek: A(1, 2, 3), B(4, 6, 3) ⇒ r_AB = (3 i + 4 j + 0 k) m, uzunluk 5 m. {{neden:  ¦ B koordinatlarından A koordinatlarını çıkar ve Pisagorla uzunluğu bul}}

Kablolar, halatlar ve iki kuvvet elemanları kuvveti kendi doğrultuları boyunca iletir. Bu nedenle bir kablodaki F kuvveti şöyle yazılır:

**F = F·u_AB = F·(r_AB / r_AB)** {{neden: Kuvvet büyüklüğünü doğrultu birim vektörüyle çarp}}

Bu, statiğin en sık kullanılan formüllerinden biridir. Kablo kuvveti her zaman **cisimden uzağa, kablonun bağlandığı noktaya doğru** yönelir (kablo çeker, itmez).

### Çözümlü örnek 3

Bir direğin tepesi A(0, 0, 12) m noktasındadır. Tepeden zemindeki B(3, −4, 0) m noktasına bir kablo gerilmiştir; kablo kuvveti 1300 N'dur. Kablonun A noktasına uyguladığı kuvveti kartezyen biçimde yazınız.

**Çözüm**: r_AB = (3 − 0) i + (−4 − 0) j + (0 − 12) k = (3 i − 4 j − 12 k) m; r_AB = √(9 + 16 + 144) = 13 m. {{neden: Uç eksi kuyruk kuralıyla r_AB konum vektörünü oluştur ¦ Konum vektörünün bileşen kareleri toplamından uzunluğu bul}}

F = 1300·(3 i − 4 j − 12 k)/13 = **(300 i − 400 j − 1200 k) N**. {{neden: Kuvvet büyüklüğünü r_AB birim vektörüyle çarpıp Kartezyen biçime geç}}

### Çözümlü örnek 4: iki kablonun bileşkesi

Bir direğin tepesi A(0, 0, 6) m'dir. AB kablosu B(2, −3, 0) m noktasına bağlıdır ve 700 N kuvvet taşır; AC kablosu C(−3, 2, 0) m noktasına bağlıdır ve 420 N kuvvet taşır. Tepedeki bileşke kuvveti bulunuz.

**Çözüm**: r_AB = (2 i − 3 j − 6 k), uzunluk 7 m ⇒ F_AB = 700/7·(2, −3, −6) = (200 i − 300 j − 600 k) N.
r_AC = (−3 i + 2 j − 6 k), uzunluk 7 m ⇒ F_AC = 420/7·(−3, 2, −6) = (−180 i + 120 j − 360 k) N. {{neden: AB konum vektörünü ve Pisagor ile uzunluğunu bul ¦ F_AB için birim vektörle çarp, sonra r_AC konum vektörünü yaz ¦ Kuvvet büyüklüğünü AC birim vektörüyle çarp}}

R = (20 i − 180 j − 960 k) N; R = √(20² + 180² + 960²) = **976,9 N**.
Doğrultu açıları: α = arccos(20/976,9) = 88,8°, β = arccos(−180/976,9) = 100,6°, γ = arccos(−960/976,9) = 169,3°. {{neden: F_AB ve F_AC kuvvetlerinin karşılıklı eksen bileşenlerini topla ¦ Bileşke bileşenlerinin kareleri toplamının karekökünü al ¦ Her bileşeni R büyüklüğüne bölüp ters kosinüs al}}

## 6. Skaler (nokta) çarpım

İki vektörün skaler çarpımı bir **skalerdir**:

**A · B = A·B·cos θ** (0° ≤ θ ≤ 180°) {{neden: İki vektörün skaler çarpımının geometrik tanımı}}

Kartezyen bileşenlerle:

**A · B = A_x B_x + A_y B_y + A_z B_z** {{neden: Skaler çarpımın Kartezyen bileşenlerle ifadesi}}

Özellikler: değişme (A·B = B·A), skalerle çarpma ve dağılma geçerlidir. Birim vektörler için i·i = j·j = k·k = 1 ve i·j = j·k = k·i = 0.

Skaler çarpımın statikteki üç kullanımı:

1. **İki vektör (veya iki doğru) arasındaki açı**: θ = arccos[(A·B)/(|A||B|)]. Skaler çarpım sıfırsa vektörler diktir. Örnek: A = (2, 3, −1), B = (4, −1, 5):

```tahta
Karşılıklı bileşenleri çarpıp topla :: A·B = 8 − 3 − 5 = 0
Skaler çarpım sıfır çıktığından vektörler birbirine diktir :: A ⊥ B
```

2. **Bir vektörün bir doğruya paralel bileşeni (izdüşümü)**: u doğrunun birim vektörü ise **A_∥ = A · u**. Vektör biçiminde **A_∥ = (A·u) u**.
3. **Doğruya dik bileşen**: **A_⊥ = A − A_∥** veya büyüklük olarak **A_⊥ = √(A² − A_∥²)**.

İzdüşüm negatif çıkarsa, bileşen u'nun ters yönündedir.

### Çözümlü örnek 5: iki kablo arasındaki açı

Örnek 4'teki AB ve AC kabloları arasındaki açıyı bulunuz.

**Çözüm**: r_AB · r_AC = (2)(−3) + (−3)(2) + (−6)(−6) = −6 − 6 + 36 = 24. cos θ = 24/(7·7) = 0,4898 ⇒ **θ = 60,7°**. {{neden: İki konum vektörünün karşılıklı bileşenlerini çarpıp topla ¦ Skaler çarpımı iki vektörün uzunlukları çarpımına böl ¦ Ters kosinüs alarak kablolar arasındaki açıyı bul}}

### Çözümlü örnek 6: izdüşüm

Örnek 3'teki F = (300 i − 400 j − 1200 k) N kuvvetinin, orijinden A(2, −2, −1) m noktasına giden OA doğrusu üzerindeki izdüşümünü ve bu doğruya dik bileşenini bulunuz.

**Çözüm**: r_OA = (2, −2, −1), uzunluk 3 m ⇒ u_OA = (2/3, −2/3, −1/3).
F_∥ = F·u = (300·2 + (−400)(−2) + (−1200)(−1))/3 = (600 + 800 + 1200)/3 = **866,7 N**.
F_⊥ = √(1300² − 866,7²) = **969,0 N**.
F ile OA arasındaki açı: arccos(866,7/1300) = **48,2°**.
Vektör biçiminde F_∥ = 866,7·u = (577,8 i − 577,8 j − 288,9 k) N, F_⊥ = F − F_∥ = (−277,8 i + 177,8 j − 911,1 k) N. {{neden: Koordinatlardan r_OA konum vektörünü ve Pisagorla uzunluğunu yaz ¦ Konum vektörünü kendi uzunluğuna bölerek birim vektörü bul ¦ Paralel bileşenin F büyüklüğüne oranının ters kosinüsünü al}}

> 💡 İzdüşüm alırken mutlaka **birim** vektör kullanın. Konum vektörünün kendisiyle çarpmak, sonucu uzunluk kadar büyütür.

### Skaler çarpımın geometrik yorumu

A·B = A(B cos θ) ifadesi, "A'nın büyüklüğü çarpı B'nin A üzerindeki izdüşümü" olarak okunabilir. Bu yüzden skaler çarpım, bir kuvvetin bir yer değiştirme boyunca yaptığı işin de (W = F·Δr) temelidir; 14. haftada virtüel iş ilkesinde yeniden karşımıza çıkacak. Statikte ise en çok, bir kuvvetin bir **elemana paralel** (elemanı çeken ya da iten) ve **elemana dik** (elemanı eğen) kısımlarını ayırmak için kullanılır. Örneğin eğik bir boru ya da çubuk üzerindeki bir yükün hangi kısmının eksenel, hangi kısmının eğilme etkisi yaratacağı bu ayrımla bulunur.

## 7. Ek uygulamalar

### Çözümlü örnek 7: bileşkenin istenen doğrultuda olması

Bir direğin tepesi A(0, 0, 8) m'dir. Tepeye iki kablo bağlıdır: AB kablosu B(6, 0, 0) m noktasına, AC kablosu C(0, −6, 0) m noktasına gider. Tepeye ayrıca yatay bir F = (−300 i + 450 j) N kuvveti etkimektedir (örneğin bir iletim hattının çekmesi). İki kablodaki kuvvetler, tepedeki üç kuvvetin bileşkesi düşey olacak biçimde ayarlanacaktır. Kablo kuvvetlerini ve bileşkeyi bulunuz.

**Çözüm**: r_AB = (6, 0, −8), uzunluk 10 m ⇒ u_AB = (0,6; 0; −0,8). r_AC = (0, −6, −8), uzunluk 10 m ⇒ u_AC = (0; −0,6; −0,8). {{neden: Koordinat farkından r_AB konum vektörünü ve uzunluğunu yaz ¦ r_AB vektörünü uzunluğuna bölerek birim vektöre geç ¦ Koordinat farkından r_AC konum vektörünü ve uzunluğunu yaz ¦ r_AC vektörünü uzunluğuna bölerek birim vektöre geç}}

R_x = 0: 0,6 T_AB − 300 = 0 ⇒ **T_AB = 500 N**.
R_y = 0: −0,6 T_AC + 450 = 0 ⇒ **T_AC = 750 N**.
R_z = −0,8·500 − 0,8·750 = **−1000 N**. {{neden: x yönündeki bileşkeyi sıfıra eşitleyerek T_AB denklemini kur ¦ x denkleminden T_AB gerilmesini yalnız bırak ¦ y yönündeki bileşkeyi sıfıra eşitleyerek T_AC denklemini kur ¦ y denkleminden T_AC gerilmesini yalnız bırak ¦ Bulunan gerilmeleri z bileşen toplamında yerine koy}}

Bileşke 1000 N'dur ve düşey aşağı yönelir; yani direk yalnızca eksenel basınç taşır, eğilmez. Gergi halatlarının tasarımındaki amaç tam olarak budur.

### Çözümlü örnek 8: bir kuvvetin bir düzlemle yaptığı açı

F = (2 i + 3 j + 6 k) kN kuvvetinin xy düzlemiyle yaptığı açıyı bulunuz.

**Çözüm**: Kuvvetin bir düzlemle yaptığı açı, o düzlemin normaliyle yaptığı açının tümleyenidir. xy düzleminin normali k'dır: cos γ = 6/7 ⇒ γ = 31,0°. Düzlemle yapılan açı 90° − 31,0° = **59,0°**. Aynı sonuç, kuvvetin yatay izdüşümünün büyüklüğü √(2² + 3²) = 3,606 kN ile düşey bileşen 6 kN arasındaki oranla da bulunur: arctan(6/3,606) = 59,0°. {{neden: cos γ değerinin ters kosinüsünü alarak γ açısını bul ¦ Düzlem açısı normal açısının tümleyeni olduğundan dik açıdan çıkar}}

### Vektör cebiri için kısa hatırlatma

| İşlem | Kartezyen biçim | Sonuç türü |
|---|---|---|
| Toplama | (A_x + B_x, A_y + B_y, A_z + B_z) | vektör |
| Skalerle çarpma | (aA_x, aA_y, aA_z) | vektör |
| Büyüklük | √(A_x² + A_y² + A_z²) | skaler |
| Birim vektör | vektör ÷ kendi büyüklüğü | boyutsuz vektör |
| Skaler çarpım | A_xB_x + A_yB_y + A_zB_z | skaler |

Gelecek haftalarda bu tabloya vektörel çarpım (A × B) ve karma üçlü çarpım eklenecek.

### Bir kuvvetin yönü hangi biçimlerde verilir?

Sınav sorularında kuvvetin yönü genellikle şu dört biçimden biriyle verilir; her birinin kartezyen biçime dönüşüm yolu farklıdır:

1. **Doğrultu açıları (α, β, γ)**: F = F(cos α i + cos β j + cos γ k). İki açı verilmişse üçüncüsü özdeşlikten bulunur.
2. **Düşey açı ve yatay izdüşüm açısı (φ, θ)**: önce F_z ve F_yatay, sonra F_x ve F_y.
3. **İki nokta (kablo, çubuk)**: F = |F|·r_AB/|r_AB|. En yaygın biçimdir.
4. **Eğim oranları**: örneğin "yatayda 3, düşeyde 4 birim" gibi; bu da aslında bir konum vektörüdür.

Hangi biçim verilirse verilsin, amaç kuvveti F_x i + F_y j + F_z k biçimine getirmektir; sonraki tüm işlemler (toplama, denge, moment) bu biçimde yapılır.

## 8. Uzay problemlerinde çalışma sırası

1. Her kuvvetin uygulama noktasını ve yönünü veren ikinci noktanın koordinatlarını belirleyin.
2. Konum vektörünü "uç eksi kuyruk" kuralıyla yazın; uzunluğunu hesaplayın.
3. Birim vektörü bulun, kuvvetin büyüklüğüyle çarpın.
4. Bileşenleri toplayın; büyüklük ve doğrultu açılarını hesaplayın.
5. Gerekirse açı ve izdüşüm için skaler çarpımı kullanın.

## 9. Sık yapılan hatalar

- Konum vektörünü ters yazmak (kuyruk eksi uç); kablo kuvveti cisimden dışarı doğru olmalıdır.
- Doğrultman açılarından yalnızca ikisi verildiğinde üçüncüsünün işaretini geometriye bakmadan seçmek.
- Yatay izdüşüm açısını z ekseniyle yapılan açıyla karıştırmak.
- İzdüşüm alırken birim vektör yerine konum vektörünü kullanmak.
- Dik bileşeni bileşenlerin farkı yerine büyüklüklerin farkı olarak hesaplamak (A_⊥ ≠ A − A_∥ büyüklük olarak; doğrusu √(A² − A_∥²)).

## Özet

- Kartezyen vektör: A = A_x i + A_y j + A_z k, büyüklük √(A_x² + A_y² + A_z²).
- Doğrultman kosinüsleri birim vektörün bileşenleridir; cos²α + cos²β + cos²γ = 1.
- Konum vektörü "uç eksi kuyruk"; bir doğru boyunca yönelen kuvvet F = |F|·r/|r|.
- Skaler çarpım A·B = AB cos θ = A_xB_x + A_yB_y + A_zB_z; sonuç skalerdir. {{neden: -}}
- İzdüşüm A_∥ = A·u; dik bileşen A_⊥ = √(A² − A_∥²).
- İki vektör arasındaki açı skaler çarpımla bulunur; çarpım sıfır ise vektörler diktir.

Gelecek hafta bu araçları kullanarak bir parçacığın (maddesel noktanın) dengesini düzlemde ve uzayda inceleyeceğiz.
