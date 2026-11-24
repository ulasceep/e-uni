# 9. Hafta: Sayma İlkeleri

## kolay

? coktan
Bir restoranda 3 çorba ve 4 ana yemek vardır. Bir çorba ve bir ana yemekten oluşan kaç farklı menü seçilebilir?
- 7
* 12
- 3
- 4
- 81
> Çarpma kuralı: 3 × 4 = 12.

? coktan
Bir öğrenci 5 matematik veya 3 fizik kitabından birini seçecektir. Kaç farklı seçim yapabilir?
* 8
- 15
- 5
- 3
- 2
> Toplama kuralı (ayrık seçenekler): 5 + 3 = 8.

? coktan
Her karakteri bir rakam (0-9) olan 4 karakterli kaç farklı PIN oluşturulabilir?
- 40
- 5040
* 10000
- 9999
- 1000
> Her konum için 10 seçenek: 10⁴.

? coktan
8 bitlik kaç farklı ikili dizi (bit string) vardır?
- 8
- 16
- 64
* 256
- 512
> 2⁸ = 256.

? coktan
13 kişilik bir grupta doğum ayı aynı olan en az iki kişi bulunduğunu garanti eden ilke hangisidir?
- Çarpma kuralı
- Toplama kuralı
* Güvercin yuvası ilkesi
- İçerme-dışlama
- Binom teoremi
> 13 kişi, 12 aya dağıtılırsa en az bir ayda iki kişi olur.

? dy
n nesne k kutuya yerleştirilirse (n > k) en az bir kutuda en az iki nesne bulunur.
= doğru
> Güvercin yuvası ilkesinin temel hali.

? dy
Bir işlem iki adımlıysa ve adımlar sırasıyla m ve n şekilde yapılabiliyorsa işlem m + n şekilde yapılabilir.
= yanlış
> Ardışık adımlar için çarpma kuralı geçerlidir: m · n.

? klasik
Bir plaka sisteminde plakalar il kodu (01-81 arası, 81 seçenek), ardından 25 farklı harften seçilen 3 harf ve ardından 2 rakamdan (00-99) oluşsun. Kaç farklı plaka yapılabilir?
= İl kodu: 81 seçenek. Harfler: 25³ = 15.625. Son iki rakam: 100. Toplam: 81 × 15.625 × 100 = 126.562.500. Puanlama: çarpma kuralının uygulanması (4), her bölümün doğru sayılması (4), sonuç (2).
> Gerçek plaka sisteminde harf ve rakam sayıları ile değişkenlik gösterir; burada amaç çarpma kuralıdır.

## orta

? coktan
1 ile 1000 arasında (dahil) 7 ye bölünen kaç sayı vardır?
- 143
* 142
- 140
- 100
- 147
> ⌊1000/7⌋ = 142.

? coktan
Uzunluğu 8 olan ve 1 ile başlayan veya 00 ile biten kaç bit dizisi vardır?
- 192
* 160
- 128
- 64
- 224
> 2⁷ + 2⁶ − 2⁵ = 128 + 64 − 32 = 160 (içerme-dışlama).

? coktan
Bir torbada 10 kırmızı ve 10 mavi top vardır. Bakmadan en az kaç top çekilirse aynı renkte 3 top garanti edilir?
- 3
- 4
* 5
- 6
- 11
> 4 topla her renkten 2 tane olabilir; 5. top 3 ü garanti eder: 2·2 + 1.

? coktan
5 farklı kitap bir rafa kaç farklı şekilde dizilebilir?
- 25
* 120
- 60
- 5
- 3125
> 5! = 120.

? coktan
1 ile 100 arasında (dahil) 2, 3 veya 5 ten hiçbirine bölünmeyen kaç sayı vardır?
- 22
* 26
- 30
- 74
- 34
> 2, 3 veya 5 e bölünenler: 50 + 33 + 20 − 16 − 10 − 6 + 3 = 74; 100 − 74 = 26.

? dy
n + 1 tam sayı arasında farkı n ye bölünen iki tam sayı mutlaka vardır.
= doğru
> n ye bölümden kalan n farklı değer alabilir; n + 1 sayıdan ikisinin kalanı aynıdır.

? dy
İçerme-dışlama ilkesi yalnızca iki küme için kullanılabilir.
= yanlış
> İlke herhangi sayıda küme için genelleştirilir.

? klasik
Bir şifre 6-8 karakter uzunluğunda, her karakteri büyük harf (26) veya rakam (10) olabilir; ancak en az bir rakam içermelidir. Kaç farklı şifre vardır? (Sonucu üslü ifade olarak bırakabilirsiniz.)
= Uzunluk k için: tüm şifreler 36ᵏ, hiç rakam içermeyenler 26ᵏ. Geçerliler: 36ᵏ − 26ᵏ. Toplam: (36⁶ − 26⁶) + (36⁷ − 26⁷) + (36⁸ − 26⁸). Puanlama: toplama kuralıyla uzunluklara ayırma (3), tümleyen yöntemi ("en az bir" = hepsi − hiç) (5), doğru ifade (2).
> "En az bir" içeren sayma problemlerinde tümleyeni saymak genellikle en kolay yoldur.

## zor

? coktan
Kenar uzunluğu 2 olan bir kare içine 5 nokta yerleştirilirse, aralarındaki uzaklık en fazla √2 olan iki nokta bulunduğu nasıl gösterilir?
- Çarpma kuralıyla
* Kare 4 adet 1×1 kareye bölünür; güvercin yuvasıyla iki nokta aynı küçük karededir ve uzaklıkları en fazla köşegen √2 dir
- İçerme-dışlama ile
- Tümevarımla
- Bu iddia yanlıştır
> Güvercin yuvasının geometrik bir uygulamasıdır.

? coktan
Genelleştirilmiş güvercin yuvası ilkesine göre 100 kişi 12 aya dağılırsa en az bir ayda en az kaç kişinin doğum günü vardır?
- 8
* 9
- 10
- 12
- 7
> ⌈100/12⌉ = ⌈8,33⌉ = 9.

? coktan
{1, 2, …, 2n} kümesinden seçilen n + 1 sayı arasında hangisi mutlaka bulunur?
- İki asal sayı
* Biri diğerini bölen iki sayı
- Toplamı 2n olan iki sayı
- İki çift sayı
- Ardışık üç sayı
> Her sayı 2ᵏ·m (m tek) yazılır; m nin n farklı değeri vardır, güvercin yuvasıyla aynı m ye sahip iki sayıdan küçüğü büyüğü böler.

? coktan
Aynı uzunlukta (n) ve 1 ile başlayan VEYA 0 ile biten bit dizisi sayısı nedir?
- 2ⁿ
* 3 · 2ⁿ⁻²
- 2ⁿ⁻¹
- 2ⁿ − 1
- 2ⁿ⁻²
> 2ⁿ⁻¹ + 2ⁿ⁻¹ − 2ⁿ⁻² = 3 · 2ⁿ⁻² (n ≥ 2).

? coktan
Kaç tane 4 basamaklı sayı (1000-9999) en az bir 7 rakamı içerir?
- 2916
* 3168
- 3439
- 4000
- 3600
> Hiç 7 içermeyenler: 8 · 9 · 9 · 9 = 5832; 9000 − 5832 = 3168.

? dy
Herhangi 6 kişilik bir grupta ya birbirini tanıyan 3 kişi ya da birbirini tanımayan 3 kişi vardır.
= doğru
> R(3, 3) = 6 Ramsey sayısıdır; güvercin yuvası ilkesiyle ispatlanır.

? dy
1 ile 30 arasındaki sayılardan 16 tane seçilirse ardışık iki sayı mutlaka bulunur.
= doğru
> {1,2}, {3,4}, …, {29,30} olmak üzere 15 kutu vardır; 16 sayıdan ikisi aynı kutudadır.

? klasik
Bir sınıftaki 50 öğrenciden 30 u Matematik, 25 i Fizik, 20 si Kimya dersini geçmiştir. 12 öğrenci Mat ve Fiz, 10 öğrenci Mat ve Kim, 8 öğrenci Fiz ve Kim, 4 öğrenci üçünü de geçmiştir. (a) En az bir dersi geçen, (b) yalnızca bir dersi geçen öğrenci sayısını bulunuz.
= (a) |M ∪ F ∪ K| = 30 + 25 + 20 − 12 − 10 − 8 + 4 = 49. (b) Yalnız M: 30 − 12 − 10 + 4 = 12; yalnız F: 25 − 12 − 8 + 4 = 9; yalnız K: 20 − 10 − 8 + 4 = 6. Toplam: 27. Puanlama: (a) formül ve sonuç (5), (b) her bölge doğru (4), toplam (1).
> Venn şemasında önce üçlü kesişim, sonra ikili bölgeler doldurulur.
