# Basınçlı Kaplar, Birleşik Yüklemeler ve Akma Kriterleri

Önceki haftalarda eksenel yük, burulma ve eğilmeyi ayrı ayrı inceledik; gerilme dönüşümüyle de bir noktadaki asal
gerilmeleri bulmayı öğrendik. Bu hafta hepsini birleştiriyoruz: **ince cidarlı basınçlı kaplar**, aynı anda birkaç
yüke maruz kalan elemanlar ve çok eksenli gerilme hâlinde akmanın ne zaman başlayacağını söyleyen **Tresca** ve
**von Mises** kriterleri.

## 1. İnce cidarlı basınçlı kaplar

r/t ≳ 10 ise cidar boyunca gerilme düzgün kabul edilir (r: iç yarıçap, t: cidar kalınlığı, p: iç basınç).

**Silindirik kap:**
- Çevresel (teğetsel, "hoop") gerilme: **σ₁ = pr/t**
- Boyuna (eksenel) gerilme: **σ₂ = pr/(2t)** — çevreselin yarısı.
- Türetme: yarım silindirin dengesi 2σ₁tL = p·2rL; kapak dengesi σ₂·2πrt = p·πr². {{neden: Cidar çekme kuvvetlerini iç basıncın oluşturduğu kuvvete eşitle ¦ Eksenel cidar kuvvetini kapaktaki basınç kuvvetine eşitle}}

**Küresel kap:** her doğrultuda **σ = pr/(2t)**.

- Örnek: r = 500 mm, t = 10 mm, p = 2 MPa ⇒ silindirde σ₁ = **100 MPa**, σ₂ = **50 MPa**; aynı boyutlu kürede 50 MPa. {{neden:  ¦ İnce cidarlı silindir ve küre gerilme formüllerini uygula}}
- Silindirik kaplar bu yüzden genellikle **boyuna dikiş boyunca** (çevresel gerilmenin etkisiyle) yarılır. Sosis
  pişerken boyuna çatlar.
- Kalınlık tasarımı: t ≥ pr/σ_em (silindir), t ≥ pr/(2σ_em) (küre). Küre aynı basınç için yarı kalınlık ister.
- Dış yüzeyde σ₃ = 0, iç yüzeyde σ₃ = −p; ince cidarda p ≪ σ₁ olduğundan genellikle ihmal edilir. Ama **mutlak en büyük
  kayma** σ₃ = 0 ile hesaplanır: τ_mutlak = σ₁/2 = pr/(2t). {{neden: -}}
- Şekil değiştirme (Hooke): ε_çevre = (σ₁ − νσ₂)/E; yarıçaptaki artış Δr = r·ε_çevre. Örnek (E = 200 GPa, ν = 0,3):
  ε_çevre = (100 − 15)/200 000 = 425μ ⇒ Δr ≈ 0,21 mm. {{neden: İki eksenli gerilmede çevresel gerinimi Hooke yasasıyla yaz ¦ Çevre uzaması yarıçapla orantılı olduğundan gerinimi yarıçapla çarp ¦ σ₁, σ₂, E ve ν değerlerini Hooke bağıntısına koy ¦ Yarıçap r ile çevresel şekil değiştirme ε_çevre değerini çarp}}
- Eğik kaynak dikişi: dikiş normali çevresel yönle θ yapıyorsa dönüşüm denklemleri (10. hafta) kullanılır.

## 2. Birleşik yüklemeler

Doğrusal elastik bölgede her yükün etkisi ayrı hesaplanıp **süperpoze** edilir:
1. Kritik kesiti seç; o kesitteki **iç kuvvetleri** bul: N, V, M, T.
2. Kritik noktada her birinin gerilmesini hesapla: σ = N/A, σ = Mc/I, τ = Tc/J, τ = VQ/(It).
3. Aynı tür bileşenleri topla (σ'lar σ_x'te, τ'lar τ_xy'de; yönlerine dikkat).
4. Dönüşüm/Mohr ile **asal gerilmeleri** ve τ_max'ı bul.
5. Akma kriteriyle karşılaştır.

**Eğilme + burulma (miller):** dolu dairesel milde yüzeyde σ = 32M/(πd³), τ = 16T/(πd³). Asal gerilmeler:
σ_1,2 = σ/2 ± √((σ/2)² + τ²). {{neden: -}}
- Örnek: d = 50 mm, M = 1,2 kN·m, T = 1,5 kN·m ⇒ σ ≈ 97,8 MPa, τ ≈ 61,1 MPa ⇒ σ₁ ≈ 127,2, σ₂ ≈ −29,4,
  τ_max ≈ 78,3 MPa. {{neden:  ¦ Dolu dairesel mil için eğilme ve burulma formüllerini uygula ¦ Bulunan σ ve τ değerlerini asal gerilme bağıntısına koy}}
- Kısa formüller: Tresca'ya göre **τ_max = 16√(M² + T²)/(πd³)**; von Mises'e göre
  **σ_eş = 32√(M² + 0,75T²)/(πd³)**. {{neden: Eğilme ve burulma gerilmelerini Tresca kriterinde birleştir ¦ Eğilme ve burulma gerilmelerini von Mises kriterinde birleştir}}

**Basınç + burulma (borular):** kapalı ince boru, p = 4 MPa, r = 50, t = 3 mm, T = 2 kN·m ⇒ σ_çevre ≈ 66,7, σ_boy ≈ 33,3,
τ = T/(2πr²t) ≈ 42,4 MPa ⇒ σ₁ ≈ 95,6, σ₂ ≈ 4,4 MPa. {{neden:  ¦ İnce cidarlı basınçlı kap ve burulma formüllerini ayrı uygula ¦ Elde edilen normal ve kayma gerilmelerinden asal gerilmeleri bul}}

## 3. Akma kriterleri (sünek malzemeler)

Çekme deneyi tek eksenli σ_y verir; çok eksenli durumda hangi birleşimin akmaya yol açtığı kriterlerle belirlenir.

**Tresca (en büyük kayma gerilmesi):** akma, τ_mutlak çekme deneyindeki akma kaymasına (σ_y/2) ulaşınca başlar:
- **σ_maks − σ_min = σ_y** (σ₃ = 0 dahil). Düzlem gerilmede: aynı işaretli σ₁, σ₂ için |σ₁| ≤ σ_y, |σ₂| ≤ σ_y;
  zıt işaretliyse |σ₁ − σ₂| ≤ σ_y. Grafikte altıgen. {{neden: -}}

**von Mises (en büyük çarpılma enerjisi):** eşdeğer gerilme
- **σ_eş = √(σ₁² − σ₁σ₂ + σ₂²)** (düzlem gerilme) ≤ σ_y. Grafikte elips.
- σ_x, σ_y, τ_xy cinsinden: σ_eş = √(σ_x² − σ_xσ_y + σ_y² + 3τ_xy²). Tek eksenli σ + τ için **√(σ² + 3τ²)**.
- **Saf kayma**da akma: von Mises τ_y = σ_y/√3 ≈ 0,577σ_y; Tresca τ_y = 0,5σ_y. {{neden: -}}
- Tresca her zaman von Mises'ten daha **muhafazakâr** (en fazla %15 fark); deneyler sünek metallerde von Mises'e daha yakın.

**Güvenlik katsayısı:** n = σ_y/σ_eş (von Mises) veya n = σ_y/(σ_maks − σ_min) (Tresca).

Örnekler:
- Silindir (σ₁ = 100, σ₂ = 50, σ₃ = 0): Tresca 100 MPa, von Mises ≈ 86,6 MPa.
- σ_x = 80, σ_y = −40, τ = 30 (σ₁ ≈ 87,1, σ₂ ≈ −47,1), akma dayanımı 250 MPa ⇒ von Mises ≈ 117,9 (n ≈ 2,12), Tresca 134,2 (n ≈ 1,86). {{neden:  ¦ Asal gerilmeleri akma kriterlerine koyup akma dayanımıyla güvenlik katsayısını bul}}

## 4. Gevrek malzemeler

- **En büyük normal gerilme (Rankine)**: kırılma σ₁ = σ_ç (çekme dayanımı) veya |σ₃| = σ_b (basma dayanımı) olunca.
- **Mohr kriteri (Coulomb–Mohr)**: çekme ve basma dayanımı farklı malzemeler için: σ₁/σ_ç − σ₂/σ_b ≤ 1
  (σ₁ > 0 > σ₂). Dökme demir, beton, kaya.

## Özet

- Silindir: σ_çevre = pr/t, σ_boy = pr/(2t); küre: pr/(2t).
- Birleşik yük: iç kuvvetler → gerilmeler → süperpozisyon → asal gerilmeler → kriter.
- Tresca: σ_maks − σ_min ≤ σ_y; von Mises: √(σ₁² − σ₁σ₂ + σ₂²) ≤ σ_y. {{neden: -}}
- Mil: τ_max = 16√(M² + T²)/(πd³); σ_eş = 32√(M² + 0,75T²)/(πd³). {{neden: -}}
