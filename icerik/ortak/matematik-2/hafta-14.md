# 14. Hafta: Üç Katlı İntegraller (+ Final Tekrarı)

## kolay

? coktan
∭_B xyz dV integralinin değeri nedir? (B = [0, 1] × [0, 2] × [0, 3])
* 9/2
- 3
- 6
- 9
- 18
> (1/2)(2)(9/2).

? coktan
Silindirik koordinatlarda hacim elemanı dV nedir?
- dr dθ dz
* r dz dr dθ
- r² dz dr dθ
- ρ² sin φ dρ dφ dθ
- dx dy dz/r
> dA = r dr dθ'ya dz eklenir.

? coktan
Küresel koordinatlarda hacim elemanı dV nedir?
- ρ dρ dφ dθ
- ρ² dρ dφ dθ
* ρ² sin φ dρ dφ dθ
- ρ sin φ dρ dφ dθ
- r dz dr dθ
> Jakobyen ρ² sin φ.

? coktan
x, y, z ≥ 0 ve x + y + z ≤ 1 dört yüzlüsünün hacmi nedir?
- 1/2
- 1/3
- 1/12
* 1/6
- 1/24
> abc/6, a = b = c = 1.

? coktan
Küresel koordinatlarda φ = π/4 denklemi hangi yüzeyi gösterir?
- Küre
- Düzlem
- Silindir
- Paraboloit
* Koni (z = √(x² + y²))
> z ekseniyle 45° açı yapan noktalar.

? dy
Yarıçapı 3 olan kürenin hacmi, küresel koordinatlarla ∫₀^(2π) ∫₀^π ∫₀³ ρ² sin φ dρ dφ dθ = 36π olarak bulunur.
= doğru
> (4/3)π · 27 = 36π. {{neden: Küre hacim formülüyle integral sonucunu doğrula}}

? klasik
Aşağıdaki üç katlı integralleri hesaplayınız: (a) ∭ xyz dV, B = [0, 1] × [0, 2] × [0, 3] (b) ∭ (x + y + z) dV, B = [0, 1]³.
= (a) Ayrılabilir: (∫₀¹ x dx)(∫₀² y dy)(∫₀³ z dz) = (1/2)(2)(9/2) = 9/2. (b) ∫₀¹∫₀¹∫₀¹ x dV = 1/2; simetriyle y ve z için de 1/2 ⇒ 3/2. Puanlama: (a) 5, (b) 5. {{neden: İntegrandı ve sınırları değişkenlere göre ayırıp ayrı integralleri çarp ¦ Birim küpte x integralini alıp simetriyi y ve z için uygula ¦ Üç eşit katkıyı toplayarak sonucu yaz}}
> Kutu bölgelerde integrand çarpım biçimindeyse tek katlı integrallerin çarpımı alınır.

? klasik
x, y, z ≥ 0 ve x + y + z ≤ 1 ile tanımlanan dört yüzlünün hacmini üç katlı integralle bulunuz ve z̄'yi (homojen) hesaplayınız.
= Sınırlar: 0 ≤ x ≤ 1, 0 ≤ y ≤ 1 − x, 0 ≤ z ≤ 1 − x − y. V = ∫₀¹ ∫₀^(1−x) (1 − x − y) dy dx = ∫₀¹ (1 − x)²/2 dx = 1/6. ∭ z dV = ∫₀¹ ∫₀^(1−x) (1 − x − y)²/2 dy dx = ∫₀¹ (1 − x)³/6 dx = 1/24 ⇒ z̄ = (1/24)/(1/6) = 1/4. Simetriyle x̄ = ȳ = 1/4. Puanlama: sınırlar 3, hacim 3, z̄ 4. {{neden: Dört yüzlünün sınırlarını belirleyip ardışık hacim integralini al ¦ Aynı sınırlarla z koordinatının üç katlı moment integralini al ¦ z momentini hacme bölerek kütle merkezinin z koordinatını bul ¦ }}
> Dört yüzlünün ağırlık merkezi köşelerin ortalamasıdır: (0 + 1 + 0 + 0)/4 = 1/4 ✓.

? klasik
Birinci sekizde birlik bölgede z = 6 − 2x − 3y düzlemi altında kalan dört yüzlünün hacmini üç katlı integralle bulunuz.
= 0 ≤ z ≤ 6 − 2x − 3y; z = 0'da 2x + 3y = 6 ⇒ 0 ≤ x ≤ 3, 0 ≤ y ≤ (6 − 2x)/3. V = ∫₀³ ∫₀^((6−2x)/3) (6 − 2x − 3y) dy dx = ∫₀³ (6 − 2x)²/6 dx = 6. Kontrol: (3 · 2 · 6)/6 = 6 ✓. Puanlama: sınırlar 4, hesap 4, kontrol 2. {{neden: Düzlem altındaki z sınırlarını yaz ¦ Taban izdüşümünü bulmak için düzlemde z yerine sıfır koy ¦ Üçgen taban sınırlarını belirleyip üç katlı hacim integralini al ¦ Piramit hacim formülüyle bulunan sonucu doğrula}}
> İç integral z'ye göre alınınca problem 12. haftadaki iki katlı integrale dönüşür.

? klasik
z = x² + y² paraboloidi ile z = 4 düzlemi arasındaki katının hacmini silindirik koordinatlarla bulunuz.
= Silindirik: r² ≤ z ≤ 4, 0 ≤ r ≤ 2, 0 ≤ θ ≤ 2π. V = ∫₀^(2π) ∫₀² ∫_{r²}^{4} r dz dr dθ = 2π ∫₀² (4 − r²) r dr = 2π(8 − 4) = 8π. Puanlama: sınırlar 4, kurulum 2, hesap 4. {{neden: Paraboloid ve düzlem kesişiminden silindirik sınırları belirle ¦ Silindirik hacim elemanıyla üç katlı integrali al}}
> 13. haftadaki iki katlı integralle aynı sonuç: dz integrali yükseklik farkını verir.

? klasik
Yarıçapı a olan kürenin hacminin (4/3)πa³ olduğunu küresel koordinatlarla gösteriniz. Yarıçapları 1 ve 2 olan eş merkezli küreler arasındaki kabuğun hacmini bulunuz.
= V = ∫₀^(2π) ∫₀^π ∫₀^a ρ² sin φ dρ dφ dθ = 2π · [−cos φ]₀^π · a³/3 = 2π · 2 · a³/3 = (4/3)πa³. Kabuk: ∫∫∫ ρ² sin φ, 1 ≤ ρ ≤ 2 ⇒ 4π · (8 − 1)/3 = 28π/3. Puanlama: küre 6, kabuk 4. {{neden: Küresel hacim elemanıyla tüm kürenin hacim integralini al ¦ Eş merkezli kabuk için yarıçap sınırlarını küresel integrale yaz ¦ Açı integrallerinden gelen katsayıyla yarıçap integralini çarp}}
> ∫₀^π sin φ dφ = 2 ve ∫₀^(2π) dθ = 2π çarpımı 4π, birim kürenin yüzey alanıdır.

? klasik
Yarıçapı 2, yüksekliği 3 olan dik dairesel silindirde (x² + y² ≤ 4, 0 ≤ z ≤ 3) ∭ (x² + y²) dV integralini silindirik koordinatlarla hesaplayınız. Bu değerin fiziksel anlamını belirtiniz.
= ∫₀^(2π) ∫₀² ∫₀³ r² · r dz dr dθ = 2π · 3 · [r⁴/4]₀² = 2π · 3 · 4 = 24π. Yoğunluk 1 alınırsa bu değer silindirin z eksenine göre eylemsizlik momentidir (I_z = ∭ (x² + y²)ρ dV); kütle m = 12π olduğundan I_z = (1/2) m R² = (1/2)(12π)(4) = 24π ✓. Puanlama: hesap 6, anlam ve kontrol 4. {{neden: Silindirik koordinatlarda r kare çarpı hacim elemanıyla integrali al ¦ Silindirin bilinen eylemsizlik momenti formülüyle sonucu doğrula}}
> Silindir için I = mR²/2 formülü bu integralden gelir.

## orta

? coktan
z = x² + y² ile z = 4 arasındaki homojen katının z̄ değeri nedir?
* 8/3
- 2
- 3
- 4/3
- 10/3
> (64π/3)/(8π).

? coktan
Birim kürede ∭ (x² + y² + z²) dV nedir?
- 4π/3
* 4π/5
- 4π
- π
- 2π/5
> ∫ ρ⁴ dρ = 1/5, açısal kısım 4π.

? coktan
Yarıçapları 1 ve 2 olan eş merkezli küreler arasındaki kabuğun hacmi nedir?
- 4π
- 8π
* 28π/3
- 32π/3
- 7π
> 4π(8 − 1)/3.

? coktan
Yarıçapı a olan homojen yarım kürenin (z ≥ 0) kütle merkezinin z koordinatı nedir?
- a/2
- 4a/(3π)
- a/3
* 3a/8
- 2a/3
> ∭ z dV = πa⁴/4, V = 2πa³/3. {{neden: Yarım kürenin z momentini ve hacmini küresel integralle yaz}}

? coktan
Bir katının hacmi ∫₀^(2π) ∫₀^(π/4) ∫₀² ρ² sin φ dρ dφ dθ ile veriliyor. Bu katı hangisidir?
- Yarım küre
- Silindir
- Dört yüzlü
- Küre kabuğu
* Yarıçapı 2 olan kürenin, z ekseniyle 45°'lik koni içinde kalan kısmı
> φ ≤ π/4 koni içi, ρ ≤ 2 küre içi.

? dy
Silindirik koordinatlarda r = 2 denklemi z ekseni etrafında yarıçapı 2 olan bir silindiri gösterir.
= doğru
> x² + y² = 4, z serbest.

? klasik
z = x² + y² ile z = 4 arasındaki homojen katının kütle merkezini bulunuz.
= Simetriden x̄ = ȳ = 0. V = ∫₀^(2π) ∫₀² (4 − r²) r dr dθ = 8π. ∭ z dV = ∫₀^(2π) ∫₀² ∫_{r²}^{4} z r dz dr dθ = 2π ∫₀² (16 − r⁴)/2 · r dr = π ∫₀² (16r − r⁵) dr = π(32 − 64/6) = π(32 − 32/3) = 64π/3. z̄ = (64π/3)/(8π) = 8/3. Kütle merkezi (0, 0, 8/3). Puanlama: simetri 2, ∭ z dV 5, z̄ 3. {{neden:  ¦  ¦ Silindirik koordinatlarda z çarpı hacim elemanıyla moment integralini al ¦ z momentini hacme bölerek kütle merkezinin z koordinatını bul}}
> z̄ = 8/3 > 2: katı yukarıda (z = 4'e yakın) daha geniştir.

? klasik
"Dondurma külahı" katısının (z ≥ √(x² + y²), x² + y² + z² ≤ 8) hacmini küresel koordinatlarla hesaplayınız ve 13. haftadaki silindirik/kutupsal sonuçla karşılaştırınız.
= Koni z = r ⇔ φ = π/4; küre ρ = √8 = 2√2. V = ∫₀^(2π) ∫₀^(π/4) ∫₀^(2√2) ρ² sin φ dρ dφ dθ = 2π · (1 − √2/2) · (2√2)³/3 = 2π(1 − √2/2)(16√2/3) = (32π√2/3)(1 − √2/2) = (32π/3)(√2 − 1) ≈ 13,88. Aynı sonuç ✓, ama tek satırda. Puanlama: sınırlar 4, hesap 4, karşılaştırma 2. {{neden: Koni denklemini küresel açı sınırına çevir ¦ Küre denkleminden küresel yarıçap sınırını belirle ¦ Küresel koordinatlarda ayrılabilir üç katlı hacim integralini al}}
> Bölge küre ve koniyle sınırlıysa küresel koordinatlar en kısa yoldur.

? klasik
Yarıçapı a olan homojen yarım kürenin (x² + y² + z² ≤ a², z ≥ 0) kütle merkezini küresel koordinatlarla bulunuz.
= Simetriden x̄ = ȳ = 0. V = (2/3)πa³. ∭ z dV = ∫₀^(2π) ∫₀^(π/2) ∫₀^a ρ cos φ · ρ² sin φ dρ dφ dθ = 2π · [sin²φ/2]₀^(π/2) · a⁴/4 = 2π · (1/2) · a⁴/4 = πa⁴/4. z̄ = (πa⁴/4)/((2/3)πa³) = 3a/8. Puanlama: simetri 2, integral 5, sonuç 3. {{neden:  ¦ Yarım kürenin bilinen hacim formülünü yaz ¦ Küresel koordinatlarda z yerine ρ cos φ yazıp momenti al ¦ z momentini yarım küre hacmine bölerek z̄ değerini bul}}
> Yarım dairede ȳ = 4a/(3π) ≈ 0,424a iken yarım kürede z̄ = 0,375a.

? klasik
∭_E e^((x²+y²+z²)^(3/2)) dV integralini hesaplayınız; E birim küredir.
= Küresel: (x² + y² + z²)^(3/2) = ρ³. ∫₀^(2π) ∫₀^π ∫₀¹ e^(ρ³) ρ² sin φ dρ dφ dθ = 4π ∫₀¹ e^(ρ³) ρ² dρ. u = ρ³ ⇒ (1/3)∫₀¹ eᵘ du = (e − 1)/3. Sonuç: 4π(e − 1)/3 ≈ 7,20. Puanlama: dönüşüm 4, u-dönüşümü 4, sonuç 2. {{neden: İntegranddaki kareler toplamını küresel yarıçap cinsinden yaz ¦ Küresel hacim elemanıyla açı integrallerini alıp tek integrale indirge ¦ Üstel ifadenin üssü için u dönüşümü tanımla ¦ u dönüşümüyle üstel fonksiyonun belirli integralini al ¦ Açı katsayısıyla çarpıp sonucu yaz}}
> Kartezyen koordinatlarda bu integral hesaplanamaz; ρ² çarpanı tam gereken türevi sağlar.

? klasik
z = √(x² + y²) konisi ile z = 2 düzlemi arasındaki katının hacmini hem silindirik hem küresel koordinatlarla hesaplayınız.
= Silindirik: r ≤ z ≤ 2, 0 ≤ r ≤ 2 ⇒ V = 2π ∫₀² (2 − r) r dr = 2π(4 − 8/3) = 8π/3. Küresel: düzlem z = 2 ⇒ ρ cos φ = 2 ⇒ ρ = 2/cos φ = 2 sec φ; 0 ≤ φ ≤ π/4. V = 2π ∫₀^(π/4) (8 sec³φ/3) sin φ dφ = (16π/3) ∫₀^(π/4) sin φ/cos³φ dφ = (16π/3)[1/(2cos²φ)]₀^(π/4) = (16π/3)(1 − 1/2) = 8π/3 ✓. Puanlama: silindirik 4, küresel 5, karşılaştırma 1. {{neden: Koni ve düzlem arasında silindirik koordinat sınırlarını yaz ¦ Silindirik hacim elemanıyla üç katlı integrali al ¦ Küresel sınır için üst düzlemin denklemini yaz ¦ Düzlem denkleminde z yerine ρ cos φ koy ¦ Üst yarıçap sınırını ρ için çöz ¦ Açı sınırıyla küresel hacim integralini alıp sonucu doğrula}}
> Koni ve düzlem içeren katılarda silindirik koordinatlar daha kolaydır.

? klasik
x² + y² ≤ 4 silindiri içinde, z = 0 ile z = x + 3 düzlemleri arasında kalan katının hacmini bulunuz.
= Silindir içinde x + 3 ≥ 3 − 2 > 0 ⇒ düzlem her yerde tabanın üstündedir. V = ∫₀^(2π) ∫₀² ∫₀^(r cos θ + 3) r dz dr dθ = ∫₀^(2π) ∫₀² (r² cos θ + 3r) dr dθ. cos θ'nın 0'dan 2π'ye integrali 0 ⇒ V = 2π · 3 · 2 = 12π. Puanlama: geometri 2, kurulum 4, hesap 4. {{neden: Silindir içindeki en küçük x değeriyle düzlem yüksekliğini kontrol et ¦  ¦ Silindirik hacim integralini kurup kosinüs teriminin sıfırlandığını gör ¦ Kalan terimin r ve açı integrallerini alıp hacmi yaz}}
> Eğik düzlemin x terimi simetri nedeniyle hacme katkı vermez; hacim ortalama yükseklik (3) × taban alanıdır (4π).

? klasik
Final tekrarı (seriler): (a) Σ (n ≥ 1) n/3ⁿ toplamını bulunuz. (b) Σ (x − 1)ⁿ/(n · 2ⁿ) serisinin yakınsaklık aralığını bulunuz. (c) Σ (−1)ⁿ/(n ln n) (n ≥ 2) serisini mutlak/koşullu yakınsaklık açısından sınıflandırınız.
= (a) Σ n xⁿ = x/(1 − x)², x = 1/3 ⇒ (1/3)/(4/9) = 3/4. (b) Oran → |x − 1|/2 < 1 ⇒ −1 < x < 3. x = 3: Σ 1/n ıraksak; x = −1: Σ (−1)ⁿ/n yakınsak ⇒ [−1, 3). (c) 1/(n ln n) azalan, → 0 ⇒ Leibniz ile yakınsak; Σ 1/(n ln n) integral testiyle ıraksak ⇒ koşullu yakınsak. Puanlama: (a) 3, (b) 4, (c) 3. {{neden: Geometrik serinin türevinden gelen toplam formülünü ve x değerini yaz ¦ x değerini formülde yerine koyup kesri sadeleştir ¦ Oran testini uygulayıp yakınsaklık eşitsizliğini yaz ¦ Aralığı çözüp üst uç noktada harmonik serinin ıraksaklığını gör ¦ Alt uç noktada alterne harmonik serinin yakınsaklığını belirle ¦ Uç nokta sonuçlarına göre yakınsaklık aralığını yaz ¦ Alterne seri teriminin azalan ve sıfıra gittiğini kontrol et ¦ Leibniz ve integral testleriyle yakınsaklık durumlarını belirle ¦ Mutlak ıraksak ama kendisi yakınsak olduğundan koşullu yakınsak de}}
> Final sınavlarında seriler, dönemin ilk yarısının en ağır konusudur.

## zor

? coktan
∭_{birim küre} e^((x²+y²+z²)^(3/2)) dV nedir?
* 4π(e − 1)/3
- (e − 1)
- 4π e/3
- π(e − 1)
- 2π(e − 1)/3
> 4π · (e − 1)/3.

? coktan
x² + y² ≤ 4 içinde z = 0 ile z = x + 3 arasındaki hacim nedir?
- 4π
* 12π
- 8π
- 16π
- 6π
> Ortalama yükseklik 3 × alan 4π.

? coktan
f(x, y) = x² + xy + y² − 3x için kritik nokta ve türü hangisidir?
- (1, 1), eyer
- (2, −1), yerel maksimum
* (2, −1), yerel minimum
- (0, 0), minimum
- (3, 0), eyer
> 2x + y = 3, x + 2y = 0; D = 3 > 0, f_xx = 2. {{neden: Kritik noktayı bulmak için kısmi türevleri sıfıra eşitle ¦ İkinci türev testinin diskriminant ve f_xx işaretlerini kontrol et}}

? coktan
lim (x→0) (eˣ − 1 − x − x²/2)/x³ değeri nedir?
- 0
- 1/2
- 1/24
* 1/6
- 1
> eˣ'in x³ katsayısı.

? coktan
Küresel koordinatlarda ρ = 2 cos φ yüzeyi hangisidir?
- Orijin merkezli küre
- Koni
- Düzlem z = 2
- Silindir
* (0, 0, 1) merkezli, yarıçapı 1 olan küre
> ρ² = 2ρ cos φ ⇒ x² + y² + z² = 2z. {{neden: Her iki tarafı ρ ile çarp ¦ Küresel ifadeleri kartezyen koordinatlara çevir}}

? dy
Silindirik koordinatlarda yazılan bir integralde r çarpanı unutulursa sonuç genellikle yanlış olur.
= doğru
> dV = r dz dr dθ; r çarpanı alan/hacim ölçeğini düzeltir.

? klasik
ρ = 2 cos φ küresinin (x² + y² + (z − 1)² ≤ 1) hacmini küresel koordinatlarla hesaplayarak (4/3)π olduğunu doğrulayınız.
= ρ² = 2ρ cos φ ⇒ x² + y² + z² = 2z ⇒ x² + y² + (z − 1)² = 1 (merkez (0, 0, 1), yarıçap 1). Küre z ≥ 0'da olduğu için 0 ≤ φ ≤ π/2, 0 ≤ ρ ≤ 2 cos φ. V = ∫₀^(2π) ∫₀^(π/2) ∫₀^(2 cos φ) ρ² sin φ dρ dφ dθ = 2π ∫₀^(π/2) (8 cos³φ/3) sin φ dφ = (16π/3)[−cos⁴φ/4]₀^(π/2) = (16π/3)(1/4) = 4π/3 ✓. Puanlama: yüzeyi tanıma 3, sınırlar 3, hesap 4. {{neden: Her iki tarafı ρ ile çarp ¦ Küresel terimleri kartezyen koordinatlara çevir ¦ Kareye tamamlayarak kürenin merkezini ve yarıçapını belirle ¦ Üst yarı uzay sınırlarıyla küresel hacim integralini alıp doğrula}}
> Kutupsalda r = 2 cos θ'nın üç boyutlu karşılığıdır.

? klasik
Yoğunluğu ρ_y = x² + y² + z² olan, yarıçapı a ve merkezi orijin olan kürenin kütlesini ve aynı kürenin homojen (ρ = 1) hâline göre ortalama yoğunluğunu bulunuz.
= m = ∫∫∫ ρ² · ρ² sin φ dρ dφ dθ = 4π a⁵/5. Hacim (4/3)πa³ ⇒ ortalama yoğunluk = (4πa⁵/5)/((4/3)πa³) = 3a²/5. (Yoğunluk merkezde 0, yüzeyde a²; ortalama 0,6a², dış katmanların hacmi büyük olduğundan yüzey değerine yakındır.) Puanlama: kütle 5, ortalama 3, yorum 2. {{neden: Küresel koordinatlarda yoğunluk ve hacim elemanıyla kütle integralini al ¦ Kürenin bilinen hacim formülünü yaz ¦ Toplam kütleyi hacme bölerek ortalama yoğunluğu bul}}
> Küresel koordinatlarda ρ² hem yoğunlukta hem Jakobyende yer alır; integrand ρ⁴ sin φ olur.

? klasik
Final tekrarı (Taylor ve limit): (a) f(x) = ln(1 + x²)'nin Maclaurin serisinin ilk üç sıfırdan farklı terimini yazınız ve f⁽⁶⁾(0)'ı bulunuz. (b) lim (x→0) (ln(1 + x²) − x²)/x⁴ limitini seriyle hesaplayınız. (c) ∫₀^0,5 ln(1 + x²) dx'i ilk iki terimle yaklaşık hesaplayıp hata sınırını veriniz.
= (a) ln(1 + u) = u − u²/2 + u³/3 − …, u = x² ⇒ x² − x⁴/2 + x⁶/3 − … . x⁶ katsayısı 1/3 = f⁽⁶⁾(0)/6! ⇒ f⁽⁶⁾(0) = 720/3 = 240. (b) (−x⁴/2 + …)/x⁴ → −1/2. (c) ∫₀^0,5 (x² − x⁴/2) dx = 0,5³/3 − 0,5⁵/10 = 0,041667 − 0,003125 = 0,038542; alterne seri, hata ≤ 0,5⁷/21 ≈ 0,000372. Puanlama: (a) 4, (b) 3, (c) 3. {{neden: Bilinen logaritma Maclaurin serisini yaz ve u dönüşümünü belirle ¦ Seriyi açıp altıncı derece terim katsayısını Taylor formülüne eşitle ¦ Altı faktöriyelle çarparak altıncı türevi bul ¦ Seri açılımını limite yerleştirip sadeleştirerek limiti al ¦ İlk iki terimin belirli integralini alarak yaklaşımı bul ¦ Alterne seri hata sınırını bir sonraki terimden belirle}}
> Seri yerine koyma, Taylor katsayılarını türev almadan verir.

? klasik
Final tekrarı (çok değişkenli türev ve ekstremum): f(x, y) = x² + xy + y² − 3x için (a) ∇f(1, 1) ve ⟨3, 4⟩ yönündeki yönlü türevi, (b) kritik noktayı ve türünü, (c) x² + y² ≤ 9 diskindeki mutlak maksimumun sınırda olduğunu gerekçelendirip sınırdaki adayları Lagrange ile bulunuz.
= (a) ∇f = ⟨2x + y − 3, x + 2y⟩ ⇒ (1, 1): ⟨0, 3⟩; u = ⟨3/5, 4/5⟩ ⇒ D_u f = 12/5. (b) 2x + y = 3, x + 2y = 0 ⇒ x = 2, y = −1; f_xx = 2, f_yy = 2, f_xy = 1 ⇒ D = 3 > 0 ⇒ yerel (ve mutlak) minimum, f = 4 − 2 + 1 − 6 = −3. (c) Tek iç kritik nokta minimumdur ⇒ maksimum sınırda olmalıdır. Lagrange: 2x + y − 3 = 2λx, x + 2y = 2λy, x² + y² = 9. İki denklemden λ'yı yok edersek (2x + y − 3)y = (x + 2y)x ⇒ y² − 3y = x² ⇒ x² = y² − 3y. Kısıt: 2y² − 3y = 9 ⇒ y = 3 veya y = −3/2. y = 3 ⇒ x = 0, f = 9; y = −3/2 ⇒ x² = 9/4 + 9/2 = 27/4, x = ±3√3/2: f(−3√3/2, −3/2) = 27/4 + 9√3/4 + 9/4 + 9√3/2 = 9 + 27√3/4 ≈ 20,69 (maksimum); f(3√3/2, −3/2) = 9 − 27√3/4 ≈ −2,69. Mutlak maksimum ≈ 20,69, (−3√3/2, −3/2)'de. Puanlama: (a) 2, (b) 3, (c) 5. {{neden: Kısmi türevleri alarak gradyan vektörünü yaz ¦ Noktada gradyanı ve yön vektörünün birim vektörünü bul ¦ Gradyan ile birim yön vektörünün iç çarpımını al ¦ Kritik noktayı bulmak için kısmi türevleri sıfıra eşitle ¦ Doğrusal denklem sistemini çözerek kritik noktayı bul ¦ İkinci türev testi için ikinci kısmi türevleri al ¦ İkinci türev diskriminantının işaretini kontrol et ¦ Yerel minimum sonucunu çıkarıp fonksiyon değerini yerine koy ¦  ¦ Kapalı bölgede mutlak maksimumun sınırda olacağını çıkar ¦ Çember kısıtı için Lagrange çarpanları sistemini kur ¦  ¦ Parantezleri açıp sadeleştirerek x ve y ilişkisini bul ¦ Kısıtta kullanmak için x kareyi yalnız bırak ¦ x kare ifadesini çember kısıtında yerine koy ¦ İkinci derece denklemi çözerek aday y değerlerini bul ¦ İlk aday y değerini ele al ¦ Karşılık gelen x ve fonksiyon değerini bul ¦ İkinci aday y değerini ele al ¦ x değerlerini bulup ilk adayda fonksiyon değerini değerlendir ¦ Diğer simetrik x adayında fonksiyon değerini değerlendir ¦ Adaylar arasından en büyük değeri mutlak maksimum olarak seç}}
> Sınırda Lagrange ile bulunan değerler içteki kritik değerle birlikte karşılaştırılır.

? klasik
Final tekrarı (integraller): (a) ∫₀¹ ∫_x^1 e^(y²) dy dx integralini sıra değiştirerek hesaplayınız. (b) ∬_{x²+y²≤1} 1/(1 + x² + y²) dA'yı hesaplayınız. (c) Birim kürenin birinci sekizde birlik kısmında (x, y, z ≥ 0) ∭ z dV'yi bulunuz.
= (a) Bölge 0 ≤ x ≤ y ≤ 1 ⇒ ∫₀¹ ∫₀^y e^(y²) dx dy = ∫₀¹ y e^(y²) dy = (e − 1)/2. (b) ∫₀^(2π) ∫₀¹ r/(1 + r²) dr dθ = 2π · (1/2) ln 2 = π ln 2. (c) ∫₀^(π/2) ∫₀^(π/2) ∫₀¹ ρ cos φ · ρ² sin φ dρ dφ dθ = (π/2) · (1/2) · (1/4) = π/16. Puanlama: (a) 4, (b) 3, (c) 3. {{neden: Verilen sınırları üçgen bölge olarak yeniden tanımla ¦ İntegrasyon sırasını değiştirip u dönüşümüyle integrali al ¦ Birim diskte kutupsal koordinatlara geçip logaritmik integrali al ¦ Birinci sekizde birlik bölgede küresel koordinatlarla integrali al}}
> Her koordinat sistemi, bölgenin ve integrandın simetrisine göre seçilir.

? klasik
x² + y² + z² = 4 küresinin z = 1 düzleminin üstünde kalan kısmının ("küre başlığı") hacmini (a) silindirik, (b) küresel koordinatlarla hesaplayınız.
= Kesişim: z = 1 ⇒ r² = 3 ⇒ r = √3. (a) 1 ≤ z ≤ √(4 − r²), 0 ≤ r ≤ √3: V = 2π ∫₀^√3 (√(4 − r²) − 1) r dr = 2π[−(4 − r²)^(3/2)/3 − r²/2]₀^√3 = 2π[(−1/3 − 3/2) − (−8/3)] = 2π(5/6) = 5π/3. (b) z = 1 ⇔ ρ = sec φ; cos φ = 1/2 ⇒ φ ≤ π/3; sec φ ≤ ρ ≤ 2: V = 2π ∫₀^(π/3) (8 − sec³φ)/3 · sin φ dφ = (2π/3)[−8 cos φ − 1/(2cos²φ)]₀^(π/3) = (2π/3)[(−4 − 2) − (−8 − 1/2)] = (2π/3)(5/2) = 5π/3 ✓. Puanlama: (a) 5, (b) 5. {{neden: Kesişim çemberi için düzlem denklemini kürede kullan ¦ Küre denkleminde z yerine bir koyarak r kareyi bul ¦ Kesişim çemberinin yarıçapını al ¦ Silindirik sınırlarla hacim integralini kurup u dönüşümüyle al ¦ Küresel koordinatlarda alt düzlemi ρ cinsinden yaz ¦ Kesişimde kosinüs φ değerini yarıçap oranından belirle ¦ Kosinüs değerinden kutup açısı üst sınırını çıkar ¦ Küresel sınırlarla hacim integralini alıp sonucu doğrula}}
> Küre başlığı formülü: V = πh²(3R − h)/3, R = 2, h = 1 ⇒ π · 5/3 ✓. {{neden: Küre başlığı hacim formülünde yarıçap ve yüksekliği belirle ¦ Değerleri formülde yerine koyarak sonucu doğrula}}

## kolay

? klasik
Aşağıdaki katılar için en uygun koordinat sistemini (kartezyen, silindirik, küresel) gerekçesiyle seçiniz ve hacim integralinin sınırlarını yazınız (hesaplamayınız): (a) [0, 2] × [0, 3] × [0, 1] kutusu, (b) x² + y² ≤ 9, 0 ≤ z ≤ 5 silindiri, (c) x² + y² + z² ≤ 16 küresinin z ≥ 0 yarısı, (d) z = x² + y² ile z = 9 arası.
= (a) Kartezyen: ∫₀² ∫₀³ ∫₀¹ dz dy dx (= 6). (b) Silindirik: ∫₀^(2π) ∫₀³ ∫₀⁵ r dz dr dθ (= 45π). (c) Küresel: ∫₀^(2π) ∫₀^(π/2) ∫₀⁴ ρ² sin φ dρ dφ dθ (= 128π/3). (d) Silindirik: ∫₀^(2π) ∫₀³ ∫_{r²}^{9} r dz dr dθ (= 81π/2). Puanlama: her şık 2,5 (seçim ve sınırlar). {{neden: Dikdörtgen kutu için kartezyen koordinatlarla hacim integralini yaz ¦ Dairesel silindir için silindirik koordinatlarla hacim integralini yaz ¦ Yarım küre için küresel koordinatlarla hacim integralini yaz ¦ Paraboloid ve düzlem arası için silindirik sınırlarla integrali yaz}}
> Sınır yüzeylerinin denklemi hangi koordinatta "sabit = değer" biçimini alıyorsa o sistem seçilir.
