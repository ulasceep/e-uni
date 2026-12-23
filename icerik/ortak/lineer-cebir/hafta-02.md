# 2. Hafta: Matrisler ve Matris İşlemleri

## kolay

? coktan
A matrisi 2 × 3, B matrisi 3 × 4 boyutluysa AB'nin boyutu nedir?
* 2 × 4
- 3 × 3
- 2 × 3
- 4 × 2
- Tanımsız
> İç boyutlar (3) eşit; sonuç dış boyutlar.

? coktan
A = [1 2; 3 4] için tr(A) kaçtır?
- 10
* 5
- −2
- 4
- 1
> 1 + 4.

? coktan
(AB)ᵀ aşağıdakilerden hangisine eşittir?
- AᵀBᵀ
- AB
* BᵀAᵀ
- BA
- (BA)ᵀ
> Devrik alırken sıra ters döner.

? coktan
Aᵀ = −A koşulunu sağlayan matrise ne denir?
- Simetrik
- Köşegen
- Birim
* Ters simetrik
- Üst üçgen
> Köşegeni sıfır olmak zorundadır.

? coktan
diag(2, −1)¹⁰ matrisi nedir?
- diag(20, −10)
- diag(1024, −1)
- diag(512, 1)
- diag(100, 1)
* diag(1024, 1)
> Köşegen elemanların kuvveti alınır.

? dy
Aynı boyutlu her A ve B kare matrisi için AB = BA'dır.
= yanlış
> Örneğin A = [1 2; 3 4], B = [2 0; 1 −1] için AB ≠ BA.

? klasik
A = [1 2; 3 4] ve B = [2 0; 1 −1] matrisleri için AB ve BA'yı hesaplayınız; matris çarpımı hakkında ne sonuç çıkarırsınız?
= AB = [1·2 + 2·1  1·0 + 2·(−1); 3·2 + 4·1  3·0 + 4·(−1)] = [4 −2; 10 −4]. BA = [2·1 + 0·3  2·2 + 0·4; 1·1 − 1·3  1·2 − 1·4] = [2 4; −2 −2]. AB ≠ BA: matris çarpımı değişmeli değildir. (İzler eşittir: tr(AB) = tr(BA) = 0.) Puanlama: AB 4, BA 4, yorum 2. {{neden: Satır ve sütun çarpımıyla AB matrisini oluştur ¦ Satır ve sütun çarpımıyla BA matrisini oluştur ¦ İki çarpım farklı olduğundan değişme özelliğinin olmadığını belirt ¦ Köşegen toplamlarını karşılaştırarak izlerin eşitliğini gözlemle}}
> Çarpımda sıra önemlidir; işlemleri "satır × sütun" kuralıyla yapın.

? klasik
A = [1 2; 3 4] ve B = [2 0; 1 −1] verildiğine göre 2X + A = 3B denklemini sağlayan X matrisini bulunuz.
= 2X = 3B − A = [6 0; 3 −3] − [1 2; 3 4] = [5 −2; 0 −7] ⇒ X = [5/2 −1; 0 −7/2]. Kontrol: 2X + A = [5 −2; 0 −7] + [1 2; 3 4] = [6 0; 3 −3] = 3B ✓. Puanlama: işlem 7, kontrol 3. {{neden: Denklemde A matrisini karşıya atıp eleman eleman çıkar ¦ İki tarafı skaler katsayıya bölerek X matrisini bul ¦ Bulunan X matrisini özgün denklemde yerine koyarak doğrula}}
> Matris denklemleri, toplama ve skalerle çarpma özellikleriyle sıradan denklemler gibi çözülür.

? klasik
C = [1 −1 2; 0 3 1] (2 × 3) ve D = [2 1; 1 0; −1 4] (3 × 2) için CD ve DC'yi hesaplayınız; boyutlarını ve izlerini karşılaştırınız.
= CD (2 × 2) = [2 − 1 − 2  1 + 0 + 8; 0 + 3 − 1  0 + 0 + 4] = [−1 9; 2 4]. DC (3 × 3) = [2 1 5; 1 −1 2; −1 13 2]. Boyutlar farklı (2 × 2 ve 3 × 3), ama tr(CD) = −1 + 4 = 3 ve tr(DC) = 2 − 1 + 2 = 3: eşit. Puanlama: CD 4, DC 4, iz karşılaştırması 2. {{neden: Satır ve sütun çarpımıyla CD matrisini oluştur ¦ Satır ve sütun çarpımıyla DC matrisini oluştur ¦ İki çarpımın boyutlarını ve köşegen toplamlarını karşılaştır}}
> tr(AB) = tr(BA) özelliği boyutlar farklıyken bile geçerlidir.

? klasik
A = [1 2; 3 4] için Aᵀ, AᵀA ve AAᵀ'yi hesaplayınız. AᵀA'nın simetrik olduğunu gözlemleyip genel olarak ispatlayınız.
= Aᵀ = [1 3; 2 4]. AᵀA = [1 + 9  2 + 12; 2 + 12  4 + 16] = [10 14; 14 20]. AAᵀ = [1 + 4  3 + 8; 3 + 8  9 + 16] = [5 11; 11 25]. Her ikisi de simetrik. İspat: (AᵀA)ᵀ = Aᵀ(Aᵀ)ᵀ = AᵀA. Puanlama: hesaplar 6, ispat 4. {{neden: Satır ve sütunların yerini değiştirerek devriği yaz ¦ Devrik matris ile A matrisini çarp ¦ A matrisi ile devriğini çarp ¦ Çarpımın devriği ve çift devrik kurallarını uygula}}
> AᵀA en küçük kareler yönteminde (14. hafta) karşımıza çıkar.

? klasik
Matris türlerini birer örnekle tanımlayınız: köşegen, birim, üst üçgen, simetrik, ters simetrik. Ters simetrik bir matrisin köşegen elemanlarının neden sıfır olduğunu gösteriniz.
= Köşegen: [2 0; 0 −3]. Birim: I₂ = [1 0; 0 1]. Üst üçgen: [1 4; 0 5]. Simetrik (Aᵀ = A): [1 7; 7 2]. Ters simetrik (Aᵀ = −A): [0 3; −3 0]. Ters simetrikte aᵢᵢ = −aᵢᵢ ⇒ 2aᵢᵢ = 0 ⇒ aᵢᵢ = 0. Puanlama: her tür 1,5, ispat 2,5. {{neden: Devriği kendisine eşit bir matris örneği ver ¦ Devriği eksilisine eşit bir matris örneği ver ¦ Ters simetri tanımını köşegen elemanlarına uygula ¦ Sağdaki terimi sola aktararak topla ¦ Köşegen elemanının sıfır olduğunu çıkar}}
> Bir matris hem simetrik hem ters simetrikse sıfır matristir.

? klasik
u = (1, 2, 3) ve v = (4, −1, 2) sütun vektörleri için uᵀv ve uvᵀ çarpımlarını hesaplayınız; boyutlarını belirtiniz.
= uᵀv (1 × 1): 4 − 2 + 6 = 8 (iç çarpım). uvᵀ (3 × 3): [4 −1 2; 8 −2 4; 12 −3 6] (dış çarpım; her satır v'nin katı). Puanlama: iç çarpım 4, dış çarpım 5, boyutlar 1.
> Dış çarpımın tüm satırları orantılıdır; böyle matrisin rankı 1'dir (9. hafta).

## orta

? coktan
A = [1 2; 2 4] ve B = [2 −4; −1 2] için AB nedir?
* Sıfır matris
- I
- [2 4; 4 8]
- A
- [−6 −12; 3 6]
> A ≠ 0, B ≠ 0 olduğu hâlde AB = 0.

? coktan
[1 1; 0 1]⁵ matrisi nedir?
- [1 1; 0 1]
* [1 5; 0 1]
- [5 5; 0 5]
- [1 25; 0 1]
- [5 1; 0 5]
> [1 1; 0 1]ⁿ = [1 n; 0 1]. {{neden: Üst üçgen matrisin kuvvet örüntüsünü genel formülle ifade et}}

? coktan
A ve B kare matrisler ise (A + B)² her zaman neye eşittir?
- A² + 2AB + B²
- A² + B²
* A² + AB + BA + B²
- A² + 2BA + B²
- (A − B)² + 4AB
> AB = BA değilse 2AB yazılamaz.

? coktan
[1 2; 3 4] matrisinin (1, 1) vektörüyle çarpımı nedir?
- (4, 6)
- (1, 2)
- (2, 4)
* (3, 7)
- (4, 3)
> Sütunların toplamı: (1, 3) + (2, 4).

? coktan
M = [2 1; 0 3] matrisi aşağıdaki polinomlardan hangisinin köküdür (p(M) = 0)?
- x² − 6x + 5
- x² + 5x + 6
- x² − 5x − 6
- x² − 6
* x² − 5x + 6
> (M − 2I)(M − 3I) = 0. {{neden: Üst üçgen matrisin köşegen elemanlarından karakteristik polinomu kur}}

? dy
Her A matrisi için AAᵀ tanımlıdır ve simetriktir.
= doğru
> m × n ile n × m çarpımı her zaman tanımlı ve (AAᵀ)ᵀ = AAᵀ.

? klasik
A = [1 2; 2 4] ve B = [2 −4; −1 2] için AB ve BA'yı hesaplayınız. Sonuç, sıradan sayılardaki "ab = 0 ise a = 0 veya b = 0" kuralı hakkında ne söyler?
= AB = [2 − 2  −4 + 4; 4 − 4  −8 + 8] = [0 0; 0 0]. BA = [2 − 8  4 − 16; −1 + 4  −2 + 8] = [−6 −12; 3 6] ≠ 0. A ≠ 0, B ≠ 0 olduğu hâlde AB = 0: matrislerde sıfır bölen vardır; kural geçerli değildir. Ayrıca AB = 0 iken BA ≠ 0 olabilir. Puanlama: AB 3, BA 3, yorum 4. {{neden: Satır ve sütun çarpımıyla AB matrisinin sıfır olduğunu göster ¦ Satır ve sütun çarpımıyla BA matrisinin sıfır olmadığını göster ¦ Değişme özelliği olmadığından çarpımlardan biri sıfırken diğeri olmayabilir}}
> Bu yüzden matris denklemlerinde "iki tarafı A'ya bölmek" yapılamaz; yalnızca A tersinirse A⁻¹ ile çarpılır.

? klasik
A = [1 2; 3 4], B = [2 0; 1 −1] için (A + B)² ve A² + 2AB + B²'yi hesaplayıp karşılaştırınız. Farkın nedenini açıklayınız.
= A + B = [3 2; 4 3] ⇒ (A + B)² = [9 + 8  6 + 6; 12 + 12  8 + 9] = [17 12; 24 17]. A² = [7 10; 15 22], AB = [4 −2; 10 −4], B² = [4 0; 1 1]. A² + 2AB + B² = [7 + 8 + 4  10 − 4 + 0; 15 + 20 + 1  22 − 8 + 1] = [19 6; 36 15]. Farklı, çünkü (A + B)² = A² + AB + BA + B² ve AB ≠ BA. Kontrol: A² + AB + BA + B² = [17 12; 24 17] ✓. Puanlama: hesaplar 7, açıklama 3. {{neden: A ve B matrislerini eleman eleman topla ¦ Toplam matrisini kendisiyle çarp ¦ A ve B matrislerinin kareleri ile AB çarpımını oluştur ¦ Elde edilen matrisleri katsayılarıyla topla ¦ Dağılma özelliğini açıp çarpımın değişmeli olmadığını belirt ¦ Doğru açılımı toplayarak önceki sonuçla eşleştiğini doğrula}}
> Özdeşlikler (a + b)² = a² + 2ab + b² yalnızca AB = BA olduğunda matrislere taşınır.

? klasik
M = [2 1; 0 3] için M² − 5M + 6I'yı hesaplayınız. Bu sonuçtan yararlanarak M³'ü M ve I cinsinden yazınız.
= M² = [4 5; 0 9]. M² − 5M + 6I = [4 − 10 + 6  5 − 5; 0  9 − 15 + 6] = [0 0; 0 0]. Buna göre M² = 5M − 6I ⇒ M³ = M·M² = 5M² − 6M = 5(5M − 6I) − 6M = 19M − 30I = [8 19; 0 27]. Kontrol: M³ = [8 19; 0 27] (doğrudan: köşegen 2³, 3³ ✓). Puanlama: polinom 5, M³ 5. {{neden: M matrisini kendisiyle çarp ¦ Matris polinomunu eleman eleman toplayıp sıfır matrisini bul ¦ Polinom eşitliğinden M karesini yalnız bırak ¦ İki tarafı M ile çarpıp karesini tekrar yerine koy ¦ Üst üçgen matrisin köşegen kuvvetleriyle sonucu doğrula}}
> Bu, Cayley–Hamilton teoreminin (12. hafta) bir örneğidir.

? klasik
[1 1; 0 1]ⁿ için bir formül tahmin ediniz ve tümevarımla ispatlayınız.
= A = [1 1; 0 1], A² = [1 2; 0 1], A³ = [1 3; 0 1] ⇒ tahmin Aⁿ = [1 n; 0 1]. n = 1 doğru. Aᵏ = [1 k; 0 1] varsayılırsa Aᵏ⁺¹ = AᵏA = [1 k; 0 1][1 1; 0 1] = [1 k + 1; 0 1] ✓. Puanlama: tahmin 4, tümevarım 6. {{neden: Örüntüyü görmek için matrisin ilk kuvvetlerini yaz ¦ Gözlenen örüntüden genel kuvvet formülünü tahmin et ¦ Tümevarımın temel adımını doğrula ¦ Tümevarım varsayımını A ile çarparak bir sonraki adımı ispatla}}
> Bu matris, bilgisayar grafiğindeki "kayma" (shear) dönüşümüdür.

? klasik
N = [0 1 2; 0 0 3; 0 0 0] için N² ve N³'ü hesaplayınız. Böyle matrislere ne ad verilir? (I − N)(I + N + N²) çarpımını bulunuz.
= N² = [0 0 3; 0 0 0; 0 0 0], N³ = 0 ⇒ N nilpotenttir (indeks 3). (I − N)(I + N + N²) = I + N + N² − N − N² − N³ = I − N³ = I. Yani I − N tersinirdir ve (I − N)⁻¹ = I + N + N². Puanlama: N² 3, N³ 2, ad 1, çarpım 4. {{neden: Matrisin ikinci ve üçüncü kuvvetlerini çarpımla bul ¦ Bir kuvveti sıfır olan matrisin nilpotent olduğunu belirt ¦ Dağılma özelliğini uygulayıp sıfır olan küp terimini düşürerek tersi çıkar}}
> Geometrik seri benzeri: 1/(1 − x) = 1 + x + x² + … ; burada seri sonlu kalır.

? klasik
Bir fabrika iki ürün (P₁, P₂) üretmektedir. Bir birim ürün için gereken malzeme miktarları (kg): P₁ = (2, 3, 1), P₂ = (1, 2, 4); malzemelerin kilogram fiyatları 5, 8 ve 3 TL'dir. (a) Birim maliyetleri matris çarpımıyla bulunuz. (b) 100 P₁ ve 50 P₂ üretimin toplam maliyetini bulunuz.
= (a) Malzeme matrisi M = [2 3 1; 1 2 4], fiyat vektörü c = (5, 8, 3): Mc = (10 + 24 + 3, 5 + 16 + 12) = (37, 33) TL. (b) Üretim satır vektörü (100, 50): 100·37 + 50·33 = 3700 + 1650 = 5350 TL. Puanlama: (a) 6, (b) 4. {{neden: Malzeme matrisini fiyat vektörüyle çarpıp birim maliyetleri bul ¦ Üretim miktarı vektörünü birim maliyetlerle çarpıp toplam maliyeti bul}}
> Boyut uyumu (2 × 3 ile 3 × 1) modelin doğru kurulduğunu kontrol etmenin kolay yoludur.

? klasik
İki şehir arasında her yıl A'daki nüfusun %10'u B'ye, B'dekinin %20'si A'ya göç etmektedir. Başlangıçta A'da 600, B'de 400 bin kişi vardır. (a) Geçiş matrisini yazınız, (b) 1 ve 2 yıl sonraki nüfusları bulunuz.
= (a) T = [0,9 0,2; 0,1 0,8] (sütunlar: A'dan, B'den; sütun toplamları 1). (b) x₁ = Tx₀ = (0,9·600 + 0,2·400, 0,1·600 + 0,8·400) = (620, 380). x₂ = Tx₁ = (558 + 76, 62 + 304) = (634, 366). Toplam 1000 korunur. Puanlama: (a) 3, (b) 7. {{neden: Göç oranlarını sütunlara yerleştirerek geçiş matrisini kur ¦ Başlangıç nüfus vektörünü geçiş matrisiyle çarp ¦ Birinci yıl vektörünü geçiş matrisiyle tekrar çarp}}
> Uzun vadede dağılım (667, 333)'e yaklaşır; bunu özdeğerlerle (12–13. hafta) bulacağız.

## zor

? coktan
tr(AB) = tr(BA) özelliği için hangisi doğrudur?
* AB ve BA tanımlı olduğunda (boyutları farklı olsa bile) geçerlidir
- Yalnızca A ve B kare ise geçerlidir
- Yalnızca AB = BA ise geçerlidir
- Hiçbir zaman genel olarak geçerli değildir
- Yalnızca simetrik matrislerde geçerlidir
> 2 × 3 ile 3 × 2 örneğinde de izler eşittir.

? coktan
X = [1 a; 0 1] ve Y = [1 0; b 1] matrisleri hangi koşulda değişmelidir (XY = YX)?
- a = b
* ab = 0
- a + b = 0
- a = 1
- Her a, b için
> XY = [1 + ab  a; b  1], YX = [1  a; b  1 + ab]. {{neden: Her iki sıradaki çarpımı yazıp elemanları karşılaştırmaya hazırla}}

? coktan
Üçgen grafın komşuluk matrisi A = [0 1 1; 1 0 1; 1 1 0] ise A²'nin (1, 1) elemanı kaçtır?
- 0
- 1
* 2
- 3
- 4
> 1'den çıkıp 2 adımda 1'e dönen yollar: 1→2→1, 1→3→1.

? coktan
(2, 0) vektörü saat yönünün tersine 30° döndürülürse hangi vektör elde edilir?
- (1, √3)
- (2, 1)
- (√3, −1)
* (√3, 1)
- (1, 1)
> R(30°)(2, 0) = (2 cos 30°, 2 sin 30°). {{neden: Döndürme matrisini verilen vektöre uygula}}

? coktan
Kare A matrisi için A = S + K ayrışımında (S simetrik, K ters simetrik) S nedir?
- AᵀA
- (A − Aᵀ)/2
- A²
- Aᵀ
* (A + Aᵀ)/2
> K = (A − Aᵀ)/2. {{neden: Ters simetrik bileşenin standart formülünü belirt}}

? dy
A ve B simetrik ise AB de her zaman simetriktir.
= yanlış
> (AB)ᵀ = BᵀAᵀ = BA; yalnızca AB = BA ise simetriktir. {{neden: Çarpımın devriği kuralını ve simetri varsayımını uygula ¦ Sonucun AB matrisine eşit olması için değişme koşulu gerekir}}

? klasik
(a) tr(AB) = tr(BA) eşitliğini (A m × n, B n × m) ispatlayınız. (b) AB − BA = I eşitliğini sağlayan n × n matrisler olmadığını gösteriniz.
= (a) tr(AB) = Σᵢ (AB)ᵢᵢ = Σᵢ Σₖ aᵢₖbₖᵢ; tr(BA) = Σₖ Σᵢ bₖᵢaᵢₖ. Çift toplamın sırası değiştirilebildiğinden eşittir. (b) İz alınırsa tr(AB − BA) = tr(AB) − tr(BA) = 0, ama tr(I) = n ≠ 0. Çelişki ⇒ böyle matrisler yoktur. Puanlama: (a) 6, (b) 4. {{neden: İz ve matris çarpımı tanımlarını birleştirerek çift toplam yaz ¦ BA çarpımının izini çift toplam biçiminde yaz ¦ İzin doğrusallığını ve önceki eşitliği iki tarafa uygula ¦ Sıfırın sıfırdan farklı boyuta eşit olması çelişki doğurur ¦ Çelişki nedeniyle eşitliği sağlayan matris çifti yoktur}}
> (b) kuantum mekaniğindeki konum–momentum ilişkisinin sonlu boyutlu matrislerle temsil edilemeyeceğini gösterir.

? klasik
A = [1 2 3; 4 5 6; 7 8 9] matrisini simetrik ve ters simetrik iki matrisin toplamı olarak yazınız. Bu ayrışımın her kare matris için var ve tek olduğunu gösteriniz.
= S = (A + Aᵀ)/2 = [1 3 5; 3 5 7; 5 7 9], K = (A − Aᵀ)/2 = [0 −1 −2; 1 0 −1; 2 1 0]; S + K = A ✓. Varlık: Sᵀ = (Aᵀ + A)/2 = S, Kᵀ = (Aᵀ − A)/2 = −K. Teklik: A = S₁ + K₁ = S₂ + K₂ ise S₁ − S₂ = K₂ − K₁ hem simetrik hem ters simetrik ⇒ sıfır. Puanlama: hesap 4, varlık 3, teklik 3. {{neden: Simetrik ve ters simetrik bileşenleri standart formüllerle oluştur ¦ İki bileşenin toplamının A matrisini verdiğini doğrula ¦ Bileşenlerin devriklerini alarak simetri ve ters simetri koşullarını göster ¦ İki farklı ayrışım varsayıp fark matrisinin her iki özelliği taşıdığını göster ¦ Hem simetrik hem ters simetrik olan tek matris sıfır matrisidir}}
> Hem simetrik hem ters simetrik tek matris sıfır matristir.

? klasik
X = [1 a; 0 1] ve Y = [1 0; b 1] için XY ve YX'i hesaplayınız. Hangi a, b değerlerinde XY = YX olur?
= XY = [1 + ab  a; b  1], YX = [1  a; b  1 + ab]. Eşitlik için (1, 1) ve (2, 2) elemanlarından ab = 0 gerekir: a = 0 veya b = 0. Puanlama: çarpımlar 6, koşul 4. {{neden: Satır ve sütun çarpımıyla XY ve YX matrislerini oluştur ¦ Karşılık gelen köşegen elemanlarını eşitleyerek değişme koşulunu çıkar}}
> Değişmelilik özel durumdur; birim matris ve köşegen matrisler kendi aralarında değişmelidir.

? klasik
Üç şehir (1, 2, 3) arasında doğrudan uçuşlar: 1–2, 2–3, 1–3 (çift yönlü). (a) Komşuluk matrisi A'yı yazınız, (b) A²'yi hesaplayıp (1, 2) ve (1, 1) elemanlarını yorumlayınız, (c) 1'den 2'ye tam 3 uçuşla gidiş sayısını bulunuz.
= (a) A = [0 1 1; 1 0 1; 1 1 0]. (b) A² = [2 1 1; 1 2 1; 1 1 2]. (A²)₁₂ = 1: 1'den 2'ye 2 uçuşla tek yol (1→3→2). (A²)₁₁ = 2: 1'den çıkıp 2 uçuşla 1'e dönmenin 2 yolu (1→2→1, 1→3→1). (c) A³ = A²A: (A³)₁₂ = 2·1 + 1·0 + 1·1 = 3. Yollar: 1→2→1→2, 1→2→3→2, 1→3→1→2. Puanlama: (a) 2, (b) 4, (c) 4. {{neden: Doğrudan uçuş olan şehir çiftlerine bir, diğerlerine sıfır yaz ¦ Komşuluk matrisini kendisiyle çarp ¦ İlgili elemanı iki adımlı yol sayısı olarak yorumla ¦ Köşegen elemanını iki adımlı kapalı yol sayısı olarak yorumla ¦ Üçüncü kuvvetin ilgili elemanını satır ve sütun çarpımıyla bul}}
> Komşuluk matrisinin kuvvetleri ağ analizinde (sosyal ağlar, yönlendirme) kullanılır.

? klasik
θ açısıyla döndürme matrisi R(θ) = [cos θ −sin θ; sin θ cos θ] veriliyor. (a) R(α)R(β) = R(α + β) olduğunu gösteriniz. (b) R(30°)'yi (2, 0) vektörüne uygulayınız. (c) R(30°)¹² nedir?
= (a) R(α)R(β) = [cos α cos β − sin α sin β  −(cos α sin β + sin α cos β); sin α cos β + cos α sin β  cos α cos β − sin α sin β] = [cos(α + β) −sin(α + β); sin(α + β) cos(α + β)] = R(α + β). (b) (2 cos 30°, 2 sin 30°) = (√3, 1). (c) R(30°)¹² = R(360°) = I. Puanlama: (a) 5, (b) 2, (c) 3. {{neden: Matrisleri çarpıp trigonometrik toplam formüllerini uygula ¦ Döndürme matrisini verilen vektöre uygulayıp değerleri yaz ¦ Açı toplama özelliğini yineleyerek tam tur döndürmenin birim olduğunu göster}}
> Döndürmeler değişmelidir: R(α)R(β) = R(β)R(α).

? klasik
A = [3 1; 2 −1] için A² − 2A − 5I = 0 olduğunu gösteriniz. Buradan yararlanarak A'nın tersinir olduğunu gösterip A⁻¹'i A ve I cinsinden yazınız.
= A² = [9 + 2  3 − 1; 6 − 2  2 + 1] = [11 2; 4 3]. A² − 2A − 5I = [11 − 6 − 5  2 − 2; 4 − 4  3 + 2 − 5] = 0 ✓. A² − 2A = 5I ⇒ A(A − 2I) = 5I ⇒ A·(A − 2I)/5 = I ⇒ A⁻¹ = (A − 2I)/5 = [1/5 1/5; 2/5 −3/5]. Kontrol: AA⁻¹ = [3/5 + 2/5  3/5 − 3/5; 2/5 − 2/5  2/5 + 3/5] = I ✓. Puanlama: polinom 4, ters 4, kontrol 2. {{neden: A matrisini kendisiyle çarp ¦ Polinom ifadesini eleman eleman toplayıp sıfır matrisini doğrula ¦ Birim matris terimini eşitliğin karşı tarafına at ¦ Sol tarafı A ortak çarpan parantezine al ¦ İki tarafı skaler katsayıya bölerek sağda birim matris elde et ¦ Ters matris tanımından A tersini doğrudan oku ve yaz ¦ A ile bulduğun tersi çarpıp birim matrisi doğrula}}
> Matris polinomu sabit terimi sıfırdan farklıysa ters, polinomdan doğrudan okunur.

## kolay

? klasik
Matris çarpımının tanımlı olma koşulunu ve sonucun boyutunu açıklayınız. A 3 × 2, B 2 × 4, C 4 × 3 ise ABC, CA, BA, (AB)ᵀ çarpımlarının tanımlı olup olmadığını ve boyutlarını belirtiniz.
= AB tanımlı ⇔ A'nın sütun sayısı = B'nin satır sayısı; sonuç (A'nın satır) × (B'nin sütun). ABC: 3 × 2 · 2 × 4 · 4 × 3 ⇒ 3 × 3 tanımlı. CA: 4 × 3 · 3 × 2 ⇒ 4 × 2 tanımlı. BA: 2 × 4 · 3 × 2 ⇒ 4 ≠ 3, tanımsız. (AB)ᵀ: AB 3 × 4 ⇒ (AB)ᵀ 4 × 3. Puanlama: koşul 2, her çarpım 2. {{neden: Çarpımdaki matrislerin boyutlarını sırayla yaz ¦ İç boyutlar uyuştuğundan çarpım tanımlıdır, dış boyutları al ¦ Çarpımdaki matrislerin boyutlarını sırayla yaz ¦ İç boyutlar uyuştuğundan çarpım tanımlıdır, dış boyutları al ¦ Çarpımdaki matrislerin boyutlarını sırayla yaz ¦ İç boyutlar eşleşmediğinden matris çarpımı tanımsızdır ¦ Önce AB çarpımının boyutunu belirle ¦ Devrik alındığında satır ve sütun sayıları yer değiştirir}}
> Sınavda ilk adım her zaman boyut kontrolüdür.

? klasik
A = [1 2 0; −1 3 1] ve x = (2, −1, 4) için Ax'i (a) satır–sütun çarpımıyla, (b) A'nın sütunlarının lineer birleşimi olarak hesaplayınız.
= (a) Ax = (1·2 + 2·(−1) + 0·4, −1·2 + 3·(−1) + 1·4) = (0, −1). (b) Ax = 2·(1, −1) + (−1)·(2, 3) + 4·(0, 1) = (2 − 2 + 0, −2 − 3 + 4) = (0, −1). Puanlama: (a) 5, (b) 5. {{neden: Her satır ile x vektörünün iç çarpımını al ¦ A sütunlarını x bileşenleriyle ağırlıklandırıp topla}}
> Sütun yorumu, "Ax = b çözülebilir ⇔ b, A'nın sütunlarının lineer birleşimi" fikrinin temelidir.
