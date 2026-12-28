# 12. Hafta: Kirişlerde Sehim I

## kolay

? coktan
Elastik eğrinin diferansiyel denklemi hangisidir?
* EI v″ = M(x)
- EI v′ = M(x)
- EI v = M(x)
- GJ φ′ = T
- EA u′ = N
> Küçük eğim varsayımıyla 1/ρ ≈ v″.

? coktan
Ankastre mesnette hangi sınır koşulları geçerlidir?
- Yalnız v = 0
- Yalnız M = 0
* v = 0 ve v′ = 0
- V = 0 ve M = 0
- v′ = 0 ve M = 0
> Ankastre hem öteleme hem dönmeyi engeller.

? coktan
Uç noktasında P taşıyan konsolun uç sehimi nedir?
- PL³/(48EI)
* PL³/(3EI)
- PL²/(2EI)
- 5PL³/(384EI)
- PL³/(8EI)
> Eğim PL²/(2EI)'dir.

? coktan
Düzgün yayılı yük taşıyan basit kirişin orta sehimi nedir?
- wL⁴/(8EI)
- wL⁴/(48EI)
* 5wL⁴/(384EI)
- wL³/(24EI)
- wL⁴/(384EI)
> Uçlardaki eğim wL³/(24EI)'dir.

? coktan
Ortasından P yüklü basit kirişin en büyük sehimi nedir?
* PL³/(48EI)
- PL³/(3EI)
- PL³/(16EI)
- PL²/(16EI)
- 5PL³/(384EI)
> Eğim uçlarda PL²/(16EI).

? dy
Basit mesnetli bir kirişte mesnetlerde sehim sıfır, eğim genellikle sıfırdan farklıdır.
= doğru
> Mafsal dönmeye izin verir.

? dy
Kirişin açıklığı iki katına çıkarsa düzgün yük altındaki sehim de iki katına çıkar.
= yanlış
> Sehim L⁴ ile orantılıdır: 16 kat artar.

? dy
Eğilme rijitliği EI arttıkça sehim azalır.
= doğru
> Sehim 1/EI ile orantılıdır.

? klasik
Elastik eğrinin diferansiyel denklemini eğrilik–moment bağıntısından elde ediniz; v, v′, v″, v‴ ve v⁗'ün fiziksel anlamlarını yazınız.
= Eğilme formülünden 1/ρ = M/(EI). Eğri geometrisinden 1/ρ = v″/(1 + v′²)^(3/2); küçük eğimlerde (v′² ≪ 1) **1/ρ ≈ v″** ⇒ **EI v″ = M**. Anlamlar (EI sabit): **v** sehim; **v′ = θ** eğim (rad); **EI v″ = M** eğilme momenti; **EI v‴ = V** kesme kuvveti (dM/dx = V); **EI v⁗ = −w** yayılı yük (dV/dx = −w). Puanlama: türetme 3, beş büyüklük 4. {{neden: Eğilme teorisinden eğrilik ile moment arasındaki bağıntıyı yaz ¦ Diferansiyel geometriden eğrinin tam eğrilik ifadesini yaz ¦ Küçük eğim varsayımıyla paydadaki v′² terimini ihmal et ¦ İki eğrilik ifadesini eşitleyerek elastik eğri diferansiyel denklemini kur ¦ Sehim ve eğimin elastik eğri fonksiyonundaki karşılıklarını belirt ¦ İkinci türevin eğilme momentiyle ilişkisini belirt ¦ Momentin türevi kesme kuvveti olduğundan üçüncü türevi V ile ilişkilendir ¦ Kesme kuvvetinin türevi eksi yayılı yük olduğundan dördüncü türevi yaz}}
> Küçük eğim varsayımı mühendislik kirişlerinde hemen her zaman geçerlidir.

? klasik
Uç noktasında P yükü taşıyan L boyundaki konsol kirişin elastik eğri denklemini integrasyonla bulunuz; uçtaki sehim ve eğimi elde ediniz.
= Ankastre x = 0'da. M(x) = −P(L − x). EI v″ = −PL + Px. EI v′ = −PLx + Px²/2 + C₁; **v′(0) = 0 ⇒ C₁ = 0**. EI v = −PLx²/2 + Px³/6 + C₂; **v(0) = 0 ⇒ C₂ = 0**. Elastik eğri: **v = −Px²(3L − x)/(6EI)**. x = L: **v = −PL³/(3EI)**, **θ = −PL²/(2EI)** (aşağı ve saat yönü). Puanlama: M(x) 2, integrasyonlar 2, sınır koşulları 2, sonuç 1. {{neden: Koordinat başlangıcını ankastre mesnete yerleştir ¦ Serbest uçtan keserek x konumundaki eğilme momentini yaz ¦ Momenti elastik eğri diferansiyel denkleminde yerine koy ¦ Ankastre uçta eğimin sıfır olduğu sınır koşulunu yaz ¦ Eğim denkleminde sınır koşulunu uygulayarak C₁ sabitini bul ¦ Ankastre uçta sehimin sıfır olduğu sınır koşulunu yaz ¦ Sehim denkleminde sınır koşulunu uygulayarak C₂ sabitini bul ¦ Sabitler yerine konunca elastik eğri ifadesini ortak paranteze al ¦ Serbest uç konumunu yerine koyarak uç sehimini ve eğimini bul}}
> En büyük sehim ve eğim serbest uçtadır.

? klasik
Düzgün w yükü taşıyan L açıklıklı basit kirişin elastik eğrisini integrasyonla bulunuz; orta sehimi ve uç eğimlerini hesaplayınız.
= Tepkiler wL/2. M(x) = wLx/2 − wx²/2. EI v′ = wLx²/4 − wx³/6 + C₁; EI v = wLx³/12 − wx⁴/24 + C₁x + C₂. **v(0) = 0 ⇒ C₂ = 0**; **v(L) = 0 ⇒ C₁ = −wL³/24**. **v = −wx(L³ − 2Lx² + x³)/(24EI)**. x = L/2: **v = −5wL⁴/(384EI)**. x = 0: **θ = −wL³/(24EI)**; simetriden x = L'de +wL³/(24EI). Puanlama: M(x) 1, integrasyon 2, sabitler 2, sonuçlar 2. {{neden: Eğim denkleminin x değişkenine göre integralini alarak sehimi yaz ¦ Sol mesnette sehimin sıfır olduğu sınır koşulunu yaz ¦ Sol mesnet sınır koşulundan C₂ integral sabitini bul ¦ Sağ mesnette sehimin sıfır olduğu sınır koşulunu yaz ¦ Sağ mesnet sınır koşulundan C₁ integral sabitini çek ¦ Bulunan sabitleri yerine koyarak elastik eğri denklemini düzenle ¦ Açıklık ortasını yerine koyarak en büyük sehimi bul ¦ Sol mesnet konumunu eğim denkleminde yerine koyarak uç eğimini bul ¦ Simetri gereği sağ uç eğimini ters işaretle yaz}}
> Simetriden v′(L/2) = 0 koşulu da kullanılabilir.

? klasik
Kiriş sehiminin sınırlandırılması neden gereklidir? Sehimi azaltmak için hangi önlemler alınabilir?
= Sebepler: (1) **kullanılabilirlik**: döşemelerde titreşim, insanların rahatsızlığı; (2) **bağlı elemanların hasarı**: sıva, cam, bölme duvar çatlakları, kapı–pencere sıkışması; (3) **makinelerde işlev**: mil eğilmesiyle dişli kavramasının bozulması, yatak zorlanması, takım tezgâhında hassasiyet kaybı; (4) **görünüş** ve su birikmesi (düz çatılarda göllenme). Önlemler: kesit yüksekliğini artırmak (I ∝ h³), daha rijit malzeme (yüksek E), açıklığı kısaltmak veya ara mesnet eklemek, mesnetleri ankastre yapmak (sürekli kiriş), ön ters sehim (kamber) vermek. Puanlama: sebepler 4, önlemler 3.
> Tipik sınırlar L/240–L/360 aralığındadır.

## orta

? coktan
P = 5 kN, L = 2 m, E = 200 GPa, I = 8×10⁶ mm⁴ olan konsolun uç sehimi kaç mm'dir?
- 2,08
- 4,17
* 8,33
- 12,5
- 16,7
> PL³/(3EI).

? coktan
Konsol kirişte düzgün yayılı yük altında en büyük sehim nedir?
* wL⁴/(8EI)
- wL⁴/(3EI)
- 5wL⁴/(384EI)
- wL⁴/(6EI)
- wL⁴/(24EI)
> Serbest uçta oluşur.

? coktan
⟨x − 2⟩¹ ifadesinin x = 1 ve x = 5 için değerleri nedir?
- −1 ve 3
* 0 ve 3
- 1 ve 3
- 0 ve 0
- −1 ve 0
> Parantez içi negatifse sıfırdır.

? coktan
Tekillik fonksiyonlarının integrasyon yöntemindeki temel faydası nedir?
- Mesnet tepkilerini gereksiz kılar
* Bölgeli M(x) için tek bir denklem ve yalnızca iki integrasyon sabiti sağlar
- Sehimi sıfır yapar
- Süreklilik koşullarını artırır
- Hiperstatik kirişleri statik hale getirir
> Süreklilik koşulları kendiliğinden sağlanır.

? dy
Basit kirişe tek bir tekil yük merkezden kaçık konursa en büyük sehim yükün tam altında oluşur.
= yanlış
> En büyük sehim, eğimin sıfır olduğu noktada ve kiriş ortasına daha yakın oluşur.

? dy
Aynı kesit ve yük altında alüminyum kiriş (E ≈ 70 GPa) çelik kirişe (E ≈ 200 GPa) göre yaklaşık 2,9 kat daha fazla sehim yapar.
= doğru
> Sehim 1/E ile orantılıdır.

? klasik
6 m açıklıklı basit mesnetli çelik kiriş (E = 200 GPa, I = 1×10⁸ mm⁴) 10 kN/m düzgün yük taşıyor. En büyük sehimi ve uç eğimini bulunuz; L/360 sınırını kontrol ediniz.
= v_max = 5wL⁴/(384EI) = 5·10·6000⁴/(384·200 000·10⁸) ≈ **8,44 mm**. θ = wL³/(24EI) = 10·6000³/(24·2×10¹³) = **0,0045 rad** (≈ 0,26°). Sınır: L/360 = **16,7 mm** > 8,44 ⇒ **uygun** ✓. Puanlama: birim dönüşümleri 1, sehim 3, eğim 2, kontrol 1. {{neden: Düzgün yüklü basit kiriş en büyük sehim formülünü uygula ¦ Düzgün yüklü basit kiriş uç eğimi formülünü uygula ¦ İzin verilen sehim sınırını hesaplanan sehimle karşılaştır ¦ Hesaplanan sehim sınırın altında kaldığından uygunluğu onayla}}
> w = 10 kN/m = 10 N/mm olduğuna dikkat edin.

? klasik
3 m açıklıklı basit mesnetli ahşap kiriş (100 × 200 mm, E = 10 GPa) ortasında 4 kN tekil yük taşıyor. En büyük sehimi bulunuz; aynı kiriş yatık konsaydı sehim ne olurdu?
= Dik: I = 100·200³/12 ≈ 6,67×10⁷ mm⁴ ⇒ v = PL³/(48EI) = 4000·3000³/(48·10 000·6,67×10⁷) ≈ **3,38 mm**. Yatık: I = 200·100³/12 ≈ 1,67×10⁷ mm⁴ (dörtte biri) ⇒ v ≈ **13,5 mm** (4 kat). Puanlama: dik I 1, dik sehim 3, yatık I 1, yatık sehim 2. {{neden: Dik yerleştirilen dikdörtgen kesitin atalet momentini bul ¦ Ortasından tekil yüklü basit kiriş sehim formülünü uygula ¦ Yatık yerleştirilen dikdörtgen kesitin atalet momentini bul ¦ Atalet momenti dörtte birine düştüğünden sehimi dörtle çarp}}
> Rijitlikte yükseklik küpüyle etkilidir.

? klasik
5 m açıklıklı basit mesnetli çelik kiriş (E = 200 GPa) 12 kN/m düzgün yük taşıyacaktır. Sehim L/300'ü aşmamalıdır. Gerekli en küçük atalet momentini bulunuz.
= Sınır: L/300 = 5000/300 ≈ **16,7 mm**. 5wL⁴/(384EI) ≤ 16,7 ⇒ I ≥ 5·12·5000⁴/(384·200 000·16,67) ≈ **2,93×10⁷ mm⁴**. Bu değer profil tablosundan seçilir; dayanım (S) ayrıca kontrol edilmelidir. Puanlama: sınır 1, eşitsizlik 3, I 2, yorum 1. {{neden: Açıklık uzunluğundan izin verilen en büyük sehimi bul ¦ Düzgün yüklü basit kiriş sehim formülünü izin verilen sınırla kısıtla ¦ Eşitsizlikten gerekli en küçük atalet momenti I değerini çek}}
> Rijitlik ve dayanım koşullarından büyük olanı belirleyicidir.

? klasik
L = 3 m'lik konsol kiriş (E = 200 GPa, I = 2×10⁷ mm⁴) 4 kN/m düzgün yük taşıyor. Uç sehimini ve uç eğimini bulunuz.
= v = wL⁴/(8EI) = 4·3000⁴/(8·200 000·2×10⁷) ≈ **10,1 mm**. θ = wL³/(6EI) = 4·3000³/(6·4×10¹²) = **0,0045 rad**. Puanlama: formüller 2, sehim 3, eğim 2. {{neden: Düzgün yüklü konsol kiriş uç sehimi formülünü uygula ¦ Düzgün yüklü konsol kiriş uç eğimi formülünü uygula}}
> Uç sehimi aşağı, eğim saat yönündedir.

? klasik
L = 2 m'lik konsol (E = 200 GPa, I = 4×10⁶ mm⁴) serbest ucunda 2 kN tekil yük ve tüm boyunca 3 kN/m düzgün yük taşıyor. Uç sehimini bulunuz.
= Süperpozisyon (tablo): P etkisi PL³/(3EI) = 2000·8×10⁹/(3·8×10¹¹) ≈ 6,67 mm. w etkisi wL⁴/(8EI) = 3·1,6×10¹³/(8·8×10¹¹) = 7,50 mm. Toplam: **v ≈ 14,2 mm** (aşağı). Puanlama: P katkısı 3, w katkısı 3, toplam 1. {{neden: Tekil ve yayılı yükün ayrı ayrı uç sehimlerini tablo formülleriyle bul ¦ Süperpozisyon ilkesiyle iki yükün sehimlerini topla}}
> Süperpozisyon 13. haftada ayrıntılı işlenir.

? klasik
4 m açıklıklı basit mesnetli kirişin (E = 200 GPa, I = 2×10⁷ mm⁴) sol ucuna 10 kN·m saat yönünde moment uygulanıyor. Uç eğimlerini ve en büyük sehimi bulunuz.
= Tablo: θ_A (moment ucunda) = M₀L/(3EI) = 10⁷·4000/(3·4×10¹²) ≈ **0,00333 rad**; θ_B = M₀L/(6EI) ≈ **0,00167 rad**. En büyük sehim momentin uygulandığı uçtan x = L(1 − 1/√3) ≈ 1,69 m uzakta (diğer uçtan L/√3 ≈ 2,31 m): v_max = M₀L²/(9√3EI) = 10⁷·1,6×10⁷/(9·1,732·4×10¹²) ≈ **2,57 mm**. Puanlama: iki eğim 3, konum 2, sehim 2. {{neden: Uç momentli basit kiriş için moment ucundaki eğim formülünü uygula ¦ Uç momentli basit kiriş için diğer uçtaki eğim formülünü uygula}}
> Tablolar konum ölçüsünü hangi uçtan verdiğine dikkat edilmelidir.

## zor

? coktan
L = 6 m basit kirişe soldan 2 m'de P = 30 kN etkiyor (EI = 2×10¹³ N·mm²). Yük noktasındaki sehim yaklaşık kaçtır?
- 2,7 mm
* 5,3 mm
- 5,8 mm
- 8,1 mm
- 10,8 mm
> Pa²b²/(3EIL).

? coktan
L = 6 m basit kirişe soldan 2 m'de tekil yük etkiyor. En büyük sehim nerede oluşur?
- x = 2 m (yük altında)
* x ≈ 2,73 m
- x = 3 m (orta)
- x ≈ 3,27 m
- x = 4 m
> Eğimin sıfır olduğu nokta: x = L − √((L² − a²)/3).

? coktan
Konsolun serbest ucuna saat yönünün tersine M₀ momenti uygulanırsa uç sehimi nedir?
- M₀L/(EI)
* M₀L²/(2EI)
- M₀L²/(3EI)
- M₀L³/(3EI)
- 0
> Sabit moment ⇒ dairesel yay, v = M₀L²/(2EI). {{neden: Kiriş boyunca eğilme momentinin sabit olduğunu belirt ¦ Sabit eğrilikli dairesel yay geometrisinden uç sehimini yaz}}

? klasik
L = 6 m'lik basit kirişe sol mesnetten 2 m uzakta 30 kN tekil yük etkiyor (EI = 2×10¹³ N·mm²). Macaulay yöntemiyle elastik eğriyi kurunuz; yük altındaki sehimi ve en büyük sehimi bulunuz.
= R_A = 30·4/6 = 20 kN. (kN, m) EI v″ = 20x − 30⟨x − 2⟩. EI v′ = 10x² − 15⟨x − 2⟩² + C₁. EI v = (10/3)x³ − 5⟨x − 2⟩³ + C₁x + C₂. v(0) = 0 ⇒ C₂ = 0. v(6) = 0: 720 − 320 + 6C₁ = 0 ⇒ **C₁ = −66,67**. Yük altı (x = 2): EI v = 26,67 − 133,33 = −106,67 kN·m³ ⇒ v = −106,67×10¹²/2×10¹³ ≈ **−5,33 mm**. En büyük: v′ = 0 (x > 2): 10x² − 15(x − 2)² − 66,67 = 0 ⇒ **x ≈ 2,73 m** ⇒ EI v ≈ −116,1 ⇒ **v ≈ −5,81 mm**. Puanlama: tepkiler 1, Macaulay denklemi 2, sabitler 2, iki sehim 2. {{neden: Sağ mesnete göre moment alarak sol mesnet tepkisini bul ¦ Tekillik parantezi kullanarak tüm kiriş için moment denklemini yaz ¦ Moment denkleminin integralini alarak eğim ifadesini bul ¦ Eğim denkleminin integralini alarak sehim ifadesini bul ¦ Sol mesnette sehimin sıfır olduğu sınır koşulunu yaz ¦ Sol mesnet koşulundan C₂ sabitinin sıfır olduğunu bul ¦ Sağ mesnette sehimin sıfır olduğu koşulu denklemde uygula ¦ Sağ mesnet denkleminden C₁ sabitini çek ¦ Yük konumunu sehim denkleminde yerine koyarak EI v değerini bul ¦ Birim dönüşümü yapıp EI değerine bölerek yük altındaki sehimi bul ¦ En büyük sehim için eğimi sıfıra eşitleyerek konum denklemini kur ¦ İkinci derece denklemi çözerek en büyük sehim konumunu bul ¦ Bulunan konumu sehim denkleminde yerine koyarak EI v değerini bul ¦ Birim dönüşümü yapıp EI değerine bölerek en büyük sehimi bul}}
> 1 kN·m³ = 10¹² N·mm³. {{neden: Kilonewton metreküp ile newton milimetreküp arasındaki dönüşümü yaz}}

? klasik
Konsol kirişin (L, EI) serbest ucunda P, ortasında ikinci bir P yükü vardır. Uç sehimini integrasyon (Macaulay) yöntemiyle bulunuz.
= Ankastre x = 0. Ankastrede tepki 2P, moment −PL − PL/2 = −1,5PL. M(x) = −1,5PL + 2Px − P⟨x − L/2⟩. EI v′ = −1,5PLx + Px² − (P/2)⟨x − L/2⟩² (C₁ = 0). EI v = −0,75PLx² + Px³/3 − (P/6)⟨x − L/2⟩³ (C₂ = 0). x = L: EI v = −0,75PL³ + PL³/3 − PL³/48 = PL³(−36 + 16 − 1)/48 = **−21PL³/48 = −7PL³/16** ⇒ **v = −7PL³/(16EI)**. Kontrol (süperpozisyon): PL³/(3EI) + 5PL³/(48EI) = 21PL³/(48EI) ✓. Puanlama: tepkiler 2, M(x) 2, integrasyon 2, sonuç ve kontrol 1. {{neden: Koordinat başlangıcını ankastre mesnete yerleştir ¦ Denge denklemlerinden ankastre kesme kuvveti ve momentini bul ¦ Macaulay tekillik paranteziyle tüm kirişin moment ifadesini yaz ¦ Momenti integre edip ankastre eğim koşuluyla eğim denklemini yaz ¦ Eğimi integre edip ankastre sehim koşuluyla sehim denklemini yaz ¦ Serbest uç konumunu sehim denkleminde yerine koyup sadeleştir ¦ İki tarafı EI değerine bölerek uç sehimini çek ¦ Süperpozisyon tablo değerlerini toplayarak sonucu doğrula}}
> Ortadaki yük uç sehime 5PL³/(48EI) katkı yapar.

? klasik
Basit mesnetli bir kirişte tekil yükün merkezden kaçık olduğu durumda en büyük sehim noktasının kirişin ortasına her zaman yakın olduğunu gösteriniz.
= Yük soldan a'da, a ≤ b (b = L − a). En büyük sehim uzun bölgede, sağ mesnetten **x′ = √((L² − a²)/3)** uzaklıkta oluşur (ya da soldan L − x′). a → L/2 için x′ = √(3L²/4/3) = L/2 (orta). a → 0 için x′ = L/√3 ≈ 0,577L ⇒ ortadan uzaklık en fazla **0,077L**. Yani yük nerede olursa olsun en büyük sehim **kiriş ortasının ±%7,7L çevresindedir**; pratikte orta sehim, en büyük sehime çok yakındır (farkı %2,6'dan az). Puanlama: formül 2, iki uç durum 3, yorum 2.
> Bu yüzden basit kirişlerde sehim genellikle ortada ölçülür.

? klasik
Bir ucu ankastre, diğer ucu serbest L boyundaki konsol kirişe, ankastreden itibaren a uzunluğunda düzgün w yükü etkiyor (a < L). Serbest uçtaki sehimi bulunuz.
= Yüklü bölümün sonunda (x = a) konsolun kendi sehim ve eğimi: v_a = wa⁴/(8EI), θ_a = wa³/(6EI). Yüksüz bölüm (L − a) doğru olarak kalır. Serbest uç: **v = wa⁴/(8EI) + wa³(L − a)/(6EI)** = (wa³/(24EI))(4L − a). a = L için wL⁴/(8EI) ✓. Örnek a = L/2: v = (w(L/2)³/(24EI))(3,5L) = **7wL⁴/(384EI)**. Puanlama: a noktasında v ve θ 3, rijit uzatma 2, genel ifade 1, kontrol 1. {{neden: Yüklü uç sehimine yüksüz kısmın eğimden gelen doğrusal uzamasını ekle ¦ Tam yüklü konsol özel durumunu yerine koyarak formülü doğrula ¦ Yarı uzunlukta yükleme için genel formülde yerine koy}}
> Yüksüz bölgede M = 0, eğri doğrusaldır.

? klasik
Eğrilik–moment bağıntısındaki küçük eğim varsayımının ne zaman geçersiz olduğunu açıklayınız. 2 m'lik konsol uçta 8,33 mm sehim yapıyorsa varsayımın hatasını tahmin ediniz.
= Tam ifade 1/ρ = v″/(1 + v′²)^(3/2). Varsayım v′² ≪ 1'dir. Örnekte en büyük eğim θ = PL²/(2EI) = 3v/(2L) = 3·8,33/(2·2000) = **0,00625 rad** ⇒ v′² ≈ 3,9×10⁻⁵ ⇒ payda (1 + v′²)^(3/2) ≈ 1,00006 ⇒ hata **%0,006** gibi ihmal edilebilir düzeydedir. Varsayım, eğimin 0,1 rad (~6°) mertebesini aştığı **çok esnek elemanlarda** (ince yaylar, uzun çubuklar, olta kamışları) geçersizdir; bunlarda **büyük sehim (elastika)** çözümleri gerekir. Puanlama: tam ifade 2, eğim hesabı 2, hata 2, geçersizlik örnekleri 1. {{neden: Eğri geometrisinden tam eğrilik bağıntısını yaz ¦ Küçük eğim yaklaşımının geçerlilik koşulunu belirt ¦ Verilen uç sehiminden konsoldaki en büyük eğimi bul ¦ Eğimin karesini alarak v′² büyüklüğünü bul ¦ Tam eğrilik paydasındaki düzeltme çarpanını bul ¦ Paydanın birden sapmasından bağıl yüzde hatayı belirle}}
> Eğim bağıntısı, v = PL³/(3EI) ile θ = PL²/(2EI) oranından gelir.

? klasik
Basit mesnetli L açıklıklı kirişin sol yarısında (0 ≤ x ≤ L/2) düzgün w yükü vardır. Macaulay fonksiyonlarıyla moment ifadesini yazınız ve orta noktadaki sehimi bulunuz.
= Tepkiler: R_A = 3wL/8, R_B = wL/8. Yük x = 0'da başlar, L/2'de biter: bitişi, L/2'den başlayan ters yükle modellenir: **M(x) = (3wL/8)x − wx²/2 + w⟨x − L/2⟩²/2**. EI v = (wL/16)x³ − wx⁴/24 + (w/24)⟨x − L/2⟩⁴ + C₁x. v(L) = 0: wL⁴/16 − wL⁴/24 + wL⁴/384 + C₁L = 0 ⇒ C₁ = −(24 − 16 + 1)wL³/384 = **−9wL³/384**. x = L/2: EI v = wL⁴/128 − wL⁴/384 − 9wL⁴/768 = (6 − 2 − 9)wL⁴/768 = **−5wL⁴/768** ⇒ **v = −5wL⁴/(768EI)** (tam yüklü kirişin yarısı, simetri gereği). Puanlama: tepkiler 1, Macaulay M(x) 2, sabit 2, orta sehim 2. {{neden: Macaulay moment ifadesinin iki kez integralini alarak sehim denklemini yaz ¦ Sağ mesnette sehimin sıfır olduğu koşulu denklemde yerine koy ¦ Sağ mesnet denkleminden C₁ integral sabitini çek ¦ Açıklık ortasını sehim denkleminde yerine koyarak EI v değerini bul ¦ İki tarafı EI değerine bölerek orta nokta sehimini çek}}
> Yayılı yükün bitişi ters yönlü eşit yükle temsil edilir.

? klasik
Bir köprü vincinin I profil kirişi (L = 8 m, basit mesnetli, E = 200 GPa) ortasında 50 kN yük kaldıracaktır. Sehim L/600'ü, eğilme gerilmesi 160 MPa'yı aşmamalıdır. Gerekli I ve S değerlerini bulunuz; hangisi belirleyicidir (kesit yüksekliği h = 400 mm alınacaktır)?
= Rijitlik: L/600 = 13,3 mm ⇒ PL³/(48EI) ≤ 13,3 ⇒ I ≥ 50 000·8000³/(48·200 000·13,33) ≈ **2,0×10⁸ mm⁴**. Dayanım: M = PL/4 = 100 kN·m ⇒ S ≥ 100×10⁶/160 = **625 000 mm³** ⇒ h = 400 için I ≥ S·200 = **1,25×10⁸ mm⁴**. **Rijitlik belirleyicidir** (2,0×10⁸ > 1,25×10⁸). Puanlama: rijitlik I 3, dayanım S ve I 3, sonuç 1. {{neden: Açıklık uzunluğundan izin verilen en büyük sehimi bul ¦ Ortasından tekil yüklü basit kiriş sehimini sınırla kısıtla ¦ Sehim eşitsizliğinden rijitlik için gerekli I değerini çek ¦ Basit kiriş açıklık ortasındaki en büyük momenti bul ¦ Momenti emniyet gerilmesine bölerek gerekli kesit modülü S değerini bul ¦ Kesit modülünü yarı yükseklikle çarparak dayanım için gerekli I değerini bul ¦ İki atalet momentini karşılaştırarak büyük olanın belirleyici olduğunu belirt}}
> Vinç kirişlerinde sehim sınırı genellikle tasarımı yönetir.

? klasik
Basit mesnetli 4 m'lik kirişin sağ mesnetinden sonra 1 m'lik konsol çıkması vardır; çıkmanın ucunda 5 kN yük etkiyor (E = 200 GPa, I = 1×10⁷ mm⁴). Çıkma ucunun sehimini bulunuz.
= Mesnet B'de çıkmadan gelen moment M_B = Pa = 5 kN·m. Bu moment B ucunda basit kirişi döndürür: θ_B = M_BL/(3EI) = 5×10⁶·4000/(3·2×10¹²) ≈ **0,00333 rad**. Çıkma ucu: θ_B'den gelen rijit dönme θ_B·a = 3,33 mm + çıkmanın kendi konsol sehimi Pa³/(3EI) = 5000·10⁹/(6×10¹²) ≈ 0,83 mm ⇒ **v ≈ 4,17 mm** (aşağı). Kapalı ifade: Pa²(L + a)/(3EI) = 5000·10⁶·5000/(6×10¹²) ≈ 4,17 mm ✓. Puanlama: M_B 1, θ_B 2, iki katkı 3, kontrol 1. {{neden: Çıkma ucundaki yükün mesnet B üzerinde oluşturduğu momenti bul ¦ Mesnet momentinin basit kiriş B ucunda yarattığı dönme açısını bul ¦ Rijit dönme katkısıyla konsol çıkmasının kendi sehimini topla ¦ Kapalı formülle hesaplanan uç sehimini doğrula}}
> Çıkma ucu sehiminin iki kaynağı vardır: mesnet dönmesi ve konsol eğilmesi.

? klasik
3 m açıklıklı basit kirişe üçte bir noktalarında (x = 1 m ve 2 m) 10'ar kN yük etkiyor (E = 200 GPa, I = 2×10⁷ mm⁴). Orta sehimi bulunuz ve ortada tek 20 kN yük olsaydı ne olacağıyla karşılaştırınız.
= İki simetrik yük için orta sehim **23PL³/(648EI)** = 23·10⁴·2,7×10¹⁰/(648·4×10¹²) ≈ **2,40 mm**. Ortada tek 20 kN: (20 000)L³/(48EI) = 20 000·2,7×10¹⁰/(48·4×10¹²) ≈ **2,81 mm**. Yükü yaymak sehimi yaklaşık %15 azaltır. Puanlama: formül 2, iki yüklü sehim 2, tek yüklü sehim 2, karşılaştırma 1. {{neden: Üçte bir noktalarından simetrik yüklü basit kiriş sehim formülünü uygula ¦ Ortada tekil yüklü basit kiriş sehim formülünü uygula}}
> 23/648 ≈ 0,0355 ve 2/48 ≈ 0,0417 katsayılarının oranı.

? klasik
İntegrasyon yönteminde sınır ve süreklilik koşullarının rolünü açıklayınız. Üç bölgeli bir kirişte klasik yöntemle kaç sabit çıkar, Macaulay yöntemiyle kaç?
= Her integrasyon bir sabit ekler; EI v″ = M iki kez integre edildiğinden her bölge **iki sabit** getirir. Sabitler **sınır koşullarıyla** (mesnetlerde v = 0, ankastrede ayrıca v′ = 0) ve bölge sınırlarında **süreklilik koşullarıyla** (v ve v′ her iki taraftan eşit; kiriş kırılmaz, kopmaz) bulunur. Üç bölgede klasik yöntem **6 sabit** üretir: 2 sınır + 2×2 süreklilik = 6 denklem gerekir. **Macaulay** yönteminde tek bir M(x) ifadesi yazıldığından yalnız **2 sabit** çıkar; süreklilik kendiliğinden sağlanır, yalnız sınır koşulları kullanılır. Puanlama: sabitlerin kaynağı 2, koşullar 2, sayılar 2, Macaulay avantajı 1.
> Bu yüzden çok yüklü kirişlerde Macaulay tercih edilir.
