# Tam Diferansiyel Denklemler ve İntegrasyon Çarpanı

Bir F(x, y) fonksiyonunun tam diferansiyeli dF = F_x dx + F_y dy'dir. Eğer bir denklem M dx + N dy = 0 tam olarak bir fonksiyonun
diferansiyeliyse, çözüm doğrudan **F(x, y) = C** olur. Bu hafta tamlık koşulunu, potansiyel fonksiyonun bulunmasını, tam olmayan
denklemleri tam hâle getiren **integrasyon çarpanını** ve özel biçimli çarpanları öğreneceğiz. Vizelerde neredeyse her zaman bir
"tam mı? değilse integrasyon çarpanı bul ve çöz" sorusu çıkar.

## 1. Tam diferansiyel ve tamlık koşulu

M(x, y)dx + N(x, y)dy = 0, bir F için **F_x = M, F_y = N** ise **tamdır**; çözüm **F(x, y) = C**. {{neden: -}}

**Tamlık koşulu** (M, N ve kısmi türevleri sürekli, bölge basit bağlantılı):

**∂M/∂y = ∂N/∂x** {{neden: -}}

(Gerekçe: F_xy = F_yx karışık türevlerin eşitliği.)

## 2. Potansiyel fonksiyonu bulma

1. F = ∫ M dx + g(y) (y sabit tutularak x'e göre integral).
2. F_y = N koşulundan g'(y)'yi bul (g'(y) yalnızca y'ye bağlı çıkmalıdır).
3. g(y)'yi integralle; **F(x, y) = C**.

(Alternatif: F = ∫ N dy + h(x) ile başlanabilir; hangisi daha kolaysa.)

**Örnek 1**: (2xy + 3)dx + (x² + 4y)dy = 0. M_y = 2x = N_x ✓.
F = ∫(2xy + 3)dx = x²y + 3x + g(y); F_y = x² + g'(y) = x² + 4y ⇒ g' = 4y ⇒ g = 2y².
**x²y + 3x + 2y² = C**. {{neden:  ¦ Kısmi türevlerle tamlık koşulunu doğrula ¦ M ifadesinin x değişkenine göre integralini al ¦ F fonksiyonunun y türevini N ifadesine eşitle ¦ İki taraftaki ortak terimleri sadeleştir ¦ y değişkenine göre integral alarak g fonksiyonunu bul ¦ g fonksiyonunu yerine koyup genel çözümü yaz}}

**Örnek 2**: (y cos x + 2xeʸ)dx + (sin x + x²eʸ − 1)dy = 0. M_y = cos x + 2xeʸ = N_x ✓.
F = y sin x + x²eʸ + g(y); F_y = sin x + x²eʸ + g' ⇒ g' = −1 ⇒ **y sin x + x²eʸ − y = C**. {{neden:  ¦ Kısmi türevlerle tamlık koşulunu doğrula ¦ M ifadesinin x değişkenine göre integralini al ¦ F fonksiyonunun y değişkenine göre türevini al ¦ Türevi N ifadesine eşitleyip ortak terimleri sadeleştir ¦ İntegralle g fonksiyonunu bulup genel çözümü yaz}}

**Örnek 3** (BDP): (2x + y)dx + (x + 2y)dy = 0, y(1) = 1. M_y = 1 = N_x. F = x² + xy + y² ⇒ C = 3 ⇒
**x² + xy + y² = 3**. {{neden:  ¦ Kısmi türevlerle tamlık koşulunu doğrula ¦ M ve N ifadelerinden integralle potansiyel F fonksiyonunu bul ¦ Başlangıç koşulunu yerine koyarak C sabitini bul ¦ Bulunan C değerini çözümde yerine yaz}}

> ⚠️ Sık hata: g(y) bulunurken x içeren terimler kalıyorsa ya tamlık yanlış kontrol edilmiştir ya da integralde hata vardır.

## 3. İntegrasyon çarpanı

Tam olmayan bir denklemi bir μ(x, y) ile çarpınca tam hâle geliyorsa μ'ye **integrasyon çarpanı** denir:
∂(μM)/∂y = ∂(μN)/∂x.

**Yalnızca x'e bağlı çarpan**: (M_y − N_x)/N yalnızca x'e bağlıysa

**μ(x) = exp(∫ (M_y − N_x)/N dx)**. {{neden: -}}

**Yalnızca y'ye bağlı çarpan**: (N_x − M_y)/M yalnızca y'ye bağlıysa

**μ(y) = exp(∫ (N_x − M_y)/M dy)**. {{neden: -}}

**Örnek 4**: (3xy + y²)dx + (x² + xy)dy = 0. M_y = 3x + 2y, N_x = 2x + y; M_y − N_x = x + y;
(M_y − N_x)/N = (x + y)/(x(x + y)) = 1/x ⇒ **μ = x**.
Çarpınca: (3x²y + xy²)dx + (x³ + x²y)dy = 0 (tam). F = x³y + x²y²/2 = C. {{neden:  ¦ Tamlık kontrolü için kısmi türevleri al ¦ İntegrasyon çarpanı için kısmi türevlerin farkını al ¦ Farkı N ifadesine bölerek yalnızca x cinsinden yaz ¦ İntegrasyon çarpanı formülünü uygula ¦ Denklemi integrasyon çarpanıyla çarpıp tam duruma getir ¦ Tam denklemi çözerek genel çözümü yaz}}

**Örnek 5**: y dx + (2x − yeʸ)dy = 0. M_y = 1, N_x = 2; (N_x − M_y)/M = 1/y ⇒ **μ = y**.
y²dx + (2xy − y²eʸ)dy = 0 ⇒ F = xy² − ∫y²eʸdy = **xy² − (y² − 2y + 2)eʸ = C**. {{neden:  ¦ Tamlık kontrolü için kısmi türevleri al ¦ Kısmi türev farkını M ifadesine böl ¦ İntegrasyon çarpanı formülünü uygula ¦ Denklemi integrasyon çarpanıyla çarpıp tam duruma getir ¦ Kısmi integrasyonla potansiyel fonksiyonu bulup çözümü yaz}}

**Örnek 6**: (x² + y² + x)dx + xy dy = 0. M_y = 2y, N_x = y; (M_y − N_x)/N = y/(xy) = 1/x ⇒ μ = x ⇒
**x⁴/4 + x³/3 + x²y²/2 = C**. {{neden:  ¦ Tamlık kontrolü için kısmi türevleri al ¦ Kısmi türev farkını N ifadesine böl ¦ İntegrasyon çarpanı formülünü uygula ¦ Denklemi μ ile çarpıp tam denklem olarak çöz}}

**Örnek 7**: (xy − 1)dx + (x² − xy)dy = 0. M_y = x, N_x = 2x − y; (M_y − N_x)/N = (−x + y)/(x(x − y)) = −1/x ⇒ μ = 1/x ⇒
(y − 1/x)dx + (x − y)dy = 0 ⇒ **xy − y²/2 − ln|x| = C**. {{neden:  ¦ Tamlık kontrolü için kısmi türevleri al ¦ Kısmi türev farkını N ifadesine böl ¦ İntegrasyon çarpanı formülünü uygula ¦ Denklemi integrasyon çarpanıyla çarpıp tam duruma getir ¦ Tam denklemi çözerek genel çözümü yaz}}

## 4. Gruplama ile integrasyon çarpanı (tanınan diferansiyeller)

| Diferansiyel | Eşiti |
|---|---|
| x dy + y dx | d(xy) |
| (x dy − y dx)/x² | d(y/x) |
| (y dx − x dy)/y² | d(x/y) |
| (x dy − y dx)/(x² + y²) | d(arctan(y/x)) |
| (x dx + y dy)/(x² + y²) | d((1/2)ln(x² + y²)) |
| (x dy − y dx)/(xy) | d(ln\|y/x\|) |

**Örnek 8**: y dx − x dy = 0. μ = 1/x², 1/y², 1/(xy) hepsi çarpandır: d(−y/x) = 0 ⇒ **y = Cx**. (İntegrasyon çarpanı tek değildir.) {{neden:  ¦ Bölüm türevi biçimine getirmek için integrasyon çarpanıyla çarp ¦ İki tarafın integralini alıp y değişkenini yalnız bırak}}

**Örnek 9**: x dy − y dx = (x² + y²)dx ⇒ (x dy − y dx)/(x² + y²) = dx ⇒ arctan(y/x) = x + C ⇒ **y = x tan(x + C)**. {{neden:  ¦ Arktanjant diferansiyeli elde etmek için sağdaki çarpana böl ¦ Tanınan diferansiyeli kullanarak iki tarafın integralini al ¦ İki tarafın tanjantını alıp y değişkenini yalnız bırak}}

## 5. Diğer özel çarpanlar

- **M dx + N dy** homojense ve Mx + Ny ≠ 0 ise **μ = 1/(Mx + Ny)**.
- **y f(xy) dx + x g(xy) dy = 0** biçiminde ve Mx − Ny ≠ 0 ise **μ = 1/(Mx − Ny)**.
- **μ = xᵃyᵇ** biçimli çarpan: katsayılar eşitlenerek a, b bulunur.

## Sınavda nasıl çıkar?

- Tamlık kontrolü ve potansiyel fonksiyonla çözüm; BDP.
- μ(x) veya μ(y) çarpanını bulup çözme (hangi oranın tek değişkene bağlı olduğunu göstererek).
- Tanınan diferansiyellerle gruplama.
- Bir denklemin tam olması için bilinmeyen bir katsayının (k) bulunması.
