# 10. Hafta: Permütasyon ve Kombinasyon

## kolay

? coktan
P(5, 2) (5 elemandan 2 sinin sıralı seçimi) kaçtır?
- 10
* 20
- 25
- 60
- 120
> 5 · 4 = 20.

? coktan
C(6, 2) kaçtır?
- 12
* 15
- 30
- 36
- 20
> 6 · 5 / 2 = 15.

? coktan
10 kişilik bir sınıftan 3 kişilik bir komite kaç farklı şekilde seçilebilir?
- 30
* 120
- 720
- 1000
- 60
> Sıra önemli değil: C(10, 3) = 120.

? coktan
10 kişilik bir sınıftan başkan, yardımcı ve sekreter kaç farklı şekilde seçilebilir?
- 120
* 720
- 30
- 1000
- 60
> Görevler farklı olduğu için sıra önemlidir: P(10, 3) = 720.

? coktan
C(n, 0) ve C(n, n) değerleri nedir?
* İkisi de 1
- 0 ve 1
- 1 ve n
- n ve 1
- İkisi de n
> Hiç eleman seçmenin ve tümünü seçmenin birer yolu vardır.

? dy
C(n, k) = C(n, n − k) dir.
= doğru
> k eleman seçmek, dışarıda kalacak n − k elemanı seçmekle aynıdır.

? dy
"KİTAP" kelimesinin harfleriyle oluşturulabilecek 5 harfli farklı dizilişlerin sayısı 5⁵ tir.
= yanlış
> Harfler farklı ve her biri bir kez kullanılır: 5! = 120.

? klasik
Bir futbol takımının 15 kişilik kadrosundan 11 kişilik bir ilk 11 kaç farklı şekilde seçilebilir? Ardından, seçilenlerden biri kaptan olarak belirlenirse kaç seçenek olur?
= İlk 11: C(15, 11) = C(15, 4) = 1365. Kaptan seçimi: her ilk 11 için 11 seçenek; 1365 × 11 = 15.015. Puanlama: kombinasyonun seçilmesi ve hesabı (5), kaptan için çarpma kuralı (4), sonuç (1).
> Alternatif: önce kaptan (15), sonra kalan 14 ten 10 kişi: 15 · C(14, 10) = 15 · 1001 = 15.015.

## orta

? coktan
"ANKARA" kelimesinin harfleri kaç farklı şekilde dizilebilir?
- 720
* 120
- 360
- 60
- 30
> 6 harf, A üç kez tekrar eder: 6!/3! = 120.

? coktan
(x + y)⁵ açılımında x²y³ teriminin katsayısı nedir?
- 5
* 10
- 15
- 20
- 1
> C(5, 3) = 10.

? coktan
3 özdeş topu 4 farklı kutuya kaç farklı şekilde dağıtabiliriz? (Kutular boş kalabilir)
- 12
- 64
* 20
- 81
- 4
> Tekrarlı kombinasyon: C(3 + 4 − 1, 3) = C(6, 3) = 20.

? coktan
x₁ + x₂ + x₃ = 10 denkleminin negatif olmayan tam sayı çözümlerinin sayısı nedir?
- 30
* 66
- 45
- 55
- 120
> Yıldızlar ve çubuklar: C(10 + 2, 2) = 66.

? coktan
Pascal özdeşliği hangisidir?
- C(n, k) = C(n − 1, k − 1) · C(n − 1, k)
* C(n, k) = C(n − 1, k − 1) + C(n − 1, k)
- C(n, k) = n · C(n − 1, k)
- C(n, k) = C(n, k + 1)
- C(n, k) = 2ⁿ / k
> Belirli bir eleman ya seçilir ya seçilmez.

? dy
Σ_{k=0}^{n} C(n, k) = 2ⁿ dir.
= doğru
> n elemanlı bir kümenin tüm alt kümeleri sayılır; binom teoremiyle (1 + 1)ⁿ.

? dy
5 kişi yuvarlak bir masaya 5! = 120 farklı şekilde oturabilir (dönmeler aynı sayılır).
= yanlış
> Dönmeler aynı sayılırsa (5 − 1)! = 24 farklı oturma vardır.

? klasik
52 kartlık bir desteden çekilen 5 kartlık ellerden kaçında tam olarak 2 as vardır?
= 4 astan 2 si: C(4, 2) = 6. As olmayan 48 karttan 3 ü: C(48, 3) = 17.296. Toplam: 6 × 17.296 = 103.776. Puanlama: iki ayrı seçime ayırma (3), C(4,2) (2), C(48,3) (3), çarpma ve sonuç (2).
> "Tam olarak" ifadesi kalan kartların as olmamasını gerektirir; bu yüzden 48 den seçilir.

## zor

? coktan
"MISSISSIPPI" kelimesinin harfleri kaç farklı şekilde dizilebilir?
- 39.916.800
* 34.650
- 69.300
- 4.989.600
- 11!/4!
> 11 harf: M 1, I 4, S 4, P 2. 11!/(4!·4!·2!) = 34.650.

? coktan
(2x − 3)⁶ açılımında x⁴ ün katsayısı nedir?
- 135
* 2160
- −2160
- 540
- 4860
> C(6, 2) · 2⁴ · (−3)² = 15 · 16 · 9 = 2160.

? coktan
x₁ + x₂ + x₃ + x₄ = 12 denkleminin her xᵢ ≥ 2 olan tam sayı çözümlerinin sayısı nedir?
- 455
* 35
- 84
- 120
- 56
> yᵢ = xᵢ − 2 ile y₁ + … + y₄ = 4: C(4 + 3, 3) = 35.

? coktan
n elemanlı bir kümeden k elemanlı alt kümeleri sayan C(n, k) için n · C(n − 1, k − 1) = k · C(n, k) özdeşliği neyi sayar?
* Bir başkanı olan k kişilik komitelerin sayısını iki farklı yolla
- k elemanlı permütasyonları
- Boş kümeyi
- n elemanlı kümenin alt kümelerini
- Sadece k = 1 durumunu
> Önce başkan (n), sonra kalan k − 1 üye; ya da önce komite, sonra içinden başkan (k).

? coktan
Kaç tane 5 basamaklı sayının basamakları kesin olarak artan sıradadır (ör. 13579)?
- 252
* 126
- 120
- 210
- 9⁵
> 0 ilk basamak olamaz ve artan sırada 0 kullanılamaz: {1, …, 9} dan 5 rakam seçilir: C(9, 5) = 126.

? dy
Σ_{k=0}^{n} (−1)ᵏ C(n, k) = 0 dır (n ≥ 1).
= doğru
> (1 − 1)ⁿ = 0; tek ve çift elemanlı alt küme sayıları eşittir.

? dy
n kişiye n şapkayı hiç kimse kendi şapkasını almayacak şekilde dağıtma sayısı (düzensizlik, derangement) n!/e ye en yakın tam sayıdır.
= doğru
> İçerme-dışlama ile Dₙ = n! Σ (−1)ᵏ/k! bulunur; n = 4 için D₄ = 9.

? klasik
4 öğrenci, ödevlerini toplayıp yeniden rastgele dağıtırsa hiçbirinin kendi ödevini almadığı kaç dağıtım vardır? İçerme-dışlama ile hesaplayınız.
= Aᵢ: i. öğrencinin kendi ödevini aldığı dağıtımlar. |A₁ ∪ … ∪ A₄| = C(4,1)·3! − C(4,2)·2! + C(4,3)·1! − C(4,4)·0! = 24 − 12 + 4 − 1 = 15. Hiçbiri kendi ödevini almaz: 4! − 15 = 9. Puanlama: Aᵢ kümelerinin tanımı (2), içerme-dışlama terimleri (5), sonuç (3).
> Genel formül Dₙ = n!(1 − 1/1! + 1/2! − … + (−1)ⁿ/n!).
