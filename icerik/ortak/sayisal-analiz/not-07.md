# Lineer Denklem Sistemleri II: LU Ayrıştırma ve Koşul

Gauss eliminasyonunun en pahalı kısmı (≈ 2n³/3 işlem) katsayı matrisi A üzerinde yapılan eliminasyondur; sağ taraf b
üzerinde yapılan işlemler ise ucuzdur (≈ n²). Mühendislikte çoğu zaman **aynı A matrisiyle farklı b vektörleri** için
çözüm gerekir: aynı yapıya farklı yük durumları, aynı devreye farklı kaynaklar, zamanla ilerleyen bir benzetimde her
adımda yeni sağ taraf… Her seferinde eliminasyonu baştan yapmak israftır. **LU ayrıştırması** eliminasyonu bir kez yapıp
saklamamızı sağlar. Bu hafta ayrıca simetrik matrisler için Cholesky ayrıştırmasını, üç köşegenli sistemler için Thomas
algoritmasını ve bir sistemin hataya duyarlılığını ölçen **koşul sayısını** inceleyeceğiz.

## 1. LU ayrıştırmanın fikri

A matrisi bir alt üçgen L ve bir üst üçgen U matrisinin çarpımı olarak yazılır:

**A = L·U** {{neden: Katsayı matrisini alt ve üst üçgen matrislerin çarpımı biçiminde yaz}}

Bu durumda Ax = b sistemi LUx = b olur. d = Ux tanımlanarak iki üçgen sistem elde edilir: {{neden: A yerine LU çarpımını koy ¦ Ara vektör d tanımlayarak çözümü ileri ve geri yerine koymaya ayır}}

1. **Ld = b** → ileri yerine koyma (yukarıdan aşağı) ile d bulunur.
2. **Ux = d** → geri yerine koyma (aşağıdan yukarı) ile x bulunur.

Her iki adım da ≈ n² işlem gerektirir. Ayrıştırmanın kendisi ≈ 2n³/3 işlem gerektirir ama **yalnızca bir kez** yapılır.
m farklı sağ taraf için toplam maliyet ≈ 2n³/3 + 2mn² olur; Gauss eliminasyonunu m kez tekrarlamak ise ≈ m·2n³/3 tutar.

## 2. Doolittle ayrıştırması (Gauss eliminasyonundan)

Doolittle biçiminde **L'nin köşegeni 1'dir**. Güzel bir gerçek: Gauss eliminasyonu zaten LU ayrıştırmasıdır.

- **U**, ileri eliminasyon sonunda elde edilen üst üçgen matristir.
- **L**, köşegeni 1 olan ve köşegen altına eliminasyon **çarpanları mᵢₖ** yazılmış alt üçgen matristir.

### Çözümlü örnek

A = [[2, 1, 1], [4, 3, 3], [8, 7, 9]]. {{neden: -}}

Adım 1: m₂₁ = 4/2 = 2, m₃₁ = 8/2 = 4. S2 − 2S1 = [0, 1, 1]; S3 − 4S1 = [0, 3, 5].
Adım 2: m₃₂ = 3/1 = 3. S3 − 3S2 = [0, 0, 2]. {{neden: İlk sütundaki alt elemanları pivota bölerek çarpanları bul ¦ İlk satırı m₂₁ ile çarpıp ikinci satırdan çıkar ¦ İlk satırı m₃₁ ile çarpıp üçüncü satırdan çıkar ¦ İkinci sütundaki alt elemanı yeni pivota bölerek m₃₂ çarpanını bul ¦ İkinci satırı m₃₂ ile çarpıp üçüncü satırdan çıkararak U matrisini tamamla}}

| L | | | | U | | |
|---|---|---|---|---|---|---|
| 1 | 0 | 0 | | 2 | 1 | 1 |
| 2 | 1 | 0 | | 0 | 1 | 1 |
| 4 | 3 | 1 | | 0 | 0 | 2 |

Kontrol (3. satır, 3. sütun): 4·1 + 3·1 + 1·2 = 9 ✓.

**b = [4, 10, 24]ᵀ için çözüm:**

- Ld = b: d₁ = 4; d₂ = 10 − 2·4 = 2; d₃ = 24 − 4·4 − 3·2 = 2. {{neden: Alt üçgen sistemde ilk satırdan d₁ değerini doğrudan oku ¦ İleri yerine koymayla d₁ değerini ikinci satırda kullan ¦ İleri yerine koymayla d₁ ve d₂ değerlerini üçüncü satırda kullan}}
- Ux = d: x₃ = 2/2 = 1; x₂ = (2 − 1·1)/1 = 1; x₁ = (4 − 1 − 1)/2 = 1. **x = (1, 1, 1)**. {{neden: Üst üçgen sistemde son satırdan x₃ değerini çek ¦ Geri yerine koymayla x₃ değerini ikinci satırda kullan ¦ Geri yerine koymayla x₂ ve x₃ değerlerini ilk satırda kullan ¦ }}

**İkinci sağ taraf b = [1, 1, 1]ᵀ** için ayrıştırma tekrarlanmaz:

- d = (1; 1 − 2 = −1; 1 − 4 + 3 = 0); x₃ = 0; x₂ = −1; x₁ = (1 + 1 − 0)/2 = 1. **x = (1, −1, 0)**. {{neden: Yeni sağ taraf için L matrisiyle ileri yerine koyma uygula ¦ U matrisinin son satırından x₃ değerini çek ¦ Geri yerine koymayla ikinci satırdan x₂ değerini çek ¦ Geri yerine koymayla ilk satırdan x₁ değerini çek ¦ }}

Bellekte yer tasarrufu için L'nin köşegen altı elemanları, eliminasyonla sıfırlanan yerlere yazılır; bilgisayarda
L ve U aynı dizide saklanır.

### Doğrudan formüller

Ayrıştırma eliminasyon yapılmadan, A = LU eşitliğinden eleman eleman da bulunabilir (Doolittle, lᵢᵢ = 1):

uᵢⱼ = aᵢⱼ − Σₖ₌₁ⁱ⁻¹ lᵢₖuₖⱼ (j ≥ i), lⱼᵢ = (aⱼᵢ − Σₖ₌₁ⁱ⁻¹ lⱼₖuₖᵢ)/uᵢᵢ (j > i) {{neden: Doolittle ayrıştırmasında U ve L elemanlarını doğrudan veren bağıntılar}}

Satırlar ve sütunlar sırayla doldurulur.

## 3. Crout ayrıştırması

Crout biçiminde **U'nun köşegeni 1'dir**, L'nin köşegeni serbesttir. Aynı A için:

L = [[2, 0, 0], [4, 1, 0], [8, 3, 2]], U = [[1; 0,5; 0,5], [0, 1, 1], [0, 0, 1]]. {{neden: U köşegeni bir olacak biçimde Crout ayrıştırmasını yaz}}

Doolittle'ın U'su satırlarına köşegen elemanlarıyla bölünürse Crout'un U'su elde edilir; köşegen elemanlar L'ye taşınır.
Hangi biçimin kullanıldığı bir gelenek meselesidir; hesap yükü aynıdır.

## 4. Pivotlamalı LU

Gauss eliminasyonundaki sıfır ve küçük pivot sorunları LU için de geçerlidir. Satır değişimleri bir **permütasyon
matrisi P** ile kaydedilir:

**PA = LU** {{neden: Satır değişimlerini permütasyon matrisi P ile temsil et}}

Ax = b çözülürken önce b'nin elemanları aynı permütasyonla yeniden sıralanır (Pb), sonra Ld = Pb ve Ux = d çözülür.
Yazılımlar P'yi tam matris olarak değil, satır sırasını tutan bir dizi olarak saklar.

## 5. LU ile ters matris ve determinant

- **Determinant**: det A = det L·det U = (Doolittle'da) u₁₁·u₂₂·…·uₙₙ (pivotlamada (−1)ᵖ ile çarpılır). Örnekte
  det A = 2·1·2 = **4**. {{neden: Determinantın çarpım kuralını uygula; üçgen matriste köşegen çarpılır ¦ Üst üçgen U matrisinin köşegen elemanlarını çarp}}
- **Ters matris**: A⁻¹'in j. sütunu, Ax = eⱼ (birim matrisin j. sütunu) sisteminin çözümüdür. Ayrıştırma bir kez yapılır,
  n tane sağ taraf için ileri-geri yerine koyma yapılır. Toplam ≈ (2/3 + 2)n³ = 8n³/3 işlem; Gauss-Jordan ile aynı
  mertebededir ama daha düzenlidir.

## 6. Cholesky ayrıştırması

A **simetrik** (A = Aᵀ) ve **pozitif tanımlı** (her x ≠ 0 için xᵀAx > 0) ise A = L·Lᵀ biçiminde ayrıştırılabilir. Yalnızca
L hesaplanır; bellek ve işlem yarıya iner (≈ n³/3) ve pivotlama gerekmez. Formüller:

**lₖₖ = √(aₖₖ − Σⱼ₌₁ᵏ⁻¹ lₖⱼ²)**, **lᵢₖ = (aᵢₖ − Σⱼ₌₁ᵏ⁻¹ lᵢⱼlₖⱼ)/lₖₖ** (i > k) {{neden: Simetrik pozitif tanımlı matriste Cholesky L elemanlarını sütun sütun belirle}}

Kök içindeki ifade negatif çıkarsa matris pozitif tanımlı değildir; Cholesky bu yüzden pozitif tanımlılık testi olarak da
kullanılır.

### Çözümlü örnek

A = [[4, 12, −16], [12, 37, −43], [−16, −43, 98]]. {{neden: -}}

- l₁₁ = √4 = **2**; l₂₁ = 12/2 = **6**; l₃₁ = −16/2 = **−8**. {{neden: İlk köşegen elemanı için a₁₁ değerinin karekökünü al ¦ İlk sütunun ikinci elemanı için a₂₁ değerini l₁₁ değerine böl ¦ İlk sütunun üçüncü elemanı için a₃₁ değerini l₁₁ değerine böl}}
- l₂₂ = √(37 − 6²) = √1 = **1**; l₃₂ = (−43 − (−8)(6))/1 = **5**. {{neden:  ¦ Cholesky formülünde a₃₂ değerinden önceki çarpımı çıkarıp l₂₂ değerine böl}}
- l₃₃ = √(98 − (−8)² − 5²) = √(98 − 64 − 25) = √9 = **3**. {{neden: -}}

L = [[2, 0, 0], [6, 1, 0], [−8, 5, 3]]. Kontrol: (LLᵀ)₃₃ = 64 + 25 + 9 = 98 ✓. {{neden: Bulunan elemanları alt üçgen L matrisine yerleştir ¦ Son satırın kareleri toplamını a₃₃ ile karşılaştırarak doğrula}}

Sonlu eleman rijitlik matrisleri, en küçük kareler normal denklemleri (11. hafta) ve kovaryans matrisleri tipik
simetrik pozitif tanımlı matrislerdir.

## 7. Üç köşegenli sistemler ve Thomas algoritması

Isı iletimi, kiriş eğilmesi ya da kübik spline (10. hafta) problemlerini sonlu farklarla ayrıklaştırınca, her denklemde
yalnızca komşu üç bilinmeyen bulunur. Matris **üç köşegenlidir (tridiagonal)**: yalnızca alt köşegen eₖ, ana köşegen fₖ ve
üst köşegen gₖ sıfırdan farklıdır.

eₖxₖ₋₁ + fₖxₖ + gₖxₖ₊₁ = rₖ {{neden: Üç köşegenli sistemin genel k. satır denklemi}}

Böyle bir sistemi tam Gauss eliminasyonuyla çözmek sıfırlar üzerinde boşuna işlem yapmak demektir. **Thomas algoritması**
yalnızca üç köşegeni saklar:

1. **Ayrıştırma ve ileri yerine koyma** (k = 2, …, n): m = eₖ/fₖ₋₁; fₖ ← fₖ − m·gₖ₋₁; rₖ ← rₖ − m·rₖ₋₁
2. **Geri yerine koyma**: xₙ = rₙ/fₙ; k = n − 1, …, 1: xₖ = (rₖ − gₖxₖ₊₁)/fₖ {{neden: Son sağ tarafı güncellenmiş köşegen katsayısına bölerek xₙ değerini çek ¦ Bulunan xₖ₊₁ değerini üst denkleme koyarak geriye doğru çöz}}

İşlem sayısı **≈ 8n**, yani n ile doğrusal büyür; n = 10⁶ olan sistemler bile anında çözülür.

### Çözümlü örnek: ısıtılan çubuk

Bir çubuktaki sıcaklık dağılımının sonlu fark modeli dört iç düğüm için şu sistemi verir:

2,04T₁ − T₂ = 40,8; −T₁ + 2,04T₂ − T₃ = 0,8; −T₂ + 2,04T₃ − T₄ = 0,8; −T₃ + 2,04T₄ = 200,8 {{neden: -}}

| k | m = eₖ/fₖ₋₁ | fₖ (yeni) | rₖ (yeni) |
|---|---|---|---|
| 1 | – | 2,04 | 40,8 |
| 2 | −0,490196 | 1,549804 | 20,8 |
| 3 | −0,645243 | 1,394757 | 14,221053 |
| 4 | −0,716971 | 1,323029 | 210,996078 |

Geri yerine koyma: T₄ = 210,996078/1,323029 = **159,480**; T₃ = (14,221053 + 159,480)/1,394757 = **124,538**;
T₂ = (20,8 + 124,538)/1,549804 = **93,778**; T₁ = (40,8 + 93,778)/2,04 = **65,970**. {{neden: Son denklemden T₄ sıcaklığını doğrudan çek ¦ Bulunan T₄ değerini bir üst denklemde yerine koy ¦ Bulunan T₃ değerini ikinci denklemde yerine koy ¦ Bulunan T₂ değerini ilk denklemde yerine koy}}

Sıcaklıklar uçlardaki sınır koşullarına (40 ve 200 derece civarı) doğru düzgün biçimde artmaktadır.

## 8. Vektör ve matris normları

Bir çözümün "ne kadar hatalı" olduğunu söylemek için vektörün büyüklüğünü ölçen **norm** kavramı gerekir.

**Vektör normları** (x = [3, −4, 12] örneğiyle):

| Norm | Tanım | Örnek |
|---|---|---|
| 1-norm | Σ\|xᵢ\| | 3 + 4 + 12 = 19 |
| 2-norm (Öklid) | √(Σxᵢ²) | √169 = 13 |
| ∞-norm (maksimum) | max\|xᵢ\| | 12 |

**Matris normları** (A = [[1, 2], [3, 4]]):

- **1-norm**: en büyük **sütun** mutlak toplamı: max(1 + 3, 2 + 4) = **6**.
- **∞-norm**: en büyük **satır** mutlak toplamı: max(1 + 2, 3 + 4) = **7**.
- **Frobenius normu**: √(Σaᵢⱼ²) = √30 ≈ 5,477. {{neden: Tüm matris elemanlarının kareleri toplamının karekökünü al}}
- **2-norm (spektral)**: AᵀA'nın en büyük özdeğerinin karekökü; hesaplaması daha pahalıdır.

## 9. Koşul sayısı

A'nın koşul sayısı:

**cond(A) = ‖A‖·‖A⁻¹‖**

Her zaman cond(A) ≥ 1'dir. Anlamı şu eşitsizlikle verilir: b'de ya da A'da küçük bir bağıl değişim olduğunda çözümdeki
bağıl değişim en fazla

**‖Δx‖/‖x‖ ≤ cond(A)·‖ΔA‖/‖A‖** (benzer biçimde b için)

kadar olur. Yani cond(A), girdideki bağıl hatanın çözümde kaç katına çıkabileceğinin üst sınırıdır. Pratik kural:
**cond(A) ≈ 10ᵏ ise sonuçta yaklaşık k anlamlı basamak kaybedilir.** Çift duyarlıkla (≈ 16 basamak) çalışılırken
cond(A) = 10¹⁰ ise sonuçta yaklaşık 6 güvenilir basamak kalır.

### Örnekler

1. A = [[1, 2], [3, 4]]: A⁻¹ = [[−2, 1], [1,5; −0,5]]. ‖A‖∞ = 7, ‖A⁻¹‖∞ = max(3; 2) = 3 ⇒ cond∞ = **21**. İyi koşullu. {{neden:  ¦ Sonsuzluk normu için her matriste en büyük mutlak satır toplamını al ¦ Koşul sayısı için A ve A⁻¹ normlarını çarp}}
2. A = [[1, 1], [1; 1,0001]]: A⁻¹ ≈ [[10 001, −10 000], [−10 000, 10 000]]. ‖A‖∞ = 2,0001, ‖A⁻¹‖∞ = 20 001 ⇒
   cond∞ ≈ **40 004**. 6. haftadaki örnekte sağ tarafın küçük değişiminin çözümü tamamen değiştirmesinin nedeni budur. {{neden:  ¦ Her iki matrisin en büyük mutlak satır toplamını al ¦ Matrisin ve tersinin normlarını çarp}}
3. **Hilbert matrisi** H₃ = [[1, 1/2, 1/3], [1/2, 1/3, 1/4], [1/3, 1/4, 1/5]]: ‖H₃‖∞ = 1,8333; H₃⁻¹'in satır toplamları
   75, 408, 390 ⇒ ‖H₃⁻¹‖∞ = 408 ⇒ cond∞ = **748**. n büyüdükçe Hilbert matrislerinin koşul sayısı çok hızlı artar
   (n = 10 için ≈ 10¹³); yüksek dereceli polinom uydurmada bu tür matrisler ortaya çıkar. {{neden: İlk satırın toplamı H₃ matrisinin sonsuzluk normunu verir ¦ En büyük satır toplamını H₃⁻¹ sonsuzluk normu olarak seç}}

### Determinant koşulun ölçüsü değildir

Küçük determinant her zaman kötü koşul anlamına gelmez. 0,1·I (10×10 birim matrisin 0,1 katı) matrisinin determinantı
10⁻¹⁰'dur ama koşul sayısı **1**'dir (mükemmel koşullu). Koşul, determinantın değil, ‖A‖·‖A⁻¹‖'in işidir; satırların
ölçeklenmesi determinantı değiştirir ama gerçek duyarlılığı değiştirmez.

### Artık ve hata

Yaklaşık çözüm x̃ için artık r = b − Ax̃. Hata e = x − x̃ ise Ae = r ve {{neden:  ¦ Ax ve Ax̃ farkını alarak hata ile artık arasındaki bağıntıyı kur}}

**‖e‖/‖x‖ ≤ cond(A)·‖r‖/‖b‖**

Küçük artık, ancak koşul sayısı küçükse küçük hata anlamına gelir.

### Yinelemeli iyileştirme

LU ayrıştırması saklanmışsa çözüm ucuz biçimde iyileştirilebilir: r = b − Ax̃ (mümkünse yüksek duyarlıkla) hesaplanır,
LU ile Ae = r çözülür ve x̃ ← x̃ + e yapılır. Her tur yalnızca ≈ n² işlem gerektirir.

## 10. Hangi doğrudan yöntem ne zaman?

Matrisin yapısı, doğru yöntemi seçmekte en önemli ipucudur. Aşağıdaki tablo, bu ve önceki haftada gördüğümüz doğrudan
yöntemleri karşılaştırır:

| Matris yapısı | Önerilen yöntem | Yaklaşık işlem | Not |
|---|---|---|---|
| Genel, tek sağ taraf | Kısmi pivotlamalı Gauss | 2n³/3 | Standart seçim |
| Genel, çok sağ taraf | Pivotlamalı LU (PA = LU) | 2n³/3 + 2mn² | Ayrıştırma saklanır |
| Simetrik pozitif tanımlı | Cholesky (A = LLᵀ) | n³/3 | Pivotlama gerekmez |
| Üç köşegenli | Thomas | 8n | Köşegen baskınsa kararlı |
| Bant genişliği w olan | Bant LU | ≈ nw² | Bant dışı sıfırlar işlenmez |
| Ters matris gerekiyorsa | LU + n sağ taraf | 8n³/3 | Yalnızca gerçekten gerekiyorsa |

Bir matrisin yapısını kullanmak çoğu zaman algoritmanın kendisinden daha büyük kazanç sağlar: n = 10 000 olan bir üç
köşegenli sistemi tam Gauss ile çözmek yaklaşık 6,7×10¹¹ işlem, Thomas ile yaklaşık 8×10⁴ işlem gerektirir.

Seyrek (çoğu elemanı sıfır olan) ve çok büyük sistemlerde ise eliminasyon sırasında sıfır olan konumların dolması
(fill-in) belleği tüketebilir. Bu durumda 8. haftada göreceğimiz **iteratif yöntemler** öne çıkar: matrisin yalnızca
sıfırdan farklı elemanlarını kullanırlar ve her iterasyon ucuzdur.

Son olarak koşul sayısının pratik önemi yeniden vurgulanmalıdır: hangi yöntem seçilirse seçilsin, kötü koşullu bir
sistemde çözümün güvenilir basamak sayısı cond(A) tarafından sınırlanır. Kötü koşul fark edildiğinde yapılabilecekler
şunlardır: daha yüksek duyarlıkla hesap yapmak, modeli yeniden ölçeklemek ya da yeniden formüle etmek (örneğin polinom
uydurmada tek terimli taban yerine dik polinomlar kullanmak) ve sonucu yinelemeli iyileştirmeyle düzeltmek.

## Özet

- **A = LU**: Ld = b (ileri), Ux = d (geri). Ayrıştırma ≈ 2n³/3, her sağ taraf ≈ 2n²; çok sağ taraflı problemlerde büyük
  kazanç.
- **Doolittle**: lᵢᵢ = 1, L'nin elemanları eliminasyon çarpanları, U eliminasyon sonucu. **Crout**: uᵢᵢ = 1. {{neden: -}}
- Pivotlamalı LU: **PA = LU**. det A = (−1)ᵖ Π uᵢᵢ. A⁻¹, birim vektörlerle n kez çözerek bulunur. {{neden:  ¦ Satır değişimi sayısı p için işaret ekleyip U köşegenini çarp}}
- **Cholesky**: simetrik pozitif tanımlı A = LLᵀ; ≈ n³/3 işlem, pivotlama gerekmez.
- **Thomas**: üç köşegenli sistemler, ≈ 8n işlem.
- Normlar: ‖A‖₁ en büyük sütun toplamı, ‖A‖∞ en büyük satır toplamı. **cond(A) = ‖A‖‖A⁻¹‖ ≥ 1**; cond ≈ 10ᵏ ⇒ ≈ k basamak kaybı.
- Küçük determinant ya da küçük artık tek başına iyi/kötü koşul göstergesi değildir.

## Sınavda nasıl çıkar?

- 3×3 matrisin Doolittle (ya da Crout) LU ayrıştırması ve iki farklı b için çözüm.
- 3×3 simetrik matrisin Cholesky ayrıştırması.
- 4×4 üç köşegenli sistemi Thomas algoritmasıyla çözme.
- Vektör ve matris normları, koşul sayısı hesabı ve basamak kaybının yorumu.
