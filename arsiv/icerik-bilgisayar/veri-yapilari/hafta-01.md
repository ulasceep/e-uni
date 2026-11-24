# 1. Hafta: Giriş ve Algoritma Analizi

## kolay

? coktan
İç içe iki döngünün her biri n kez dönüyorsa algoritmanın zaman karmaşıklığı nedir?
- O(1)
- O(log n)
- O(n)
- O(n log n)
* O(n²)
> Dış döngünün her adımında iç döngü n kez çalışır: toplam n·n = n² işlem.

? coktan
Aşağıdaki fonksiyonlardan hangisi en yavaş büyür?
- n
* log n
- n²
- 2ⁿ
- n log n
> log n, verilen fonksiyonlar arasında n büyüdükçe en yavaş artandır.

? coktan
Bir dizideki elemana indeksiyle erişmenin zaman karmaşıklığı nedir?
* O(1)
- O(log n)
- O(n)
- O(n²)
- O(n log n)
> Adres, başlangıç adresi + indeks × eleman boyutu ile doğrudan hesaplanır; sabit zamandır.

? coktan
Soyut veri tipi (ADT) neyi tanımlar?
- Verinin bellekte nasıl saklandığını
* Veri üzerinde yapılabilecek işlemleri, gerçeklemeden bağımsız olarak
- Yalnızca programlama dilinin hazır tiplerini
- Algoritmanın çalışma süresini
- Derleyicinin ürettiği makine kodunu
> ADT "ne yapılır" sorusunu cevaplar; "nasıl yapılır" gerçeklemeye (veri yapısına) bırakılır.

? coktan
Sırasız bir dizide doğrusal (sıralı) aramanın en kötü durum karmaşıklığı nedir?
- O(1)
- O(log n)
* O(n)
- O(n log n)
- O(n²)
> Aranan eleman sonda ya da hiç yoksa tüm n elemana bakılır.

? dy
Big-O gösterimi bir algoritmanın büyüme hızına bir üst sınır verir.
= doğru
> f(n) = O(g(n)), yeterince büyük n için f(n) ≤ c·g(n) olması demektir; yani üst sınırdır.

? dy
O(n) karmaşıklıktaki bir algoritma, her girdi boyutunda O(n²) olandan daha hızlı çalışır.
= yanlış
> Asimptotik gösterim büyük n davranışını anlatır; küçük girdilerde sabit çarpanlar yüzünden O(n²) olan daha hızlı olabilir.

? klasik
Zaman karmaşıklığı ile alan karmaşıklığı arasındaki farkı açıklayınız ve her biri için birer örnek veriniz.
= Zaman karmaşıklığı, algoritmanın girdi boyutuna göre yaptığı temel işlem sayısının nasıl büyüdüğünü ifade eder (ör. doğrusal arama O(n) zaman). Alan karmaşıklığı ise algoritmanın girdiye ek olarak kullandığı belleğin girdi boyutuna göre büyümesidir (ör. bir diziyi kopyalayan algoritma O(n) ek alan; yerinde ters çevirme O(1) ek alan). Puanlama: iki tanım doğru (6 puan), her biri için uygun örnek (4 puan).
> İki kavram ayrı ölçülür; bir algoritma zamanda hızlı ama bellekte pahalı olabilir.

## orta

? coktan
Aşağıdaki kodun zaman karmaşıklığı nedir?
```c
for (i = 1; i < n; i = i * 2)
    toplam++;
```
- O(1)
* O(log n)
- O(n)
- O(n log n)
- O(√n)
> i her adımda ikiye katlandığı için döngü yaklaşık log₂ n kez döner.

? coktan
Aşağıdaki kodun zaman karmaşıklığı nedir?
```c
for (i = 0; i < n; i++)
    for (j = 0; j < i; j++)
        toplam++;
```
- O(n)
- O(n log n)
* O(n²)
- O(n³)
- O(log n)
> İç döngü 0+1+…+(n−1) = n(n−1)/2 kez çalışır; bu Θ(n²) dir.

? coktan
f(n) = 3n² + 100n log n + 50 fonksiyonunun Θ gösterimi nedir?
- Θ(n log n)
* Θ(n²)
- Θ(n)
- Θ(n³)
- Θ(100n log n)
> Büyük n için baskın terim 3n² dir; sabitler ve düşük dereceli terimler atılır.

? coktan
Aşağıdaki kodun zaman karmaşıklığı nedir?
```c
for (i = 0; i < n; i++)
    for (j = 1; j < n; j = j * 2)
        toplam++;
```
- O(n)
* O(n log n)
- O(n²)
- O(log² n)
- O(log n)
> Dış döngü n kez, iç döngü her seferinde log n kez çalışır: n·log n.

? coktan
Sıralı bir dizide ikili aramanın (binary search) en kötü durum karmaşıklığı nedir?
- O(1)
* O(log n)
- O(n)
- O(n log n)
- O(√n)
> Her adımda arama aralığı yarıya iner; en fazla yaklaşık log₂ n adım gerekir.

? dy
n log n, n büyüdükçe n^1.5 ten daha hızlı büyür.
= yanlış
> log n, her pozitif k için n^k dan yavaş büyür; bu yüzden n log n = o(n^1.5) dir.

? dy
f(n) = Θ(g(n)) ise hem f(n) = O(g(n)) hem de f(n) = Ω(g(n)) doğrudur.
= doğru
> Θ, alt ve üst sınırın aynı fonksiyonla verildiği sıkı sınırdır.

? klasik
Aşağıdaki fonksiyonu sıralı bir dizide çalışacak şekilde ikili arama ile yeniden yazınız ve zaman karmaşıklığını gerekçesiyle belirtiniz.
```c
int ara(int a[], int n, int x) {
    for (int i = 0; i < n; i++)
        if (a[i] == x) return i;
    return -1;
}
```
= sol = 0, sag = n−1 ile başlanır. sol ≤ sag olduğu sürece orta = sol + (sag − sol)/2 hesaplanır; a[orta] == x ise orta döndürülür, a[orta] < x ise sol = orta + 1, değilse sag = orta − 1 yapılır. Döngü bitince −1 döndürülür. Her adımda aralık yarıya indiğinden en fazla ⌊log₂ n⌋ + 1 adım vardır: O(log n). Puanlama: doğru döngü koşulu ve sınır güncellemeleri (6), karmaşıklık ve gerekçe (4).
> orta = (sol + sag)/2 yerine sol + (sag − sol)/2 yazmak, büyük indekslerde taşmayı önler.

## zor

? coktan
Aşağıdaki kodun zaman karmaşıklığı nedir?
```c
for (i = 1; i <= n; i++)
    for (j = 1; j <= n; j += i)
        toplam++;
```
- O(n)
* O(n log n)
- O(n²)
- O(n √n)
- O(log n)
> İç döngü n/i kez çalışır; toplam n·(1 + 1/2 + … + 1/n) ≈ n·ln n olur (harmonik seri).

? coktan
Aşağıdaki kodun zaman karmaşıklığı nedir?
```c
i = n;
while (i > 1) {
    for (j = 0; j < i; j++) toplam++;
    i = i / 2;
}
```
- O(log n)
* O(n)
- O(n log n)
- O(n²)
- O(log² n)
> Toplam işlem n + n/2 + n/4 + … ≤ 2n dir; geometrik seri olduğu için O(n).

? coktan
Hangisi YANLIŞTIR?
- n² = O(n³)
- log₂ n = Θ(log₁₀ n)
* 2^(2n) = O(2ⁿ)
- n! = O(nⁿ)
- 100n = Θ(n)
> 2^(2n) = 4ⁿ dir ve 4ⁿ/2ⁿ = 2ⁿ sınırsız büyür; bu yüzden 4ⁿ, O(2ⁿ) değildir. Logaritma tabanları sabit çarpan kadar fark eder.

? coktan
Aşağıdaki kodun zaman karmaşıklığı nedir?
```c
for (i = 0; i * i < n; i++)
    toplam++;
```
- O(log n)
* O(√n)
- O(n)
- O(n / 2)
- O(1)
> Döngü i² < n olduğu sürece, yani yaklaşık √n kez döner.

? coktan
Bir algoritmanın en kötü durum çalışma süresi Θ(n²), en iyi durum çalışma süresi Θ(n) ise aşağıdakilerden hangisi kesinlikle doğrudur?
- Algoritmanın çalışma süresi Θ(n²) dir
- Algoritmanın çalışma süresi Θ(n) dir
* Algoritmanın çalışma süresi hem Ω(n) hem O(n²) dir
- Algoritmanın ortalama durumu Θ(n log n) dir
- Algoritma hiçbir zaman n² adım yapmaz
> Her girdi için süre en iyi ile en kötü durum arasındadır; tek bir Θ ifadesi tüm girdileri kapsamaz. Ortalama durum hakkında ek bilgi olmadan bir şey söylenemez.

? dy
Her f ve g fonksiyonu için ya f(n) = O(g(n)) ya da g(n) = O(f(n)) dir.
= yanlış
> Karşı örnek: f(n) = n, g(n) = n^(1+sin n). g bazen n² ye, bazen 1 e yaklaşır; iki fonksiyon birbirine göre sınırlanamaz.

? dy
log(n!) = Θ(n log n) dir.
= doğru
> log(n!) = log 1 + … + log n ≤ n log n; ayrıca son n/2 terim en az log(n/2) olduğundan ≥ (n/2)log(n/2). Stirling yaklaşımı da aynı sonucu verir.

? klasik
Her adımda boyutu ikiye katlanan dinamik bir dizide art arda n kez sona eleman eklemenin toplam maliyetinin O(n) olduğunu, yani eklemenin amortize maliyetinin O(1) olduğunu gösteriniz.
= Kapasite 1, 2, 4, …, 2^k şeklinde büyür. Kopyalama yalnızca kapasite dolunca yapılır ve kopyalanan eleman sayıları 1 + 2 + 4 + … + 2^k < 2·2^k ≤ 2n dir (2^k ≤ n). Ayrıca her ekleme 1 birimlik yazma yapar: n. Toplam maliyet < n + 2n = 3n = O(n); n eklemeye bölünce eleman başına O(1) amortize maliyet bulunur. Puanlama: kopyalama maliyetinin geometrik toplam olarak yazılması (5), toplamın O(n) olarak sınırlanması (3), amortize sonucun açıkça belirtilmesi (2).
> Tek bir ekleme O(n) sürebilir; amortize analiz bunun nadir olduğunu ve ortalamanın sabit kaldığını gösterir.
