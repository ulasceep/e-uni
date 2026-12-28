# İnterpolasyon I: Lagrange ve Newton Bölünmüş Farklar

Mühendislikte veriler çoğu zaman tablo halinde gelir: buhar tablolarındaki özgül hacimler, bir malzemenin farklı
sıcaklıklardaki yoğunluğu, bir deneyde belirli anlarda ölçülen konumlar… Tabloda olmayan bir ara değer gerektiğinde,
noktaların **tam üzerinden geçen** bir fonksiyon kurup o noktada değerlendiririz. Bu işleme **interpolasyon** denir. En
yaygın seçim polinomdur; çünkü polinomların hesaplanması, türevinin ve integralinin alınması kolaydır. Bu hafta aynı
interpolasyon polinomunu iki farklı biçimde yazmayı öğreneceğiz: **Lagrange** ve **Newton bölünmüş farklar**.

## 1. İnterpolasyon problemi ve teklik

n + 1 nokta (x₀, f₀), (x₁, f₁), …, (xₙ, fₙ) verilsin; xᵢ'ler birbirinden farklı olsun. Bu noktaların hepsinden geçen
**en fazla n. dereceden tek bir polinom** vardır:

pₙ(x) = a₀ + a₁x + … + aₙxⁿ, pₙ(xᵢ) = fᵢ (i = 0, …, n) {{neden: Tüm veri noktalarından geçen tek n. derece polinomu tanımla}}

Teklik sonucu önemlidir: Lagrange, Newton ya da katsayıları doğrudan çözmek, hepsi **aynı polinomu** farklı biçimlerde
yazar. Katsayıları doğrudan bulmak n + 1 bilinmeyenli bir lineer sistem (Vandermonde sistemi) çözmeyi gerektirir; bu
matris yüksek dereceler için çok kötü koşulludur (7. hafta). Lagrange ve Newton biçimleri bu sistemi çözmeden polinomu
kurar.

**İnterpolasyon ve ekstrapolasyon**: Tahmin edilen nokta veri aralığının (en küçük ve en büyük xᵢ'nin) **içindeyse**
interpolasyon, **dışındaysa ekstrapolasyon** yapılmış olur. Ekstrapolasyon çok risklidir; polinom veri aralığının dışında
hızla gerçek fonksiyondan uzaklaşabilir.

## 2. Doğrusal interpolasyon

İki nokta arasından geçen doğru:

**f₁(x) = f(x₀) + [(f(x₁) − f(x₀))/(x₁ − x₀)]·(x − x₀)** {{neden: İki nokta arasındaki doğru eğimini kullanarak doğrusal yaklaşımı kur}}

Köşeli parantez içindeki ifade, iki nokta arasındaki eğimdir (birinci bölünmüş fark).

**Örnek.** ln 1 = 0 ve ln 4 = 1,386294 kullanarak ln 2'yi tahmin edelim:

f₁(2) = 0 + (1,386294 − 0)/(4 − 1)·(2 − 1) = **0,462098** {{neden: Verilen uç değerleri doğrusal interpolasyon formülünde yerine koy}}

Gerçek değer ln 2 = 0,693147; bağıl hata %33,3. Aralık daha dar seçilseydi (ör. ln 1 ve ln 3) hata azalırdı.
ln x içbükey (konkav) bir fonksiyon olduğundan doğru, eğrinin altında kalır ve tahmin düşük çıkar.

## 3. Karesel interpolasyon

Üç nokta kullanılırsa eğrilik de hesaba katılır. Newton biçiminde:

f₂(x) = b₀ + b₁(x − x₀) + b₂(x − x₀)(x − x₁) {{neden: İkinci derece Newton biçiminde karesel interpolasyon polinomunu yaz}}

x = x₀ konarak b₀ = f(x₀); x = x₁ konarak b₁ = [f(x₁) − f(x₀)]/(x₁ − x₀); x = x₂ konarak {{neden: -}}

b₂ = { [f(x₂) − f(x₁)]/(x₂ − x₁) − [f(x₁) − f(x₀)]/(x₁ − x₀) } / (x₂ − x₀) {{neden: İki ardışık eğim arasındaki farkı aralığa bölerek b₂ katsayısını çek}}

bulunur. b₂, birinci farkların farkıdır ve eğriliği temsil eder.

**Örnek.** x₀ = 1, x₁ = 4, x₂ = 6 (ln 6 = 1,791759): {{neden: -}}

- b₀ = 0 {{neden: İlk noktanın fonksiyon değerini b₀ katsayısı olarak al}}
- b₁ = 0,462098 {{neden: Önceki doğrusal eğimi b₁ katsayısı olarak kullan}}
- b₂ = [(1,791759 − 1,386294)/2 − 0,462098]/(6 − 1) = (0,202733 − 0,462098)/5 = −0,051873 {{neden: İkinci bölünmüş fark formülünde değerleri yerine koyarak b₂ katsayısını bul}}

f₂(2) = 0 + 0,462098·1 − 0,051873·(1)(−2) = **0,565844**. Bağıl hata %18,4'e indi. Eğrilik terimi tahmini gerçek değere
doğru yukarı çekmiştir. {{neden: Bulunan b₀, b₁, b₂ katsayılarını karesel polinomda yerine koy}}

## 4. Newton bölünmüş farklar

Yukarıdaki yapı genelleştirilir. **Bölünmüş farklar** özyinelemeli olarak tanımlanır:

- f[xᵢ] = f(xᵢ) {{neden: Sıfırıncı bölünmüş fark doğrudan fonksiyon değerine eşittir}}
- f[xᵢ, xⱼ] = (f[xᵢ] − f[xⱼ])/(xᵢ − xⱼ) {{neden: İki nokta arasındaki fonksiyon farkını x farkına böl}}
- f[xᵢ, xⱼ, xₖ] = (f[xᵢ, xⱼ] − f[xⱼ, xₖ])/(xᵢ − xₖ) {{neden: Ardışık birinci bölünmüş farkların farkını uç x farkına böl}}
- f[xₙ, …, x₀] = (f[xₙ, …, x₁] − f[xₙ₋₁, …, x₀])/(xₙ − x₀) {{neden: Önceki mertebe farkların farkını en uç x değerleri farkına böl}}

**Newton interpolasyon polinomu**:

**fₙ(x) = f[x₀] + f[x₁, x₀](x − x₀) + f[x₂, x₁, x₀](x − x₀)(x − x₁) + … + f[xₙ, …, x₀](x − x₀)…(x − xₙ₋₁)** {{neden: Bölünmüş farkları katsayı alarak genel Newton polinomunu kur}}

### Bölünmüş farklar tablosu

**Örnek.** ln 2'yi dört noktayla tahmin edelim: x = 1, 4, 6, 5.

| i | xᵢ | f[xᵢ] | 1. fark | 2. fark | 3. fark |
|---|---|---|---|---|---|
| 0 | 1 | 0 | 0,4620981 | −0,0518731 | 0,0078655 |
| 1 | 4 | 1,3862944 | 0,2027326 | −0,0204110 | |
| 2 | 6 | 1,7917595 | 0,1823216 | | |
| 3 | 5 | 1,6094379 | | | |

Tablonun ilk satırı polinomun katsayılarıdır. Örneğin 2. fark sütununun ikinci elemanı:
f[x₃, x₂, x₁] = (0,1823216 − 0,2027326)/(5 − 4) = −0,0204110. 3. fark: (−0,0204110 − (−0,0518731))/(5 − 1) = 0,0078655. {{neden: Ardışık birinci farkların farkını ilgili uç x farkına böl ¦ İkinci farkların farkını en uç x değerleri farkına böl}}

f₃(2) = 0 + 0,4620981(1) − 0,0518731(1)(−2) + 0,0078655(1)(−2)(−4) = 0,4620981 + 0,1037462 + 0,0629240 = **0,6287686** {{neden: Tablonun ilk satırındaki katsayıları üçüncü derece Newton polinomunda yerine koy}}

Bağıl hata %9,3. Her yeni nokta tahmini iyileştirmiştir: 0,462 → 0,566 → 0,629.

### Newton biçiminin avantajları

1. **Yeni nokta eklemek kolaydır**: Tabloya bir satır ve bir köşegen eklenir; önceki katsayılar değişmez. Derece bir
   artırılırken yalnızca yeni bir terim eklenir.
2. **Hata tahmini**: Bir sonraki terim, mevcut polinomun hatasının iyi bir tahminidir.
3. Noktaların **sıralı ya da eşit aralıklı olması gerekmez** (örnekte 1, 4, 6, 5).
4. Polinom iç içe (Horner benzeri) biçimde verimli hesaplanır.

## 5. Lagrange interpolasyon polinomu

Lagrange biçiminde polinom, verilen fᵢ değerlerinin ağırlıklı toplamıdır:

**fₙ(x) = Σᵢ₌₀ⁿ Lᵢ(x)·f(xᵢ)**, **Lᵢ(x) = Πⱼ≠ᵢ (x − xⱼ)/(xᵢ − xⱼ)** {{neden: Her veri noktasını kendi Lagrange temel polinomuyla ağırlıklandırıp topla}}

Her Lᵢ(x) bir **temel polinomdur**: x = xᵢ'de 1, diğer bütün düğümlerde 0 değerini alır. Bu yüzden toplam, her düğümde
tam olarak fᵢ'yi verir. Ayrıca ΣLᵢ(x) = 1'dir (sabit fonksiyon kesin olarak interpole edilir).

### Doğrusal ve karesel Lagrange

- Doğrusal: f₁(x) = [(x − x₁)/(x₀ − x₁)]f(x₀) + [(x − x₀)/(x₁ − x₀)]f(x₁) {{neden: İki nokta için Lagrange toplamını açık biçimde yaz}}
- Karesel: f₂(x) = [(x − x₁)(x − x₂)]/[(x₀ − x₁)(x₀ − x₂)]·f₀ + [(x − x₀)(x − x₂)]/[(x₁ − x₀)(x₁ − x₂)]·f₁ + [(x − x₀)(x − x₁)]/[(x₂ − x₀)(x₂ − x₁)]·f₂ {{neden: Üç nokta için Lagrange toplamını açık biçimde yaz}}

### Çözümlü örnek

(1, 2), (2, 3), (4, 11) noktalarından geçen polinomun x = 3'teki değeri:

- L₀(3) = (3 − 2)(3 − 4)/[(1 − 2)(1 − 4)] = (1)(−1)/(3) = −1/3 {{neden: İlk temel polinom L₀ için diğer düğümleri çarpanlara yerleştir}}
- L₁(3) = (3 − 1)(3 − 4)/[(2 − 1)(2 − 4)] = (2)(−1)/(−2) = 1 {{neden: İkinci temel polinom L₁ için diğer düğümleri çarpanlara yerleştir}}
- L₂(3) = (3 − 1)(3 − 2)/[(4 − 1)(4 − 2)] = 2/6 = 1/3 {{neden: Üçüncü temel polinom L₂ için diğer düğümleri çarpanlara yerleştir}}

f₂(3) = (−1/3)·2 + 1·3 + (1/3)·11 = −0,6667 + 3 + 3,6667 = **6**. Kontrol: L₀ + L₁ + L₂ = 1 ✓. Polinomun kendisi
x² − 2x + 3'tür ve gerçekten 9 − 6 + 3 = 6 verir. {{neden: Lagrange ağırlıklarını ilgili fonksiyon değerleriyle çarpıp topla ¦ Temel polinomların toplamının bir ettiğini kontrol et ¦ }}

Aynı ln 2 örneğinde (x = 1, 4, 6, 5) Lagrange katsayıları L = (0,4; 2,0; 0,6; −2,0) olup
0,4·0 + 2·1,386294 + 0,6·1,791759 − 2·1,609438 = **0,628769** verir; Newton ile aynı sonuç (teklik).

### Lagrange ve Newton karşılaştırması

| Özellik | Lagrange | Newton |
|---|---|---|
| Kurulum | Doğrudan formül, tablo gerekmez | Bölünmüş farklar tablosu |
| Yeni nokta ekleme | Bütün Lᵢ yeniden hesaplanır | Yalnızca bir terim eklenir |
| Hata tahmini | Doğrudan vermez | Sonraki terimle kolay |
| Aynı x'ler, farklı f'ler | Lᵢ(x) bir kez hesaplanır, tekrar kullanılır | Her f için tablo yeniden |
| Teorik çalışma | Çok uygun (türetmeler) | Hesap için uygun |

Lagrange biçimi, aynı x düğümlerinde farklı veri kümeleri (ör. farklı deneylerin ölçümleri) için tek tek ağırlıklar
hesaplanıp yeniden kullanılacaksa ve sayısal integral/türev formüllerinin türetilmesinde çok kullanışlıdır.

## 6. İnterpolasyon hatası

f yeterince türevlenebilir ise n. dereceden interpolasyon polinomunun hatası:

**Rₙ(x) = f(x) − fₙ(x) = [f⁽ⁿ⁺¹⁾(ξ)/(n + 1)!]·(x − x₀)(x − x₁)…(x − xₙ)** {{neden: İnterpolasyon kesme hatasını yüksek türev ve düğüm çarpımıyla ifade et}}

ξ, veri noktaları ve x'i içeren aralıkta bir noktadır. Bu formül Taylor kalanına benzer. Pratik sonuçlar:

1. Fonksiyon türevleri küçük (düzgün) ise hata küçüktür.
2. Çarpım (x − x₀)…(x − xₙ), x düğümlerden uzaklaştıkça hızla büyür; bu yüzden **x'e en yakın düğümleri seçmek** ve
   x'i aralığın **ortasında** tutmak hatayı azaltır.
3. Ekstrapolasyonda bu çarpım çok büyür; hata kontrolsüz artar.

### Doğrusal interpolasyon hata sınırı

Eşit aralık h ile doğrusal interpolasyonda |(x − x₀)(x − x₁)| en fazla h²/4'tür (orta noktada), dolayısıyla

**|R₁| ≤ (h²/8)·max|f″|** {{neden: Aralık ortasındaki en büyük çarpım değerinden doğrusal hata sınırını yaz}}

Örnek: sin x tablosu h = 0,1 aralıkla verilmişse |f″| ≤ 1 ⇒ |R₁| ≤ 0,01/8 = 0,00125. Doğrusal interpolasyon en az iki
ondalık doğru sonuç verir. {{neden: Sinüsün ikinci türevinin mutlak değerce en fazla bir olduğunu kullan ¦ Adım boyu h ve türev sınırını doğrusal hata formülüne koy}}

### Hata tahmini olarak sonraki terim

f⁽ⁿ⁺¹⁾ bilinmiyorsa, bir ek veri noktası (xₙ₊₁) kullanılarak:

**Rₙ ≈ f[xₙ₊₁, xₙ, …, x₀]·(x − x₀)(x − x₁)…(x − xₙ)** {{neden: Bilinmeyen türev yerine bir sonraki bölünmüş farkı kullanarak hatayı kestir}}

ln 2 örneğinde f₂(2) = 0,565844'ün hatası, 5'teki ek noktayla: R₂ ≈ 0,0078655·(1)(−2)(−4) = 0,062924. Gerçek hata
0,693147 − 0,565844 = 0,127303'tür; tahmin aynı mertebeyi doğru göstermiştir.

## 7. Neville algoritması

Bazen polinomun kendisine değil, yalnızca **tek bir noktadaki değerine** ihtiyaç duyulur. **Neville algoritması** bu değeri,
düşük dereceli interpolasyonları adım adım birleştirerek doğrudan hesaplar. P_{i,…,j}(x), xᵢ…xⱼ düğümlerinden geçen
polinomun x'teki değeri olsun. Başlangıçta Pᵢ = fᵢ ve

**P_{i,…,j}(x) = [(x − xⱼ)·P_{i,…,j−1}(x) − (x − xᵢ)·P_{i+1,…,j}(x)] / (xᵢ − xⱼ)** {{neden: İki alt derece polinomu özyinelemeli birleştirerek üst derece değeri bul}}

ln 2 örneğinde (x₀ = 1, x₁ = 4, x₂ = 6; x = 2):

- P₀₁ = [(2 − 4)·0 − (2 − 1)·1,386294]/(1 − 4) = 0,462098 {{neden: İlk iki nokta için Neville özyineleme formülünü uygula}}
- P₁₂ = [(2 − 6)·1,386294 − (2 − 4)·1,791759]/(4 − 6) = (−5,545177 + 3,583519)/(−2) = 0,980829 {{neden: İkinci ve üçüncü nokta için Neville özyineleme formülünü uygula}}
- P₀₁₂ = [(2 − 6)·0,462098 − (2 − 1)·0,980829]/(1 − 6) = (−1,848392 − 0,980829)/(−5) = **0,565844** {{neden: -}}

Sonuç Newton biçimiyle aynıdır. Tablodaki ara değerler (0,462 ve 0,981) farklı alt düğüm kümelerinin tahminleridir;
aralarındaki fark, tahminin güvenilirliği hakkında fikir verir. Burada iki doğrusal tahmin birbirinden çok farklıdır, bu da
doğrusal interpolasyonun bu geniş aralıkta güvenilmez olduğunu gösterir.

## 8. Bölünmüş farklar ve türevler

Ortalama değer teoreminin genellemesi şu ilişkiyi verir:

**f[x₀, x₁, …, xₙ] = f⁽ⁿ⁾(ξ)/n!** (ξ, düğümlerin oluşturduğu aralıkta)

Sonuçlar:

- Birinci bölünmüş fark bir kiriş eğimidir ve türevin yaklaşığıdır: f[x₀, x₁] = f′(ξ). 12. haftada göreceğimiz sonlu
  fark türev formülleri bu fikrin eşit aralıklı biçimidir.
- n. dereceden bir polinomun n. bölünmüş farkları sabittir (baş katsayıya eşittir), (n + 1). farkları sıfırdır. Bir veri
  tablosunda belirli bir mertebeden sonra farklar "neredeyse sabit" hale geliyorsa, veri o dereceden bir polinomla iyi
  temsil edilir. Farklar düzensiz salınıyorsa ya veride gürültü vardır ya da tek bir polinom uygun değildir; bu durumda
  11. haftada göreceğimiz regresyon daha uygun olabilir.
- Hata formülündeki f⁽ⁿ⁺¹⁾(ξ)/(n + 1)! yerine bir sonraki bölünmüş farkın konması, "sonraki terimle hata tahmini"
  yönteminin dayanağıdır.

## 9. Uygulamalı örnek: yoğunluk tablosu

Bir gazın yoğunluğu 300 K'de 0,616; 400 K'de 0,525; 500 K'de 0,457 kg/m³'tür. 350 K'deki yoğunluk:

- Doğrusal (300-400): 0,616 + (0,525 − 0,616)/100·50 = **0,5705 kg/m³**
- Karesel: bölünmüş farklar f[x₁, x₀] = −0,00091, f[x₂, x₁] = −0,00068, f[x₂, x₁, x₀] = 1,15×10⁻⁶;
  f₂(350) = 0,5705 + 1,15×10⁻⁶·(50)(−50) = 0,5705 − 0,002875 = **0,567625 kg/m³** {{neden: Tablodan ardışık bölünmüş farkları hesapla ¦ Karesel Newton polinomunda istenen sıcaklık değerini yerine koy}}

İkinci derece düzeltme yaklaşık %0,5'tir; tablonun eğriliği hesaba katılmıştır.

## 10. Ters interpolasyon

Bazen f değeri bilinir ve ona karşılık gelen x aranır. Örneğin f(x) = 1/x için tablo değerlerinden "f = 0,3 olan x nedir?"
sorusu. İki yol vardır: (1) Polinom fₙ(x) kurulup fₙ(x) = 0,3 denklemi kök bulma yöntemleriyle çözülür. (2) x ve f'nin
rolleri değiştirilerek x = g(f) interpolasyonu yapılır; ancak f tabloda düzensiz aralıklıysa ya da monoton değilse bu
yaklaşım kötü sonuç verebilir.

## Özet

- n + 1 farklı noktadan geçen en fazla n. dereceden **tek** bir polinom vardır; Lagrange ve Newton aynı polinomun farklı
  yazılışlarıdır.
- **Newton**: fₙ(x) = f[x₀] + f[x₁, x₀](x − x₀) + …; katsayılar bölünmüş farklar tablosunun ilk satırıdır. Yeni nokta
  eklemek kolay, sonraki terim hata tahmini verir.
- **Lagrange**: fₙ(x) = Σ Lᵢ(x)fᵢ, Lᵢ(x) = Π(x − xⱼ)/(xᵢ − xⱼ); Lᵢ(xⱼ) = δᵢⱼ, ΣLᵢ = 1. {{neden: -}}
- Hata: Rₙ = f⁽ⁿ⁺¹⁾(ξ)/(n + 1)!·Π(x − xᵢ); doğrusalda |R₁| ≤ h²·max|f″|/8. {{neden: -}}
- x'e yakın düğümler seçilmeli; ekstrapolasyondan kaçınılmalıdır.

## Sınavda nasıl çıkar?

- 3-4 noktalı bölünmüş farklar tablosu ve Newton polinomuyla tahmin.
- Lagrange temel polinomlarını hesaplayarak bir noktada değer bulma.
- Doğrusal/karesel interpolasyonla tablo değeri tahmini ve gerçek değerle karşılaştırma.
- Hata formülü, hata sınırı ve sonraki terimle hata tahmini.
