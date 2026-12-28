# Bellek Birimleri ve Programlanabilir Mantık

Dersin son haftasında, saklayıcıların büyük ölçekli hâli olan **belleği** ve tasarımları tek bir yongaya "programlamamızı" sağlayan
**programlanabilir mantık aygıtlarını** (ROM, PLA, PAL, FPGA) işliyoruz. Ayrıca dönemin tüm konularını bir final tekrar tablosunda
topluyoruz.

## 1. Bellek kavramları

- **Kelime (word)**: bir adreste saklanan bit grubu; **kelime uzunluğu** m bit.
- **Adres**: k adres hattı ⇒ **2ᵏ kelime**. Kapasite: **2ᵏ × m** bit.
- Örnek: 1K × 8 bellek ⇒ 1024 kelime, 10 adres hattı, 8 veri hattı, 8192 bit.
- 64K × 16 ⇒ 16 adres hattı, 16 veri hattı, 2²⁰ bit = 1 Mbit = 128 KB. {{neden:  ¦ Sözcük sayısından adres hattını ve çarpımdan toplam kapasiteyi çıkar}}

Kontrol sinyalleri: **CS / EN** (yonga seçimi), **R/W'** (okuma/yazma).

## 2. RAM ve ROM

| Tür | Özellik |
|---|---|
| **RAM** (rastgele erişimli, okuma-yazma) | Uçucu (güç gidince silinir) |
| SRAM | Her bit bir tutucu (~6 transistör); hızlı, pahalı — önbellek |
| DRAM | Her bit bir kondansatör + transistör; yoğun, ucuz, **tazeleme** gerekir — ana bellek |
| **ROM** (salt okunur) | Kalıcı (uçucu değil) |
| PROM / EPROM / EEPROM / Flash | Bir kez / UV ile silinebilir / elektrikle silinebilir / blok halinde elektrikle silinebilir |

**İç yapı**: k adres bitini çözen bir **k × 2ᵏ decoder**; her decoder çıkışı bir kelime satırını seçer. Büyük belleklerde **satır-sütun
(2 boyutlu) kod çözme** kullanılır: 1K kelime için 1 adet 10 × 1024 decoder yerine 2 adet 5 × 32 decoder.

## 3. Bellek genişletme

- **Kelime uzunluğunu artırma** (bit genişletme): aynı adres hatları paralel, veri hatları yan yana. 1K × 4 yongadan 1K × 8 ⇒ 2 yonga.
- **Kelime sayısını artırma** (adres genişletme): ek adres bitleri bir decoder ile yonga seçimi (CS) üretir.
  1K × 8 yongalardan 4K × 8 ⇒ 4 yonga, 12 adres hattı; en üst 2 bit 2 × 4 decoder ile CS'leri seçer.
- Genel: (A × B) bellek, (a × b) yongalardan ⇒ (A/a) · (B/b) yonga.
  Örnek: 256 × 4 yongalardan 2K × 8 ⇒ (2048/256) · (8/4) = 8 · 2 = **16 yonga**; 11 adres hattı, 3 × 8 decoder. {{neden:  ¦ Sözcük sayısı ve genişlik oranlarını çarp ¦  ¦ Oranları yerine koyup yonga sayısını ve kod çözücüyü belirle}}

## 4. ROM ile kombinasyonel devre

ROM = sabit bir **decoder (AND dizisi)** + programlanabilir **OR dizisi**. k girişli, m çıkışlı her kombinasyonel fonksiyon
**2ᵏ × m ROM** ile gerçeklenir (doğruluk tablosu doğrudan yazılır).

**Örnek**: 3 bitlik sayının karesi (6 bit çıkış): 8 × 6 ROM. Ama P₀ = A₀ ve P₁ = 0 olduğundan **8 × 4 ROM** yeterli
(çıkışların bazıları doğrudan girişten alınır).

## 5. PLA ve PAL

| Aygıt | AND dizisi | OR dizisi |
|---|---|---|
| ROM | sabit (tüm minterimler) | programlanabilir |
| **PLA** | programlanabilir | programlanabilir |
| **PAL** | programlanabilir | sabit (her çıkışa belirli sayıda terim) |

- **PLA**: yalnızca gereken çarpım terimleri üretilir; terimler çıkışlar arasında **paylaşılabilir**. Boyut: giriş sayısı × çarpım terimi
  sayısı × çıkış sayısı. Ayrıca çıkışlarda programlanabilir XOR ile tümleme yapılabilir (F veya F' gerçeklenebilir).
- **PAL**: daha hızlı ve ucuz, ama terimler paylaşılamaz; her çıkışın terim sayısı sınırlıdır.

**PLA örneği**: F₁ = AB' + AC + A'BC', F₂ = (AC + BC)'. F₂' = AC + BC ⇒ AC terimi paylaşılır.
Çarpım terimleri: AB', AC, BC, A'BC' ⇒ 4 terim; F₂ çıkışında tümleme. {{neden:  ¦ Çarpım terimini ortak kullanmak için F₂ fonksiyonunun tümleyenini al ¦  ¦ F₁ ve F₂' içindeki benzersiz çarpım terimlerini listele ¦ Programlanabilir çıkış katında F₂' ifadesini tekrar tümle}}

**Programlama tablosu** (PLA): her çarpım terimi için girişlerin durumu (1 = düz, 0 = tümlenmiş, – = yok) ve her çıkışa bağlı olup
olmadığı (1/–) yazılır.

## 6. FPGA'ya kısa bakış

**FPGA**: binlerce **mantık bloğu** (her biri bir **LUT** — k girişli arama tablosu = küçük bir ROM — ve bir D flip-flop) ve
programlanabilir bağlantılar. 4 girişli bir LUT 16 bitlik bir bellektir; 4 değişkenli **herhangi bir** fonksiyonu gerçekler. Tasarım
Verilog/VHDL gibi donanım tanımlama dilleriyle yapılır.

## 7. Final tekrarı — dönem haritası

| Hafta | Konu | Mutlaka bil |
|---|---|---|
| 1 | Sayı sistemleri | Taban dönüşümü, 2'ye tümleyen, taşma, BCD/Gray |
| 2–4 | Boole cebri, kapılar, kanonik biçimler | Teoremler, De Morgan, Σm/ΠM |
| 5–6 | K-map, NAND/NOR | Esas implikant, d'ler, SOP/POS, NAND-NAND |
| 7–9 | Kombinasyonel devreler | Kod dönüştürücü, toplayıcı, CLA, karşılaştırıcı, decoder/MUX ile fonksiyon |
| 10 | Flip-floplar | Karakteristik ve uyarma tabloları, dönüşüm |
| 11–12 | Ardışıl analiz/tasarım | Durum tablosu/diyagramı, Mealy/Moore, dizi sezici |
| 13 | Saklayıcı/sayıcı | Kaydırma, asenkron/senkron sayıcı, mod-N, halka/Johnson |
| 14 | Bellek, PLD | Adres/veri hatları, genişletme, ROM/PLA tablosu |

## Sınavda nasıl çıkar?

- Bellek kapasitesi, adres ve veri hattı sayısı.
- Bellek genişletme: yonga sayısı, decoder boyutu, bağlantı.
- ROM ile kombinasyonel devre (doğruluk tablosu = ROM içeriği), ROM boyutunu küçültme.
- PLA programlama tablosu; terim paylaşımı; PAL ile karşılaştırma.
