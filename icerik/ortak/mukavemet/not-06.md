# Kesme Kuvveti ve Eğilme Momenti Diyagramları

**Kirişler**, eksenine dik yük taşıyan uzun elemanlardır: köprüler, döşemeler, vinç kolları, taşıt şasileri. Bir kirişi
tasarlamak için önce her kesitteki **kesme kuvveti V** ve **eğilme momenti M** bilinmelidir; en büyük değerleri ve yerlerini
gösteren **V ve M diyagramları** bu haftanın konusudur. Gelecek haftalarda bu değerlerden gerilme ve sehim hesaplanacak.

## 1. Kiriş tipleri ve yükler

- **Basit mesnetli**: bir ucu sabit mafsal, diğeri kayıcı mesnet.
- **Konsol (ankastre)**: bir ucu ankastre, diğeri serbest.
- **Çıkmalı (konsollu)**: basit mesnetli kirişin bir ya da iki ucu mesnetten taşar.
- Bu üçü **izostatiktir** (tepkiler dengeden bulunur); sürekli ve iki ucu ankastre kirişler hiperstatiktir (13. hafta).
- Yükler: **tekil kuvvet** P, **yayılı yük** w (kN/m; düzgün ya da doğrusal), **tekil moment (kuvvet çifti)** M₀.
- Yayılı yükün bileşkesi = yük diyagramının **alanı**, etki noktası = alanın **ağırlık merkezi** (düzgün yük: ortası;
  üçgen yük: büyük uçtan 1/3).

## 2. İşaret kabulü

Kesitin **solundaki** parça düşünüldüğünde:
- **V pozitif**: sol parçanın kesit yüzünde aşağı doğru (sol parça üzerindeki dış kuvvetlerin toplamı yukarı).
- **M pozitif**: kirişi **"gülen yüz"** biçiminde eğer (üst lifler basma, alt lifler çekme); sol parçanın kesit yüzünde saat yönünün tersine (sol parçadaki dış kuvvetlerin kesite göre momenti saat yönünde).

## 3. Kesim yöntemi

1. Mesnet tepkilerini bul (ΣF_y = 0, ΣM = 0).
2. Yükün değiştiği her noktada bölge sınırı koy; her bölgede x uzaklığında kesim yap.
3. Sol parçanın dengesinden V(x) ve M(x) denklemlerini yaz; çiz.

Standart sonuçlar:
| Kiriş ve yük | Tepkiler | M_max |
|---|---|---|
| Basit mesnetli, ortada P | P/2, P/2 | **PL/4** (ortada) |
| Basit mesnetli, a'da P (b = L − a) | Pb/L, Pa/L | **Pab/L** (yükün altında) |
| Basit mesnetli, düzgün w | wL/2, wL/2 | **wL²/8** (ortada) |
| Konsol, uçta P | P, M = PL | **PL** (ankastrede) |
| Konsol, düzgün w | wL, M = wL²/2 | **wL²/2** (ankastrede) |
| Basit mesnetli, üçgen (0 → w₀) | w₀L/6, w₀L/3 | **w₀L²/(9√3)** (x = L/√3) |

Örnek: P = 30 kN, a = 2 m, b = 4 m, L = 6 m ⇒ R_A = 20 kN, R_B = 10 kN, M_max = 30·2·4/6 = **40 kN·m**. {{neden:  ¦ Statik dengeden mesnet tepkilerini ve yük altındaki en büyük momenti bul}}

## 4. Yük, kesme ve moment arasındaki ilişkiler

Kirişten alınan dx elemanının dengesinden (w aşağı pozitif):

- **dV/dx = −w**   ⇒   V₂ − V₁ = −(iki nokta arasındaki yük diyagramının alanı) {{neden: Kesme kuvvetinin türevi yayılı yükün eksilisine eşittir ¦ Diferansiyel bağıntının iki nokta arasında integralini al}}
- **dM/dx = V**   ⇒   M₂ − M₁ = (iki nokta arasındaki kesme diyagramının alanı) {{neden: Eğilme momentinin türevi kesme kuvvetine eşittir ¦ Diferansiyel bağıntının iki nokta arasında integralini al}}

Sonuçlar:
- Yük yoksa V sabit, M doğrusal; düzgün yükte V doğrusal, M **parabol**; üçgen yükte V parabol, M kübik.
- **Tekil kuvvet** V diyagramında kuvvet kadar **sıçrama**, M diyagramında kırılma (eğim değişimi) yapar.
- **Tekil moment (kuvvet çifti)** M diyagramında moment kadar **sıçrama** yapar, V'yi etkilemez (saat yönünde M₀ ⇒ M
  yukarı sıçrar).
- **M'nin yerel en büyük/küçük değerleri V = 0** (ya da V'nin işaret değiştirdiği) noktalardadır.
- Serbest uçta ve basit mesnette (dış moment yoksa) M = 0.

## 5. Alan yöntemiyle çizim

1. Tepkileri bul.
2. V diyagramı: soldan başla; tekil kuvvetlerde sıçra, yayılı yükte yük alanı kadar azalt.
3. M diyagramı: V diyagramının alanlarını sırayla ekle; tekil momentlerde sıçra.
4. Kontrol: sağ uçta V ve M sınır koşullarını sağlamalı (genellikle sıfır).

Örnek (çıkmalı kiriş): A (x = 0) ve B (x = 6 m) mesnetleri, kiriş C'ye (x = 8 m) uzanıyor, tüm boyda w = 10 kN/m.
- ΣM_A: R_B·6 = 10·8·4 ⇒ R_B ≈ 53,3 kN, R_A ≈ 26,7 kN. {{neden: A mesnedine göre statik moment dengesini yaz ¦ Moment denkleminden R_B değerini, düşey dengeden R_A değerini çek}}
- V = 0 ⇒ x = 26,7/10 = 2,67 m ⇒ M⁺_max = 26,7·2,67 − 10·2,67²/2 ≈ **35,6 kN·m**. {{neden: En büyük pozitif momentin yerini bulmak için kesmeyi sıfırla ¦ Kesme kuvveti denkleminden sıfır geçiş konumunu çöz ¦ Bulunan konumu eğilme momenti ifadesine yerleştir}}
- B mesnedinde M = −10·2²/2 = **−20 kN·m** (negatif moment, üst lifler çekmede).

Örnek (birleşik): basit mesnetli L = 10 m, w = 5 kN/m + x = 3 m'de P = 40 kN ⇒ R_A = 53, R_B = 37 kN; V, x = 3 m'de
+38'den −2'ye geçer ⇒ M_max = 53·3 − 5·3²/2 = **136,5 kN·m** (tekil yükün altında). {{neden:  ¦ Denge denklemleriyle iki mesnet tepkisini bul ¦ Yayılı yük ve tekil yükü R_A tepkisinden çıkararak kesme sıçramasını bul ¦ Kesmenin işaret değiştirdiği noktada eğilme momentini al}}

## Özet

- İşaret: pozitif M kirişi "gülen yüz" yapar.
- dV/dx = −w, dM/dx = V; ΔV = −yük alanı, ΔM = V alanı. {{neden: -}}
- Tekil kuvvet V'de, tekil moment M'de sıçrama yapar.
- M_max, V = 0 (ya da işaret değiştiren) noktalarda.
- Standart: PL/4, Pab/L, wL²/8, PL, wL²/2.
