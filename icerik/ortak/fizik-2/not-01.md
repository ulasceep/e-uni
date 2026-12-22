# Elektrik Yükü ve Coulomb Yasası

Fizik II, elektrik ve manyetizmanın dersidir: bilgisayarlardaki transistörlerden elektrik santrallerine, motorlardan radyo dalgalarına
kadar modern teknolojinin temeli. Bu hafta **elektrik yükünü**, iletken ve yalıtkanları, yükün **korunumu ve kuantumlanmasını**,
iki yük arasındaki kuvveti veren **Coulomb yasasını** ve çok yüklü sistemlerde **süperpozisyon** ilkesini öğreniyoruz.

## 1. Elektrik yükü

- İki tür yük vardır: **pozitif** ve **negatif**. Aynı işaretli yükler iter, zıt işaretliler çeker.
- Birim: **coulomb (C)**. Temel yük **e = 1,602 × 10⁻¹⁹ C** (proton +e, elektron −e).
- **Kuantumlanma**: her yük q = ne, n tam sayı. −1 µC'luk yükte 10⁻⁶/1,602 × 10⁻¹⁹ ≈ **6,24 × 10¹²** fazla elektron vardır.
- **Korunum**: yalıtılmış bir sistemin net yükü değişmez; yük yoktan var edilmez, yalnızca aktarılır.
- Önekler: µC = 10⁻⁶ C, nC = 10⁻⁹ C, pC = 10⁻¹² C.

## 2. İletkenler, yalıtkanlar, yüklenme

- **İletkenler** (metaller): serbest elektronlar vardır, yük kolayca hareket eder. **Yalıtkanlar** (cam, plastik): yükler yerinde kalır.
  **Yarı iletkenler** (Si, Ge): ara durum; elektroniğin temeli.
- **Sürtünmeyle yüklenme**: elektronlar bir maddeden diğerine geçer (cam ipekle sürtülünce pozitif olur).
- **Dokunmayla yüklenme**: özdeş iki iletken küre dokundurulunca toplam yük eşit paylaşılır: (+6 µC) ve (−2 µC) ⇒ her biri **+2 µC**.
- **Etkiyle (indüksiyonla) yüklenme**: yüklü cisim yaklaştırılır, iletken topraklanır, bağlantı kesilir ⇒ iletken zıt işaretli yüklenir.
- **Kutuplanma**: yüklü cisim nötr yalıtkanı da çeker (molekül içi yük kayması).

## 3. Coulomb yasası

İki noktasal yük arasındaki kuvvetin büyüklüğü:

**F = k |q₁q₂| / r²**, k = 1/(4πε₀) = **8,99 × 10⁹ N·m²/C²**, ε₀ = 8,85 × 10⁻¹² C²/(N·m²). {{neden: -}}

- Kuvvet iki yükü birleştiren doğru boyuncadır; Newton'un 3. yasasına uyar (eşit büyüklük, zıt yön).
- Vektörel biçim: **F₁₂ = k q₁q₂ r̂₁₂ / r²** (r̂₁₂: q₁'den q₂'ye birim vektör; q₂'ye etkiyen kuvvet).

**Örnek**: +3 µC ve −5 µC, 0,2 m arayla: F = 8,99 × 10⁹ · 15 × 10⁻¹²/0,04 = **3,37 N** (çekme). {{neden: Coulomb yasasında yükleri ve uzaklığı yerine koy; zıt işaretli olduklarından çekerler}}

**Elektrik ve kütle çekimi**: hidrojen atomunda (r = 5,3 × 10⁻¹¹ m) elektrik kuvveti 8,2 × 10⁻⁸ N, kütle çekimi 3,6 × 10⁻⁴⁷ N;
oran ≈ **2,3 × 10³⁹**. Atom ve moleküllerde kütle çekimi tamamen ihmal edilir.

## 4. Süperpozisyon

Bir yüke etkiyen toplam kuvvet, diğer yüklerin ayrı ayrı uyguladığı kuvvetlerin **vektörel toplamıdır**: F = F₁ + F₂ + …

**Doğru üzerinde**: q₁ = +2 µC (x = 0), q₂ = −3 µC (x = 0,3 m), q₃ = +4 µC (x = 0,5 m).
q₃'e: q₁'den 0,288 N (+x, itme), q₂'den 2,697 N (−x, çekme) ⇒ **net 2,41 N, −x yönünde**. {{neden: Her yükün q₃ üzerindeki kuvvetini Coulomb yasasıyla ayrı ayrı bul ¦ Zıt yönlü iki kuvvetin farkını alıp büyük olanın yönünü seç}}

**Düzlemde (bileşenlerle)**: q₁ = +5 nC (0, 0), q₂ = −3 nC (4 cm, 0), q₃ = +2 nC (0, 3 cm). q₃'e:
F₁ = 9,99 × 10⁻⁵ N (+y); F₂ = 2,16 × 10⁻⁵ N, q₂'ye doğru (0,8; −0,6) ⇒ (1,73; −1,29) × 10⁻⁵ N.
Toplam ≈ (1,73; 8,69) × 10⁻⁵ N ⇒ |F| ≈ **8,86 × 10⁻⁵ N**, +x ekseniyle **78,8°**. {{neden: q₁ ile q₃ arasındaki kuvveti Coulomb yasasıyla bul ¦ Uzaklığı Pisagor'la, F₂ büyüklüğünü Coulomb yasasıyla bulup birim yön vektörünü yaz ¦ F₂'yi bileşenlerine ayırıp F₁ ile bileşen bazında topla ¦ Bileşke büyüklüğünü Pisagor'la, açısını arktanjantla bul}}

**Kare köşelerinde eşit yükler** (q = 2 µC, a = 0,1 m): bir köşeye komşulardan 3,60 N'luk iki dik kuvvet, çaprazdan 1,80 N ⇒
net 3,60√2 + 1,80 ≈ **6,88 N**, köşegen boyunca dışa doğru.

## 5. Denge problemleri

Üçüncü bir yükün net kuvvet almadığı nokta:
- Aynı işaretli iki yük arasında: q₁ = +4 µC (0), q₂ = +1 µC (0,3 m) ⇒ 4/x² = 1/(0,3 − x)² ⇒ **x = 0,2 m** (küçük yüke yakın). {{neden:  ¦ Denge noktasında iki yükün uyguladığı kuvvet büyüklüklerini eşitle ¦ İki tarafın karekökünü alıp x'i çöz, aralıktaki kökü seç}}
- Zıt işaretli yüklerde nokta **dışarıda, küçük yükün tarafında**: +q (0) ve −4q (1 m) ⇒ x = −1 m.

**Asılı yüklü küreler**: iki özdeş küre (m = 30 g, ip 15 cm) düşeyle 5° yapıyorsa tan θ = F/(mg) ⇒ F = 0,0257 N; aralarındaki uzaklık
2L sin θ = 2,61 cm ⇒ q = √(F r²/k) ≈ **4,4 × 10⁻⁸ C**. {{neden: İp gerilmesinin yatay ve düşey denge denklemlerini birbirine oranla ¦ Kütle, yerçekimi ivmesi ve açıyı tanjant bağıntısında yerine koy ¦ İki küre arasındaki yatay uzaklığı üçgen geometrisinden yaz ¦ Coulomb yasasından yükü çekip F ve r değerlerini yerine koy}}

## Sınavda nasıl çıkar?

- Yük kuantumlanması (elektron sayısı), dokunma ile yük paylaşımı.
- İki ve daha çok yük için Coulomb kuvveti (bileşenlerle vektörel toplam).
- Net kuvvetin sıfır olduğu nokta; asılı yüklü küre dengesi.
- Elektrik ve kütle çekim kuvvetlerinin karşılaştırılması.
