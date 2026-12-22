# Gerilme Kavramı

Statik dersinde cisimlere etkiyen dış kuvvetleri ve mesnet tepkilerini bulmayı öğrendik. **Mukavemet** (malzeme mekaniği)
bir adım ileri gider: kuvvetlerin cismin **içinde** nasıl dağıldığını (gerilme) ve cismin nasıl **şekil değiştirdiğini**
inceler. Amaç, bir elemanın **kırılmadan, akmadan ve aşırı şekil değiştirmeden** yükü taşıyıp taşımayacağını belirlemek
ve elemanları buna göre boyutlandırmaktır.

## 1. İç kuvvetler ve kesim yöntemi

Cisim hayalî bir düzlemle kesilir; kesilen parçalardan birinin dengesi yazılarak kesitteki iç kuvvetler bulunur. Genel
durumda kesitte dört tür iç kuvvet bileşeni olabilir:
- **Normal (eksenel) kuvvet N**: kesite dik.
- **Kesme kuvveti V**: kesit düzleminde.
- **Burulma momenti T**: kesite dik eksen etrafında.
- **Eğilme momenti M**: kesit düzlemindeki eksen etrafında.

Bu hafta yalnız eksenel kuvvet ve doğrudan kesmeyle ilgileniyoruz; burulma, eğilme ve kesme sonraki haftalarda gelecek.

## 2. Normal gerilme

Kesite **dik** etkiyen iç kuvvetin birim alana düşen miktarı:

**σ = P/A**   (birim: Pa = N/m²; mühendislikte genellikle **MPa = N/mm²**)

- Çekme pozitif (+), basma negatif (−) kabul edilir.
- Bu ifade **ortalama** gerilmedir; yük kesit ağırlık merkezinden geçiyorsa ve yükleme noktasından yeterince uzaktaysak
  gerilme kesitte düzgün dağılır.
- Örnek: d = 20 mm çaplı çubuk, P = 50 kN ⇒ A = π·20²/4 = 314,2 mm² ⇒ σ = 50 000/314,2 ≈ **159 MPa** (çekme). {{neden:  ¦ Daire kesit alanı formülüne çapı yerleştir ¦ Kuvveti newtona çevirip kesit alanına böl}}

## 3. Kayma gerilmesi

Kesit düzlemine **paralel** etkiyen kuvvetin oluşturduğu gerilme. Ortalama değer:

**τ_ort = V/A** {{neden: Kesme kuvvetinin kesit alanına oranı ortalama kayma gerilmesini verir}}

- **Tek tesirli kayma**: bağlantı elemanı (pim, perçin, cıvata) tek bir kesitten kesilmeye zorlanır ⇒ V = P.
- **Çift tesirli kayma**: eleman iki kesitten kesilir (çatal bağlantı) ⇒ her kesitte V = P/2. {{neden:  ¦ Toplam yük iki kesme düzlemine eşit paylaşılır}}
  Örnek: P = 30 kN, d = 12 mm pim, çift kayma ⇒ τ = 30 000/(2·113,1) ≈ **133 MPa**. {{neden:  ¦ Çift kaymada yükü iki pim kesit alanının toplamına böl}}
- **Zımbalama**: levhadan d çaplı delik zımbalanırken kesilen yüzey, çevre × kalınlık: A = πdt.
  Örnek: d = 20 mm, t = 5 mm, kayma dayanımı 300 MPa ⇒ P = 300·π·20·5 ≈ **94 kN**. {{neden:  ¦ Kayma dayanımını silindirik zımba yan alanıyla çarp}}

## 4. Yatak (ezilme) gerilmesi

Pim ya da cıvata ile delik yüzeyi arasındaki temas basıncı. Gerçek dağılım karmaşıktır; tasarımda **izdüşüm alanı**
kullanılır:

**σ_b = P/(t·d)**   (t: levha kalınlığı, d: pim çapı)

Örnek: P = 30 kN, d = 12 mm, t = 10 mm ⇒ σ_b = 30 000/120 = **250 MPa**. {{neden:  ¦ Yükü pim çapı ve kalınlığın oluşturduğu izdüşüm alanına böl}}

## 5. Eğik düzlemde gerilmeler

Eksenel yüklü bir çubukta, kesite θ açısıyla eğik bir düzlemde hem normal hem kayma gerilmesi oluşur:
- **σ_θ = σ·cos²θ**, **τ_θ = σ·sinθ·cosθ** {{neden: Eğik kesit dengesinden normal ve kayma gerilmesi bileşenleri yazılır}}
- En büyük normal gerilme θ = 0'da (σ), en büyük kayma gerilmesi **θ = 45°'de τ_max = σ/2**.
- Örnek: σ = 100 MPa, θ = 30° ⇒ σ_θ = 75 MPa, τ_θ ≈ 43,3 MPa. {{neden:  ¦ Verilen gerilme ve açıyı eğik düzlem formüllerine yerleştir}}
- Bu yüzden sünek malzemeler (kaymaya zayıf) çekmede 45° doğrultularında akar; gevrek malzemeler ise en büyük normal
  gerilme düzleminde (kesite dik) kırılır.

## 6. Bir noktadaki gerilme durumu

Bir noktadaki gerilme, o noktadan geçen düzlemin yönüne bağlıdır. Sonsuz küçük kübik eleman üzerinde üç normal
(σ_x, σ_y, σ_z) ve üç bağımsız kayma gerilmesi (τ_xy, τ_yz, τ_zx) tanımlanır. Dengeden **τ_xy = τ_yx** (kayma gerilmeleri
birbirine dik yüzeylerde eşit büyüklüktedir).

## 7. Emniyet katsayısı ve tasarım

Gerçek yükler, malzeme özellikleri, üretim kusurları ve analiz varsayımları belirsizdir. Bu nedenle:

**Emniyet katsayısı n = Göçme yükü / İzin verilen yük = σ_göçme/σ_em**

- Sünek malzemede göçme ölçütü genellikle **akma dayanımı** σ_y; gevrekte **kopma dayanımı** σ_u.
- **Emniyetli gerilme**: σ_em = σ_y/n. {{neden: Akma gerilmesini emniyet katsayısına bölerek izin verilen gerilmeyi tanımla}}
- **Tasarım adımları**: (1) statik denge ile iç kuvvetleri bul, (2) gerilme ifadesini yaz, (3) σ ≤ σ_em ya da τ ≤ τ_em
  şartından gerekli alanı/çapı bul, (4) standart ölçüye yuvarla (yukarı).
- Örnek: σ_y = 250 MPa, n = 2 ⇒ σ_em = 125 MPa. P = 40 kN için A ≥ 40 000/125 = 320 mm² ⇒ d ≥ √(4·320/π) ≈ 20,2 mm {{neden:  ¦ Akma gerilmesini emniyet katsayısına böl ¦ Gerekli en küçük alanı kuvvetin emniyetli gerilmeye oranından bul ¦ Daire kesit alanı bağıntısından gereken en küçük çapı çek}}
  ⇒ **d = 22 mm** seçilir. {{neden: Güvenli tarafta kalmak için standart üst çapa yuvarla}}
- Bir bağlantıda **tüm göçme biçimleri** kontrol edilir: çubukta çekme (delikli net kesitte), pimde kayma, levhada yatak
  gerilmesi; en küçük izin verilen yük belirleyicidir.

## Özet

- σ = P/A (dik), τ = V/A (paralel), σ_b = P/(td) (yatak); birim MPa = N/mm². {{neden: -}}
- Tek kayma V = P, çift kayma V = P/2; zımbalama alanı πdt.
- Eğik düzlemde σ_θ = σcos²θ, τ_θ = σ sinθcosθ; τ_max = σ/2 (45°). {{neden: -}}
- Emniyet katsayısı n = σ_göçme/σ_em; tasarımda tüm göçme biçimleri kontrol edilir.
