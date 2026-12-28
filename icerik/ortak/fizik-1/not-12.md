# Statik Denge ve Esneklik

Köprüler, binalar, merdivenler, vinçler… Mühendisliğin büyük bölümü "**hiç hareket etmeyen**" sistemleri tasarlamaktır. Bu hafta bir cismin
dengede kalması için gereken iki şartı, ağırlık merkezini ve kiriş/merdiven problemlerini çözeceğiz. Ardından cisimlerin kuvvet altında nasıl
**uzadığını, kaydığını ve sıkıştığını** (esneklik) inceleyeceğiz.

## 1. Denge şartları

Bir katı cisim **statik dengede** ise (durgun ve dönmüyor):

1. **ΣF = 0** (öteleme dengesi): ΣFx = 0, ΣFy = 0
2. **Στ = 0** (dönme dengesi): **herhangi bir** noktaya göre

> 💡 Tork alınacak noktayı **bilinmeyen kuvvetlerin uygulandığı** noktada seçin: o kuvvetler tork denkleminden düşer, hesap kısalır.

> ⚠️ Yalnızca ΣF = 0 yetmez: kuvvet çifti (eşit ve zıt, aynı doğrultuda olmayan iki kuvvet) cismi döndürür.

## 2. Ağırlık merkezi

Ağırlığın tek bir noktaya etki ediyormuş gibi alınabildiği nokta. Düzgün g alanında **kütle merkeziyle** aynıdır:

**x_am = Σ mᵢ xᵢ / Σ mᵢ**, **y_am = Σ mᵢ yᵢ / Σ mᵢ** {{neden: Kütle ile konum çarpımlarının toplamını toplam kütleye böl}}

- Düzgün çubuk: ortası. Düzgün dikdörtgen levha: köşegenlerin kesişimi.
- Ağırlık merkezi cismin **dışında** olabilir (halka, L şekli, bumerang).

### Denge türleri

| Tür | Hafifçe itilince | Ağırlık merkezi |
|---|---|---|
| Kararlı | Eski konumuna döner | En alçak konumda |
| Kararsız | Uzaklaşır, devrilir | En yüksek konumda |
| Nötr (kayıtsız) | Yeni konumda kalır | Yüksekliği değişmez |

Bir cisim, ağırlık merkezinden inen düşey çizgi **taban alanının içinde** kaldıkça devrilmez.

## 3. Klasik problemler

### Destekli kiriş

6 m'lik, 300 N ağırlıklı düzgün kiriş iki ucundan destekli; sol uçtan 2 m'ye 600 N yük var.

- Sol uca göre tork: N_sağ · 6 = 300 · 3 + 600 · 2 ⇒ **N_sağ = 350 N** {{neden: Dönme dengesinde saat yönü ve tersi torkları eşitle ¦ Sağdaki toplamı N_sağ katsayısına bölerek N_sağ kuvvetini yalnız bırak}}
- ΣFy: N_sol = 900 − 350 = **550 N**

### Menteşeli çubuk ve ip (tabela)

Duvara menteşeli L uzunluğunda kütlesiz yatay çubuğun ucunda 100 N tabela; uçtan duvara bağlı ip çubukla 30° yapıyor:

- Menteşeye göre tork: T sin 30° · L = 100 · L ⇒ **T = 200 N** {{neden: İp gerilmesinin dik bileşeninin torkunu ağırlığın torkuna eşitle ¦ İki taraftan L sadeleştirip T katsayısına bölerek gerilmeyi yalnız bırak}}
- Menteşe kuvveti: yatay H = T cos 30° ≈ **173 N** (duvardan dışarı doğru; ipin duvara doğru yatay çekişini dengeler), düşey V = 100 − T sin 30° = **0**

### Duvara dayalı merdiven

5 m'lik, 200 N ağırlıklı merdiven sürtünmesiz duvara dayalı; alt ucu duvardan 3 m uzakta (üst uç 4 m yükseklikte):

- Yere göre tork: N_duvar · 4 = 200 · 1,5 ⇒ **N_duvar = 75 N** {{neden: Dönme dengesiyle duvar tepkisinin torkunu ağırlığın torkuna eşitle ¦ Çarpımı N_duvar kol uzunluğuna bölerek N_duvar tepkisini yalnız bırak}}
- ΣFx: yerdeki sürtünme f = 75 N; ΣFy: yerin normal kuvveti N = 200 N {{neden: Yatay kuvvet dengesinde sürtünmeyi duvar tepkisi N_duvar ile eşitle ¦ Düşey kuvvet dengesinde yerin normal kuvvetini merdiven ağırlığına eşitle}}
- Kaymaması için: **μs ≥ 75/200 = 0,375**

> 💡 Merdivene biri tırmandıkça gereken sürtünme artar; merdiven genellikle kişi yukarıdayken kayar.

## 4. Esneklik: gerilme ve şekil değiştirme

**Gerilme (stres)** = kuvvet / alan, birim **Pa** (N/m²)
**Şekil değiştirme (gerinim)** = boyuttaki oransal değişim (birimsiz)

Esnek sınır içinde **Hooke yasası**: gerilme = modül × şekil değiştirme

| Tür | Gerilme | Şekil değiştirme | Modül |
|---|---|---|---|
| Çekme/basma | F/A | ΔL/L | **Young modülü Y** |
| Kayma | F∥/A | Δx/h | **Kayma modülü S** |
| Hacim | Δp | ΔV/V | **Hacim modülü B** (ΔV/V = −Δp/B) |

### Uzama formülü

**ΔL = F L / (A Y)** {{neden: Young modülü tanımından uzama miktarı ΔL ifadesini çek}}

- Uzunluk iki katına çıkarsa uzama iki kat; **çap** iki katına çıkarsa alan 4 kat ⇒ uzama dörtte bir.
- Telin "yay sabiti": k = Y A / L; depoladığı esnek enerji **U = ½ F ΔL**.

### Örnek

Çelik tel (Y = 2 × 10¹¹ Pa), L = 2 m, A = 1 mm² = 10⁻⁶ m², F = 200 N:

- Gerilme = 200/10⁻⁶ = 2 × 10⁸ Pa
- ΔL = 200 · 2/(10⁻⁶ · 2 × 10¹¹) = **2 mm** {{neden: Verilen kuvvet, boy, kesit alanı ve Young modülünü formülde yerine koy}}

### Tipik değerler (yaklaşık)

| Malzeme | Y (Pa) |
|---|---|
| Çelik | 2 × 10¹¹ |
| Alüminyum | 7 × 10¹⁰ |
| Bakır | 1,1 × 10¹¹ |
| Kemik (çekme) | ~1,6 × 10¹⁰ |

### Gerilme–şekil değiştirme eğrisi

1. **Orantı sınırı**'na kadar doğrusal (Hooke).
2. **Esneklik sınırı**: yük kalkınca cisim eski hâline döner.
3. Sonrası **plastik bölge**: kalıcı şekil değişimi (akma).
4. **Kopma noktası**: malzeme kırılır. Kopma gerilmesi × alan = taşınabilecek en büyük kuvvet.

## Sınavda nasıl çıkar?

- Kiriş/merdiven/tabela: serbest cisim diyagramı → ΣFx = 0, ΣFy = 0, Στ = 0 (bilinmeyenin noktasına göre).
- Devrilme mi kayma mı: devirmek ve kaydırmak için gereken kuvvetleri ayrı ayrı bul, küçük olan önce olur.
- Tel uzaması: ΔL = FL/(AY); çap değişirse alanın karesel değiştiğini unutma.
- Hacim modülü: derin suda basınç artışı Δp = ρgh.
