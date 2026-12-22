# Kimyasal Kinetik ve Dengeye Giriş, Final Tekrarı

Termokimya bir tepkimenin **ne kadar enerji** verdiğini söyler, ama **ne kadar hızlı** gerçekleştiğini ve **ne kadar
ilerleyeceğini** söylemez. Elmasın grafite dönüşmesi termodinamik olarak uygundur ama pratikte hiç gözlenmez. Amonyak sentezi
ise hiçbir zaman %100 tamamlanmaz. Bu hafta **tepkime hızını**, **hız yasalarını**, **yarılanma süresini**, **Arrhenius
denklemini**, **denge sabitini** ve **Le Chatelier ilkesini** tanıyor, ardından dönemin genel tekrarını yapıyoruz.

## 1. Tepkime hızı ve hız yasası

aA + bB → ürünler tepkimesi için **hız = −(1/a)Δ[A]/Δt**. Birimi M/s'dir.

**Hız yasası:** **hız = k[A]ᵐ[B]ⁿ**.
- m ve n **deneyle** bulunur; denklemdeki katsayılarla aynı olmak zorunda değildir.
- m + n, toplam tepkime derecesidir.
- k hız sabitidir ve sıcaklığa bağlıdır.

**Başlangıç hızları yöntemi (örnek):** 2NO + O₂ → 2NO₂

| Deney | [NO] (M) | [O₂] (M) | Hız (M/s) |
|---|---|---|---|
| 1 | 0,010 | 0,010 | 2,5 × 10⁻⁵ |
| 2 | 0,020 | 0,010 | 1,0 × 10⁻⁴ |
| 3 | 0,010 | 0,020 | 5,0 × 10⁻⁵ |

- [NO] iki katına çıkınca hız 4 katına çıkıyor ⇒ NO'ya göre 2. derece.
- [O₂] iki katına çıkınca hız 2 katına çıkıyor ⇒ O₂'ye göre 1. derece.
- **Hız = k[NO]²[O₂]** ve k = 2,5 × 10⁻⁵/(10⁻⁴ × 0,010) = **25 M⁻²s⁻¹**.

## 2. Birinci derece tepkimeler ve yarılanma süresi

**Birinci derece tepkimeler:**
- Hız = k[A] ⇒ **ln[A] = ln[A]₀ − kt** (ln[A]–t grafiği doğrudur).
- **Yarılanma süresi t½ = ln 2/k = 0,693/k**. Başlangıç derişiminden bağımsızdır.
- Örnek: N₂O₅'in ayrışmasında k = 6,2 × 10⁻⁴ s⁻¹ ⇒ t½ = **1118 s** (≈ 18,6 dk). 30 dakika sonra kalan kesir {{neden:  ¦ Birinci derece yarılanma süresi bağıntısında hız sabitini yerine koy}}
  e^(−6,2 × 10⁻⁴ × 1800) = **0,328** olur.
- **Radyoaktif bozunma** da birinci derecedir.
  Örnek (¹⁴C, t½ = 5730 yıl): ¹⁴C'nin %60'ı kalmışsa yaş t = 5730 × ln(1/0,60)/ln 2 ≈ **4220 yıl** olur. {{neden: Birinci derece bozunma denkleminde yarılanma süresiyle yaşı çek}}

**İkinci derece tepkimeler** (hız = k[A]²):
- **1/[A] = 1/[A]₀ + kt**. {{neden: -}}
- **t½ = 1/(k[A]₀)**, yani başlangıç derişimine bağlıdır.

## 3. Sıcaklık, aktivasyon enerjisi ve kataliz

**Çarpışma kuramı:** tepkime için moleküllerin uygun yönelimle ve en az **aktivasyon enerjisi (E_a)** kadar enerjiyle
çarpışması gerekir.

**Arrhenius denklemi:** **k = A·e^(−E_a/RT)**. İki sıcaklık için: **ln(k₂/k₁) = (E_a/R)(1/T₁ − 1/T₂)**.
Örnek: hız 25 °C'den 35 °C'ye çıkınca iki katına çıkıyorsa E_a = R ln 2/(1/298,15 − 1/308,15) ≈ **52,9 kJ/mol** olur. {{neden: -}}

**Katalizör:**
- Daha düşük E_a'lı alternatif bir yol sağlar ve tepkimede harcanmaz.
- ΔH'yi ve denge konumunu **değiştirmez**; yalnızca dengeye daha hızlı ulaşılmasını sağlar.
- Örnekler: otomobil katalitik konvertörü, Haber sürecinde Fe, enzimler.

## 4. Kimyasal denge

**Denge** dinamiktir: ileri ve geri tepkime hızları eşittir, derişimler sabit kalır.

**Denge sabiti:** aA + bB ⇌ cC + dD için **K_c = [C]ᶜ[D]ᵈ/([A]ᵃ[B]ᵇ)**.
- Saf katılar ve sıvılar ifadeye yazılmaz.
- Gazlar için **K_p = K_c(RT)^Δn**.

**K'nin büyüklüğü:**
- K ≫ 1 ise ürünler baskındır.
- K ≪ 1 ise girenler baskındır.
- Denklem ters çevrilirse K → 1/K; denklem n ile çarpılırsa K → Kⁿ.

**Tepkime oranı Q** aynı ifadedir, ama herhangi bir andaki derişimlerle hesaplanır.
- Q < K: tepkime sağa (ürünlere) ilerler.
- Q > K: sola ilerler.
- Q = K: sistem dengededir.

**Örnek (Q):** N₂ + 3H₂ ⇌ 2NH₃ için [N₂] = [H₂] = 0,50 ve [NH₃] = 0,20 M ise Q = 0,04/(0,50 × 0,125) = **0,64**. K = 0,105
olduğundan Q > K ve tepkime **sola** ilerler. {{neden: Tepkime kesri ifadesinde derişimleri stokiyometrik üsleriyle yerine koy ¦ }}

**Denge hesabı (ICE tablosu):** H₂ + I₂ ⇌ 2HI, K_c = 50,5 (448 °C). Başlangıçta 1,00 M H₂ ve 1,00 M I₂ var.
- (2x)²/(1 − x)² = 50,5 ⇒ 2x/(1 − x) = 7,106 ⇒ x = 0,780. {{neden: Denge derişimlerini denge sabiti ifadesinde yerine koy ¦ Her iki tarafın karekökünü al ¦ İçler dışlar çarpımı yapıp x değerini yalnız bırak}}
- Dengede **[HI] = 1,56 M** ve [H₂] = [I₂] = **0,220 M**.

## 5. Le Chatelier ilkesi

Dengedeki bir sistem bozulursa, sistem bu etkiyi **azaltacak yönde** kayar.

- **Derişim:** bir giren eklenirse denge sağa kayar; bir ürün uzaklaştırılırsa yine sağa kayar.
- **Basınç/hacim (gazlar):** hacim azaltılırsa (basınç artırılırsa) denge **daha az gaz molü olan tarafa** kayar.
  N₂ + 3H₂ ⇌ 2NH₃'te sağa kayar.
- **Sıcaklık:** K'yi değiştiren tek etkendir.
  - Ekzotermik tepkimede sıcaklık artarsa K **azalır** ve denge sola kayar.
  - Endotermik tepkimede K artar.
- **Katalizör:** dengeyi kaydırmaz.
- **Haber–Bosch süreci:** yüksek basınç NH₃'ü artırır. Sıcaklık ise bir uzlaşmadır: düşük T dengeyi NH₃ yönünde tutar ama hız
  çok düşer, bu yüzden yaklaşık 450 °C ve katalizör kullanılır.

## 6. Final tekrarı: konu haritası

| Konu | Anahtar ilişki |
|---|---|
| Ölçme | anlamlı rakam, boyut analizi, d = m/V |
| Mol | n = m/M = N/N_A |
| Formül | yüzde bileşim → kaba formül → M ile molekül formülü |
| Stokiyometri | denkleştirme, sınırlayıcı bileşen, % verim |
| Çözeltiler | M = n/V, M₁V₁ = M₂V₂, titrasyon, redoks denkleştirme |
| Gazlar | PV = nRT, Dalton, Graham, van der Waals |
| Termokimya | q = mcΔT, ΔU = q + w, Hess, ΔH°_f |
| Atom yapısı | E = hν, Bohr, de Broglie, kuantum sayıları |
| Periyodiklik | dizilim, Z_etkin, yarıçap/IE/EA eğilimleri |
| Bağ | Lewis, formal yük, VSEPR, hibritleşme, MO bağ derecesi |
| Maddenin hâlleri | moleküller arası kuvvetler, Clausius–Clapeyron, birim hücre |
| Çözelti özellikleri | Raoult, Henry, ΔT = iKm, Π = iMRT |
| Kinetik/denge | hız yasası, t½, Arrhenius, K, Q, Le Chatelier |

**Sık yapılan hatalar:**
- Gaz yasalarında °C kullanmak.
- mL'yi L'ye çevirmemek.
- Sınırlayıcı bileşeni kütleye bakarak seçmek.
- ΔH işaretini ters almak.
- Molarite ile molaliteyi karıştırmak.
- Katyon dizilimlerinde 3d'den elektron koparmak (önce 4s kopar).

## Sınavda nasıl çıkar?

- Başlangıç hızlarından hız yasası ve k; birinci derece kinetik ve yarılanma süresi.
- Arrhenius ile E_a veya yeni sıcaklıktaki k.
- K ifadesi, Q ile yön tahmini, ICE tablosuyla denge derişimleri.
- Le Chatelier ile kayma yönleri; dönem konularından karma problemler.
