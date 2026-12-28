# Boyut Analizi ve Benzerlik

Bir uçak, gemi ya da baraj dolusavağı tasarlanırken gerçek boyutlarda deney yapmak çoğu zaman olanaksız ya da çok pahalıdır.
Bunun yerine küçük bir **model** üzerinde deney yapılır ve sonuçlar gerçek yapıya (**prototip**) aktarılır. Bu aktarmanın kurallarını
**boyut analizi** ve **benzerlik** verir. Boyut analizi ayrıca bir fiziksel olayı etkileyen değişken sayısını azaltır, deney
sayısını büyük ölçüde düşürür ve sonuçların evrensel bir biçimde sunulmasını sağlar. Bu hafta boyutsal homojenlik ilkesinden başlayarak
Buckingham Pi teoremini, akışkanlar mekaniğindeki önemli boyutsuz sayıları ve model deneylerinin ölçekleme kurallarını öğreniyoruz.

## 1. Boyutsal homojenlik ve boyutsuzlaştırma

1. haftada gördüğümüz gibi fiziksel bir denklemin her terimi aynı boyutta olmalıdır. Bir denklemin terimlerini uygun ölçeklere bölerek
**boyutsuz** hâle getirmek mümkündür. Örneğin serbest düşen bir cisim için z = z₀ + V₀t − gt²/2 denklemi, z* = z/z₀ ve t* = V₀t/z₀
tanımlarıyla

z* = 1 + t* − t*²/(2Fr²),  Fr² = V₀²/(gz₀) {{neden: Boyutsuz konum ve zaman değişkenleriyle hareket denklemini düzenle}}

biçimini alır. Başlangıçta beş değişken (z, z₀, V₀, t, g) varken boyutsuz biçimde yalnızca üç büyüklük (z*, t*, Fr) kalır. Fr aynı olan
iki deney aynı boyutsuz eğriyi verir. Boyutsuzlaştırmanın gücü budur.

## 2. Buckingham Pi teoremi

### 2.1 İfade

Bir fiziksel olay n değişkenle tanımlanıyorsa ve bu değişkenlerde k temel boyut (M, L, t, T, …) bulunuyorsa, olay **n − k**
bağımsız boyutsuz grupla (Π gruplarıyla) ifade edilebilir:

Π₁ = f(Π₂, Π₃, …, Π_{n−k}) {{neden: Buckingham Pi teoremiyle boyutsuz gruplar arasındaki bağıntıyı yaz}}

(Bazı durumlarda j = k yerine daha küçük bir sayı alınır; tekrarlanan değişkenler hiçbir boyutsuz grup oluşturmamalıdır.)

### 2.2 Tekrarlanan değişkenler yöntemi

1. **Değişkenleri listeleyin:** Bağımlı değişken ve onu etkileyen tüm bağımsız değişkenler. n'yi belirleyin.
2. **Boyutlarını yazın** (M, L, t tabanında). k'yi belirleyin.
3. **j = k tekrarlanan değişken seçin.** Bunlar birlikte tüm temel boyutları içermeli, kendi aralarında boyutsuz bir grup oluşturmamalı ve bağımlı değişkeni içermemelidir. Genellikle bir uzunluk (D, L), bir hız (V) ve bir akışkan özelliği (ρ) seçilir.
4. **Π gruplarını oluşturun:** Kalan her değişkeni tekrarlanan değişkenlerin bilinmeyen üsleriyle çarpıp boyutsuz olacak üsleri bulun.
5. **Grupları denetleyin** ve tanınan boyutsuz sayılara (Re, Fr, Eu, …) dönüştürün. Π gruplarının kuvvetleri, terslerleri ve çarpımları da boyutsuzdur.
6. **Son ilişkiyi yazın:** Π₁ = f(Π₂, …). {{neden: -}}

### 2.3 Örnek: Küreye etkiyen sürükleme kuvveti

Bir sıvıda V hızıyla hareket eden D çaplı pürüzsüz bir küreye etkiyen sürükleme kuvveti F_D; ρ ve μ'ye bağlıdır.
- Değişkenler: F_D, V, D, ρ, μ ⇒ n = 5. {{neden:  ¦ Problemi etkileyen toplam fiziksel değişken sayısını say}}
- Boyutlar: F_D {M L t⁻²}, V {L t⁻¹}, D {L}, ρ {M L⁻³}, μ {M L⁻¹ t⁻¹} ⇒ k = 3. {{neden:  ¦ Bağımsız temel boyut sayısını belirle}}
- Π sayısı: 5 − 3 = 2. Tekrarlanan değişkenler: V, D, ρ.
- Π₁ = F_D V^a D^b ρ^c. M: 1 + c = 0 ⇒ c = −1. t: −2 − a = 0 ⇒ a = −2. L: 1 + a + b − 3c = 0 ⇒ 1 − 2 + b + 3 = 0 ⇒ b = −2. Π₁ = **F_D/(ρV²D²)**. {{neden: Tekrarlanan değişkenlerle ilk boyutsuz grubu üsler cinsinden kur ¦ Kütle boyutunun toplam üssünü sıfıra eşitle ¦ c değerini bul ve zaman boyutunun üssünü sıfıra eşitle ¦ Zaman denkleminden a üssünü çöz ¦ Uzunluk boyutunun toplam üssünü sıfıra eşitle ¦ Bulunan a ve c değerlerini uzunluk denkleminde yerine koy ¦ Uzunluk denkleminden b üssünü çöz ¦ Bulunan üsleri ilk boyutsuz grupta yerine yaz}}
- Π₂ = μ V^a D^b ρ^c. M: 1 + c = 0 ⇒ c = −1. t: −1 − a = 0 ⇒ a = −1. L: −1 + a + b − 3c = 0 ⇒ −1 − 1 + b + 3 = 0 ⇒ b = −1. Π₂ = μ/(ρVD) = **1/Re**. {{neden: Viskozite ve tekrarlanan değişkenlerle ikinci boyutsuz grubu kur ¦ Kütle boyutunun toplam üssünü sıfıra eşitle ¦ c değerini bul ve zaman boyutunun üssünü sıfıra eşitle ¦ Zaman denkleminden a üssünü çöz ¦ Uzunluk boyutunun toplam üssünü sıfıra eşitle ¦ Bulunan a ve c değerlerini uzunluk denkleminde yerine koy ¦ Uzunluk denkleminden b üssünü çöz ¦ Üsleri yerine yaz ve Reynolds sayısının tersi olarak tanı}}
- Sonuç: **F_D/(ρV²D²) = f(Re)**. Beş değişkenli bir problem, iki boyutsuz grup arasındaki tek bir eğriye indirgenir. Sürükleme katsayısı C_D = F_D/(½ρV²A) bu ilişkinin standart biçimidir (14. hafta).

### 2.4 Örnek: Boruda basınç düşüşü

Tam gelişmiş boru akışında basınç düşüşü ΔP; V, D, L, ρ, μ ve çeper pürüzlülüğü ε'ye bağlıdır. n = 7, k = 3 ⇒ 4 Π grubu: {{neden: Toplam değişken ve temel boyut sayılarını belirle ¦ Buckingham Pi kuralıyla boyutsuz grup sayısını çıkar}}

**ΔP/(ρV²) = f(Re, L/D, ε/D)** {{neden: Oluşturulan dört boyutsuz grubu fonksiyonel ilişkiyle bağla}}

Basınç düşüşünün L ile doğru orantılı olduğu bilindiğinden bu ilişki ΔP/(ρV²/2) = f(Re, ε/D)·(L/D) biçiminde yazılır ve **Darcy sürtünme
katsayısı f** tanımlanır. Moody diyagramı (13. hafta) bu iki boyutsuz grubun grafiğidir.

### 2.5 Örnek: Sarkacın periyodu

Basit bir sarkacın periyodu T'nin ip boyu L, kütle m ve g'ye bağlı olduğunu varsayalım. n = 4 (T, L, m, g), k = 3 (M, L, t).
Ancak m, M boyutunu içeren tek değişkendir; boyutsuz bir grupta yer alamaz. Bu durumda tek grup **T√(g/L)** = sabit bulunur:
periyot kütleden bağımsızdır ve √(L/g) ile orantılıdır. Boyut analizi sabitin değerini (2π) vermez; bu değer deneyle ya da analizle bulunur.

## 3. Akışkanlar mekaniğinde önemli boyutsuz sayılar

| Sayı | Tanım | Fiziksel anlamı |
|---|---|---|
| Reynolds, Re | ρVL/μ = VL/ν | Atalet kuvveti / viskoz kuvvet |
| Froude, Fr | V/√(gL) | Atalet kuvveti / yerçekimi kuvveti (serbest yüzeyli akış) |
| Euler, Eu | ΔP/(ρV²) | Basınç kuvveti / atalet kuvveti |
| Basınç katsayısı, C_p | (P − P∞)/(½ρV²) | Euler sayısının yaygın biçimi |
| Kavitasyon sayısı, Ca | (P − P_v)/(½ρV²) | Kavitasyona yatkınlık |
| Mach, Ma | V/c | Atalet / sıkıştırılabilirlik (akış hızı / ses hızı) |
| Weber, We | ρV²L/σ_s | Atalet kuvveti / yüzey gerilimi kuvveti |
| Strouhal, St | fL/V | Salınım frekansı / akış hızı ölçeği (girdap kopması) |
| Sürükleme katsayısı, C_D | F_D/(½ρV²A) | Boyutsuz sürükleme kuvveti |
| Sürtünme katsayısı, f | ΔP/((L/D)·½ρV²) | Boyutsuz boru kaybı |

Hangi sayının önemli olduğu probleme bağlıdır: borularda Re, gemilerde ve açık kanallarda Fr, yüksek hızlı uçuşta Ma, damla ve
püskürtmede We, pervanelerde kavitasyon sayısı belirleyicidir.

## 4. Benzerlik

Model deneylerinden prototip hakkında güvenilir sonuç çıkarmak için üç tür benzerlik gerekir:

- **Geometrik benzerlik:** Modelin tüm uzunlukları prototipinkilerle aynı ölçek oranındadır: L_m/L_p = λ (ölçek). Açılar aynıdır; ideal olarak yüzey pürüzlülüğü de ölçeklenmelidir.
- **Kinematik benzerlik:** Karşılıklı noktalardaki hızlar aynı oranda ve aynı yöndedir; akım çizgisi desenleri benzerdir.
- **Dinamik benzerlik:** Karşılıklı noktalardaki tüm kuvvetlerin oranları aynıdır. Bu, ilgili bütün bağımsız Π gruplarının model ve prototipte eşit olmasıyla sağlanır.

Tam benzerlik sağlanırsa bağımlı Π grubu da eşit olur: örneğin Re_m = Re_p ise (C_D)_m = (C_D)_p ve prototip kuvveti

**F_p = F_m (ρ_p/ρ_m)(V_p/V_m)²(L_p/L_m)²** {{neden: Dinamik benzerlikte model ve prototip kuvvet katsayılarını eşitle}}

olarak bulunur.

### 4.1 Reynolds benzerliği

Viskoz etkilerin baskın olduğu, serbest yüzeysiz akışlarda (borular, tamamen batık cisimler, düşük hızlı aerodinamik) Re eşitlenir:

V_m L_m/ν_m = V_p L_p/ν_p ⇒ **V_m = V_p (L_p/L_m)(ν_m/ν_p)** {{neden: Model ve prototip için Reynolds sayılarını eşitle ¦ Eşitlikten model hızı V_m'yi yalnız bırak}}

**Örnek:** 1:4 ölçekli bir otomobil modeli, prototipin 25 m/s (90 km/h) hızına karşılık gelecek biçimde aynı havada denenecek.
V_m = 25·4 = **100 m/s** gerekir. Bu hızda Ma ≈ 100/340 ≈ 0,29 olur; sıkıştırılabilirlik etkileri sınıra yaklaşır ve rüzgâr tüneli pahalılaşır.
Model su tünelinde denenirse (ν_su ≈ 1×10⁻⁶, ν_hava ≈ 1,5×10⁻⁵ m²/s): V_m = 25·4·(1×10⁻⁶/1,5×10⁻⁵) ≈ **6,67 m/s** yeterlidir.
Su tünelinde modele 500 N sürükleme ölçülürse prototip kuvveti F_p = 500·(1,2/1000)·(25/6,67)²·4² ≈ **135 N** bulunur. {{neden: Aynı akışkanda viskozite oranı sadeleşince ölçek oranıyla hızı çarp ¦ Reynolds benzerliği bağıntısında su ve hava kinematik viskozitelerini yerine koy}}

Not: Aynı akışkan kullanılarak Re eşitlenirse ρV²L² çarpımı korunur ve model ile prototip kuvvetleri eşit çıkar.

### 4.2 Froude benzerliği

Serbest yüzeyli akışlarda (gemi dalga direnci, dolusavak, nehir modeli) yerçekimi baskındır ve Fr eşitlenir:

V_m/√(gL_m) = V_p/√(gL_p) ⇒ **V_m = V_p √(L_m/L_p)** {{neden: Model ve prototip için Froude sayılarını eşitle ¦ Yerçekimi ivmesini sadeleştirip model hızı V_m'yi çek}}

Froude benzerliğinde ölçekler (λ = L_m/L_p, aynı g):
- Hız: λ^(1/2); zaman: λ^(1/2); debi: λ^(5/2); kuvvet (aynı yoğunluk): λ³; güç: λ^(7/2).

**Örnek (gemi):** 1:25 ölçekli bir gemi modeli, 10 m/s ile seyreden prototipi temsil etmek için V_m = 10/√25 = **2 m/s** ile çekilir.
Aynı su kullanılırsa kuvvet oranı 25³ = 15 625, güç oranı 25^3,5 ≈ 78 125'tir.

**Örnek (dolusavak):** 1:20 ölçekli bir dolusavak modelinde prototip debisi 100 m³/s ise model debisi 100/20^2,5 ≈ **0,0559 m³/s**
(≈ 56 L/s) olur. Modelde 1 dakikada gerçekleşen bir olay prototipte √20 ≈ 4,47 dakikaya karşılık gelir.

### 4.3 Eksik benzerlik

Bazı durumlarda birden fazla Π grubunu aynı anda eşitlemek olanaksızdır. Örneğin bir gemi modelinde hem Fr hem Re eşitlenmek istense,
su ile aynı ölçekte V_m = V_p√λ (Froude) ve V_m = V_p/λ (Reynolds) koşulları ancak λ = 1'de birlikte sağlanır. Bu durumda:
- Dalga direnci Froude benzerliğiyle modelden ölçeklenir.
- Sürtünme direnci, ampirik düz levha bağıntılarıyla ayrıca hesaplanır (Froude yöntemi).

Benzer biçimde büyük nehir modellerinde düşey ölçek yatay ölçekten büyük seçilerek (çarpık model) viskoz etkilerin aşırı büyümesi önlenir.
Rüzgâr tünellerinde ise yüksek Re'de C_D'nin Re'den bağımsız hâle gelmesinden (Reynolds bağımsızlığı) yararlanılır: model Re yeterince
büyükse eksik Re benzerliği kabul edilebilir hata verir.

## 5. Deney verilerinin sunumu

Boyut analizi deney sayısını azaltır. Örneğin küre sürüklemesinde dört bağımsız değişkenin (V, D, ρ, μ) her biri için beş değer denenecek olsa 5⁴ = 625 deney
gerekirdi; boyutsuz biçimde yalnızca Re değiştirilerek C_D–Re eğrisi birkaç deneyle elde edilir ve bu eğri her akışkan, her çap ve her hız
için geçerlidir. Bu nedenle akışkanlar mekaniği verileri (Moody diyagramı, C_D eğrileri, pompa karakteristikleri) daima boyutsuz sunulur.

## 6. Sık yapılan hatalar

- Bağımlı değişkeni tekrarlanan değişken olarak seçmek.
- Tekrarlanan değişkenlerin tüm temel boyutları kapsamaması ya da kendi aralarında boyutsuz grup oluşturması (örneğin hem D hem L seçmek).
- Önemli bir değişkeni listeden atlamak: boyut analizi yalnızca listelenen değişkenlerle çalışır, eksik değişkeni fark etmez.
- Froude ölçeklemesinde hızı λ ile çarpmak: hız ölçeği √λ'dir.
- Reynolds benzerliğinde model ve prototip akışkanlarının viskozite farkını unutmak.

## 7. Ek çözümlü örnekler

### Örnek A: Pervane deneyi

Bir pervanenin itme kuvveti T'nin ρ, ilerleme hızı V, çap D ve devir sayısı n'ye (dev/s) bağlı olduğu kabul edilsin (viskoz etkiler ihmal). n = 5, k = 3 ⇒ 2 grup. Tekrarlanan değişkenler ρ, n, D seçilirse {{neden: Değişken ve temel boyut sayılarını belirle ¦ Buckingham Pi teoremine göre farkı alarak grup sayısını bul}}

C_T = T/(ρn²D⁴), J = V/(nD) (ilerleme oranı)

Çapı 0,3 m olan bir model pervane 40 dev/s ile ve 6 m/s ilerleme hızında 150 N itme üretiyor. Aynı akışkanda çalışan, çapı 1,5 m olan benzer bir prototip pervane 10 dev/s ile döndürülecektir.

J = 6/(40·0,3) = 0,5 ⇒ V_p = J n_p D_p = 0,5·10·1,5 = **7,5 m/s** {{neden: Model verileriyle boyutsuz ilerleme oranını bul ¦ İlerleme oranı eşitliğinden prototip hızını çek}}

C_T eşitliği: T_p = T_m (n_p/n_m)²(D_p/D_m)⁴ = 150·(1/4)²·5⁴ ≈ **5859 N** {{neden: Aynı akışkanda itme katsayılarını eşitleyip prototip itmesini çek}}

### Örnek B: Damla parçalanması ve Weber sayısı

Çapı 2 mm olan bir su damlası (σ_s = 0,073 N/m) havaya göre 5 m/s bağıl hızla hareket ediyor. Weber sayısı, damlanın yoğunluğu esas alınarak

We = ρV²D/σ_s = 1000·25·0,002/0,073 ≈ **685** {{neden: Weber sayısı tanımında su yoğunluğuyla verilenleri yerine koy}}

Hava yoğunluğu esas alınırsa We_hava = 1,2·25·0,002/0,073 ≈ 0,82 bulunur. Damla parçalanması için kullanılan Weber sayısı genellikle çevre akışkanın (havanın) yoğunluğuyla tanımlanır ve bu değer 10 civarını aştığında parçalanma beklenir. Bu örnek, aynı boyutsuz sayının farklı tanımlarının çok farklı sayısal değerler verebileceğini gösterir; bir tablo kullanılırken tanım mutlaka kontrol edilmelidir. {{neden: -}}

### Örnek C: Bina modelinde Reynolds bağımsızlığı

1:100 ölçekli bir bina modeli rüzgâr tünelinde (aynı hava) deneniyor. Prototip rüzgâr hızı 20 m/s ise Reynolds benzerliği V_m = 2000 m/s gerektirir; bu ses hızının çok üstündedir ve olanaksızdır. Ancak keskin köşeli cisimlerde akış ayrılma noktaları geometri tarafından belirlendiğinden, Re yeterince büyük olduğunda (yaklaşık 10⁴'ün üstü) basınç katsayıları Re'den neredeyse bağımsızdır. Bu nedenle model 20 m/s civarında denenir ve ölçülen basınç katsayısı C_p = (P − P_∞)/(½ρV²) doğrudan prototipe aktarılır. Bu yaklaşım rüzgâr mühendisliğinde yaygın olarak kullanılır.

### Örnek D: Vananın Euler sayısıyla ölçeklenmesi

Bir vana modelinde 2 m/s ortalama hızda 20 kPa basınç kaybı ölçülüyor. Reynolds sayısı yeterince büyük ve kayıp katsayısı Re'den bağımsız kabul edilirse Euler sayısı Eu = ΔP/(ρV²) sabittir. Aynı akışkanla 4 m/s hızda

ΔP = 20·(4/2)² = **80 kPa** {{neden: Aynı akışkanda Euler sayısı eşitliğinden basınç düşüşünü ölçekle}}

Hız iki katına çıkınca kayıp dört katına çıkar. Bu ölçekleme yalnızca kavitasyon oluşmadığı sürece geçerlidir; düşük basınçlı bölgelerde buhar oluşursa kavitasyon sayısı da eşitlenmelidir.

### Örnek E: Mach benzerliği

Ma = 0,8 ile uçan bir uçağın modeli, hava sıcaklığı 250 K olan bir rüzgâr tünelinde denenecektir. Sıkıştırılabilirlik etkilerinin benzer olması için Mach sayıları eşitlenir. Tüneldeki ses hızı c = √(kRT) = √(1,4·287·250) ≈ 316,9 m/s'dir; gerekli tünel hızı

V_m = Ma·c = 0,8·316,9 ≈ **254 m/s** {{neden: Mach sayısı tanımından model akış hızını çek}}

Bu hızda küçük bir modelin Reynolds sayısı prototipinkinden çok küçük kalır; yüksek hız tünellerinde bu nedenle basınçlandırılmış ya da soğutulmuş gaz kullanılarak Re de artırılmaya çalışılır.

> 💡 Boyut analizinin gücü, deney sonuçlarının genelleştirilebilmesindedir. Bir model deneyinden elde edilen boyutsuz katsayı, benzerlik koşulları sağlandığı sürece farklı boyut, hız ve akışkandaki her prototip için geçerlidir. Benzerlik tam sağlanamıyorsa hangi etkinin baskın olduğu belirlenir ve diğer etkiler ayrı bağıntılarla düzeltilir.

## Özet

- Buckingham Pi: n değişken, k temel boyut ⇒ n − k boyutsuz grup. Tekrarlanan değişkenler yöntemiyle bulunur.
- Küre sürüklemesi: F_D/(ρV²D²) = f(Re); boru kaybı: ΔP/(ρV²) = f(Re, L/D, ε/D). {{neden: -}}
- Re (atalet/viskoz), Fr (atalet/yerçekimi), Eu (basınç/atalet), Ma (hız/ses hızı), We (atalet/yüzey gerilimi), St (salınım).
- Benzerlik: geometrik, kinematik, dinamik. Dinamik benzerlik için bağımsız Π grupları eşitlenir.
- Reynolds benzerliği: V_m = V_p(L_p/L_m)(ν_m/ν_p). Froude benzerliği: V_m = V_p√(L_m/L_p); debi λ^2,5, kuvvet λ³. {{neden: -}}
- Eksik benzerlikte baskın etki eşitlenir, diğerleri düzeltmeyle hesaplanır.

## Sınavda nasıl çıkar?

- Verilen bir değişken listesi için Π gruplarının tekrarlanan değişkenler yöntemiyle türetilmesi.
- Boyutsuz sayıların tanımı ve fiziksel anlamı; hangi problemde hangisinin önemli olduğu.
- Rüzgâr/su tüneli model hızı ve prototip kuvveti (Reynolds benzerliği).
- Gemi ve dolusavak modellerinde hız, debi, zaman ve kuvvet ölçeklemesi (Froude benzerliği).
- Eksik benzerliğin nedenleri ve çözüm yolları.
