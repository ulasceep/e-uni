# 11. Hafta: Güven Aralıkları

## kolay

? coktan
%95 güven düzeyi için z kritik değeri kaçtır?
* 1,96
- 1,645
- 2,326
- 2,576
- 1,282
> P(|Z| < 1,96) = 0,95. {{neden: İki yönlü %95 olasılık için standart normal kritik değerini belirt}}

? coktan
Diğer her şey sabitken güven düzeyi %95'ten %99'a çıkarılırsa aralık nasıl değişir?
- Daralır
* Genişler
- Değişmez
- Kayar
- Yarıya iner
> Kritik değer büyür.

? coktan
Hata payını yarıya indirmek için örneklem büyüklüğü kaç katına çıkarılmalıdır?
- 2
- √2
* 4
- 8
- 1/2
> E ∝ 1/√n.

? coktan
σ bilinmiyor ve anakütle normalse ortalama için güven aralığında hangi dağılım kullanılır?
- Standart normal
- Ki-kare
- F
* t (n − 1 s.d.)
- Poisson
> s ile tahmin edilen σ.

? coktan
x̄ = 72, σ = 8, n = 64 için %95 güven aralığı nedir?
- (64; 80)
- (71; 73)
- (69,42; 74,58)
- (70,36; 73,64)
* (70,04; 73,96)
> 72 ± 1,96·1.

? dy
%95 güven aralığı, bu yöntemle kurulan aralıkların uzun vadede %95'inin gerçek parametreyi içerdiği anlamına gelir.
= doğru
> Güven, yönteme aittir.

? klasik
Bir makinenin ürettiği parçaların ağırlıkları için σ = 8 g biliniyor. n = 64'lük örneklemde x̄ = 72 g. μ için %95 ve %99 güven aralıklarını kurunuz ve karşılaştırınız.
= SH = 8/8 = 1. %95: 72 ± 1,96 ⇒ (70,04; 73,96). %99: 72 ± 2,576 ⇒ (69,42; 74,58). Daha yüksek güven, daha geniş aralık gerektirir. Puanlama: SH 2, iki aralık 6, yorum 2. {{neden: Standart hatayı bulup %95 güven düzeyi için z kritik değeriyle aralığı kur ¦ İlk aralığın uçlarını yaz ve %99 güven düzeyi için z değeriyle aralığı kur ¦ İkinci güven aralığının alt ve üst sınırlarını yaz}}
> Güven ile hassasiyet arasında bir değiş tokuş vardır.

? klasik
Normal bir anakütleden n = 16'lık örneklem: x̄ = 52,3 MPa, s = 4,8 MPa. μ için %95 güven aralığını kurunuz.
= σ bilinmiyor ⇒ t(15): t₀,₀₂₅ = 2,131. SH = 4,8/4 = 1,2. E = 2,131·1,2 ≈ 2,557. Aralık (49,74; 54,86). Puanlama: dağılım seçimi 3, SH 2, E 3, aralık 2. {{neden:  ¦ Bilinmeyen σ nedeniyle uygun serbestlik dereceli t kritik değerini seç ¦ Örneklem standart sapmasını kök n'ye bölerek standart hatayı bul ¦ Kritik değer ile standart hatayı çarparak hata payını bul}}
> z kullanılsaydı aralık (49,95; 54,65) olurdu — gerçek belirsizliği olduğundan küçük gösterirdi.

? klasik
Bir ankette 400 kişiden 120'si yeni bir uygulamayı kullanacağını söylüyor. Kullanacakların oranı için %95 güven aralığını kurunuz ve koşulları kontrol ediniz.
= p̂ = 0,30. np̂ = 120, n(1 − p̂) = 280 ≥ 5 ✓. SH = √(0,3·0,7/400) ≈ 0,0229. E = 1,96·0,0229 ≈ 0,045. Aralık (0,255; 0,345). Puanlama: p̂ 1, koşullar 2, SH 3, aralık 4. {{neden: Örneklem oranını bul ve normal yaklaşım koşullarını kontrol et ¦ Örneklem oranının standart hatasını tahmin et ¦ Normal kritik değer ile standart hatayı çarparak hata payını bul}}
> Yorum: anakütle oranı için makul değerler %25,5 ile %34,5 arasıdır.

? klasik
Bir sürecin σ'sı 15 olarak biliniyor. Ortalamayı ±3 hata payıyla %95 güvenle tahmin etmek için kaç gözlem gerekir? %99 güven için ne olur?
= n = (z σ/E)². %95: (1,96·15/3)² = 9,8² = 96,04 ⇒ n = 97. %99: (2,576·5)² = 12,88² = 165,9 ⇒ n = 166. Puanlama: formül 3, %95 4, %99 3. {{neden: Örneklem büyüklüğü formülünü yaz ve %95 güven için değerleri yerine koy ¦ İlk n değerini yukarı yuvarla ve %99 güven için formülü uygula ¦ İkinci n değerini bir üst tam sayıya yuvarla}}
> Daima yukarı yuvarlanır; aşağı yuvarlamak hata payını aşar.

? klasik
Bir seçim anketinde hata payının %95 güvenle en fazla ±3 puan olması isteniyor. (a) Oran hakkında bilgi yokken, (b) oranın yaklaşık %20 olduğu biliniyorsa kaç kişiyle görüşülmelidir?
= n = z²p(1 − p)/E². (a) p = 0,5 (en kötü durum): 1,96²·0,25/0,0009 = 1067,1 ⇒ n = 1068. (b) p = 0,2: 1,96²·0,16/0,0009 = 682,95 ⇒ n = 683. Puanlama: formül 3, (a) 4, (b) 3. {{neden: Oran için gerekli örneklem büyüklüğü formülünü yaz ¦ En büyük varyansı veren p değeriyle formülü uygula ¦ Bulunan örneklem büyüklüğünü bir üst tam sayıya yuvarla ¦ Ön bilgiyle verilen p değerini formülde yerine koy ¦ Yeni örneklem büyüklüğünü bir üst tam sayıya yuvarla}}
> p(1 − p) en büyük değerini p = 0,5'te alır.

? klasik
"μ için %95 güven aralığı (49,74; 54,86)" ifadesinin doğru ve yanlış yorumlarını yazınız.
= Doğru: bu yöntemle (aynı n'le) tekrar tekrar örneklem alınıp aralık kurulsaydı, aralıkların yaklaşık %95'i gerçek μ'yü kapsardı; (49,74; 54,86) μ için makul değerlerin aralığıdır. Yanlış: "μ %95 olasılıkla bu aralıktadır" (μ sabit, rastgele değil); "verilerin %95'i bu aralıktadır" (aralık verilerin değil, ortalamanın aralığıdır); "x̄ %95 olasılıkla bu aralıktadır" (x̄ zaten aralığın merkezindedir). Puanlama: doğru yorum 4, üç yanlış yorum 6.
> Sınavlarda en sık sorulan kavramsal noktadır.

## orta

? coktan
n = 16 için t₀,₀₂₅ kritik değeri kaçtır?
* 2,131
- 1,96
- 2,120
- 2,145
- 1,753
> s.d. = 15.

? coktan
Oran için örneklem büyüklüğü hesabında p bilinmiyorsa hangi değer kullanılır?
- 0
* 0,5
- 0,1
- 1
- p̂ = 0
> En büyük p(1 − p).

? coktan
n = 10, s² = 16 için σ² için %95 güven aralığı yaklaşık nedir? (χ²₀,₀₂₅;₉ = 19,023, χ²₀,₉₇₅;₉ = 2,700)
- (12; 20)
- (8,4; 59,3)
* (7,57; 53,33)
- (1,6; 30)
- (9,5; 22,5)
> 144/19,023 ve 144/2,700.

? coktan
σ bilinirken x̄ = 250, σ = 12, n = 36 için %90 güven aralığının hata payı kaçtır?
- 1,96
- 3,92
- 4,94
* 3,29
- 2
> 1,645·2.

? coktan
Diğer her şey sabitken s küçülürse t güven aralığı nasıl değişir?
- Genişler
- Değişmez
- Merkezi kayar
- t değeri değişir
* Daralır
> E = t·s/√n. {{neden: Hata payının s ile doğru orantılı olduğunu formülle göster}}

? dy
Varyans için ki-kare güven aralığı s² etrafında simetriktir.
= yanlış
> Ki-kare dağılımı sağa çarpıktır.

? klasik
Bir ölçüm tekrarlanarak 8 değer elde edilmiştir: 12,1; 11,8; 12,4; 12,0; 11,7; 12,3; 12,2; 11,5. μ için %95 güven aralığını kurunuz (t₀,₀₂₅;₇ = 2,365).
= x̄ = 12,0; Σ(x − x̄)² = 0,68 ⇒ s² = 0,0971, s ≈ 0,3117. SH = 0,3117/√8 ≈ 0,1102. E = 2,365·0,1102 ≈ 0,261. Aralık (11,74; 12,26). Puanlama: x̄ ve s 4, SH 2, E 2, aralık 2. {{neden: Verilen gözlemlerin örneklem ortalamasını bul ¦ Gözlemlerin ortalamadan sapmalarının karelerini topla ¦ Toplamı serbestlik derecesine bölerek örneklem varyansını ve standart sapmasını bul ¦ Örneklem standart sapmasını kök n'ye bölerek standart hatayı bul ¦ Verilen t kritik değeriyle standart hatayı çarparak hata payını bul}}
> Küçük örneklemde normallik varsayımı önemlidir.

? klasik
Normal anakütleden n = 10, s² = 16. σ² ve σ için %95 güven aralıklarını kurunuz (χ²₀,₀₂₅;₉ = 19,023; χ²₀,₉₇₅;₉ = 2,700).
= (n − 1)s² = 144. σ²: (144/19,023; 144/2,700) = (7,57; 53,33). σ: (√7,57; √53,33) = (2,75; 7,30). s² = 16 aralığın ortasında değil: ki-kare çarpık. Puanlama: formül 3, σ² 4, σ 2, yorum 1. {{neden: Ki-kare güven aralığı formülünü σ² için kurup karekök alarak σ aralığına geç ¦ Ki-kare dağılımının çarpıklığı nedeniyle aralığın simetrik olmadığını vurgula}}
> Varyans tahmini küçük örneklemde çok belirsizdir (yaklaşık 7 kat geniş aralık).

? klasik
İki bağımsız örneklem: A yöntemiyle n₁ = 50, x̄₁ = 78, s₁ = 10; B yöntemiyle n₂ = 60, x̄₂ = 74, s₂ = 12. μ₁ − μ₂ için %95 güven aralığını (büyük örneklem, z) kurunuz ve yorumlayınız.
= SH = √(100/50 + 144/60) = √(2 + 2,4) = √4,4 ≈ 2,098. Fark 4 ± 1,96·2,098 = 4 ± 4,11 ⇒ (−0,11; 8,11). Aralık 0'ı içerdiğinden %95 güvenle iki yöntem arasında fark olduğu söylenemez. Puanlama: SH 4, aralık 3, yorum 3. {{neden: Bağımsız iki örneklem ortalamasının farkı için standart hatayı bul ¦ Ortalama farkına z kritik değeri çarpı standart hatayı ekle ve çıkar ¦ Güven aralığının alt ve üst sınırlarını yaz}}
> Aralığın 0'ı içerip içermemesi iki taraflı testin sonucuyla örtüşür (12–13. hafta).

? klasik
Bir fabrikada iki vardiyada kusur oranları: 1. vardiya 200 parçada 60 kusurlu, 2. vardiya 250 parçada 45 kusurlu. p₁ − p₂ için %95 güven aralığını kurunuz.
= p̂₁ = 0,30, p̂₂ = 0,18, fark 0,12. SH = √(0,3·0,7/200 + 0,18·0,82/250) = √(0,00105 + 0,0005904) ≈ 0,0405. Aralık 0,12 ± 1,96·0,0405 = 0,12 ± 0,079 ⇒ (0,041; 0,199). 0'ı içermiyor ⇒ 1. vardiyanın kusur oranı anlamlı biçimde yüksek. Puanlama: oranlar 2, SH 4, aralık 2, yorum 2. {{neden: İki vardiyanın örneklem oranlarını ve aralarındaki farkı bul ¦ Bağımsız iki oran farkının standart hatasını tahmin et ¦ Oran farkına z kritik değeri çarpı standart hatayı ekle ve çıkar ¦ Güven aralığının alt ve üst sınırlarını yaz ¦ Sıfır değerinin aralıkta yer alıp almadığını kontrol et ¦ Sıfır aralık dışında kaldığından farkın anlamlı olduğunu belirt}}
> Oran farkı için SH, iki oran varyansının toplamının kareköküdür.

? klasik
Bir ilacın tablet ağırlıkları için 5 ölçüm: 4,2; 3,9; 4,5; 4,1; 4,3 mg. %95 güven aralığını kurunuz (t₀,₀₂₅;₄ = 2,776). Aynı s ve x̄ ile n = 20 olsaydı (t₀,₀₂₅;₁₉ = 2,093) aralık ne olurdu?
= x̄ = 4,2; sapma kareleri 0, 0,09, 0,09, 0,01, 0,01 ⇒ 0,2 ⇒ s² = 0,05, s ≈ 0,2236. n = 5: E = 2,776·0,2236/√5 ≈ 0,278 ⇒ (3,92; 4,48). n = 20: E = 2,093·0,2236/√20 ≈ 0,105 ⇒ (4,10; 4,30). Puanlama: x̄/s 3, n = 5 4, n = 20 3. {{neden: Örneklem ortalamasını ve her gözlemin ortalamadan sapma karelerini bul ¦ Sapma karelerini topla ¦ Toplamı serbestlik derecesine bölerek örneklem varyansını ve standart sapmasını bul ¦ İlk örneklem büyüklüğü için t kritik değeriyle hata payını bul ¦ Ortalamaya hata payını ekleyip çıkararak güven aralığını yaz ¦ Büyük örneklem için yeni t değeri ve kök n ile hata payını bul ¦ Yeni hata payıyla güven aralığının sınırlarını yaz}}
> n'yi artırmak hem SH'yi hem de t kritik değerini küçültür.

## zor

? coktan
x̄ ± 1,96σ/√n aralığının %95 güven düzeyine sahip olması için hangi varsayım gereklidir?
* Anakütlenin normal olması ya da n'nin yeterince büyük olması
- Anakütlenin düzgün olması
- n < 30 olması
- σ'nın bilinmemesi
- Verilerin pozitif olması
> X̄'nin (yaklaşık) normal dağılması gerekir.

? coktan
n = 16, x̄ = 52,3, s = 4,8 için μ'nün %95 alt güven sınırı yaklaşık kaçtır? (t₀,₀₅;₁₅ = 1,753)
- 49,74
* 50,20
- 50,33
- 51,10
- 48,90
> 52,3 − 1,753·1,2.

? coktan
Güven düzeyi sabitken aralığın genişliği n = 100'den n = 400'e çıkınca kaç katına iner?
- 1/4
- 1/√2
* 1/2
- 1/16
- Değişmez
> √4 = 2. {{neden: Örneklem büyüklüğündeki artış oranının karekökünü al}}

? coktan
Oran güven aralığında p̂ = 0 veya 1 çıkarsa standart formül neden sorunludur?
- Kritik değer tanımsızdır
- p̂ negatif olur
- n sonsuz olmalıdır
* SH sıfır çıkar ve aralık tek noktaya iner
- Aralık 1'i aşar
> √(p̂(1 − p̂)/n) = 0. {{neden: Uç oran değerlerinde tahmini standart hatanın sıfırlandığını göster}}

? coktan
Aynı veriyle kurulan %95 güven aralığı (a, b) ise iki taraflı α = 0,05 testinde H₀: μ = μ₀ ne zaman reddedilir?
- μ₀ aralığın içindeyse
- μ₀ = x̄ ise
- Aralık 0'ı içeriyorsa
- Her zaman
* μ₀ aralığın dışındaysa
> Aralık ile test ikiliği.

? dy
Daha geniş bir güven aralığı, daha yüksek güven düzeyine karşılık gelir (n ve s sabitken).
= doğru
> Kritik değer arttıkça aralık genişler.

? klasik
Ortalama için güven aralığı formülünü türetiniz: X̄ ~ N(μ, σ²/n) ise P(−z_{α/2} < (X̄ − μ)/(σ/√n) < z_{α/2}) = 1 − α ifadesinden x̄ ± z_{α/2}σ/√n aralığını elde ediniz.
= Eşitsizliği σ/√n ile çarp: −zσ/√n < X̄ − μ < zσ/√n. μ'yü yalnız bırak: X̄ − zσ/√n < μ < X̄ + zσ/√n. Olasılık 1 − α ⇒ rastgele aralık (X̄ ∓ zσ/√n), μ'yü 1 − α olasılıkla kapsar; gözlenen x̄ yerine konunca güven aralığı elde edilir. Puanlama: başlangıç 2, cebir 5, yorum 3.
> Olasılık ifadesindeki rastgele nicelik aralıktır, μ değil.

? klasik
Bir beton karışımının basınç dayanımı için şartname "ortalama en az 50 MPa" diyor. n = 16, x̄ = 52,3, s = 4,8. %95 tek yönlü alt güven sınırını kurunuz (t₀,₀₅;₁₅ = 1,753) ve şartnamenin sağlandığı söylenebilir mi?
= Alt sınır = x̄ − t₀,₀₅ s/√n = 52,3 − 1,753·1,2 = 52,3 − 2,104 ≈ 50,20 MPa. %95 güvenle μ ≥ 50,20 > 50 ⇒ şartname sağlanıyor. (İki yönlü aralığın alt ucu 49,74 olduğundan iki yönlü aralıkla aynı karar çıkmazdı; tek yönlü soru tek yönlü sınır gerektirir.) Puanlama: formül 3, hesap 4, karar 3. {{neden: Tek yönlü t kritik değeriyle alt güven sınırını kurup şartname değeriyle karşılaştır ¦ Alt sınır şartname değerini aştığı için koşulun sağlandığını belirt}}
> Tek yönlü sınırda α tamamen bir kuyruğa konur.

? klasik
Bir mühendis σ = 15 olan bir süreçte n = 25 ile %95 güven aralığı kuruyor. (a) Aralık genişliğini bulunuz. (b) Genişliği 4'e indirmek için gereken n'i bulunuz. (c) Aynı n ile %99 güvenin genişliği ne olur?
= (a) Genişlik = 2·1,96·15/5 = 11,76. (b) 2·1,96·15/√n ≤ 4 ⇒ √n ≥ 14,7 ⇒ n ≥ 216,09 ⇒ n = 217. (c) n = 217: 2·2,576·15/√217 ≈ 5,25. Puanlama: (a) 3, (b) 4, (c) 3. {{neden: İki yönlü hata payının iki katı olarak aralık genişliğini bul ¦ Aralık genişliği formülünü istenen üst sınıra göre eşitsizliğe dönüştür ¦ Eşitsizlikten kök n terimini yalnız bırak ¦ İki tarafın karesini alarak n için alt sınırı bul ¦ Örneklem büyüklüğünü bir üst tam sayıya yuvarla ¦ Yeni güven düzeyi z değeri ve bulunan n ile genişliği bul}}
> Genişlik = 2E; E = genişlik/2 ile çalışmak karışıklığı önler.

? klasik
Bir oran için 95% güven aralığı (0,255; 0,345) olarak raporlanmış. Örneklem oranını, hata payını ve kullanılan örneklem büyüklüğünü geri hesaplayınız.
= p̂ = (0,255 + 0,345)/2 = 0,30. E = 0,045. E = 1,96√(p̂(1 − p̂)/n) ⇒ n = 1,96²·0,21/0,045² = 3,8416·0,21/0,002025 ≈ 398,4 ⇒ n ≈ 400 (yuvarlama). Puanlama: p̂ 2, E 2, n 6. {{neden: Güven aralığının orta noktasından örneklem oranını bul ¦ Aralık yarı genişliğinden hata payını belirle ¦ Oran için hata payı formülünü yaz ¦ Hata payı formülünden örneklem büyüklüğü n'yi çek ¦ Aralık uçlarındaki yuvarlama nedeniyle yaklaşık örneklem büyüklüğünü belirle}}
> Raporlanan aralıktan çalışmanın tasarımı geri çıkarılabilir.

? klasik
Bir çalışmada 20 farklı araştırmacı aynı anakütleden bağımsız örneklemlerle μ için %95 güven aralığı kuruyor. (a) Aralıklardan kaçının μ'yü kaçırması beklenir? (b) Hepsinin μ'yü kapsama olasılığı nedir? (c) En az birinin kaçırma olasılığı nedir?
= Kaçırma sayısı X ~ B(20; 0,05). (a) E[X] = 1. (b) 0,95²⁰ ≈ 0,3585. (c) 1 − 0,3585 = 0,6415. Puanlama: model 2, (a) 2, (b) 3, (c) 3.
> Çoklu karşılaştırma sorunu: çok sayıda aralık/test yapıldığında bazılarının "şans eseri" yanılması beklenir.

## kolay

? klasik
Hangi durumda hangi güven aralığının kullanılacağını açıklayınız: (a) σ biliniyor, (b) σ bilinmiyor ve n küçük, anakütle normal, (c) σ bilinmiyor, n büyük, (d) oran, (e) varyans. Her biri için formülü yazınız.
= (a) x̄ ± z σ/√n. (b) x̄ ± t_{n−1} s/√n. (c) x̄ ± z s/√n (MLT; t de kullanılabilir, sonuç benzer). (d) p̂ ± z√(p̂(1 − p̂)/n). (e) ((n − 1)s²/χ²_{α/2}; (n − 1)s²/χ²_{1−α/2}). Puanlama: her biri 2.
> Karar ağacı: parametre ne? σ biliniyor mu? n büyük mü?

## orta

? klasik
300 parçalık bir örneklemde 45 kusurlu bulundu. Kusur oranı için %90 güven aralığını kurunuz.
= p̂ = 45/300 = 0,15. SH = √(0,15·0,85/300) ≈ 0,02062. E = 1,645·0,02062 ≈ 0,0339. Aralık (0,116; 0,184). Puanlama: p̂ 2, SH 3, E 3, aralık 2. {{neden: Kusurlu sayısını toplam parça sayısına bölerek örneklem oranını bul ¦ Örneklem oranının tahmini standart hatasını bul ¦ İstenen güven düzeyinin z kritik değeriyle hata payını bul}}
> %90 güven için z = 1,645.

? klasik
n = 25 öğrencinin sınav süresi: x̄ = 120 dk, s = 10 dk. μ için %95 güven aralığını kurunuz (t₀,₀₂₅;₂₄ = 2,064) ve z ile kurulan aralıkla karşılaştırınız.
= SH = 10/5 = 2. t: 120 ± 2,064·2 = 120 ± 4,128 ⇒ (115,87; 124,13). z ile: 120 ± 3,92 ⇒ (116,08; 123,92). t aralığı biraz daha geniştir (σ'nın tahmin edilmesinin getirdiği ek belirsizlik). Puanlama: SH 2, t aralığı 4, z aralığı 2, yorum 2. {{neden: Standart hatayı bul ve t kritik değeriyle güven aralığını kur ¦ t aralığını yaz ve karşılaştırma için z kritik değeriyle aralığı kur}}
> n = 25'te fark küçüktür; n küçüldükçe büyür.

## zor

? klasik
Normal anakütleden n = 10 ölçüm: x̄ = 25,4, s = 2,1. μ için %99 güven aralığını kurunuz (t₀,₀₀₅;₉ = 3,250). Bu aralıkla H₀: μ = 28 hipotezi hakkında ne söylenebilir?
= SH = 2,1/√10 ≈ 0,664. E = 3,250·0,664 ≈ 2,158. Aralık (23,24; 27,56). 28 aralığın dışında ⇒ α = 0,01 düzeyinde iki taraflı testte H₀: μ = 28 reddedilir. Puanlama: SH 2, E 3, aralık 2, test yorumu 3. {{neden: Örneklem standart sapmasını kök n'ye bölerek standart hatayı bul ¦ Verilen t kritik değeriyle standart hatayı çarparak hata payını bul ¦ Test edilen ortalama değerinin kurulan aralıkta olup olmadığını kontrol et ¦ Değer aralık dışında kaldığından sıfır hipotezinin reddedileceğini belirt}}
> Güven aralığı ile hipotez testi arasındaki ikilik.
