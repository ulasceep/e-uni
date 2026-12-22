# Kirişlerde Sehim I: İntegrasyon Yöntemi

Bir kirişin dayanımı yeterli olsa bile çok fazla eğilmesi kabul edilmez: sıvalar çatlar, kapılar sıkışır, makine
milleri yataklarda sürter. Bu hafta kiriş ekseninin yük altındaki biçimini, yani **elastik eğriyi** bulmayı
öğreniyoruz: **sehim** v(x) ve **eğim** θ(x).

## 1. Elastik eğrinin diferansiyel denklemi

7. haftadan eğrilik: 1/ρ = M/(EI). Küçük eğimlerde 1/ρ ≈ d²v/dx²: {{neden: -}}

**EI·v″ = M(x)** {{neden: İki eğrilik ifadesini eşitleyip EI ile çarp}}

Türev zinciri (EI sabitse):
- EI v⁗ = −w(x) (yayılı yük, aşağı pozitif w)
- EI v‴ = V(x) {{neden: Moment denkleminin x'e göre türevini al}}
- EI v″ = M(x) {{neden: -}}
- v′ = θ (eğim, radyan)
- v: sehim (yukarı pozitif; aşağı sehim negatif çıkar)

İşaret kuralı: pozitif moment kirişi yukarı içbükey (gülen yüz) eğer ⇒ v″ > 0.

## 2. İntegrasyon yöntemi

1. Mesnet tepkilerini bul, M(x)'i yaz (gerekirse bölgelere ayır).
2. EI v″ = M(x)'i bir kez integre et: EI v′ = ∫M dx + C₁.
3. Tekrar integre et: EI v = ∫∫M dx dx + C₁x + C₂.
4. **Sınır koşulları**:
   - Basit mesnet (mafsal, kayıcı): **v = 0**
   - Ankastre: **v = 0** ve **v′ = 0**
   - Serbest uç: M = 0, V = 0 (zaten M(x) içinde)
5. Bölge varsa **süreklilik koşulları**: bölge sınırında v ve v′ her iki taraftan eşit.

**Örnek 1 (konsol, uçta P)**: ankastre x = 0, serbest uç x = L. M(x) = −P(L − x).
EI v″ = −P(L − x) ⇒ EI v′ = −P(Lx − x²/2) + C₁; v′(0) = 0 ⇒ C₁ = 0. EI v = −P(Lx²/2 − x³/6) + C₂; v(0) = 0 ⇒ C₂ = 0.
Uçta: **v_max = −PL³/(3EI)**, **θ_max = −PL²/(2EI)**.
Sayısal: P = 5 kN, L = 2 m, E = 200 GPa, I = 8×10⁶ mm⁴ ⇒ v = 8,33 mm (aşağı), θ = 0,00625 rad. {{neden: x kesitinin sağındaki uç yükün oluşturduğu momenti yaz ¦ Moment ifadesini elastik eğri diferansiyel denklemine yerleştir ¦ Denklemin x'e göre birinci integralini al ¦ Ankastre mesnette eğimin sıfır olma sınır koşulunu yaz ¦ Sınır koşulunu eğim denkleminde yerine koyarak sabiti bul ¦ Eğim denkleminin x'e göre integralini al ¦ Ankastre mesnette sehimin sıfır olma sınır koşulunu yaz ¦ Sınır koşulunu sehim denkleminde yerine koyarak sabiti bul ¦ Sehim ve eğim denklemlerinde x yerine L koy ¦  ¦ Verilen sayısal değerleri uç sehim ve eğim formüllerine yerleştir}}

**Örnek 2 (basit kiriş, düzgün yük)**: M(x) = (wL/2)x − wx²/2.
EI v = wLx³/12 − wx⁴/24 + C₁x + C₂; v(0) = 0 ⇒ C₂ = 0; v(L) = 0 ⇒ C₁ = −wL³/24.
Ortada: **v_max = −5wL⁴/(384EI)**; uçlarda θ = ∓wL³/(24EI).
Sayısal: w = 10 kN/m, L = 6 m, I = 1×10⁸ mm⁴, E = 200 GPa ⇒ v ≈ 8,44 mm; sınır L/360 = 16,7 mm ✓. {{neden: Sol mesnet tepkisi ve yayılı yükün momentini yaz ¦ Elastik eğri denkleminin art arda iki integralini al ¦ Sol basit mesnette sehimin sıfır olduğunu kullan ¦ Sol sınır koşulunu sehim denklemine koyarak C₂ sabitini bul ¦ Sağ basit mesnette sehimin sıfır olduğunu kullan ¦ Sağ sınır koşulunu sehim denklemine koyarak C₁ sabitini bul ¦ Sehim denkleminde kiriş ortası x değerini yerine koy ¦ Eğim denkleminde iki uç koordinatını yerine koy ¦  ¦ Sayısal değerleri en büyük sehim formülünde yerine koy ¦ Bulunan sehimi izin verilen sehim sınırıyla karşılaştır}}

## 3. Tekillik (Macaulay) fonksiyonları

Tekil yükler ve yayılı yükün başlayıp bittiği yerler M(x)'i bölgelere ayırır; her bölge iki sabit ekler.
**Macaulay parantezi** tek bir ifade yazmayı sağlar:

⟨x − a⟩ⁿ = 0 (x < a), (x − a)ⁿ (x ≥ a); integrali ⟨x − a⟩ⁿ⁺¹/(n + 1). {{neden: -}}

- Tekil kuvvet P (a'da, aşağı): M'ye −P⟨x − a⟩ katkısı.
- Tekil moment M₀ (a'da, saat yönü): +M₀⟨x − a⟩⁰.
- a'dan başlayan düzgün yük w: −w⟨x − a⟩²/2.
Parantezler integralde açılmaz; yalnız iki sabit (C₁, C₂) kalır.

**Örnek 3**: L = 6 m basit kiriş, soldan a = 2 m'de P = 30 kN; EI = 200 GPa × 10⁸ mm⁴.
R_A = 20 kN. EI v″ = 20x − 30⟨x − 2⟩ (kN, m). İntegrasyon ve v(0) = v(6) = 0 ile en büyük sehim, v′ = 0 noktasında
x ≈ 2,73 m'de **≈ 5,81 mm**; yük altındaki sehim Pa²b²/(3EIL) ≈ 5,33 mm. {{neden:  ¦  ¦ Sağ mesnete göre moment dengesinden sol tepkiyi bul ¦ Moment ifadesini tekillik fonksiyonuyla tek denklemde yaz ¦ Tekil yüklü basit kiriş sehim formülünü uygula}}

## 4. Sehim tabloları

Sık kullanılan durumlar (büyüklük olarak):
| Durum | v_max | θ_max |
|---|---|---|
| Konsol, uçta P | PL³/(3EI) | PL²/(2EI) |
| Konsol, düzgün w | wL⁴/(8EI) | wL³/(6EI) |
| Konsol, uçta moment M₀ | M₀L²/(2EI) | M₀L/(EI) |
| Basit, ortada P | PL³/(48EI) | PL²/(16EI) |
| Basit, düzgün w | 5wL⁴/(384EI) | wL³/(24EI) |
| Basit, bir uçta M₀ | M₀L²/(9√3EI) (x = L/√3) | M₀L/(3EI) (moment ucunda) |

## 5. Rijitlik tasarımı

- Sehim sınırları: binalarda genellikle **L/360** (hareketli yük), **L/240–L/300** (toplam); makine millerinde
  çok daha sıkı.
- Sehim **1/EI** ile ve L'nin yüksek kuvvetleriyle (L³, L⁴) orantılıdır: açıklık iki katına çıkarsa düzgün yükte sehim
  **16 kat** artar.
- Malzeme değiştirmek (çelik E ≈ 200, alüminyum ≈ 70 GPa) dayanımı korusa bile sehimi artırabilir.
- Gerekli I: örnek w = 12 kN/m, L = 5 m, sınır L/300 ⇒ I ≥ 5wL⁴·300/(384EL) ≈ **2,93×10⁷ mm⁴**. {{neden:  ¦ En büyük sehim formülünü sehim sınırına eşitleyip I'yı çek}}

## Özet

- EI v″ = M; v′ = θ. {{neden: -}}
- Sınır koşulları: mafsalda v = 0; ankastrede v = 0, v′ = 0. {{neden: -}}
- Macaulay fonksiyonlarıyla tek denklem, iki sabit.
- Tablo formülleri: PL³/(3EI), wL⁴/(8EI), PL³/(48EI), 5wL⁴/(384EI).
