# Kristalografik Doğrultu ve Düzlemler, X-Işını Kırınımı

Metaller belirli düzlemler boyunca, belirli doğrultularda kayar; tek kristallerin özellikleri yöne göre değişir; X-ışınları
belirli düzlemlerden yansır. Bunları konuşabilmek için doğrultuları ve düzlemleri **adlandırmamız** gerekir. Bu hafta
**doğrultu indislerini**, **Miller indislerini**, atom yoğunluklarını ve **X-ışını kırınımını** öğreniyoruz.

## 1. Nokta koordinatları

Birim hücre köşesi orijin; koordinatlar kafes parametresinin kesirleri: (q r s). Örnek: BCC merkez atomu (½ ½ ½).

## 2. Doğrultu indisleri [uvw]

1. Doğrultu üzerindeki iki noktanın koordinatlarını yaz: baş − kuyruk.
2. Farkları ortak çarpanla en küçük tam sayılara getir.
3. Köşeli paranteze yaz; negatif sayı üstte çizgiyle (ū) gösterilir.
Örnek: (0 0 0) → (½ 1 0) ⇒ ½, 1, 0 ⇒ **[120]**. (1 0 1) → (0 1 0) ⇒ −1, 1, −1 ⇒ **[1̄11̄]**.
- [uvw] ile [ūv̄w̄] zıt yönlüdür. **Doğrultu ailesi** ⟨uvw⟩: kübikte eşdeğer doğrultular (⟨100⟩: [100], [010], [001] ve
  negatifleri).
- Hekzagonal sistemde dört indisli Miller–Bravais gösterimi [uvtw] kullanılır (t = −(u + v)).

## 3. Düzlemler: Miller indisleri (hkl)

1. Düzlem orijinden geçiyorsa orijini kaydır.
2. Eksenleri kestiği noktaları (a, b, c cinsinden) bul; paralelse kesişim ∞.
3. **Tersini al**, en küçük tam sayılara getir ⇒ (hkl).
Örnek: kesişimler 1, ∞, ½ ⇒ tersleri 1, 0, 2 ⇒ **(102)**. Kesişimler −1, ½, ∞ ⇒ **(1̄20)**.
- **Düzlem ailesi** {hkl}: kübikte {100} küpün 6 yüzünü, {111} sekizyüzlü düzlemleri içerir.
- Kübikte [hkl] doğrultusu (hkl) düzlemine **diktir**.
- Paralel düzlemler aynı indisle gösterilir; (hkl) ile (h̄k̄l̄) aynı düzlem kümesidir.
- Hekzagonalde (hkil), i = −(h + k).

## 4. Doğrusal ve düzlemsel yoğunluk

- **Doğrusal yoğunluk LD** = (merkezi doğrultu vektörü üzerinde olan atom sayısı)/(vektör uzunluğu).
  FCC [110]: 2 atom / 4R ⇒ **LD = 1/(2R)**; Cu (R = 0,128 nm) ⇒ 3,91 nm⁻¹. BCC [111]: 2 atom / 4R ⇒ Fe 4,03 nm⁻¹. {{neden: Yüzey köşegeni boyunca merkezden geçen atom sayısını uzunluğa böl ¦ Pay ve paydayı sadeleştirerek LD ifadesini yaz ¦  ¦ Cu yarıçapını LD formülünde yerine koy ¦ Cisim köşegeni boyunca atom sayısını uzunluğa böl ¦ Fe yarıçapını LD formülünde yerine koy}}
- **Düzlemsel yoğunluk PD** = (merkezi düzlem üzerindeki atom sayısı)/(düzlem alanı).
  - FCC (100): 2 atom / a² = **1/(4R²)** ⇒ Cu: 15,3 nm⁻². {{neden: Yüzeydeki atom sayısını düzlem alanına bölüp a değerini R cinsinden yaz ¦ Cu yarıçapını düzlemsel yoğunluk ifadesinde yerine koy}}
  - FCC (110): 2 atom / (a·a√2) = **1/(4√2R²)** ⇒ Cu: 10,8 nm⁻². {{neden: Düzlemdeki atom sayısını dikdörtgen alanına bölüp a değerini R cinsinden yaz ¦ Cu yarıçapını düzlemsel yoğunluk ifadesinde yerine koy}}
  - FCC (111): üçgen alanı 4√3R², 2 atom ⇒ **1/(2√3R²)** ⇒ Cu: 17,6 nm⁻² (en sıkı).
  - BCC (110): 2 atom / (a²√2) = **3/(8√2R²)** ⇒ Fe: 17,2 nm⁻² (BCC'de en sıkı). {{neden: Düzlemdeki atom sayısını alana bölüp BCC için a değerini R cinsinden yaz ¦ Fe yarıçapını düzlemsel yoğunluk ifadesinde yerine koy}}
- Kayma (plastik deformasyon) genellikle **en sıkı düzlemlerde, en sıkı doğrultularda** olur (FCC: {111}⟨110⟩).

## 5. X-ışını kırınımı

Dalga boyu atomlar arası uzaklık mertebesinde (≈ 0,1 nm) olan X-ışınları paralel düzlemlerden saçılır; yol farkı dalga boyunun tam
katıysa yapıcı girişim olur:
**Bragg yasası: nλ = 2d_hkl sin θ** (θ: gelme açısı; difraktometrede ölçülen 2θ).
**Kübikte düzlemler arası uzaklık: d_hkl = a/√(h² + k² + l²)**. {{neden: -}}

**Yansıma kuralları** (kübik): BCC'de h + k + l **çift**; FCC'de h, k, l **hepsi tek veya hepsi çift**; SC'de hepsi.
FCC'de ilk pikler: (111), (200), (220), (311)… BCC'de: (110), (200), (211)…

Örnekler:
- Fe (BCC, a = 0,2866 nm), (220), λ = 0,1790 nm: d = 0,1013 nm ⇒ sin θ ≈ 0,883 ⇒ **2θ ≈ 124,1°**. {{neden: Kübik düzlemler arası uzaklık formülünde a ve Miller indislerini yerine koy ¦ Bragg yasasında birinci mertebe için sin θ değerini çek ¦ Ters sinüsle θ açısını alıp ikiyle çarp}}
- Al (FCC, a = 0,4049 nm), (111), λ = 0,1542 nm: d ≈ 0,2338 nm ⇒ **2θ ≈ 38,5°**. {{neden: Kübik düzlemler arası uzaklık formülünde a ve Miller indislerini yerine koy ¦ Bragg yasasından θ açısını çekip ikiyle çarp}}
- Ters problem: Fe'nin (110) piki 2θ = 44,67°'de (λ = 0,1542 nm) ⇒ d ≈ 0,2029 nm ⇒ a = d√2 ≈ **0,2869 nm**. {{neden:  ¦ Bragg yasasından düzlemler arası uzaklık d değerini çek ¦ Kübik d_hkl bağıntısında Miller indislerini yazıp a değerini çek}}
- Cu (a = 0,3620 nm, λ = 0,1542 nm) pikleri: (111) 43,3°, (200) 50,4°, (220) 74,1°, (311) 89,9°.

Kırınım; kristal yapı ve kafes parametresi belirleme, faz tanımlama, tane boyutu ve gerilme ölçümünde kullanılır.

## Sınavda nasıl çıkar?

- Çizimden doğrultu ve düzlem indisi bulma; verilen indisi birim hücrede çizme.
- Doğrultu/düzlem aileleri; dik doğrultu–düzlem ilişkisi.
- LD ve PD türetimi; en sıkı düzlem ve doğrultular.
- Bragg yasası: 2θ, d, a hesabı; yansıma kurallarıyla yapı belirleme.
