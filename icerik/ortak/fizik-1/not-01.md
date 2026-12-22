# Ölçme, Birimler ve Vektörler

Fizik, doğayı **ölçerek** anlamaya çalışır. Her ölçümün bir sayısı ve bir **birimi** vardır; birim olmadan "5" hiçbir şey ifade etmez.
Bu hafta dönem boyunca kullanacağımız temel araçları kuruyoruz: SI birimleri, birim dönüşümü, boyut analizi ve en önemlisi
**vektörler**. Kuvvet, hız, ivme ve momentum vektör olduğu için, vektörlerle rahat çalışmak Fizik I'in yarısını kolaylaştırır.

## 1. SI birim sistemi

Uluslararası Birim Sistemi'nde (SI) mekanikte üç temel büyüklük vardır:

| Büyüklük | Birim | Sembol |
|---|---|---|
| Uzunluk | metre | m |
| Kütle | kilogram | kg |
| Zaman | saniye | s |

Diğer birimler bunlardan **türetilir**: hız m/s, ivme m/s², kuvvet **newton** (N = kg·m/s²), enerji **joule** (J = N·m = kg·m²/s²), güç **watt** (W = J/s).

### Önekler

| Önek | Sembol | Çarpan |
|---|---|---|
| giga | G | 10⁹ |
| mega | M | 10⁶ |
| kilo | k | 10³ |
| santi | c | 10⁻² |
| mili | m | 10⁻³ |
| mikro | μ | 10⁻⁶ |
| nano | n | 10⁻⁹ |

## 2. Birim dönüşümü

Dönüşüm çarpanını, istenmeyen birimi **sadeleştirecek** şekilde yaz ve çarp.

### Örnek

72 km/h kaç m/s'dir?

72 km/h × (1000 m / 1 km) × (1 h / 3600 s) = **20 m/s** {{neden: Kilometre ve saati birim çarpanlarıyla metre ve saniyeye çevir}}

> 💡 Kısa yol: km/h'den m/s'ye geçmek için **3,6'ya böl**; m/s'den km/h'ye geçmek için **3,6 ile çarp**.

### Alan ve hacimde dikkat

1 m = 100 cm ise 1 m² = 100² cm² = **10⁴ cm²** ve 1 m³ = **10⁶ cm³**. Ayrıca 1 L = 1000 cm³ = 10⁻³ m³. {{neden: Alan için dönüşüm oranının karesini, hacim için küpünü al ¦ }}

> ⚠️ Kare ve küp birimlerde dönüşüm çarpanının da karesi ya da küpü alınır. 1 m² = 100 cm² yazmak çok sık yapılan bir hatadır.

## 3. Boyut analizi

Her büyüklüğün **boyutu** temel büyüklükler cinsinden yazılır: uzunluk [L], kütle [M], zaman [T].

| Büyüklük | Boyut |
|---|---|
| Hız | [L][T]⁻¹ |
| İvme | [L][T]⁻² |
| Kuvvet | [M][L][T]⁻² |
| Enerji | [M][L]²[T]⁻² |

**Kural:** Bir denklemin iki tarafının ve toplanan her terimin boyutu **aynı** olmalıdır.

### Örnek

x = v₀t + ½at² denklemi: [L] = [L/T][T] + [L/T²][T²] = [L] + [L] ✓ {{neden: Her terimin boyutunu yazıp T boyutlarını sadeleştirerek boyut tutarlılığını doğrula}}

### Örnek: formül türetme

Sarkacın periyodu T'nin yalnızca ip uzunluğu L ve yer çekimi ivmesi g'ye bağlı olduğunu varsayalım: T = k Lᵃ gᵇ

[T] = [L]ᵃ [L T⁻²]ᵇ ⇒ L için: a + b = 0, T için: −2b = 1 ⇒ b = −1/2, a = 1/2 ⇒ **T ∝ √(L/g)** {{neden: Periyot boyutunu uzunluk ve yerçekimi ivmesi boyutlarının bilinmeyen kuvvetleriyle eşle ¦ İki taraftaki L ve T üslerini birbirine eşitle ¦ İkinci denklemden b değerini bulup ilk denklemde yerine koyarak a değerini belirle ¦ Bulunan a ve b üslerini yerine yazıp kesirli kuvveti köke çevir}}

> ⚠️ Boyut analizi boyutsuz sabitleri (2π gibi) bulamaz; yalnızca büyüklüklerin nasıl bir araya geldiğini gösterir.

## 4. Anlamlı rakamlar

- Sıfır olmayan rakamlar ve aralarındaki sıfırlar anlamlıdır: 3,05 → 3 anlamlı rakam.
- Baştaki sıfırlar anlamlı değildir: 0,0042 → 2 anlamlı rakam.
- **Çarpma/bölme:** Sonuç, en az anlamlı rakama sahip sayı kadar anlamlı rakam taşır.
- **Toplama/çıkarma:** Sonuç, en az ondalık basamağa sahip sayı kadar ondalık basamak taşır.

## 5. Vektörler ve skalerler

- **Skaler:** Yalnızca büyüklük (kütle, zaman, enerji, sıcaklık, sürat).
- **Vektör:** Büyüklük + yön (yer değiştirme, hız, ivme, kuvvet, momentum).

### Bileşenler

xy düzleminde, x ekseniyle θ açısı yapan A vektörü:

- **Aₓ = A cos θ**, **Aᵧ = A sin θ** {{neden: -}}
- Büyüklük: **A = √(Aₓ² + Aᵧ²)**
- Yön: **tan θ = Aᵧ / Aₓ** (bileşenlerin işaretine göre doğru çeyreği seç)

Birim vektörlerle: **A = Aₓ î + Aᵧ ĵ + A_z k̂**

### Vektör toplama

Bileşen bileşen toplanır: A + B = (Aₓ + Bₓ) î + (Aᵧ + Bᵧ) ĵ

### Örnek

A = 3î + 4ĵ, B = 1î − 2ĵ ⇒ A + B = 4î + 2ĵ, |A + B| = √(16 + 4) = **√20 ≈ 4,47** {{neden:  ¦ Aynı yönlü bileşenleri topla, ardından Pisagor bağıntısıyla bileşke büyüklüğünü bul}}

|A| = √(9 + 16) = **5** (3-4-5 üçgeni)

> ⚠️ Vektörlerin büyüklükleri doğrudan toplanmaz: |A + B| ≤ |A| + |B|. Eşitlik yalnızca vektörler aynı yöndeyse geçerlidir.

## 6. Skaler (nokta) çarpım

**A · B = AB cos θ = AₓBₓ + AᵧBᵧ + A_zB_z** {{neden: -}}

- Sonuç bir **skalerdir**.
- A · B = 0 ⇒ vektörler **diktir** (θ = 90°). {{neden:  ¦ Kosinüsün sıfır olması aradaki açının dik olduğunu gösterir}}
- İş (W = F · d) skaler çarpımla tanımlanır.

### Örnek

A = 3î + 4ĵ, B = 4î − 3ĵ ⇒ A · B = 12 − 12 = **0** ⇒ A ⟂ B {{neden:  ¦ Karşılıklı aynı yönlü bileşenleri çarpıp toplayarak skaler çarpımı al ¦ Skaler çarpım sıfır çıktığı için iki vektör birbirine diktir}}

## 7. Vektörel (çapraz) çarpım

**|A × B| = AB sin θ**, yönü **sağ el kuralıyla** bulunur ve hem A'ya hem B'ye diktir.

- î × ĵ = k̂, ĵ × k̂ = î, k̂ × î = ĵ (döngüsel sıra pozitif)
- ĵ × î = −k̂ (sıra değişince işaret değişir): **A × B = −B × A**
- Paralel vektörlerin çapraz çarpımı sıfırdır: A × A = 0
- Tork (τ = r × F) ve açısal momentum (L = r × p) çapraz çarpımla tanımlanır.

Determinant ile:

A × B = (AᵧB_z − A_zBᵧ) î − (AₓB_z − A_zBₓ) ĵ + (AₓBᵧ − AᵧBₓ) k̂ {{neden: Birim vektörlerle kurulan determinantı birinci satıra göre aç}}

### Örnek

A = 2î + 3ĵ, B = î + 4ĵ ⇒ A × B = (2·4 − 3·1) k̂ = **5k̂** {{neden:  ¦ Yalnızca x ve y bileşenleri olduğundan çapraz çarpım formülündeki k̂ terimini uygula}}

> 💡 |A × B|, A ve B'nin oluşturduğu paralelkenarın alanıdır.

## Sınavda nasıl çıkar?

- **Birim dönüşümü:** Çarpanları kesir halinde yaz, birimleri sadeleştir; m² ve m³'te çarpanın karesini/küpünü al.
- **Boyut analizi:** Her terimin boyutunu [M][L][T] cinsinden yaz; bilinmeyen üsleri denklem kurarak bul.
- **Vektör toplama:** Önce bileşenlere ayır, topla, sonra büyüklük ve yönü bul.
- **Nokta/çapraz çarpım:** Bileşen formülleri; diklik için nokta çarpım sıfır, paralellik için çapraz çarpım sıfır.
