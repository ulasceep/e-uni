# 12. Hafta: Boyut Analizi ve Benzerlik

## kolay

? coktan
Bir olay 5 değişkenle tanımlanıyor ve bu değişkenlerde 3 temel boyut (M, L, t) bulunuyor. Buckingham Pi teoremine göre kaç bağımsız boyutsuz grup vardır?
- 1
* 2
- 3
- 5
- 8
> n − k = 5 − 3 = 2. {{neden: Buckingham Pi teoreminde değişken sayısından boyut sayısını çıkar}}

? coktan
Froude sayısının tanımı hangisidir?
- ρVL/μ
* V/√(gL)
- V/c
- ρV²L/σ_s
- ΔP/(ρV²)
> Atalet kuvvetinin yerçekimi kuvvetine oranının ölçüsüdür.

? coktan
Reynolds sayısı hangi kuvvetlerin oranını temsil eder?
- Basınç / atalet
- Atalet / yerçekimi
* Atalet / viskoz
- Atalet / yüzey gerilimi
- Viskoz / yerçekimi
> Re = ρVL/μ. {{neden: Reynolds sayısının tanım bağıntısını yaz}}

? coktan
1:16 ölçekli bir gemi modeli, 8 m/s ile seyreden prototipi Froude benzerliğiyle temsil edecektir. Model hızı kaç m/s olmalıdır?
- 0,5
* 2
- 4
- 8
- 32
> V_m = V_p√(L_m/L_p) = 8/4. {{neden: Froude benzerliğinde hız oranını uzunluk oranının karekökü olarak yaz}}

? coktan
Yüksek hızlı uçuşta sıkıştırılabilirlik etkilerini belirleyen boyutsuz sayı hangisidir?
- Reynolds
- Froude
* Mach
- Weber
- Strouhal
> Ma = V/c. {{neden: Mach sayısının akış hızı bölü ses hızı tanımını yaz}}

? dy
Dinamik benzerlik için model ve prototipte ilgili bütün bağımsız boyutsuz grupların eşit olması gerekir.
= doğru
> Bu durumda bağımlı boyutsuz grup da eşit olur.

? dy
Boyut analizi, bir olaydaki boyutsuz grupların arasındaki fonksiyonun biçimini ve sayısal sabitlerini de verir.
= yanlış
> Yalnızca grupları verir; fonksiyonun biçimi deney ya da analizle bulunur.

? dy
Serbest yüzeyli akışlarda (gemi, dolusavak) model deneylerinde genellikle Froude benzerliği kullanılır.
= doğru
> Bu akışlarda yerçekimi etkileri baskındır.

? klasik
Bir pompada basınç artışı ΔP'nin çark çapı D, açısal hız ω, debi V̇, yoğunluk ρ ve viskozite μ'ye bağlı olduğu kabul ediliyor. Kaç Π grubu vardır? Gerekçelendiriniz.
= Değişkenler ΔP, D, ω, V̇, ρ, μ ⇒ n = 6. Temel boyutlar M, L, t ⇒ k = 3. Π sayısı = 6 − 3 = 3 (örneğin ΔP/(ρω²D²), V̇/(ωD³), ρωD²/μ). Puanlama: n 2, k 2, sonuç 2. {{neden: Sorudaki fiziksel değişkenleri listele ¦ Toplam değişken sayısı n değerini say ¦ Değişkenlerdeki temel boyutları belirle ¦ Temel boyut sayısı k değerini say ¦ Buckingham Pi teoremiyle bağımsız boyutsuz grup sayısını bul}}
> Tekrarlanan değişkenler ρ, ω, D seçilebilir.

? klasik
Reynolds sayısının fiziksel anlamını açıklayınız. Çapı 5 cm olan boruda 2 m/s ile akan suyun (ν = 1×10⁻⁶ m²/s) Reynolds sayısını bulunuz.
= Re atalet kuvvetlerinin viskoz kuvvetlere oranının ölçüsüdür; büyük Re'de atalet baskındır, türbülans eğilimi artar. Re = VD/ν = 2·0,05/10⁻⁶ = 100 000. Puanlama: anlam 3, hesap 3. {{neden: Kinematik viskozite kullanarak Reynolds sayısını bul}}
> Bu değer borularda türbülanslı akışa karşılık gelir.

? klasik
Geometrik, kinematik ve dinamik benzerliği tanımlayınız.
= Geometrik: model ve prototipin tüm uzunlukları aynı oranda ölçeklenir, açılar aynıdır. Kinematik: karşılıklı noktalarda hızlar aynı oranda ve aynı yöndedir (akım çizgisi desenleri benzerdir). Dinamik: karşılıklı noktalarda tüm kuvvet oranları aynıdır; ilgili bağımsız boyutsuz gruplar eşittir. Puanlama: her tanım 2.
> Dinamik benzerlik kinematik ve geometrik benzerliği gerektirir.

? klasik
Weber sayısını tanımlayınız, fiziksel anlamını açıklayınız ve önemli olduğu iki uygulama örneği veriniz.
= We = ρV²L/σ_s; atalet kuvvetinin yüzey gerilimi kuvvetine oranıdır. Yüzey geriliminin önemli olduğu, arayüzlü ve küçük ölçekli akışlarda belirleyicidir: yakıt püskürtmede damla parçalanması, mürekkep püskürtmeli yazıcılar, kabarcık ve damla oluşumu, ince film akışları. Puanlama: tanım 2, anlam 2, örnekler 2.
> We büyükse damlalar parçalanma eğilimindedir.

? klasik
1:9 ölçekli bir liman modelinde dalga ve akıntılar Froude benzerliğiyle incelenecektir. Prototipte 6 m/s olan bir akıntı hızı modelde ne olmalıdır? Prototipte 3 dakika süren bir olay modelde ne kadar sürer?
= V_m = V_p√(L_m/L_p) = 6/3 = 2 m/s. Zaman ölçeği √λ: t_m = 3/3 = 1 dakika. Puanlama: hız 3, zaman 3. {{neden: Froude benzerliğinde model hızını uzunluk ölçeğinin kareköküyle bul ¦ Froude zaman ölçeğini uygulayarak model süresini bul}}
> Froude ölçeklemesinde hız ve zaman √λ ile ölçeklenir.

? klasik
Boyutsuz sunumun deney sayısını nasıl azalttığını küreye etkiyen sürükleme kuvveti örneğiyle açıklayınız.
= F_D = f(V, D, ρ, μ) beş değişkenlidir; her bağımsız değişken için örneğin 5 değer denense 5⁴ = 625 deney gerekirdi. Boyut analiziyle C_D = f(Re) bulunur; yalnızca Re değiştirilerek tek bir eğri birkaç deneyle elde edilir ve her akışkan, çap ve hız için geçerlidir. Puanlama: değişken sayısı 2, azaltma 2, evrensellik 2.
> Moody diyagramı da aynı mantıkla oluşturulmuştur.

? klasik
Bir açık kanalda su 3 m/s hızla akıyor ve su derinliği 0,9 m'dir. Froude sayısını hesaplayınız ve sonucu yorumlayınız (g = 9,81 m/s²).
= Fr = V/√(gh) = 3/√(9,81·0,9) ≈ 1,01. Fr ≈ 1 olduğundan akış kritik duruma çok yakındır (Fr < 1 sakin/kritik altı, Fr > 1 hızlı/kritik üstü). Puanlama: hesap 3, yorum 3. {{neden: Açık kanal Froude sayısı tanımında verilenleri yerine koy}}
> Açık kanallarda Fr, yüzey dalgalarının akıntıya karşı ilerleyip ilerleyemeyeceğini belirler.

## orta

? coktan
1:5 ölçekli bir otomobil modeli aynı havada Reynolds benzerliğiyle denenecek. Prototip hızı 20 m/s ise model hızı kaç m/s olmalıdır?
- 4
- 20
- 44,7
* 100
- 500
> V_m = V_p(L_p/L_m) = 20·5. {{neden: Aynı akışkanda Reynolds eşitliğinden prototip hızını uzunluk oranıyla çarp}}

? coktan
1:10 ölçekli bir model, havada (ν = 1,5×10⁻⁵ m²/s) 50 m/s hızla hareket eden prototipi su tünelinde (ν = 1×10⁻⁶ m²/s) temsil edecek. Model hızı yaklaşık kaç m/s olmalıdır?
- 3,33
- 5,00
* 33,3
- 500
- 75,0
> V_m = 50·10·(10⁻⁶/1,5×10⁻⁵). {{neden: Reynolds eşitliğinde uzunluk ve kinematik viskozite oranlarını birlikte uygula}}

? coktan
1:25 ölçekli bir dolusavak modelinde prototip debisi 200 m³/s'dir. Froude benzerliğiyle model debisi kaç m³/s olmalıdır?
- 8,0
- 0,32
* 0,064
- 0,0128
- 1,6
> Debi ölçeği λ^2,5 = 25^2,5 = 3125.

? coktan
Froude benzerliğine göre 1:36 ölçekli bir modelde 1 saniyelik bir olay prototipte kaç saniyeye karşılık gelir?
- 1
- 36
* 6
- 216
- 1296
> Zaman ölçeği √36 = 6.

? coktan
Basınç düşüşü ΔP, tekrarlanan değişkenler ρ, V, D ile boyutsuzlaştırılırsa hangi grup elde edilir?
- ΔP D/(μV)
* ΔP/(ρV²)
- ΔP/(ρgD)
- ΔP D²/(ρV)
- ρVD/ΔP
> Euler sayısı biçimindedir.

? dy
Aynı akışkan kullanılarak Reynolds benzerliği sağlanan bir model deneyinde model ve prototipe etkiyen sürükleme kuvvetleri eşittir.
= doğru
> F ∝ ρV²L² ve Re eşitliği VL çarpımını korur.

? dy
Froude benzerliğinde aynı akışkan kullanıldığında kuvvet ölçeği λ²'dir.
= yanlış
> Kuvvet ölçeği ρV²L² ∝ λ·λ² = λ³'tür.

? dy
Strouhal sayısı, girdap kopması gibi periyodik akış olaylarının frekansını boyutsuz olarak ifade eder.
= doğru
> St = fL/V. {{neden: Strouhal sayısının frekans, uzunluk ve hız cinsinden tanımını yaz}}

? klasik
Pürüzsüz bir küreye etkiyen sürükleme kuvveti F_D'nin V, D, ρ ve μ'ye bağlı olduğunu kabul ederek tekrarlanan değişkenler yöntemiyle Π gruplarını türetiniz.
= n = 5, k = 3 ⇒ 2 grup. Tekrarlanan: V, D, ρ. Π₁ = F_D V^a D^b ρ^c: M: 1 + c = 0 ⇒ c = −1; t: −2 − a = 0 ⇒ a = −2; L: 1 + a + b − 3c = 0 ⇒ b = −2 ⇒ Π₁ = F_D/(ρV²D²). Π₂ = μV^a D^b ρ^c: c = −1, a = −1, b = −1 ⇒ Π₂ = μ/(ρVD) = 1/Re. Sonuç: F_D/(ρV²D²) = f(Re). Puanlama: n ve k 1, Π₁ 2,5, Π₂ 2,5. {{neden: Değişken sayısı n ve temel boyut sayısı k değerlerini belirle ¦ Buckingham Pi teoremiyle boyutsuz grup sayısını bul ¦ Tekrarlanan değişkenleri seçip Π₁ için kütle boyutu denklemini yaz ¦ Üs c değerini çek ¦ Zaman boyutu üslerini sıfıra eşitle ¦ Üs a değerini çek ¦ Uzunluk boyutu üslerini sıfıra eşitle ¦ Üs b değerini çek ¦ Bulunan üsleri yerine koyarak Π₁ grubunu yaz ¦ Aynı yöntemle Π₂ grubunun üslerini belirle ¦ Üsleri yerine koyarak Π₂ grubunu Reynolds sayısı cinsinden yaz ¦ İki boyutsuz grup arasındaki fonksiyonel ilişkiyi yaz}}
> Standart biçim C_D = F_D/(½ρV²A) = f(Re). {{neden: Sürükleme kuvvetini dinamik basınç ve alana bölerek C_D biçiminde yaz}}

? klasik
Tam gelişmiş boru akışında basınç düşüşü ΔP'nin V, D, L, ρ, μ ve pürüzlülük ε'ye bağlı olduğu kabul ediliyor. Π gruplarını bulunuz ve Darcy sürtünme katsayısıyla ilişkisini kurunuz.
= n = 7, k = 3 ⇒ 4 grup. Tekrarlanan V, D, ρ: Π₁ = ΔP/(ρV²), Π₂ = μ/(ρVD) = 1/Re, Π₃ = L/D, Π₄ = ε/D. ΔP/(ρV²) = g(Re, L/D, ε/D). ΔP'nin L ile orantılı olduğu bilindiğinden ΔP/(½ρV²) = f(Re, ε/D)·(L/D); f Darcy sürtünme katsayısıdır. Puanlama: sayım 1, gruplar 3, f ilişkisi 2. {{neden: Değişken sayısı n ve temel boyut sayısı k değerlerini belirle ¦ Buckingham Pi teoremiyle boyutsuz grup sayısını bul ¦ Tekrarlanan değişkenlerle dört bağımsız Π grubunu oluştur ¦ Basınç düşüşü grubunu diğer boyutsuz grupların fonksiyonu olarak yaz}}
> Moody diyagramı f = f(Re, ε/D) grafiğidir.

? klasik
1:5 ölçekli bir otomobil modeli, havada 30 m/s ile giden prototipi temsil etmek üzere su tünelinde deneniyor (ν_hava = 1,5×10⁻⁵, ν_su = 1×10⁻⁶ m²/s; ρ_hava = 1,2, ρ_su = 1000 kg/m³). Gerekli model hızını bulunuz. Modelde 400 N sürükleme ölçülürse prototip sürüklemesi nedir?
= Re eşitliği: V_m = V_p(L_p/L_m)(ν_m/ν_p) = 30·5·(1/15) = 10 m/s. C_D eşit ⇒ F_p = F_m(ρ_p/ρ_m)(V_p/V_m)²(L_p/L_m)² = 400·(1,2/1000)·9·25 = 108 N. Puanlama: model hızı 3, kuvvet 3. {{neden: Reynolds eşitliğinden uzunluk ve viskozite oranlarıyla model hızını bul ¦ Dinamik benzerlikte sürükleme katsayılarının eşitliğini kullan ¦ C_D eşitliğinden prototip sürükleme kuvvetini çek}}
> Su tüneli düşük model hızına olanak verir.

? klasik
1:30 ölçekli bir gemi modeli Froude benzerliğiyle deneniyor; prototip hızı 9 m/s'dir. Model hızını bulunuz. Modelde 20 N direnç ölçülürse ve tüm direncin Froude ölçeklemesine uyduğu kabul edilirse prototip direnci ne olur (aynı yoğunluk)?
= V_m = 9/√30 ≈ 1,64 m/s. Kuvvet ölçeği λ³: F_p = 20·30³ = 540 000 N = 540 kN. Puanlama: hız 3, kuvvet 3. {{neden: Froude benzerliğinde prototip hızını ölçeğin kareköküne bölerek model hızını bul ¦ Aynı yoğunlukta Froude kuvvet ölçeğini kullanarak prototip direncini bul}}
> Gerçekte sürtünme direnci ayrıca düzeltilir (eksik benzerlik).

? klasik
1:25 ölçekli bir dolusavak modelinde prototip debisi 200 m³/s'dir. Froude benzerliğiyle model debisini bulunuz. Modelde dolusavak üzerindeki hız 1,2 m/s ölçülürse prototipteki karşılığı nedir?
= Q_m = Q_p λ^2,5 = 200/3125 = 0,064 m³/s (64 L/s). Hız ölçeği √λ: V_p = 1,2·5 = 6 m/s. Puanlama: debi 3, hız 3. {{neden: Froude debi ölçeğini uygulayarak model debisini bul ¦ Froude hız ölçeğini kullanarak prototip hızını bul}}
> Froude ölçeklemesinde debi L^2,5 ile ölçeklenir.

? klasik
Basit bir sarkacın periyodu T'nin ip boyu L, kütle m ve yerçekimi ivmesi g'ye bağlı olduğu varsayılıyor. Boyut analiziyle T'nin bağımlılığını bulunuz ve kütlenin neden düştüğünü açıklayınız.
= Boyutlar: T {t}, L {L}, m {M}, g {L t⁻²}. T = C L^a m^b g^c ⇒ M: b = 0; L: a + c = 0; t: 1 = −2c ⇒ c = −1/2, a = 1/2. T = C√(L/g). M boyutunu içeren tek değişken m olduğundan boyutsuz grupta yer alamaz; periyot kütleden bağımsızdır. C (= 2π) boyut analiziyle bulunamaz. Puanlama: denklem sistemi 3, sonuç 2, yorum 1. {{neden: Periyodu değişkenlerin kuvvet çarpımı biçiminde yaz ¦ Kütle boyutu üslerini eşitleyerek b değerini bul ¦ Uzunluk boyutu üslerini eşitle ¦ Zaman boyutu üslerini eşitle ¦ Denklem sisteminden a ve c üslerini çek ¦ Bulunan üsleri yerine koyarak periyot bağıntısını yaz}}
> Küçük genlik kabulü altında geçerlidir.

? klasik
Çapı 1 m olan bir baca, 10 m/s rüzgârda girdap koparıyor. Strouhal sayısı 0,2 kabul edilirse girdap kopma frekansını bulunuz ve bunun yapısal açıdan önemini belirtiniz.
= St = fD/V ⇒ f = St·V/D = 0,2·10/1 = 2 Hz. Kopma frekansı bacanın doğal frekansına yaklaşırsa rezonans ve büyük titreşimler oluşabilir; bu nedenle bacalara spiral kanatçıklar takılır. Puanlama: hesap 3, yorum 3. {{neden: Strouhal sayısı tanımını yaz ¦ Girdap kopma frekansı f değerini çekip verilenleri yerine koy}}
> Rezonans, yapısal hasara yol açabilir.

## zor

? coktan
Derin olmayan sudaki yüzey dalgalarının hızı c'nin dalga boyu λ, su derinliği h, g ve ρ'ya bağlı olduğu kabul ediliyor. Π grupları hangisi olabilir?
- c/(gλ), h/λ
* c/√(gλ), h/λ
- cρ/g, h
- c/√(gh), ρgλ
- c²/λ, ρ/h
> n = 5, k = 3 ⇒ 2 grup; ρ tek M içeren değişken olduğundan düşer. {{neden: Değişken sayısı n ve temel boyut sayısı k değerlerini belirle ¦ Buckingham Pi teoremiyle grup sayısını bulup ρ değişkenini ele}}

? coktan
Aynı akışkanla Froude benzerliğine göre ölçeklenen bir modelde güç ölçeği hangisidir (λ = L_m/L_p)?
- λ²
- λ³
* λ^3,5
- λ^2,5
- λ⁵
> Güç = kuvvet × hız ∝ λ³·λ^0,5.

? coktan
Bir pompa ailesinde (geometrik benzer) çark çapı iki katına çıkarılıp devir sayısı aynı tutulursa, benzer çalışma noktasında debi kaç katına çıkar?
- 2
- 4
* 8
- 16
- 32
> V̇/(ωD³) sabit ⇒ V̇ ∝ D³.

? coktan
Aynı pompa ailesinde çap iki katına çıkarılıp devir aynı tutulursa güç kaç katına çıkar (aynı akışkan)?
- 4
- 8
- 16
* 32
- 64
> P/(ρω³D⁵) sabit ⇒ P ∝ D⁵.

? coktan
1:25 ölçekli bir gemi modelinde hem Froude hem Reynolds benzerliği sağlanmak istenirse model akışkanının kinematik viskozitesi (prototip ν = 1×10⁻⁶ m²/s) ne olmalıdır?
- 4×10⁻⁸ m²/s
* 8×10⁻⁹ m²/s
- 2×10⁻⁷ m²/s
- 1,25×10⁻⁴ m²/s
- 5×10⁻⁶ m²/s
> ν_m/ν_p = λ^1,5 = (1/25)^1,5 = 1/125; böyle bir akışkan bulunmaz. {{neden: Froude ve Reynolds eşitliklerini birleştirerek gereken viskozite oranını bul}}

? dy
Bir rüzgâr tünelinde model Reynolds sayısı yeterince büyükse sürükleme katsayısının Re'den bağımsız hâle gelmesi eksik Reynolds benzerliğini kabul edilebilir kılabilir.
= doğru
> Reynolds bağımsızlığı yüksek Re'de keskin kenarlı cisimlerde belirgindir.

? dy
Buckingham Pi teoreminde tekrarlanan değişkenler arasında bağımlı değişkenin bulunması önerilir.
= yanlış
> Bağımlı değişken tekrarlanan değişken olarak seçilmemelidir; yalnızca bir Π grubunda yer almalıdır.

? dy
Önemli bir değişken listeden atlanırsa boyut analizi bunu kendiliğinden fark etmez ve yanlış Π grupları verir.
= doğru
> Analiz yalnızca listelenen değişkenlerle çalışır.

? klasik
Bir pompa ailesinde güç P'nin ρ, ω, D ve V̇'ye bağlı olduğunu kabul ederek Π gruplarını türetiniz (C_P ve C_Q). Model pompa D = 0,2 m, ω = 150 rad/s'de V̇ = 0,05 m³/s ve P = 3 kW değerlerinde çalışıyor. D = 0,4 m, ω = 100 rad/s olan benzer bir prototip pompanın benzer çalışma noktasındaki debisini ve gücünü bulunuz.
= n = 5, k = 3 ⇒ 2 grup; tekrarlanan ρ, ω, D. C_P = P/(ρω³D⁵), C_Q = V̇/(ωD³). Benzer nokta: C_Q ve C_P eşit. V̇_p = 0,05·(100/150)·(0,4/0,2)³ ≈ 0,267 m³/s. P_p = 3·(100/150)³·(2)⁵ ≈ 28,4 kW. Puanlama: türetme 2, debi 2, güç 2. {{neden: Değişken sayısı n ve temel boyut sayısı k değerlerini belirle ¦ Tekrarlanan değişkenlerle güç ve debi katsayılarını oluştur ¦ Debi katsayısı C_Q eşitliğinden prototip debisini bul ¦ Güç katsayısı C_P eşitliğinden prototip gücünü bul}}
> Pompa benzerlik (afinite) kurallarının temeli budur.

? klasik
Bir gemi modelinde hem Froude hem Reynolds benzerliğinin aynı anda sağlanamayacağını gösteriniz. 1:25 ölçekte gereken model akışkanı viskozitesini hesaplayınız ve uygulamada nasıl çözüm bulunduğunu açıklayınız.
= Froude: V_m = V_p λ^0,5. Reynolds: V_m L_m/ν_m = V_p L_p/ν_p ⇒ ν_m = ν_p λ (V_m/V_p) = ν_p λ^1,5. λ = 1/25 için ν_m = 10⁻⁶/125 = 8×10⁻⁹ m²/s; bu kadar düşük viskoziteli pratik bir sıvı yoktur. Çözüm (Froude yöntemi): model Froude benzerliğiyle çekilir; toplam direnç ölçülür, sürtünme direnci düz levha bağıntılarıyla hesaplanıp çıkarılır, kalan (dalga) direnci λ³ ile ölçeklenir, prototip sürtünme direnci yine düz levha bağıntısıyla eklenir. Puanlama: gösterme 2, sayısal 2, çözüm 2. {{neden: Froude benzerliğinden model ve prototip hız ilişkisini yaz ¦ Model ve prototip için Reynolds sayılarını eşitle ¦ Froude hız oranını yerine koyarak model viskozitesini ölçek cinsinden yaz}}
> Eksik benzerliğin klasik örneğidir.

? klasik
Dikdörtgen kesitli keskin kenarlı bir savaktan geçen debi V̇'nin savak üzerindeki su yüksekliği H, savak genişliği b ve g'ye bağlı olduğu kabul ediliyor (viskozite ve yüzey gerilimi ihmal). Boyut analiziyle V̇ için bir ifade bulunuz. b ≫ H ise sonuç nasıl sadeleşir?
= n = 4 (V̇, H, b, g), k = 2 (L, t) ⇒ 2 grup. Tekrarlanan H ve g: Π₁ = V̇/(g^0,5 H^2,5), Π₂ = b/H. V̇ = g^0,5 H^2,5 f(b/H). Geniş savakta debi genişlikle orantılı olmalı ⇒ f(b/H) = C·b/H ⇒ V̇ = C b √g H^1,5. Puanlama: gruplar 3, genel ifade 1, sadeleşme 2. {{neden: Değişken sayısı n ve temel boyut sayısı k değerlerini belirle ¦ Buckingham Pi teoremiyle boyutsuz grup sayısını bul ¦ Tekrarlanan H ve g ile iki Π grubunu oluştur ¦ Debi V̇ ifadesini boyutsuz fonksiyon cinsinden yaz ¦  ¦ Doğrusal orantı koşulundan f(b/H) fonksiyon biçimini yaz ¦ Fonksiyonu yerine koyarak geniş savak debi bağıntısını yaz}}
> Bu sonuç deneylerle doğrulanan savak bağıntısının biçimidir.

? klasik
Kılcal tüpte yükselme h'nin yüzey gerilimi σ_s, yoğunluk ρ, g ve tüp çapı D'ye bağlı olduğu kabul ediliyor (temas açısı sabit). Π gruplarını bulunuz ve 2. haftadaki h = 4σ_s cos φ/(ρgD) bağıntısıyla tutarlılığını gösteriniz.
= n = 5, k = 3 ⇒ 2 grup. Tekrarlanan D, ρ, g: Π₁ = h/D, Π₂ = σ_s/(ρgD²) (Bond sayısının tersi). h/D = f(σ_s/(ρgD²)). Analitik çözüm h/D = 4cos φ·σ_s/(ρgD²) bu ilişkinin doğrusal özel hâlidir (f(x) = 4cos φ·x). Puanlama: gruplar 3, ilişki 2, tutarlılık 1. {{neden: Değişken sayısı n ve temel boyut sayısı k değerlerini belirle ¦ Buckingham Pi teoremiyle boyutsuz grup sayısını bul ¦ Tekrarlanan D, ρ, g ile iki Π grubunu oluştur ¦ İki boyutsuz grup arasındaki fonksiyonel ilişkiyi yaz}}
> Temas açısı boyutsuz olduğundan ayrı bir parametre olarak eklenebilir.

? klasik
Bir rüzgâr tünelinde 1:4 ölçekli otomobil modeli denenecektir; prototip 25 m/s hızla gitmektedir. (a) Aynı havada Reynolds benzerliği için gerekli model hızını bulunuz ve sakıncasını tartışınız. (b) Model su tünelinde denenirse hız ne olmalıdır? (c) Su tünelinde 500 N ölçülürse prototip kuvveti nedir? (ν_hava = 1,5×10⁻⁵, ν_su = 1×10⁻⁶ m²/s; ρ_hava = 1,2, ρ_su = 1000 kg/m³)
= (a) V_m = 25·4 = 100 m/s; Ma ≈ 0,29, sıkıştırılabilirlik etkileri başlar ve tünel çok güç ister. (b) V_m = 25·4·(1/15) ≈ 6,67 m/s. (c) F_p = 500·(1,2/1000)·(25/6,67)²·16 ≈ 135 N. Puanlama: (a) 2, (b) 2, (c) 2. {{neden: Reynolds eşitliğinde uzunluk ve kinematik viskozite oranlarını uygula ¦ Sürükleme katsayısı eşitliğinden prototip kuvvetini çek}}
> Pratikte genellikle Reynolds bağımsızlığına güvenilir.

? klasik
1:20 ölçekli bir dolusavak modelinde prototip debisi 100 m³/s'dir. Froude benzerliğiyle model debisini, modelde 1 dakika süren bir olayın prototip süresini ve modelde ölçülen 50 N'luk bir kuvvetin prototip karşılığını bulunuz. Viskoz etkilerin ihmal edilebilirliğini nasıl denetlersiniz?
= Q_m = 100/20^2,5 ≈ 0,0559 m³/s. t_p = 1·√20 ≈ 4,47 dk. F_p = 50·20³ = 400 000 N = 400 kN. Denetim: modeldeki Reynolds sayısı (örneğin savak üzerindeki derinlik ve hızla) hesaplanır; yeterince büyükse (türbülanslı) viskoz etkiler ve yüzey gerilimi (Weber) ihmal edilebilir; çok küçük modellerde ölçek etkileri hataya yol açar. Puanlama: debi 1,5, zaman 1,5, kuvvet 1,5, denetim 1,5. {{neden: Froude debi ölçeğini uygulayarak model debisini bul ¦ Froude zaman ölçeğini uygulayarak prototip süresini bul ¦ Froude kuvvet ölçeğini uygulayarak prototip kuvvetini bul}}
> Hidrolik modeller genellikle 1:20–1:100 arasında seçilir.
