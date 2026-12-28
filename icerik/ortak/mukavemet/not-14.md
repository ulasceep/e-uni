# Kolonların Burkulması ve Dönem Tekrarı

Şimdiye kadar bir elemanın **dayanım** (gerilme ≤ emniyet) ve **rijitlik** (sehim ≤ sınır) koşullarına baktık.
Narin basınç elemanlarında üçüncü bir hasar biçimi vardır: gerilme akma sınırına ulaşmadan eleman yana doğru aniden
eğilir. Buna **burkulma** (kararlılık kaybı) denir. Bu hafta Euler kritik yükünü, mesnet koşullarının etkisini,
narinliği ve dönemin genel tekrarını işliyoruz.

## 1. Kararlılık kavramı

- **Kararlı** denge: küçük bir sapmadan sonra sistem eski konumuna döner.
- **Kararsız** denge: küçük bir sapma büyür.
- **Kritik yük** P_cr: denge kararlıdan kararsıza geçtiği yük. Basınç çubuğu P < P_cr iken düz kalır;
  P = P_cr'de eğilmiş biçimde de denge mümkün olur.

## 2. Euler kritik yükü (iki ucu mafsallı)

Hafifçe eğilmiş kolonda M = −Pv ⇒ **EIv″ + Pv = 0**. Çözüm v = A sin(kx) + B cos(kx), k² = P/(EI). Sınır koşulları
v(0) = v(L) = 0 ⇒ B = 0 ve sin(kL) = 0 ⇒ kL = nπ. En küçük (n = 1): {{neden: Eğilmiş kesitte eksenel yükün oluşturduğu momenti yaz ¦ M ifadesini elastik eğri denklemine koyup aynı tarafa topla ¦ İkinci mertebe sabit katsayılı diferansiyel denklemin genel çözümünü yaz ¦ İki mafsallı uçta sehimin sıfır olduğunu yaz ¦ Sınır koşullarını genel çözüme koyarak katsayı koşulunu çıkar ¦ Sinüsün sıfır olduğu açı değerlerini yaz ¦ }}

**P_cr = π²EI/L²** {{neden: k yerine tanımını koyup P için çöz}}

- I: **en küçük** atalet momenti (kolon zayıf ekseni etrafında burkulur).
- Kritik yük **malzemenin dayanımına değil, E'ye** bağlıdır: yüksek dayanımlı çelik burkulmada sıradan çelikten
  üstün değildir.
- Örnek: d = 50 mm dolu çelik çubuk, L = 2 m, E = 200 GPa ⇒ I ≈ 306 800 mm⁴ ⇒ **P_cr ≈ 151,4 kN**. {{neden:  ¦ Dolu dairesel kesitin atalet momentini d'den bul ¦ E, I ve L değerlerini Euler kritik yük formülüne koy}}

## 3. Mesnet koşulları ve etkin boy

**P_cr = π²EI/(KL)²**, KL = L_e (etkin burkulma boyu):

| Mesnet | K |
|---|---|
| Ankastre–serbest (konsol kolon) | 2 |
| Mafsal–mafsal | 1 |
| Ankastre–mafsal | 0,7 |
| Ankastre–ankastre | 0,5 |

Etkin boy, burkulma biçiminde iki büküm noktası (moment sıfır) arasındaki uzaklıktır. Aynı çubuk (d = 50, L = 2 m)
için: K = 2 ⇒ 37,8 kN; K = 1 ⇒ 151,4 kN; K = 0,7 ⇒ 309 kN; K = 0,5 ⇒ 606 kN. {{neden:  ¦ Etkin boy katsayısı K değerini Euler formülüne yerleştir ¦ Yeni K değeriyle Euler kritik yükünü güncelle ¦ Yeni K değeriyle Euler kritik yükünü güncelle ¦ Son K değeriyle Euler kritik yükünü bul}}

**Ara destek (tutma)**: kolon zayıf ekseninde ortadan tutulursa o eksendeki etkin boy yarıya iner, kritik yük 4 katına
çıkar. Her eksen ayrı kontrol edilir: P_cr = min(π²EI_güçlü/(K L_güçlü)², π²EI_zayıf/(K L_zayıf)²). {{neden: -}}

## 4. Kritik gerilme ve narinlik

**σ_cr = P_cr/A = π²E/λ²**,   **λ = KL/r** (narinlik oranı), **r = √(I/A)** (atalet yarıçapı).

- Örnek: d = 50 mm ⇒ r = d/4 = 12,5 mm; L = 2 m mafsallı ⇒ λ = 160 ⇒ σ_cr ≈ 77,1 MPa (akma 250 MPa'nın çok altında). {{neden:  ¦ Dolu dairenin jirasyon yarıçapı bağıntısını uygula ¦  ¦ Etkin boyu jirasyon yarıçapı r'ye bölerek narinliği bul ¦ Narinlik λ ve E ile Euler kritik gerilmesini bul}}
- Euler formülü yalnız **σ_cr ≤ σ_orantı** iken geçerlidir. Sınır narinlik: **λ_c = π√(E/σ_y)**; çelik
  (E = 200 GPa, σ_y = 250 MPa) için ≈ **89**. {{neden:  ¦ Euler kritik gerilmesini akma gerilmesine eşitleyip λ_c değerini çek ¦ Çeliğin E ve σ_y değerlerini yerine koy}}
- λ > λ_c: **uzun (narin) kolon**, Euler burkulması.
- λ küçükse: **kısa kolon**, ezilme (σ = P/A ≤ σ_y). Örnek λ = 40 için Euler σ_cr ≈ 1234 MPa çıkar; bu anlamsızdır,
  akma belirleyicidir.
- Arada **orta boy kolonlar**: elastik olmayan burkulma; Johnson parabolü veya yönetmelik eğrileri (ör. Eurocode 3
  burkulma eğrileri) kullanılır.

## 5. Kolon tasarımı

- Güvenlik katsayısıyla: **P_em = P_cr/n**. Çelikte burkulma için n ≈ 2–3 alınır. {{neden: -}}
- Gerekli I: I ≥ nP(KL)²/(π²E). Örnek: P = 50 kN, n = 3, ankastre–serbest L = 2,5 m ⇒ I ≥ 1,90×10⁶ mm⁴ ⇒ dolu
  çubuk **d ≈ 79 mm**. {{neden: Güvenlikli Euler denkleminden atalet momenti I'yı çek ¦  ¦ Verilen değerleri ve ankastre–serbest K katsayısını formüle koy ¦ }}
- Verimli kesitler: **boru ve kutu** kesitler (her yönde büyük r, aynı alanla); I profillerde zayıf eksen
  belirleyicidir.
- Kusurlar (başlangıç eğriliği, yük kaçıklığı) gerçek taşıma gücünü Euler değerinin altına düşürür; sekant formülü
  bu etkiyi hesaba katar.
- **Isıl burkulma**: iki rijit duvar arasındaki çubuk ısıtılırsa basınç kuvveti doğar: P = EAαΔT; P = P_cr ⇒
  ΔT_cr = π²I/(αAL²). Raylardaki dilatasyon boşlukları bu yüzdendir. {{neden: -}}

## 6. Dönem tekrarı: formül haritası

| Konu | Temel bağıntı |
|---|---|
| Gerilme, şekil değiştirme | σ = P/A, ε = δ/L, σ = Eε, ν = −ε_yanal/ε_eksenel |
| Eksenel yükleme | δ = PL/(EA), δ_T = αΔTL |
| Burulma | τ = Tρ/J, φ = TL/(GJ), P = Tω |
| Eğilme | σ = −My/I, σ_max = M/S |
| Kirişte kayma | τ = VQ/(It), dikdörtgen 1,5V/A |
| Dönüşüm | σ_1,2 = σ_ort ± R |
| Basınçlı kap | pr/t, pr/(2t) |
| Akma | Tresca σ₁ − σ₃ ≤ σ_y; von Mises √(σ₁² − σ₁σ₂ + σ₂²) ≤ σ_y |
| Sehim | EIv″ = M; PL³/(3EI), 5wL⁴/(384EI) |
| Burkulma | P_cr = π²EI/(KL)², λ = KL/r |

**Problem çözme stratejisi**: (1) serbest cisim diyagramı ve denge; (2) iç kuvvetler (N, V, M, T); (3) kritik kesit
ve nokta; (4) gerilme veya şekil değiştirme formülü; (5) gerekirse uyumluluk; (6) kriterle karşılaştırma; (7) birim
ve mertebe kontrolü (N, mm, MPa uyumu).

## Özet

- P_cr = π²EI/(KL)², en küçük I ile; K: 2, 1, 0,7, 0,5.
- σ_cr = π²E/λ²; Euler yalnız λ > λ_c = π√(E/σ_y) için. {{neden: -}}
- Tasarım: P ≤ P_cr/n; boru ve kutu kesitler verimlidir.
- Dayanım, rijitlik, kararlılık: üç tasarım ölçütü.
